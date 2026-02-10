import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRequest, updateRequest } from "../api/client";

export default function RequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [item, setItem] = useState(null);
  const [form, setForm] = useState({
    status: "",
    assigned_to: "",
    override_reason: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await getRequest(id);
      setItem(data);
      setForm({
        status: data.status || "",
        assigned_to: data.assigned_to || "",
        override_reason: data.override_reason || "",
      });
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) return <div className="text-slate-500">Loading request…</div>;
  if (!item) return <div>Not found</div>;

  async function save() {
    setSaving(true);
    await updateRequest(id, form);
    setSaving(false);
    navigate("/requests");
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold">Request #{item.id}</h1>
        <button
          onClick={() => navigate("/requests")}
          className="text-sm text-slate-500 hover:underline"
        >
          ← Back to Inbox
        </button>
      </div>

      <section className="bg-white border rounded-xl p-5 space-y-2">
        <h2 className="font-bold">Original Email</h2>
        <div className="text-sm text-slate-600">
          <div><b>From:</b> {item.sender}</div>
          <div><b>Subject:</b> {item.subject}</div>
        </div>
        <pre className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">
          {item.body}
        </pre>
      </section>

      <section className="bg-white border rounded-xl p-5">
        <h2 className="font-bold mb-2">AI Understanding</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-slate-500">Intent</div>
            <div className="font-semibold">{item.ai_intent || "—"}</div>
          </div>
          <div>
            <div className="text-slate-500">Department</div>
            <div className="font-semibold">{item.ai_department || "—"}</div>
          </div>
          <div>
            <div className="text-slate-500">Confidence</div>
            <div className="font-semibold">
              {typeof item.ai_confidence === "number"
                ? `${item.ai_confidence}%`
                : "—"}
            </div>
          </div>
          <div>
            <div className="text-slate-500">Status</div>
            <div className="font-semibold">{item.status}</div>
          </div>
        </div>
      </section>

      <section className="bg-white border rounded-xl p-5 space-y-4">
        <h2 className="font-bold">Manual Override</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Status</label>
            <select
              className="w-full border rounded-lg p-2"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option value="auto_routed">Auto Routed</option>
              <option value="needs_review">Needs Review</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Department</label>
            <select
              className="w-full border rounded-lg p-2"
              value={form.assigned_to}
              onChange={(e) =>
                setForm({ ...form, assigned_to: e.target.value })
              }
            >
              <option value="Accounts">Accounts</option>
              <option value="HR">HR</option>
              <option value="Support">Support</option>
              <option value="Manager">Manager</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Override Reason
          </label>
          <textarea
            rows={3}
            className="w-full border rounded-lg p-2"
            placeholder="Why is this being changed?"
            value={form.override_reason}
            onChange={(e) =>
              setForm({ ...form, override_reason: e.target.value })
            }
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => navigate("/requests")}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold"
          >
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </section>
    </div>
  );
}
