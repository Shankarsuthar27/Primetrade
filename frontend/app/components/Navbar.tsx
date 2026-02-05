"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearToken, getToken } from "../lib/auth";

export default function Navbar() {
  const router = useRouter();
  const loggedIn = typeof window !== "undefined" && !!getToken();

  return (
    <div className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" className="font-bold text-black text-2xl ">TaskDash</Link>
        <div className="flex gap-3">
          {loggedIn ? (
            <>
              <Link className="rounded bg-slate-700 px-3 py-2 text-sm text-white " href="/dashboard">Dashboard</Link>
              <button
                className="rounded bg-black px-3 py-2 text-sm text-white"
                onClick={() => { clearToken(); router.push("/login"); }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="rounded bg-slate-700 px-3 py-2 text-sm text-white" href="/login">Login</Link>
              <Link className="rounded bg-black px-3 py-2 text-sm text-white" href="/signup">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
