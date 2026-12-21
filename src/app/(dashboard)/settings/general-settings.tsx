"use client";

import { type FormEvent, useState } from "react";
import { SelectMenu } from "@/components/data/select-menu";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/toast";
import { site } from "@/config/site";

const TIME_ZONES = [
  { value: "UTC", label: "UTC" },
  { value: "America/New_York", label: "New York" },
  { value: "Europe/London", label: "London" },
  { value: "Asia/Dhaka", label: "Dhaka" },
  { value: "Asia/Tokyo", label: "Tokyo" },
];

const DATE_STYLES = [
  { value: "medium", label: "Dec 18, 2026" },
  { value: "iso", label: "2026-12-18" },
  { value: "day-first", label: "18/12/2026" },
];

export function GeneralSettings() {
  const [name, setName] = useState(site.name);
  const [zone, setZone] = useState("UTC");

  function save(event: FormEvent) {
    event.preventDefault();
    toast.add({ title: "Settings saved", type: "success" });
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Workspace</CardTitle>
        <CardDescription>These apply to everyone.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={save} className="flex flex-col gap-5">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="workspace-name">Workspace name</FieldLabel>
              <Input
                id="workspace-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="time-zone">Time zone</FieldLabel>
              <SelectMenu
                id="time-zone"
                value={zone}
                onChange={setZone}
                options={TIME_ZONES}
                className="w-full"
              />
              <FieldDescription>Used for reports and reminders.</FieldDescription>
            </Field>
            <FieldSet>
              <FieldLegend variant="label">Date format</FieldLegend>
              <RadioGroup aria-label="Date format" defaultValue="medium">
                {DATE_STYLES.map((style) => (
                  <Field key={style.value} orientation="horizontal">
                    <RadioGroupItem id={`date-${style.value}`} value={style.value} />
                    <FieldLabel htmlFor={`date-${style.value}`} className="font-normal">
                      {style.label}
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
            </FieldSet>
          </FieldGroup>
          <Button type="submit" className="self-end">
            Save changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
