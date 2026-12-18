"use client";

import { AtSignIcon } from "lucide-react";
import { useState } from "react";
import { type DateRange, DateRangeFilter } from "@/components/data/date-range-filter";
import { FileUpload, type UploadedFile } from "@/components/data/file-upload";
import { SearchField } from "@/components/data/search-field";
import { SelectMenu } from "@/components/data/select-menu";
import { TagInput } from "@/components/data/tag-input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Demo, Section } from "./demo";

const CITIES = ["Amsterdam", "Berlin", "Lisbon", "London", "Madrid", "Nairobi", "Osaka", "Toronto"];

export function Forms() {
  const [search, setSearch] = useState("");
  const [plan, setPlan] = useState("team");
  const [tags, setTags] = useState(["urgent", "export"]);
  const [range, setRange] = useState<DateRange>({ from: "", to: "" });
  const [files, setFiles] = useState<UploadedFile[]>([]);

  return (
    <Section id="forms" title="Forms">
      <Demo title="Text fields" className="block">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="kit-name">Name</FieldLabel>
            <Input id="kit-name" placeholder="Ada Lovelace" />
            <FieldDescription>Shown to your team.</FieldDescription>
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="kit-email">Email</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <AtSignIcon />
              </InputGroupAddon>
              <InputGroupInput id="kit-email" defaultValue="ada@" aria-invalid />
            </InputGroup>
            <FieldError>Enter a valid email address.</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="kit-note">Note</FieldLabel>
            <Textarea id="kit-note" placeholder="Grows as you type" />
          </Field>
        </FieldGroup>
      </Demo>

      <Demo title="Choosing" className="block">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="kit-plan">Select</FieldLabel>
            <SelectMenu
              id="kit-plan"
              value={plan}
              onChange={setPlan}
              options={[
                { value: "solo", label: "Solo" },
                { value: "team", label: "Team" },
                { value: "business", label: "Business" },
              ]}
              className="w-full"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="kit-city">Combobox</FieldLabel>
            <Combobox items={CITIES}>
              <ComboboxInput id="kit-city" placeholder="Type to find a city" className="w-full" />
              <ComboboxContent>
                <ComboboxEmpty>No city found.</ComboboxEmpty>
                <ComboboxList>
                  {(city: string) => (
                    <ComboboxItem key={city} value={city}>
                      {city}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
          <RadioGroup aria-label="Billing" defaultValue="monthly">
            {["monthly", "yearly"].map((value) => (
              <Field key={value} orientation="horizontal">
                <RadioGroupItem id={`kit-${value}`} value={value} />
                <FieldLabel htmlFor={`kit-${value}`} className="font-normal capitalize">
                  Billed {value}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
          <Field orientation="horizontal">
            <Checkbox id="kit-terms" defaultChecked />
            <FieldLabel htmlFor="kit-terms" className="font-normal">
              Send me a copy
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="kit-alerts" defaultChecked />
            <FieldLabel htmlFor="kit-alerts" className="font-normal">
              Email alerts
            </FieldLabel>
          </Field>
        </FieldGroup>
      </Demo>

      <Demo title="Search, tags and dates" className="flex-col items-stretch">
        <SearchField value={search} onChange={setSearch} placeholder="Search anything" />
        <TagInput value={tags} onChange={setTags} label="Tags" placeholder="Add a tag" />
        <DateRangeFilter value={range} onChange={setRange} />
      </Demo>

      <Demo title="File upload" className="block">
        <FileUpload files={files} onChange={setFiles} hint="Nothing leaves your browser" />
      </Demo>
    </Section>
  );
}
