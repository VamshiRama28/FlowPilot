const BASE = "http://127.0.0.1:8000";

export async function getRequests() {
  const r = await fetch(`${BASE}/requests`);
  return r.json();
}

export async function getRequest(id) {
  const r = await fetch(`${BASE}/requests/${id}`);
  return r.json();
}

export async function getTasks() {
  const r = await fetch(`${BASE}/tasks`);
  return r.json();
}

export async function createIntake(payload) {
  const r = await fetch(`${BASE}/intake`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json();
}

export async function updateRequest(id, payload) {
  const r = await fetch(`${BASE}/requests/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json();
}

export async function updateTask(id, payload) {
  const r = await fetch(`${BASE}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json();
}


// ---------- SETTINGS APIs ----------
export async function saveDepartments(list) {
  const r = await fetch("http://127.0.0.1:8000/settings/departments", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(list),
  });
  return r.json();
}

export async function getDepartments() {
  const r = await fetch("http://127.0.0.1:8000/settings/departments");
  return r.json();
}
