"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signIn } from "@/lib/session";
import { isEmail, newPasswordErrors } from "@/lib/validation";

type Errors = Partial<Record<"name" | "email" | "password" | "confirm" | "terms", string>>;

export function RegisterForm() {
  const router = useRouter();
  const [values, setValues] = useState({ name: "", email: "", password: "", confirm: "" });
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const set = (key: keyof typeof values) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  function submit(event: FormEvent) {
    event.preventDefault();
    const found: Errors = newPasswordErrors(values.password, values.confirm);
    if (!values.name.trim()) found.name = "Enter your name.";
    if (!isEmail(values.email)) found.email = "Enter a valid email address.";
    if (!accepted) found.terms = "Please accept the terms to continue.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    signIn({ name: values.name.trim(), email: values.email.trim(), role: "Member" });
    router.push("/");
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <FieldGroup>
        <Field data-invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor="name">Full name</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={Boolean(errors.name)}
          />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError>{errors.email}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors.password)}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            value={values.password}
            onChange={set("password")}
            aria-invalid={Boolean(errors.password)}
          />
          <FieldError>{errors.password}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors.confirm)}>
          <FieldLabel htmlFor="confirm">Confirm password</FieldLabel>
          <PasswordInput
            id="confirm"
            autoComplete="new-password"
            value={values.confirm}
            onChange={set("confirm")}
            aria-invalid={Boolean(errors.confirm)}
          />
          <FieldError>{errors.confirm}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors.terms)}>
          <div className="flex items-center gap-2">
            <Checkbox
              id="terms"
              checked={accepted}
              onCheckedChange={(checked) => setAccepted(checked)}
              aria-invalid={Boolean(errors.terms)}
            />
            <FieldLabel htmlFor="terms" className="font-normal">
              I accept the terms of use
            </FieldLabel>
          </div>
          <FieldError>{errors.terms}</FieldError>
        </Field>
      </FieldGroup>

      <Button type="submit" size="lg" className="w-full">
        Create account
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-primary-text hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
