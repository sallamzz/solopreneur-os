import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-4">Solopreneur OS</h1>
        <p className="text-lg text-gray-600 mb-8">
          Welcome, {user.email}. Your AI-powered business portal is loading.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border rounded-lg p-6 hover:border-gray-400 transition-colors">
            <h2 className="text-xl font-semibold mb-2">Dashboard</h2>
            <p className="text-gray-500">Your business at a glance.</p>
          </div>
          <div className="border rounded-lg p-6 hover:border-gray-400 transition-colors">
            <h2 className="text-xl font-semibold mb-2">AI Assistant</h2>
            <p className="text-gray-500">Powered by Claude Haiku + Sonnet.</p>
          </div>
        </div>
        <div className="mt-8">
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
