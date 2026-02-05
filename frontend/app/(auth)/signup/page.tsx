"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/app/lib/api";
import { setToken } from "@/app/lib/auth";

function validatePassword(p: string) {
  if (p.length < 8) return "Min 8 characters";
  if (!/[A-Z]/.test(p)) return "Need 1 uppercase letter";
  if (!/[0-9]/.test(p)) return "Need 1 number";
  return "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");

  const passwordHint = useMemo(() => validatePassword(password), [password]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setSuccess("");

    if (!name.trim()) return setErr("Name is required.");
    if (!isValidEmail(email)) return setErr("Please enter a valid email.");
    const pErr = validatePassword(password);
    if (pErr) return setErr(pErr);

    setLoading(true);
    try {
      const res = await api<{ token: string }>("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });
      setToken(res.token);
      setSuccess("Account created! Redirecting…");
      router.push("/dashboard");
    } catch (e: any) {
      setErr(e?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-2 lg:items-center">
        {/* Left: Branding */}
        <section className="hidden lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs text-gray-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Secure signup • JWT Auth • Tasks Dashboard
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            Create your <span className="text-gray-600">TaskDash</span> account
          </h1>

          <p className="mt-3 max-w-lg text-base leading-relaxed text-gray-600">
            A clean and secure dashboard to manage tasks with search, filters,
            and fast CRUD operations.
          </p>

          <div className="mt-6 grid max-w-lg grid-cols-2 gap-3">
            <InfoCard title="Protected Routes" desc="Dashboard accessible only after login" />
            <InfoCard title="Validation" desc="Client + server error handling" />
            <InfoCard title="Fast CRUD" desc="Create, update, delete tasks instantly" />
            <InfoCard title="Modern UI" desc="Responsive Tailwind layout" />
          </div>
        </section>

        {/* Right: Form */}
        <section className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  Sign up
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Create an account to access your dashboard.
                </p>
              </div>

              <span className="rounded-full border bg-gray-50 px-3 py-1 text-xs text-gray-700">
                v1
              </span>
            </div>

            {(err || success) && (
              <div
                className={`mt-4 rounded-xl border p-3 text-sm ${
                  err
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-green-200 bg-green-50 text-green-700"
                }`}
              >
                {err || success}
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <Field label="Full name">
                <input
                  className="mt-1 w-full rounded-xl border bg-white p-2.5 text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  placeholder="e.g. Shankar Suthar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </Field>

              <Field label="Email">
                <input
                  className="mt-1 w-full rounded-xl border bg-white p-2.5 text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  inputMode="email"
                />
              </Field>

              <Field label="Password">
                <input
                  type="password"
                  className="mt-1 w-full rounded-xl border bg-white p-2.5 text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPass(e.target.value)}
                  autoComplete="new-password"
                />
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-xs text-gray-500">
                    8+ chars • 1 uppercase • 1 number
                  </p>
                  {password.length > 0 && (
                    <p
                      className={`text-xs ${
                        passwordHint ? "text-amber-600" : "text-green-600"
                      }`}
                    >
                      {passwordHint ? passwordHint : "Looks good"}
                    </p>
                  )}
                </div>
              </Field>

              <button
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-xl bg-black py-2.5 text-sm font-medium text-white shadow disabled:opacity-60"
              >
                <span className="relative z-10">
                  {loading ? "Creating..." : "Create account"}
                </span>
                <span className="absolute inset-0 translate-y-full bg-white/10 transition group-hover:translate-y-0" />
              </button>

              <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="font-medium text-gray-900 underline underline-offset-4">
                  Login
                </Link>
              </p>

              <p className="text-center text-xs text-gray-500">
                By signing up, you agree to our{" "}
                <span className="text-gray-700">terms</span> &{" "}
                <span className="text-gray-700">privacy policy</span>.
              </p>
            </form>
          </div>

          {/* Mobile-only mini header */}
          <div className="mt-6 rounded-2xl border bg-white p-4 text-sm text-gray-600 shadow-sm lg:hidden">
            <p className="font-medium text-gray-900">What you get</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Secure JWT authentication</li>
              <li>Clean dashboard + CRUD tasks</li>
              <li>Search + filters</li>
              <li>Client + server validations</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-900">{label}</label>
      {children}
    </div>
  );
}

function InfoCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-gray-900">{title}</p>
      <p className="mt-1 text-xs text-gray-600">{desc}</p>
    </div>
  );
}
