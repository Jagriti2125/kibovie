import type { Metadata } from "next";
import ForgotPasswordForm from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your KIBOVIE account password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}