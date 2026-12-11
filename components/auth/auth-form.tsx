
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const supabase = createClient();
  const router = useRouter();
  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleEmailAuth(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (isSignup) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
            },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
          },
        });

        if (error) throw error;

        setMessage(
          "Your account has been created! Please check your email to verify your account."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleAuth() {
    setLoading(true);
    setError("");

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
        },
      });

      if (error) throw error;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Google sign-in failed. Please try again."
      );
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] border border-[#E9DED5] bg-[#FFFDF9] p-7 shadow-xl shadow-[#533745]/5 sm:p-10">

        <Link
          href="/"
          className="mb-10 flex items-center justify-center gap-2"
        >
          <span className="text-3xl text-[#AB4E68]">✿</span>
          <span className="text-xl font-semibold tracking-[0.12em] text-[#533745]">
            KIBOVIE
          </span>
        </Link>

        <div className="text-center">
          <p className="text-xs tracking-[0.25em] text-[#9D9171]">
            YOUR LIFE, YOUR POSSIBILITIES
          </p>

          <h1 className="mt-4 font-serif text-4xl text-[#533745]">
            {isSignup ? "Begin your journey." : "Welcome back."}
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#76656A]">
            {isSignup
              ? "Create a space for the life you wish to build."
              : "Your little steps and big possibilities await."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading}
          className="mt-9 flex w-full items-center justify-center gap-3 rounded-full border border-[#E9DED5] px-5 py-3.5 text-sm font-medium text-[#533745] transition hover:bg-[#F2EAE3] disabled:opacity-50"
        >
          <span className="font-bold text-base">G</span>
          Continue with Google
        </button>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E9DED5]" />
          <span className="text-xs text-[#9D9171]">OR CONTINUE WITH EMAIL</span>
          <div className="h-px flex-1 bg-[#E9DED5]" />
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-5">

          {isSignup && (
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[#533745]"
              >
                Your name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="What should we call you?"
                className="w-full rounded-xl border border-[#E9DED5] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#AB4E68]"
              />
            </div>
          )}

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

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#533745]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#E9DED5] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#AB4E68]"
            />
          </div>

          {!isSignup && (
            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[#AB4E68] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {message && (
            <p
              role="status"
              className="rounded-xl bg-[#F2EAE3] p-4 text-sm leading-6 text-[#533745]"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#AB4E68] px-6 py-4 text-sm font-medium text-white shadow-lg shadow-[#AB4E68]/15 transition hover:-translate-y-0.5 hover:bg-[#914158] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : isSignup
                ? "Create my account ↗"
                : "Sign in ↗"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#76656A]">
          {isSignup ? "Already have an account?" : "New to KIBOVIE?"}{" "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="font-semibold text-[#AB4E68] hover:underline"
          >
            {isSignup ? "Sign in" : "Create an account"}
          </Link>
        </p>

        <p className="mt-8 text-center font-serif text-sm italic text-[#9D9171]">
          Petite à petit, je deviens ∞
        </p>
      </section>
    </main>
  );
}
