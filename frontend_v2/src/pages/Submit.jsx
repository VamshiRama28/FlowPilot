import { useState } from "react";
import { createIntake } from "../api/client";

export default function Submit() {
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit() {
    if (!sender || !subject || !body) {
      setStatus("Please fill all fields.");
      return;
    }

    setStatus("Sending...");

    try {
      await createIntake({
        source: "web",
        sender,
        subject,
        body,
      });

      setSender("");
      setSubject("");
      setBody("");
      setStatus("Your message has been sent successfully.");
    } catch (e) {
      setStatus("Failed to send. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md space-y-4">
        <h1 className="text-2xl font-extrabold">Contact Company</h1>

        <input
          type="email"
          className="w-full border rounded-lg p-3"
          placeholder="Your Email"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
        />

        <input
          type="text"
          className="w-full border rounded-lg p-3"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <textarea
          className="w-full border rounded-lg p-3"
          rows="5"
          placeholder="Type your message..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700"
        >
          Submit
        </button>

        {status && (
          <div className="text-sm text-center text-slate-600">{status}</div>
        )}
      </div>
    </div>
  );
}
