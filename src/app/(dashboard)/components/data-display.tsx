"use client";

import { ShoppingCartIcon, UsersIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PaginationBar } from "@/components/data/pagination-bar";
import { Stepper } from "@/components/data/stepper";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Demo, Section } from "./demo";

const ROWS = [
  ["Starter", "3", "$0"],
  ["Team", "20", "$49"],
  ["Business", "Unlimited", "$199"],
];

export function DataDisplay() {
  const [page, setPage] = useState(1);
  const [broken, setBroken] = useState(false);
  // Thrown while rendering, so that the error page takes over.
  if (broken) throw new Error("Thrown on purpose from the component page.");

  return (
    <Section id="data" title="Data and navigation">
      <Demo title="Figures" wide className="grid gap-3 sm:grid-cols-2">
        <StatCard
          label="Orders"
          value={128}
          icon={ShoppingCartIcon}
          change={{ percent: 12, good: true }}
          note="against last month"
        />
        <StatCard label="New members" value={9} icon={UsersIcon} tone="success" />
      </Demo>
      <Demo title="Table" className="block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Plan</TableHead>
              <TableHead>Seats</TableHead>
              <TableHead className="text-right">Per month</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map(([plan, seats, price]) => (
              <TableRow key={plan}>
                <TableCell className="font-medium">{plan}</TableCell>
                <TableCell>{seats}</TableCell>
                <TableCell className="text-right tabular-nums">{price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Demo>
      <Demo title="Tabs and accordion" className="flex-col items-stretch">
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one" className="px-4">
              Overview
            </TabsTrigger>
            <TabsTrigger value="two" className="px-4">
              History
            </TabsTrigger>
          </TabsList>
          <TabsContent value="one">The first panel.</TabsContent>
          <TabsContent value="two">The second panel.</TabsContent>
        </Tabs>
        <Accordion>
          {["How do I change the logo?", "Where does the data come from?"].map((question, i) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>
                {i === 0
                  ? "Edit the mark in components/layout/logo.tsx."
                  : "From the files in src/data. Replace them with your own."}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Demo>
      <Demo title="Where you are" wide className="flex-col items-stretch">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/products" />}>Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Desk lamp</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Stepper steps={["Details", "Items", "Review", "Done"]} current={2} />
        <PaginationBar page={page} pageSize={10} total={47} onPageChange={setPage} />
      </Demo>
      <Demo title="People">
        <Avatar size="sm">
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>CD</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>EF</AvatarFallback>
        </Avatar>
        <AvatarGroup>
          {["GH", "IJ", "KL"].map((name) => (
            <Avatar key={name}>
              <AvatarFallback>{name}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
      </Demo>
      <Demo title="Fallback pages">
        <Button variant="outline" nativeButton={false} render={<Link href="/no-such-page" />}>
          Page not found
        </Button>
        <Button variant="outline" onClick={() => setBroken(true)}>
          Error page
        </Button>
      </Demo>
    </Section>
  );
}
