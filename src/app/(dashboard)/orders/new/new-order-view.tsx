"use client";

import { ArrowLeftIcon, ArrowRightIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageHeader } from "@/components/data/page-header";
import { SelectMenu } from "@/components/data/select-menu";
import { Stepper } from "@/components/data/stepper";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { daysAgo } from "@/data/demo";
import { orderStore } from "@/data/orders";
import { productStore } from "@/data/products";
import { useStore } from "@/hooks/use-store";
import { orderTotal } from "@/lib/commerce";
import { formatCurrency } from "@/lib/format";
import { nextId } from "@/lib/store";
import { isEmail } from "@/lib/validation";

const STEPS = ["Customer", "Items", "Review"];

const EMPTY_CUSTOMER = { customer: "", email: "", address: "" };

export function NewOrderView() {
  const products = useStore(productStore);
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState(EMPTY_CUSTOMER);
  const [items, setItems] = useState<{ productId: string; quantity: number }[]>([]);
  const [errors, setErrors] = useState<Partial<typeof EMPTY_CUSTOMER> & { items?: string }>({});

  const lines = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? [{ name: product.name, quantity: item.quantity, price: product.price }] : [];
  });
  const unused = products.filter((product) => !items.some((item) => item.productId === product.id));

  function next() {
    const found: typeof errors = {};
    if (step === 0) {
      if (!details.customer.trim()) found.customer = "Enter the customer's name.";
      if (!isEmail(details.email)) found.email = "Enter a valid email address.";
      if (!details.address.trim()) found.address = "Enter a delivery address.";
    }
    if (step === 1) {
      if (items.length === 0) found.items = "Add at least one product.";
      else if (items.some((item) => item.quantity < 1))
        found.items = "Each quantity needs to be 1 or more.";
    }
    setErrors(found);
    if (Object.keys(found).length === 0) setStep(step + 1);
  }

  function place() {
    const id = nextId(orderStore.get(), "ORD-");
    orderStore.add({
      id,
      customer: details.customer.trim(),
      email: details.email.trim(),
      address: details.address.trim(),
      date: daysAgo(0),
      stage: 0,
      lines,
    });
    toast.add({ title: `${id} placed`, type: "success" });
    // The page stays in memory after leaving, so clear it for the next order.
    setStep(0);
    setDetails(EMPTY_CUSTOMER);
    setItems([]);
    router.push("/orders");
  }

  const input = (key: keyof typeof EMPTY_CUSTOMER, label: string, autoComplete: string) => (
    <Field data-invalid={Boolean(errors[key])}>
      <FieldLabel htmlFor={`order-${key}`}>{label}</FieldLabel>
      <Input
        id={`order-${key}`}
        autoComplete={autoComplete}
        value={details[key]}
        onChange={(event) => setDetails({ ...details, [key]: event.target.value })}
        aria-invalid={Boolean(errors[key])}
      />
      <FieldError>{errors[key]}</FieldError>
    </Field>
  );

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <PageHeader title="New order" />
      <Stepper steps={STEPS} current={step} />

      <Card className="gap-5 px-5">
        {step === 0 && (
          <FieldGroup>
            {input("customer", "Customer", "organization")}
            {input("email", "Email", "email")}
            {input("address", "Delivery address", "street-address")}
          </FieldGroup>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-3">
            {items.map((item, index) => {
              const product = products.find((entry) => entry.id === item.productId);
              if (!product) return null;
              return (
                <div key={item.productId} className="flex items-end gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(product.price)} each
                    </p>
                  </div>
                  <Input
                    type="number"
                    min={1}
                    className="w-20"
                    aria-label={`Quantity of ${product.name}`}
                    value={item.quantity || ""}
                    onChange={(event) => {
                      const quantity = Math.max(0, Math.floor(Number(event.target.value)));
                      setItems(
                        items.map((entry, i) => (i === index ? { ...entry, quantity } : entry)),
                      );
                    }}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => setItems(items.filter((_, i) => i !== index))}
                  >
                    <Trash2Icon />
                  </Button>
                </div>
              );
            })}
            {unused.length > 0 && (
              <SelectMenu
                label="Add a product"
                value=""
                onChange={(productId) => setItems([...items, { productId, quantity: 1 }])}
                options={[
                  { value: "", label: "Add a product…" },
                  ...unused.map((product) => ({
                    value: product.id,
                    label: `${product.name} (${formatCurrency(product.price)})`,
                  })),
                ]}
                className="w-full"
              />
            )}
            {errors.items && <FieldError>{errors.items}</FieldError>}
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4 text-sm">
            <div>
              <h2 className="font-semibold">{details.customer}</h2>
              <p className="text-muted-foreground">
                {details.email} · {details.address}
              </p>
            </div>
            <ul className="divide-y rounded-lg border">
              {lines.map((line) => (
                <li key={line.name} className="flex justify-between gap-3 p-3">
                  <span>
                    {line.quantity} × {line.name}
                  </span>
                  <span className="tabular-nums">{formatCurrency(line.quantity * line.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <p className="text-sm font-bold tabular-nums">
            {lines.length > 0 && `Total ${formatCurrency(orderTotal(lines))}`}
          </p>
          <div className="ml-auto flex gap-2">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                <ArrowLeftIcon data-icon="inline-start" />
                Back
              </Button>
            )}
            {step < 2 ? (
              <Button onClick={next}>
                Continue
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            ) : (
              <Button variant="success" onClick={place}>
                <PlusIcon data-icon="inline-start" />
                Place order
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
