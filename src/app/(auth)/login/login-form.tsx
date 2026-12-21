"use client";

import { ArrowRightIcon, CircleAlertIcon, InfoIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { PasswordInput } from "@/components/auth/password-input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { signIn } from "@/lib/session";
import { nameFromEmail } from "@/lib/validation";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("alex.morgan@example.com");
  const [password, setPassword] = useState("demo-password");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Please fill in both fields.");
      return;
    }
    setError("");
    setLoading(true);
    // Stands in for the request a real sign-in would make.
    window.setTimeout(() => {
      signIn({
        name: nameFromEmail(email) || email,
        email: email.trim(),
        role: "Administrator",
      });
      setLoading(false);
      router.push("/");
    }, 500);
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <Alert variant="info">
        <InfoIcon />
        <AlertDescription>Demo: any email and password will sign you in.</AlertDescription>
      </Alert>

      {error && (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Email or username</FieldLabel>
          <Input
            id="email"
            className="h-11"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <Field orientation="horizontal" className="w-auto">
            <Checkbox id="remember" defaultChecked />
            <FieldLabel htmlFor="remember" className="font-normal">
              Keep me signed in
            </FieldLabel>
          </Field>
          <Link href="/forgot-password" className="text-sm text-primary-text hover:underline">
            Forgot password?
          </Link>
        </div>
      </FieldGroup>

      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? (
          <>
            <Spinner data-icon="inline-start" />
            Signing in…
          </>
        ) : (
          <>
            Sign in
            <ArrowRightIcon data-icon="inline-end" />
          </>
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        New here?{" "}
        <Link href="/register" className="font-semibold text-primary-text hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}
