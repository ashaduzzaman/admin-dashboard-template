"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { FormDialog } from "@/components/data/form-dialog";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Demo, Section } from "./demo";

const TONES = ["default", "success", "warning", "destructive"] as const;

export function Overlays() {
  const [form, setForm] = useState(false);
  const [tone, setTone] = useState<(typeof TONES)[number] | null>(null);

  return (
    <Section id="overlays" title="Overlays">
      <Demo title="Confirmations">
        {TONES.map((entry) => (
          <Button
            key={entry}
            variant="outline"
            className="capitalize"
            onClick={() => setTone(entry)}
          >
            {entry}
          </Button>
        ))}
      </Demo>
      <Demo title="Dialog, panels and popover">
        <Button variant="outline" onClick={() => setForm(true)}>
          Form dialog
        </Button>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Side panel</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Side panel</SheetTitle>
              <SheetDescription>For details that should not leave the page.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer</DrawerTitle>
              <DrawerDescription>
                Slides up from the bottom and can be swiped away.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Done</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Popover</PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Popover</PopoverTitle>
              <PopoverDescription>A little more about the thing next to it.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </Demo>

      <FormDialog
        open={form}
        onOpenChange={setForm}
        title="New project"
        submitLabel="Create"
        onSubmit={() => setForm(false)}
      >
        <Field>
          <FieldLabel htmlFor="kit-project">Project name</FieldLabel>
          <Input id="kit-project" />
        </Field>
      </FormDialog>
      <ConfirmDialog
        open={tone !== null}
        onOpenChange={(open) => !open && setTone(null)}
        title="Are you sure?"
        description="Say exactly what will happen when they confirm."
        confirmLabel="Confirm"
        tone={tone ?? "default"}
        onConfirm={() => setTone(null)}
      />
    </Section>
  );
}
