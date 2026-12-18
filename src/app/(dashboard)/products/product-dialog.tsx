"use client";

import { useState } from "react";
import { type UploadedFile, FileUpload } from "@/components/data/file-upload";
import { FormDialog } from "@/components/data/form-dialog";
import { SelectMenu } from "@/components/data/select-menu";
import { TagInput } from "@/components/data/tag-input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { daysAgo } from "@/data/demo";
import { CATEGORIES, type Category, type Product, productStore } from "@/data/products";
import { nextId } from "@/lib/store";

type Errors = Partial<Record<"name" | "sku" | "price" | "stock", string>>;

/** Adds a product, or edits `product`. Mount it to open it. */
export function ProductDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [name, setName] = useState(product?.name ?? "");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [category, setCategory] = useState<string>(product?.category ?? CATEGORIES[0]);
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [stock, setStock] = useState(product ? String(product.stock) : "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [tags, setTags] = useState(product?.tags ?? []);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [errors, setErrors] = useState<Errors>({});

  function save() {
    const found: Errors = {};
    const code = sku.trim().toUpperCase();
    if (!name.trim()) found.name = "Enter a name.";
    if (!code) found.sku = "Enter a code.";
    else if (productStore.get().some((p) => p.sku === code && p.id !== product?.id))
      found.sku = "Another product has this code.";
    if (price === "" || !(Number(price) >= 0)) found.price = "Enter a price of 0 or more.";
    if (stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0)
      found.stock = "Enter a whole number of 0 or more.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const values = {
      name: name.trim(),
      sku: code,
      category: category as Category,
      price: Number(price),
      stock: Number(stock),
      description: description.trim(),
      tags,
      updated: daysAgo(0),
    };
    if (product) productStore.update(product.id, values);
    else productStore.add({ id: nextId(productStore.get(), "p-"), ...values });
    toast.add({ title: product ? "Changes saved" : `${values.name} added`, type: "success" });
    onClose();
  }

  const text = (
    key: keyof Errors,
    label: string,
    value: string,
    set: (next: string) => void,
    type = "text",
  ) => (
    <Field data-invalid={Boolean(errors[key])}>
      <FieldLabel htmlFor={`product-${key}`}>{label}</FieldLabel>
      <Input
        id={`product-${key}`}
        type={type}
        min={type === "number" ? 0 : undefined}
        step={key === "price" ? "0.01" : undefined}
        value={value}
        onChange={(event) => set(event.target.value)}
        aria-invalid={Boolean(errors[key])}
      />
      <FieldError>{errors[key]}</FieldError>
    </Field>
  );

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title={product ? "Edit product" : "Add product"}
      submitLabel={product ? "Save changes" : "Add product"}
      onSubmit={save}
    >
      {text("name", "Name", name, setName)}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {text("sku", "Product code", sku, setSku)}
        <Field>
          <FieldLabel htmlFor="product-category">Category</FieldLabel>
          <SelectMenu
            id="product-category"
            value={category}
            onChange={setCategory}
            options={CATEGORIES.map((entry) => ({ value: entry, label: entry }))}
            className="w-full"
          />
        </Field>
        {text("price", "Price (USD)", price, setPrice, "number")}
        {text("stock", "In stock", stock, setStock, "number")}
      </div>
      <Field>
        <FieldLabel htmlFor="product-description">Description</FieldLabel>
        <Textarea
          id="product-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="product-tags">Tags</FieldLabel>
        <TagInput id="product-tags" label="Tags" value={tags} onChange={setTags} />
      </Field>
      <FileUpload
        label="Pictures"
        hint="PNG or JPG. Nothing is sent anywhere in this demo."
        accept="image/png,image/jpeg"
        files={files}
        onChange={setFiles}
      />
    </FormDialog>
  );
}
