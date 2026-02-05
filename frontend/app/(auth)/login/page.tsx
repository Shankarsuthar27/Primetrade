"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/app/lib/api";
import { setToken } from "@/app/lib/auth";

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");

  const emailLooksValid = useMemo(() => (email ? isEmail(email) : true), [email]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setSuccess("");

    if (!isEmail(email)) return setErr("Please enter a valid email.");
    if (!password) return setErr("Password is required.");

    setLoading(true);
    try {
      const res = await api<{ token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setToken(res.token);
      setSuccess("Logged in! Redirecting…");
      router.push("/dashboard");
    } catch (e: any) {
      setErr(e?.message || "Login failed");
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
            Secure login • JWT • Protected dashboard
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-black">
            Welcome back to <span className="text-gray-600">TaskDash</span>
          </h1>

          <p className="mt-3 max-w-lg text-base leading-relaxed text-gray-600">
            Access your tasks, filters, and progress tracking in a clean, modern dashboard.
          </p>

          <div className="mt-6 grid max-w-lg grid-cols-2 gap-3">
            <InfoCard title="Protected Routes" desc="Dashboard only after login" />
            <InfoCard title="Fast UX" desc="Loading + error states included" />
            <InfoCard title="Search & Filters" desc="Find tasks instantly" />
            <InfoCard title="Secure Auth" desc="JWT + hashed passwords" />
          </div>
        </section>

        {/* Right: Form */}
        <section className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Login</h2>
                <p className="mt-1 text-sm text-gray-600">Access your dashboard.</p>
              </div>
              <span className="rounded-full border bg-gray-50 px-3 py-1 text-xs text-gray-700">v1</span>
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
              <div>
                <label className="text-sm font-medium text-gray-900">Email</label>
                <input
                  className={`mt-1 w-full rounded-xl border bg-white p-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100 ${
                    emailLooksValid ? "" : "border-red-300 focus:border-red-400 focus:ring-red-100"
                  }`}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  inputMode="email"
                />
                {!emailLooksValid && (
                  <p className="mt-1 text-xs text-red-600">Email format looks incorrect.</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-gray-900">Password</label>
                <input
                  type="password"
                  className="mt-1 w-full rounded-xl border bg-white p-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => setPass(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              <button
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-xl bg-black py-2.5 text-sm font-medium text-white shadow disabled:opacity-60"
              >
                <span className="relative z-10">
                  {loading ? "Logging in..." : "Login"}
                </span>
                <span className="absolute inset-0 translate-y-full bg-white/10 transition group-hover:translate-y-0" />
              </button>

              <div className="flex items-center justify-between text-sm">
                <p className="text-gray-600">
                  New here?{" "}
                  <Link
                    href="/signup"
                    className="font-medium text-gray-900 underline underline-offset-4"
                  >
                    Create account
                  </Link>
                </p>

                <span className="text-xs text-gray-500">JWT Auth</span>
              </div>
            </form>
          </div>

          {/* Mobile-only mini benefits */}
          <div className="mt-6 rounded-2xl border bg-white p-4 text-sm text-gray-600 shadow-sm lg:hidden">
            <p className="font-medium text-gray-900">Quick benefits</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Secure login with JWT</li>
              <li>Professional dashboard UI</li>
              <li>Search + filters</li>
              <li>Loading + error states</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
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
