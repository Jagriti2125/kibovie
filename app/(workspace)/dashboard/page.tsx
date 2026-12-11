
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function DashboardPage() {
  const supabase = await createClient();

 const { data, error } = await supabase.auth.getClaims();

if (error || !data?.claims) {
  redirect("/login");
}

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-6">
      <section className="text-center">
        <p className="text-4xl text-[#AB4E68]">✿</p>
        <h1 className="mt-5 font-serif text-4xl text-[#533745]">
          Your KIBOVIE space.
        </h1>
        <p className="mt-3 text-[#76656A]">
          Your work in progress. Your life in bloom.
        </p>
      </section>
    </main>
  );
}
