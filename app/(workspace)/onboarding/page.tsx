
import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2]">
          <p className="text-[#76656A]">Preparing your journey...</p>
        </main>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}

async function OnboardingContent() {
  await connection();

  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-6">
      <section className="w-full max-w-xl rounded-3xl border border-[#E9DED5] bg-[#FFFDF9] p-10 text-center shadow-xl shadow-[#533745]/5">
        <p className="text-4xl text-[#AB4E68]">✿</p>

        <p className="mt-6 text-xs tracking-[0.25em] text-[#9D9171]">
          YOUR JOURNEY BEGINS HERE
        </p>

        <h1 className="mt-5 font-serif text-4xl text-[#533745]">
          Welcome to KIBOVIE.
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#76656A]">
          A life filled with possibility. Lets begin by discovering
          the person you are and the life you wish to create.
        </p>

        <p className="mt-8 font-serif text-sm italic text-[#9D9171]">
          Petite à petit, je deviens ∞
        </p>
      </section>
    </main>
  );
}
