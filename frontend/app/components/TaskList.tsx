"use client";
import { useState } from "react";

export default function TaskList({
  items,
  onUpdate,
  onDelete
}: {
  items: any[];
  onUpdate: (id: string, patch: any) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [busyId, setBusyId] = useState<string | null>(null);

  return (
    <div className="mt-4 space-y-2">
      {items.map((t) => (
        <div key={t._id} className="flex flex-col gap-2 rounded bg-white p-3 shadow md:flex-row text-black md:items-center md:justify-between">
          <div>
            <div className="font-medium">{t.title}</div>
            <div className="text-xs text-gray-500">
              status: {t.status} • priority: {t.priority}
            </div>
          </div>

          <div className="flex gap-2 ">
            <select
              className="rounded border p-2 text-sm"
              value={t.status}
              disabled={busyId === t._id}
              onChange={async (e) => {
                setBusyId(t._id);
                await onUpdate(t._id, { status: e.target.value });
                setBusyId(null);
              }}
            >
              <option value="todo">todo</option>
              <option value="doing">doing</option>
              <option value="done">done</option>
            </select>

            <button
              className="rounded border px-3 py-2 text-sm"
              disabled={busyId === t._id}
              onClick={async () => {
                setBusyId(t._id);
                await onDelete(t._id);
                setBusyId(null);
              }}
            >
              {busyId === t._id ? "..." : "Delete"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
