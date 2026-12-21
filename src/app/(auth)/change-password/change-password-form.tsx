"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/components/ui/toast";
import { newPasswordErrors, passwordStrength, STRENGTH_LABELS } from "@/lib/validation";

type Errors = Partial<Record<"current" | "password" | "confirm", string>>;

export function ChangePasswordForm() {
  const router = useRouter();
  const [values, setValues] = useState({ current: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const strength = passwordStrength(values.password);

  const set = (key: keyof typeof values) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  function submit(event: FormEvent) {
    event.preventDefault();
    const found: Errors = newPasswordErrors(values.password, values.confirm);
    if (!values.current) found.current = "Enter your current password.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    toast.add({ title: "Password changed", type: "success" });
    router.push("/");
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <FieldGroup>
        <Field data-invalid={Boolean(errors.current)}>
          <FieldLabel htmlFor="current">Current password</FieldLabel>
          <PasswordInput
            id="current"
            autoComplete="current-password"
            value={values.current}
            onChange={set("current")}
            aria-invalid={Boolean(errors.current)}
          />
          <FieldError>{errors.current}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors.password)}>
          <FieldLabel htmlFor="password">New password</FieldLabel>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            value={values.password}
            onChange={set("password")}
            aria-invalid={Boolean(errors.password)}
          />
          {values.password && (
            <div className="flex items-center gap-3">
              <Progress value={strength * 25} aria-label="Password strength" className="flex-1" />
              <span className="w-16 text-right text-xs text-muted-foreground">
                {STRENGTH_LABELS[strength]}
              </span>
            </div>
          )}
          <FieldError>{errors.password}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors.confirm)}>
          <FieldLabel htmlFor="confirm">Confirm new password</FieldLabel>
          <PasswordInput
            id="confirm"
            autoComplete="new-password"
            value={values.confirm}
            onChange={set("confirm")}
            aria-invalid={Boolean(errors.confirm)}
          />
          <FieldError>{errors.confirm}</FieldError>
        </Field>
      </FieldGroup>

      <Button type="submit" size="lg" className="w-full">
        Change password
      </Button>
      <Link
        href="/"
        className="text-center text-sm font-semibold text-primary-text hover:underline"
      >
        Cancel
      </Link>
    </form>
  );
}
