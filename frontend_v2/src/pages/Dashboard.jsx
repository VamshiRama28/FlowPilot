import { useEffect, useState } from "react";
import { getRequests, getTasks } from "../api/client";

function StatCard({ title, value, accent }) {
  const accentMap = {
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    slate: "bg-slate-50 text-slate-700 border-slate-200",
  };

  return (
    <div className={`rounded-xl border p-5 ${accentMap[accent]}`}>
      <div className="text-sm font-semibold opacity-80">{title}</div>
      <div className="mt-2 text-3xl font-extrabold">{value}</div>
    </div>
  );
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    async function load() {
      const [r, t] = await Promise.all([getRequests(), getTasks()]);
      setRequests(r);
      setTasks(t);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return <div className="text-slate-500">Loading dashboard…</div>;
  }

  const total = requests.length;
  const auto = requests.filter(r => r.status === "auto_routed").length;
  const review = requests.filter(r => r.status === "needs_review").length;
  const completed = tasks.filter(t => t.status === "completed" || t.status === "done").length;

  const recent = [...requests].slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Emails Received" value={total} accent="slate" />
        <StatCard title="Auto-Processed by AI" value={auto} accent="indigo" />
        <StatCard title="Needs Manual Review" value={review} accent="amber" />
        <StatCard title="Completed Tasks" value={completed} accent="green" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b font-semibold">
          Recent Activity
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Subject</th>
                <th className="px-4 py-2 text-left">Sender</th>
                <th className="px-4 py-2 text-left">Intent</th>
                <th className="px-4 py-2 text-left">Department</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {recent.map(r => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-semibold">#{r.id}</td>
                  <td className="px-4 py-2">{r.subject}</td>
                  <td className="px-4 py-2 text-slate-600">{r.sender}</td>
                  <td className="px-4 py-2">{r.ai_intent || "—"}</td>
                  <td className="px-4 py-2">{r.assigned_to || "—"}</td>
                  <td className="px-4 py-2">
                    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold bg-slate-100 text-slate-700">
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
