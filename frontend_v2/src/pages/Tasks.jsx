import { useEffect, useState } from "react";
import { getTasks, updateTask } from "../api/client";

const STATUS_COLORS = {
  pending: "bg-amber-100 text-amber-700",
  in_progress: "bg-indigo-100 text-indigo-700",
  completed: "bg-emerald-100 text-emerald-700",
};

export default function Tasks() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [dept, setDept] = useState("all");

  async function load() {
    const data = await getTasks();
    setTasks(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function changeStatus(id, status) {
    await updateTask(id, { status });
    await load();
  }

  if (loading) return <div className="text-slate-500">Loading tasks…</div>;

  const filtered =
    dept === "all" ? tasks : tasks.filter((t) => t.department === dept);

  const departments = ["all", ...new Set(tasks.map((t) => t.department))];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold">Tasks</h1>
        <select
          className="border rounded-lg p-2 text-sm"
          value={dept}
          onChange={(e) => setDept(e.target.value)}
        >
          {departments.map((d) => (
            <option key={d} value={d}>
              {d === "all" ? "All Departments" : d}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-2 text-left">Task ID</th>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 font-semibold">#{t.id}</td>
                <td className="px-4 py-2">{t.department}</td>
                <td className="px-4 py-2">{t.title}</td>
                <td className="px-4 py-2">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                      STATUS_COLORS[t.status] ||
                      "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-right">
                  {t.status !== "completed" && (
                    <div className="flex gap-2 justify-end">
                      {t.status === "pending" && (
                        <button
                          onClick={() => changeStatus(t.id, "in_progress")}
                          className="text-indigo-600 text-sm font-semibold hover:underline"
                        >
                          Start
                        </button>
                      )}
                      {t.status === "in_progress" && (
                        <button
                          onClick={() => changeStatus(t.id, "completed")}
                          className="text-emerald-600 text-sm font-semibold hover:underline"
                        >
                          Complete
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
