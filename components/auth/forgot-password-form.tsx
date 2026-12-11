
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordForm() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const { error } =
        await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
        });

      if (error) throw error;

      setMessage(
        "If an account exists for this email, you'll receive a password reset link shortly. Please check your inbox."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send the reset email. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] border border-[#E9DED5] bg-[#FFFDF9] p-7 shadow-xl shadow-[#533745]/5 sm:p-10">
        <Link href="/" className="flex justify-center gap-2">
          <span className="text-3xl text-[#AB4E68]">✿</span>
          <span className="text-xl font-semibold tracking-[0.12em] text-[#533745]">
            KIBOVIE
          </span>
        </Link>

        <div className="mt-10 text-center">
          <p className="text-xs tracking-[0.25em] text-[#9D9171]">
            A LITTLE RESET
          </p>

          <h1 className="mt-4 font-serif text-4xl text-[#533745]">
            Forgot your password?
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#76656A]">
            It happens. Enter your email and we will send you
            a link to create a new password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-9 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#533745]"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E9DED5] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#AB4E68]"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="rounded-xl bg-[#F2EAE3] p-4 text-sm leading-6 text-[#533745]">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#AB4E68] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#914158] disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send reset link ↗"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#76656A]">
          Remembered your password?{" "}
          <Link href="/login" className="font-semibold text-[#AB4E68] hover:underline">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
