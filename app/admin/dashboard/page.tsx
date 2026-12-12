
import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function DashboardLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F1F7F5]">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#D1E9E1] border-t-[#087F73]" />
        <p className="mt-4 text-sm font-medium text-[#087F73]">
          Loading ARHAM Admin Dashboard...
        </p>
      </div>
    </main>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <AdminDashboardContent />
    </Suspense>
  );
}

async function AdminDashboardContent() {
  // Tell Next.js that authentication and session data
  // must be evaluated at request time.
  await connection();

  const supabase = await createClient();

  // Verify the current user's authentication token.
  const { data, error } = await supabase.auth.getClaims();

  const userId = data?.claims?.sub;

  if (error || typeof userId !== "string") {
    redirect("/admin/login");
  }

  // Verify that the authenticated user is an administrator.
  const { data: roleRecord, error: roleError } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();

  if (roleError || roleRecord?.role !== "admin") {
    redirect("/admin/login");
  }

  // Fetch administrator profile.
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", userId)
    .maybeSingle();

  return (
    <main className="min-h-screen bg-[#F1F7F5]">

      {/* HEADER */}

      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <div>
            <h1 className="text-xl font-bold text-[#123D40]">
              ARHAM
            </h1>

            <p className="text-xs tracking-widest text-slate-500">
              ADMINISTRATION PORTAL
            </p>
          </div>

          <span className="rounded-full bg-[#E5F3EF] px-4 py-2 text-xs font-semibold text-[#087F73]">
            Administrator
          </span>

        </div>
      </header>

      {/* DASHBOARD CONTENT */}

      <section className="mx-auto max-w-7xl px-6 py-12">

        <p className="text-sm font-semibold text-[#087F73]">
          ADMIN DASHBOARD
        </p>

        <h2 className="mt-3 text-3xl font-bold text-[#173A40]">
          Welcome, {profile?.full_name || "Administrator"}
        </h2>

        <p className="mt-3 text-slate-600">
          Manage ARHAM Medical Centre's appointments,
          patients and administrative activities.
        </p>

        {/* DASHBOARD CARDS */}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            "Appointments",
            "Patients",
            "Patient Reports",
            "Enquiries",
          ].map((item) => (

            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-semibold text-[#173A40]">
                {item}
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                Dashboard section coming soon.
              </p>
            </div>

          ))}

        </div>

      </section>

    </main>
  );
}
