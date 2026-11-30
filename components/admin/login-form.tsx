"use client";

import { useFormAction } from "@/lib/use-form-action";
import { Loader2, LogIn } from "lucide-react";
import { loginAction } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, onSubmit, pending] = useFormAction(loginAction, null);
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="field-label">Email</span>
        <input name="email" type="email" required autoComplete="username" className="field" />
      </label>
      <label className="block">
        <span className="field-label">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className="field" />
      </label>
      {state?.error && <p role="alert" className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-red w-full">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} Sign in
      </button>
    </form>
  );
}
