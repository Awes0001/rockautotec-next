import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ClipboardList, FileText, History, Inbox, LayoutDashboard, LogOut, MessageSquare, Package, Users, UserCog, Car, Star,
} from "lucide-react";
import { getCurrentStaff } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";
import { can, ROLE_LABELS, type Permission } from "@/lib/roles";
import { logoutAction } from "@/app/admin/actions";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s · Elite Enterprizes Admin" },
  robots: { index: false, follow: false },
};

const NAV: { href: string; label: string; icon: typeof Inbox; permission: Permission }[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, permission: "dashboard.view" },
  { href: "/admin/requests", label: "Requests", icon: Inbox, permission: "requests.view" },
  { href: "/admin/quotes", label: "Quotations", icon: FileText, permission: "quotes.view" },
  { href: "/admin/orders", label: "Orders & Payments", icon: Package, permission: "orders.view" },
  { href: "/admin/customers", label: "Customers", icon: Users, permission: "customers.view" },
  { href: "/admin/vehicles", label: "Vehicles", icon: Car, permission: "customers.view" },
  { href: "/admin/sms", label: "SMS Consent", icon: MessageSquare, permission: "sms.record" },
  { href: "/admin/reviews", label: "Reviews", icon: Star, permission: "reviews.moderate" },
  { href: "/admin/staff", label: "Agents", icon: UserCog, permission: "staff.manage" },
  { href: "/admin/audit", label: "Audit Log", icon: History, permission: "audit.view" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isDatabaseConfigured()) redirect("/admin/login");
  const staff = await getCurrentStaff();
  if (!staff) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-zinc-100 lg:grid lg:grid-cols-[230px_1fr]">
      <aside className="bg-ink text-zinc-300 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 lg:block">
          <Link href="/admin" className="font-display text-xl font-extrabold uppercase text-white">
            Elite <span className="text-brand-500">Enterprizes</span> <span className="text-xs text-zinc-500">Admin</span>
          </Link>
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-0.5 lg:overflow-visible">
          {NAV.filter((n) => can(staff.roles, n.permission)).map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex shrink-0 items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-white/10 hover:text-white">
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </nav>
        <div className="hidden border-t border-white/10 px-5 py-4 text-xs lg:block">
          <p className="font-semibold text-white">{staff.fullName}</p>
          <p className="truncate">{staff.email}</p>
          <p className="mt-1 text-zinc-500">{staff.roles.map((r) => ROLE_LABELS[r]).join(", ")}</p>
          <form action={logoutAction} className="mt-3">
            <button type="submit" className="flex items-center gap-2 text-zinc-300 hover:text-white">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </form>
          <Link href="/" className="mt-3 flex items-center gap-2 text-zinc-500 hover:text-white">
            <ClipboardList className="h-4 w-4" /> View website
          </Link>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2 text-xs text-zinc-600 lg:hidden">
          <span>{staff.fullName}</span>
          <form action={logoutAction}><button type="submit" className="font-semibold text-brand-700">Sign out</button></form>
        </div>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
