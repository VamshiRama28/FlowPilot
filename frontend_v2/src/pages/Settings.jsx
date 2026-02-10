import { useState } from "react";
import { saveDepartments, getDepartments } from "../api/client";

/* 🔵 MOVE FIELD COMPONENT OUTSIDE */
function Field({ label, keyName, placeholder, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-1">{label}</label>
      <input
        type="email"
        className="w-full border rounded-lg p-2"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(keyName, e.target.value)}
      />
    </div>
  );
}

export default function Settings() {

  const [form, setForm] = useState({
    hr: "",
    accounts: "",
    finance: "",
    sales: "",
    marketing: "",
    support: "",
    it: "",
    security: "",
    legal: "",
    operations: "",
    procurement: "",
    admin: "",
  });

  const [saved, setSaved] = useState(false);
  const [loaded, setLoaded] = useState(false);

  function update(key, value) {
    setForm(prev => ({
      ...prev,
      [key]: value
    }));
    setSaved(false);
  }

  async function loadSaved() {
    const data = await getDepartments();
    const map = {};
    data.forEach(d => {
      map[d.department.toLowerCase()] = d.email;
    });
    setForm(prev => ({ ...prev, ...map }));
    setLoaded(true);
  }

  async function save() {
    const payload = [
      { department: "HR", email: form.hr },
      { department: "Accounts", email: form.accounts },
      { department: "Finance", email: form.finance },
      { department: "Sales", email: form.sales },
      { department: "Marketing", email: form.marketing },
      { department: "Support", email: form.support },
      { department: "IT", email: form.it },
      { department: "Security", email: form.security },
      { department: "Legal", email: form.legal },
      { department: "Operations", email: form.operations },
      { department: "Procurement", email: form.procurement },
      { department: "Admin", email: form.admin },
    ];

    await saveDepartments(payload);
    setSaved(true);
  }

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-4xl space-y-6">

        <h1 className="text-xl font-extrabold">Email Routing Settings</h1>

        <div className="bg-white border rounded-xl p-6 space-y-6">

          <div className="flex justify-between items-center">
            <h2 className="font-bold text-slate-700">Department Emails</h2>

            <button
              onClick={loadSaved}
              className="text-sm text-indigo-600 font-semibold hover:underline"
            >
              Load saved emails
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="HR" keyName="hr" placeholder="hr@company.com" value={form.hr} onChange={update}/>
            <Field label="Accounts" keyName="accounts" placeholder="accounts@company.com" value={form.accounts} onChange={update}/>
            <Field label="Finance" keyName="finance" placeholder="finance@company.com" value={form.finance} onChange={update}/>
            <Field label="Sales" keyName="sales" placeholder="sales@company.com" value={form.sales} onChange={update}/>
            <Field label="Marketing" keyName="marketing" placeholder="marketing@company.com" value={form.marketing} onChange={update}/>
            <Field label="Customer Support" keyName="support" placeholder="support@company.com" value={form.support} onChange={update}/>
            <Field label="IT / Tech" keyName="it" placeholder="it@company.com" value={form.it} onChange={update}/>
            <Field label="Security" keyName="security" placeholder="security@company.com" value={form.security} onChange={update}/>
            <Field label="Legal" keyName="legal" placeholder="legal@company.com" value={form.legal} onChange={update}/>
            <Field label="Operations" keyName="operations" placeholder="operations@company.com" value={form.operations} onChange={update}/>
            <Field label="Procurement" keyName="procurement" placeholder="procurement@company.com" value={form.procurement} onChange={update}/>
            <Field label="Admin (Fallback)" keyName="admin" placeholder="admin@company.com" value={form.admin} onChange={update}/>
          </div>

          <div className="flex items-center justify-between pt-4">
            <div className="text-sm text-slate-500">
              These emails will be used by n8n to forward incoming requests.
            </div>

            <button
              onClick={save}
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg font-semibold"
            >
              Save Settings
            </button>
          </div>

          {saved && (
            <div className="text-sm text-emerald-600 font-semibold">
              Settings saved successfully.
            </div>
          )}

          {loaded && (
            <div className="text-sm text-slate-500">
              Saved emails loaded from backend.
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
