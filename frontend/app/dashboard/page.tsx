"use client";

import { useEffect, useMemo, useState } from "react";
import Protected from "../components/Protected";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { api } from "../lib/api";

type Task = {
  _id: string;
  title: string;
  status: "todo" | "doing" | "done";
  priority: "low" | "medium" | "high";
  createdAt?: string;
};

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [items, setItems] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // search + filter UI state
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const me = await api<{ user: any }>("/me");
      setProfile(me.user);

      const qs = new URLSearchParams();
      if (q) qs.set("q", q);
      if (status) qs.set("status", status);
      if (priority) qs.set("priority", priority);

      const list = await api<{ items: Task[] }>(`/tasks?${qs.toString()}`);
      setItems(list.items);
    } catch (e: any) {
      setErr(e?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
   
  }, []);

  useEffect(() => {
    const t = setTimeout(() => load(), 300);
    return () => clearTimeout(t);
  }, [q, status, priority]);

  const stats = useMemo(() => {
    const total = items.length;
    const todo = items.filter((t) => t.status === "todo").length;
    const doing = items.filter((t) => t.status === "doing").length;
    const done = items.filter((t) => t.status === "done").length;
    const completion = total ? Math.round((done / total) * 100) : 0;
    return { total, todo, doing, done, completion };
  }, [items]);

  async function createTask(payload: any) {
    await api("/tasks", { method: "POST", body: JSON.stringify(payload) });
    await load();
  }

  async function updateTask(id: string, patch: any) {
    await api(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(patch) });
    await load();
  }

  async function deleteTask(id: string) {
    await api(`/tasks/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <Protected>
      <main className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-8">
        
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs text-gray-500">Dashboard</p>
              <h1 className="text-2xl text-gray-700 font-bold tracking-tight md:text-3xl">
                {profile ? `Welcome, ${profile.name}` : "Welcome"}
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Manage tasks with search, filters, and quick updates.
              </p>
            </div>

            <div className="rounded-2xl border bg-white px-4 py-3 shadow-sm">
              <p className="text-xs text-gray-500">Signed in as</p>
              <p className="text-sm font-medium text-gray-900">
                {profile?.email || "…"}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Total Tasks" value={stats.total} />
            <Stat label="Todo" value={stats.todo} />
            <Stat label="In Progress" value={stats.doing} />
            <Stat label="Done %" value={`${stats.completion}%`} />
          </div>

          {/* Filters */}
          <div className="mt-6 rounded-2xl border bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-end">
              <div className="flex-1">
                <label className="text-xs font-medium text-gray-600">Search</label>
                <input
                  className="mt-1 w-full rounded-xl border bg-white p-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  placeholder="Search by title..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>

              <div className="grid w-full gap-3 md:w-auto md:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-gray-600">Status</label>
                  <select
                    className="mt-1 w-full rounded-xl border bg-white p-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="">All</option>
                    <option value="todo">todo</option>
                    <option value="doing">doing</option>
                    <option value="done">done</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-600">Priority</label>
                  <select
                    className="mt-1 w-full rounded-xl border bg-white p-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="">All</option>
                    <option value="low">low</option>
                    <option value="medium">medium</option>
                    <option value="high">high</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setStatus("");
                  setPriority("");
                }}
                className="rounded-xl border bg-white px-4 py-2.5 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-50"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Create Task */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900">Create a task</p>
                <p className="text-xs text-gray-600">
                  Add a title, choose status & priority.
                </p>
              </div>
              <span className="rounded-full border bg-gray-50 px-3 py-1 text-xs text-gray-700">
                CRUD
              </span>
            </div>
            <TaskForm onCreate={createTask} />
          </div>

          {/* States */}
          {loading && (
            <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-600">Loading tasks…</p>
              <div className="mt-4 space-y-2">
                <SkeletonRow />
                <SkeletonRow />
                <SkeletonRow />
              </div>
            </div>
          )}

          {!loading && err && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              <p className="font-medium">Something went wrong</p>
              <p className="mt-1">{err}</p>
            </div>
          )}

          {!loading && !err && items.length === 0 && (
            <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-gray-900">No tasks found</p>
              <p className="mt-1 text-sm text-gray-600">
                Create your first task above, or change search/filters.
              </p>
            </div>
          )}

          {!loading && !err && items.length > 0 && (
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-900">
                  Tasks <span className="text-gray-500">({items.length})</span>
                </p>
                <p className="text-xs text-gray-500">Tip: update status from the dropdown</p>
              </div>
              <TaskList items={items} onUpdate={updateTask} onDelete={deleteTask} />
            </div>
          )}
        </div>
      </main>
    </Protected>
  );
}

function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function SkeletonRow() {
  return (
    <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
      <div className="h-2 w-56 rounded bg-gray-200" />
      <div className="h-2 w-24 rounded bg-gray-200" />
    </div>
  );
}
