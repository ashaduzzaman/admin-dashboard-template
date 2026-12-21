import type { Metadata } from "next";
import { AuthHeader } from "@/components/auth/auth-header";
import { ChangePasswordForm } from "./change-password-form";

export const metadata: Metadata = { title: "Change password" };

export default function ChangePasswordPage() {
  return (
    <>
      <AuthHeader title="Change your password" description="Choose one you do not use elsewhere" />
      <ChangePasswordForm />
    </>
  );
}
