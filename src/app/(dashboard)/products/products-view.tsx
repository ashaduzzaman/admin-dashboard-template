"use client";

import { LayoutGridIcon, ListIcon, PackageSearchIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { type Column, DataTable } from "@/components/data/data-table";
import { PageHeader } from "@/components/data/page-header";
import { PaginationBar } from "@/components/data/pagination-bar";
import { ProductArt } from "@/components/data/product-art";
import { SearchField } from "@/components/data/search-field";
import { SelectMenu } from "@/components/data/select-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CATEGORIES, type Product, productStore } from "@/data/products";
import { useStore } from "@/hooks/use-store";
import { stockStatus } from "@/lib/commerce";
import { formatCurrency } from "@/lib/format";
import { nextSort, paginate, sortRows, type SortState } from "@/lib/table";
import { ProductDialog } from "./product-dialog";

const PAGE_SIZE = 8;

const SORTS = [
  { value: "name:asc", label: "Name, A to Z" },
  { value: "price:asc", label: "Price, low to high" },
  { value: "price:desc", label: "Price, high to low" },
  { value: "stock:asc", label: "Lowest stock first" },
];

function toSort(value: string): SortState {
  const [key, order] = value.split(":") as [string, SortState["order"]];
  return { key, order };
}

function StockBadge({ stock }: { stock: number }) {
  const status = stockStatus(stock);
  return <Badge variant={status.variant}>{status.label}</Badge>;
}

const columns: Column<Product>[] = [
  {
    key: "name",
    header: "Product",
    sortable: true,
    mobileTitle: true,
    cell: (product) => (
      <div className="flex items-center gap-3">
        <ProductArt category={product.category} className="size-10 shrink-0 rounded-lg" />
        <div className="min-w-0">
          <Link href={`/products/${product.id}`} className="truncate font-medium hover:underline">
            {product.name}
          </Link>
          <p className="text-xs text-muted-foreground">{product.sku}</p>
        </div>
      </div>
    ),
  },
  { key: "category", header: "Category", sortable: true },
  {
    key: "price",
    header: "Price",
    sortable: true,
    cell: (product) => formatCurrency(product.price),
  },
  {
    key: "stock",
    header: "Stock",
    sortable: true,
    cell: (product) => (
      <span className="inline-flex items-center gap-2">
        <span className="tabular-nums">{product.stock}</span>
        <StockBadge stock={product.stock} />
      </span>
    ),
  },
];

export function ProductsView() {
  const products = useStore(productStore);
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortState>({ key: "name", order: "asc" });
  const [layout, setLayout] = useState("grid");
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);

  const query = search.trim().toLowerCase();
  const found = products.filter(
    (product) =>
      (category === "all" || product.category === category) &&
      (!query ||
        `${product.name} ${product.sku} ${product.tags.join(" ")}`.toLowerCase().includes(query)),
  );
  const current = paginate(sortRows(found, sort), page, PAGE_SIZE);
  const sortValue = `${sort.key}:${sort.order}`;

  const filter = (apply: () => void) => {
    apply();
    setPage(1);
  };

  return (
    <>
      <PageHeader
        title="Products"
        description="Your catalogue and what is in stock"
        actions={
          <Button onClick={() => setAdding(true)}>
            <PlusIcon data-icon="inline-start" />
            Add product
          </Button>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchField
          value={search}
          onChange={(value) => filter(() => setSearch(value))}
          placeholder="Search name, code or tag"
        />
        <div className="flex flex-wrap items-center gap-3 lg:ml-auto">
          <SelectMenu
            label="Filter by category"
            value={category}
            onChange={(value) => filter(() => setCategory(value))}
            options={[
              { value: "all", label: "All categories" },
              ...CATEGORIES.map((entry) => ({ value: entry, label: entry })),
            ]}
            className="w-44"
          />
          <SelectMenu
            label="Sort by"
            value={SORTS.some((entry) => entry.value === sortValue) ? sortValue : SORTS[0]!.value}
            onChange={(value) => filter(() => setSort(toSort(value)))}
            options={SORTS}
            className="w-48"
          />
          <ToggleGroup
            aria-label="Layout"
            variant="outline"
            value={[layout]}
            onValueChange={(value) => value[0] && setLayout(value[0])}
          >
            <ToggleGroupItem value="grid" aria-label="Grid">
              <LayoutGridIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="List">
              <ListIcon />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      {found.length === 0 ? (
        <Card>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <PackageSearchIcon />
              </EmptyMedia>
              <EmptyTitle>No products match</EmptyTitle>
              <EmptyDescription>Try another search or category.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Card>
      ) : layout === "grid" ? (
        <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {current.rows.map((product) => (
            <li key={product.id}>
              <Card className="relative h-full gap-0 overflow-hidden py-0 transition-colors focus-within:border-primary-text hover:border-primary-text">
                <ProductArt category={product.category} className="aspect-4/3 w-full" />
                <div className="flex flex-1 flex-col gap-2 p-3">
                  <h2 className="font-semibold">
                    {/* The link covers the whole card. */}
                    <Link href={`/products/${product.id}`} className="after:absolute after:inset-0">
                      {product.name}
                    </Link>
                  </h2>
                  <p className="text-xs text-muted-foreground">{product.sku}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold tabular-nums">{formatCurrency(product.price)}</span>
                    <StockBadge stock={product.stock} />
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <DataTable
          caption="Products"
          columns={columns}
          rows={current.rows}
          getRowId={(product) => product.id}
          sort={sort}
          onSort={(key) => setSort((previous) => nextSort(previous, key))}
          onRowClick={(product) => router.push(`/products/${product.id}`)}
        />
      )}

      <PaginationBar
        page={current.page}
        pageSize={PAGE_SIZE}
        total={found.length}
        onPageChange={setPage}
      />

      {adding && <ProductDialog product={null} onClose={() => setAdding(false)} />}
    </>
  );
}
