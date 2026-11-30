"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { Check, Copy, Loader2 } from "lucide-react";
import type { ActionState } from "@/app/admin/actions";

type Action = (prev: ActionState, form: FormData) => Promise<ActionState>;

/**
 * Wraps a server action: disables the form while it runs (preventing double
 * submits), and shows the error, success message, or a one-time link it returns.
 */
export default function ActionForm({
  action,
  children,
  submitLabel,
  className = "",
  confirm,
  variant = "red",
  resetOnSuccess = false,
}: {
  action: Action;
  children?: React.ReactNode;
  submitLabel: string;
  className?: string;
  /** Asks for browser confirmation before submitting. */
  confirm?: string;
  variant?: "red" | "dark" | "outline";
  resetOnSuccess?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (resetOnSuccess && state?.ok) formRef.current?.reset();
  }, [state, resetOnSuccess]);
  return (
    <form
      ref={formRef}
      className={className}
      onSubmit={(e) => {
        // Submit manually rather than via the form `action` prop: React resets
        // uncontrolled fields after every form action, which would wipe the
        // user's input when the server returns a validation error.
        e.preventDefault();
        if (pending || (confirm && !window.confirm(confirm))) return;
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
    >
      <fieldset disabled={pending} className="space-y-3">
        {children}
        <button type="submit" className={`btn-${variant} !py-2.5 !text-xs`}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitLabel}
        </button>
      </fieldset>
      {state?.error && (
        <p role="alert" className="mt-3 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">{state.error}</p>
      )}
      {state?.ok && state.message && (
        <p role="status" className="mt-3 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">{state.message}</p>
      )}
      {state?.link && <CopyLink url={state.link} />}
    </form>
  );
}

function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-3 flex items-center gap-2 rounded-md border border-zinc-300 bg-zinc-50 p-2">
      <input readOnly value={url} aria-label="Customer quote link" className="min-w-0 flex-1 bg-transparent font-mono text-xs text-zinc-800 outline-none" onFocus={(e) => e.currentTarget.select()} />
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
        }}
        className="btn-dark !px-3 !py-1.5 !text-xs"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
