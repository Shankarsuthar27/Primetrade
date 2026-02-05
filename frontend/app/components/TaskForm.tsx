"use client";
import { useState } from "react";

export default function TaskForm({ onCreate }: { onCreate: (payload: any) => Promise<void> }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");

    if (!title.trim()) {
      setMsg("Title is required");
      return;
    }

    setLoading(true);
    try {
      await onCreate({ title, status, priority });
      setTitle("");
      setMsg("✅ Task created");
    } catch (e: any) {
      setMsg(e?.message || "Failed to create");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded bg-white p-4 shadow">
      <div className="flex flex-col gap-3 md:flex-row">
        <input
          className="flex-1 rounded border p-2 text-black"
          placeholder="New task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select className="rounded border p-2" value={status} onChange={(e)=>setStatus(e.target.value)}>
          <option value="todo">todo</option>
          <option value="doing">doing</option>
          <option value="done">done</option>
        </select>
        <select className="rounded border p-2" value={priority} onChange={(e)=>setPriority(e.target.value)}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <button disabled={loading} className="rounded bg-black px-4 py-2 text-white disabled:opacity-60">
          {loading ? "Adding..." : "Add"}
        </button>
      </div>

      {msg && <p className="mt-2 text-sm text-gray-700">{msg}</p>}
    </form>
  );
}
