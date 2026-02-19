import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Welcome back, {session.user?.name ?? session.user?.email}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">Placeholder</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900">0</p>
        </div>
      </div>
    </div>
  );
}
