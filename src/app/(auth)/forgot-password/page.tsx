import type { Metadata } from "next";
import { AuthHeader } from "@/components/auth/auth-header";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <AuthHeader title="Forgot your password?" description="We will send you a link to reset it" />
      <ForgotPasswordForm />
    </>
  );
}
