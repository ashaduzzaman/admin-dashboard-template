import type { Metadata } from "next";
import { AuthHeader } from "@/components/auth/auth-header";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <>
      <AuthHeader title="Create your account" description="It takes less than a minute" />
      <RegisterForm />
    </>
  );
}
