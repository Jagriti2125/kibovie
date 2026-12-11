
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordForm() {
  const supabase = createClient();
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Your passwords don't match.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setMessage("Your password has been updated successfully.");

      setTimeout(() => {
        router.push("/login");
        router.refresh();
      }, 1800);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] border border-[#E9DED5] bg-[#FFFDF9] p-7 shadow-xl shadow-[#533745]/5 sm:p-10">
        <div className="text-center">
          <p className="text-3xl text-[#AB4E68]">✿</p>

          <h1 className="mt-6 font-serif text-4xl text-[#533745]">
            A fresh beginning.
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#76656A]">
            Choose a new password for your KIBOVIE account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-9 space-y-5">
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#533745]"
            >
              New password
            </label>

            <input
              id="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#E9DED5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#AB4E68]"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-medium text-[#533745]"
            >
              Confirm new password
            </label>

            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Enter your password again"
              className="w-full rounded-xl border border-[#E9DED5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#AB4E68]"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="rounded-xl bg-[#F2EAE3] p-4 text-sm text-[#533745]">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#AB4E68] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#914158] disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update password ↗"}
          </button>
        </form>
      </section>
    </main>
  );
}
