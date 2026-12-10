import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Logo from "@/components/logo";
import LoginForm from "@/components/admin/login-form";
import { isDatabaseConfigured } from "@/lib/server/db";
import { getCurrentStaff } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Staff Sign In", robots: { index: false, follow: false } };

// Reads the session cookie and live configuration on every request.
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const configured = isDatabaseConfigured();
  if (configured && (await getCurrentStaff())) redirect("/admin");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-4">
      <div className="card w-full max-w-sm p-7">
        <Logo />
        <h1 className="mt-6 font-display text-2xl font-bold uppercase text-zinc-900">Staff sign in</h1>
        <p className="mb-5 mt-1 text-sm text-zinc-600">Authorized Elite Enterprizes staff only. Activity is logged.</p>
        {configured ? (
          <LoginForm />
        ) : (
          <p role="alert" className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            The staff dashboard isn&apos;t available yet: the database connection (DATABASE_URL) has not been configured
            for this deployment.
          </p>
        )}
      </div>
    </div>
  );
}
