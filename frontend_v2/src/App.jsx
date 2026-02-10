import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./layout/Navbar";

import Dashboard from "./pages/Dashboard";
import Requests from "./pages/Requests";
import RequestDetail from "./pages/RequestDetail";
import Tasks from "./pages/Tasks";
import Settings from "./pages/Settings";
import Submit from "./pages/Submit";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Routes>
        {/* Customer world */}
        <Route path="/submit" element={<Submit />} />

        {/* Admin world */}
        <Route
          path="/*"
          element={
            <div>
              <Navbar />
              <div className="p-6">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/requests" element={<Requests />} />
                  <Route path="/requests/:id" element={<RequestDetail />} />
                  <Route path="/tasks" element={<Tasks />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </div>
            </div>
          }
        />
      </Routes>
    </div>
  );
}
