import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRequests } from "../api/client";

function Badge({ children, tone = "slate" }) {
  const map = {
    slate: "bg-slate-100 text-slate-700",
    indigo: "bg-indigo-100 text-indigo-700",
    amber: "bg-amber-100 text-amber-700",
    green: "bg-emerald-100 text-emerald-700",
    red: "bg-rose-100 text-rose-700",
  };
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${map[tone]}`}>
      {children}
    </span>
  );
}

export default function Requests() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const data = await getRequests();
      setItems(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="text-slate-500">Loading requests…</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold">Requests / Inbox</h1>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-2 text-left">ID</th>
              <th className="px-4 py-2 text-left">Subject</th>
              <th className="px-4 py-2 text-left">Sender</th>
              <th className="px-4 py-2 text-left">Intent</th>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Confidence</th>
              <th className="px-4 py-2 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {items.map(r => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 font-semibold">#{r.id}</td>
                <td className="px-4 py-2">{r.subject}</td>
                <td className="px-4 py-2">{r.sender}</td>
                <td className="px-4 py-2">{r.ai_intent}</td>
                <td className="px-4 py-2">{r.assigned_to}</td>
                <td className="px-4 py-2">{r.status}</td>
                <td className="px-4 py-2">{r.ai_confidence}%</td>
                <td className="px-4 py-2 text-right">
                  <button onClick={() => navigate(`/requests/${r.id}`)} className="text-indigo-600 font-semibold hover:underline">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
