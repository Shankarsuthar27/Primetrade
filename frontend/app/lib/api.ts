import { getToken } from "./auth";

const BASE = process.env.NEXT_PUBLIC_API_BASE!;

export type ApiError = { error?: { code: string; message: string; details?: any } };

export async function api<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.headers || {})
    }
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data?.error?.message || "Request failed";
    throw Object.assign(new Error(msg), { data, status: res.status });
  }
  return data;
}
