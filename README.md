# 🚀 FlowPilot — AI Email Routing & Automation Platform

**FlowPilot** automatically reads incoming company emails, classifies them using **AI + Rules**, creates tasks, and routes them to the correct department using workflow automation.

---

## ✨ Key Features

* 📩 Automatic email classification *(HR, Finance, Legal, Support, etc.)*
* 🤖 Hybrid **AI + Rule Engine** decision system
* ⚡ Priority detection *(Low / Medium / High)*
* 🗂️ Task creation & tracking dashboard
* 💬 Automatic customer auto-reply
* 📤 Automatic forwarding to department inboxes
* 🔗 **n8n workflow automation** integration

---

## 🧰 Tech Stack

### Frontend

* React
* Tailwind CSS

### Backend

* FastAPI
* SQLAlchemy
* SQLite

### Automation

* n8n *(Gmail + HTTP workflows)*

---

## 🏗️ System Architecture

1. Customer sends an email
2. **n8n** captures the email from Gmail
3. Email is sent to the **FastAPI backend**
4. **AI + Rule Engine** detects the correct department
5. A task is created in the dashboard
6. Customer receives an automatic reply
7. Email is forwarded to the appropriate department

---

## ▶️ How to Run Locally

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔮 Future Improvements

* 🏢 Multi-company SaaS version
* 💬 Slack / Microsoft Teams integration
* 📊 Advanced analytics dashboard
* 🧠 ML model training on historical tickets

---

## 📌 Project Goal

FlowPilot helps teams **save time, reduce manual email triage, and improve response speed** through intelligent automation.
