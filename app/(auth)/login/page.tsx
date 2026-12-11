import type { Metadata } from "next";
import AuthForm from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Welcome back to your KIBOVIE life design space.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
