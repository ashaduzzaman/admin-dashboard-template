"use client";

import { PackageSearchIcon, PencilIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { PageHeader } from "@/components/data/page-header";
import { ProductArt } from "@/components/data/product-art";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { orderStore } from "@/data/orders";
import { productStore } from "@/data/products";
import { useStore } from "@/hooks/use-store";
import { stockStatus } from "@/lib/commerce";
import { formatCurrency, formatDate } from "@/lib/format";
import { ProductDialog } from "../product-dialog";

export function ProductDetail({ id }: { id: string }) {
  const products = useStore(productStore);
  const orders = useStore(orderStore);
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const product = products.find((entry) => entry.id === id);

  if (!product) {
    return (
      <Card>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PackageSearchIcon />
            </EmptyMedia>
            <EmptyTitle>Product not found</EmptyTitle>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" nativeButton={false} render={<Link href="/products" />}>
              Back to products
            </Button>
          </EmptyContent>
        </Empty>
      </Card>
    );
  }

  const stock = stockStatus(product.stock);
  const sales = orders.filter((order) => order.lines.some((line) => line.name === product.name));
  const facts = [
    ["Price", formatCurrency(product.price)],
    ["In stock", String(product.stock)],
    ["Category", product.category],
    ["Code", product.sku],
    ["Last updated", formatDate(product.updated)],
  ];

  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/products" />}>Products</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <PageHeader
        title={product.name}
        actions={
          <>
            <Button variant="outline" onClick={() => setEditing(true)}>
              <PencilIcon data-icon="inline-start" />
              Edit
            </Button>
            <Button variant="soft-destructive" onClick={() => setDeleting(true)}>
              <Trash2Icon data-icon="inline-start" />
              Delete
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[2fr_3fr]">
        <Card className="overflow-hidden py-0">
          <ProductArt category={product.category} className="aspect-square w-full" />
        </Card>

        <Card className="gap-4 px-5">
          <Tabs defaultValue="overview" className="gap-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="orders">Orders ({sales.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={stock.variant}>{stock.label}</Badge>
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{product.description}</p>
              <dl className="divide-y">
                {facts.map(([term, value]) => (
                  <div key={term} className="flex justify-between gap-4 py-2 text-sm">
                    <dt className="text-muted-foreground">{term}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </TabsContent>
            <TabsContent value="orders">
              {sales.length === 0 ? (
                <p className="text-sm text-muted-foreground">No orders include this product yet.</p>
              ) : (
                <ul className="divide-y">
                  {sales.map((order) => (
                    <li key={order.id} className="flex justify-between gap-4 py-2 text-sm">
                      <span className="font-medium">
                        {order.id} · {order.customer}
                      </span>
                      <span className="text-muted-foreground">{formatDate(order.date)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      {editing && <ProductDialog product={product} onClose={() => setEditing(false)} />}
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title={`Delete ${product.name}?`}
        description="It will disappear from the catalogue. This cannot be undone."
        confirmLabel="Delete product"
        tone="destructive"
        onConfirm={() => {
          productStore.remove(product.id);
          toast.add({ title: `${product.name} deleted`, type: "success" });
          router.push("/products");
        }}
      />
    </>
  );
}
