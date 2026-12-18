"use client";

import { ArrowLeftIcon, MailCheckIcon } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { isEmail } from "@/lib/validation";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!isEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSentTo(email.trim());
  }

  return (
    <div className="flex flex-col gap-5">
      {sentTo ? (
        <Alert variant="success">
          <MailCheckIcon />
          <AlertTitle>Check your inbox</AlertTitle>
          <AlertDescription>
            If an account exists for {sentTo}, a reset link is on its way. (Demo: nothing is sent.)
          </AlertDescription>
        </Alert>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <Field data-invalid={Boolean(error)}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              className="h-11"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(error)}
            />
            <FieldError>{error}</FieldError>
          </Field>
          <Button type="submit" size="lg" className="w-full">
            Send reset link
          </Button>
        </form>
      )}

      <Link
        href="/login"
        className="flex items-center justify-center gap-1 text-sm font-semibold text-primary-text hover:underline"
      >
        <ArrowLeftIcon className="size-4" aria-hidden="true" />
        Back to sign in
      </Link>
    </div>
  );
}
