import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = { title: "Access Denied", robots: { index: false, follow: false } };

export default function DeniedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-4">
      <div className="card max-w-md p-8 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-brand-600" />
        <h1 className="mt-4 font-display text-2xl font-bold uppercase text-zinc-900">Access denied</h1>
        <p className="mt-2 text-sm text-zinc-600">Your role doesn&apos;t include access to that page. Ask an Owner if you need it.</p>
        <Link href="/admin" className="btn-dark mt-6">Back to dashboard</Link>
      </div>
    </div>
  );
}
