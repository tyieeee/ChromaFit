"use client";
import * as React from "react";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight, Mail, Apple } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";

export default function SignUpPage() {
  const [showPw, setShowPw] = React.useState(false);
  const [form, setForm] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [emailErr, setEmailErr] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const validateEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(form.email)) {
      setEmailErr("Enter a valid email");
      return;
    }
    setEmailErr(null);
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 1200);
  };

  return (
    <AuthShell
      visualTitle="Build outfits from a palette you love."
      visualSubtitle="Join ChromaFit"
    >
      <div className="space-y-1">
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-400">
          Create an account
        </span>
        <h1 className="font-sans text-3xl font-extrabold tracking-tight sm:text-4xl">
          Sign up
        </h1>
        <p className="text-sm text-ink-500">
          Enter your details to start matching outfits to your palette.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-7 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name">
            <input
              type="text"
              required
              value={form.firstName}
              onChange={update("firstName")}
              placeholder="Felix"
              className={inputCls}
            />
          </Field>
          <Field label="Last name">
            <input
              type="text"
              required
              value={form.lastName}
              onChange={update("lastName")}
              placeholder="Brown"
              className={inputCls}
            />
          </Field>
        </div>

        <Field label="Email" error={emailErr}>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="email"
              required
              value={form.email}
              onChange={update("email")}
              placeholder="felix@chromafit.com"
              className={`${inputCls} pl-9 ${
                emailErr ? "border-rose-400 focus:border-rose-500" : ""
              }`}
            />
          </div>
        </Field>

        <Field label="Password" hint="Must be at least 8 characters">
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              required
              minLength={8}
              value={form.password}
              onChange={update("password")}
              placeholder="••••••••"
              className={`${inputCls} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-400 hover:bg-ink-100 hover:text-ink-700"
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>

        <label className="flex items-start gap-2 text-xs text-ink-500">
          <input
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 rounded border-ink-300 text-ink-900 focus:ring-ink-300"
          />
          <span>
            I agree to ChromaFit&apos;s{" "}
            <Link href="#" className="font-semibold text-ink-900 underline-offset-2 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="#" className="font-semibold text-ink-900 underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-ink-700 disabled:opacity-60"
        >
          {submitting ? "Creating…" : "Create account"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        <Divider>or sign up with</Divider>

        <div className="grid grid-cols-2 gap-3">
          <SocialButton label="Google" />
          <SocialButton label="Apple" icon={<Apple className="h-4 w-4" />} />
        </div>

        <p className="pt-2 text-center text-sm text-ink-500">
          Already have an account?{" "}
          <Link
            href="/signin"
            className="font-semibold text-ink-900 underline-offset-2 hover:underline"
          >
            Log in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

// ---------------------------------------------------------------------------
// Local helpers (kept inline so both pages stay self-contained and editable).
// ---------------------------------------------------------------------------

const inputCls =
  "h-11 w-full rounded-xl border border-ink-200 bg-ink-50 px-3 text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-colors focus:border-ink-900 focus:bg-white";

function Field({
  label,
  children,
  error,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  error?: string | null;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-500">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-rose-500">{error}</p>
      ) : hint ? (
        <p className="text-xs text-ink-400">{hint}</p>
      ) : null}
    </div>
  );
}

function Divider({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink-400">
      <span className="h-px flex-1 bg-ink-200" />
      <span>{children}</span>
      <span className="h-px flex-1 bg-ink-200" />
    </div>
  );
}

function SocialButton({ label, icon }: { label: string; icon?: React.ReactNode }) {
  return (
    <button
      type="button"
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ink-200 bg-white text-sm font-medium text-ink-700 transition-colors hover:bg-ink-50"
    >
      {icon ?? <GoogleGlyph />}
      <span>{label}</span>
    </button>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.05H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.95l3.66-2.85Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.85C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}
