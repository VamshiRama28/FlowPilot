import { NavLink } from "react-router-dom";

function Brand() {
  return (
    <div className="flex items-center gap-3">
      {/* Logo Mark */}
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-black shadow">
        ⎈
      </div>

      {/* Brand Text */}
      <div className="leading-tight">
        <div className="text-lg font-extrabold tracking-tight text-slate-900">
          FlowPilot
        </div>
        <div className="text-[11px] text-slate-500">
          AI Operations Platform
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-5 py-2 rounded-lg text-sm font-semibold transition ${
      isActive
        ? "bg-indigo-600 text-white shadow"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          {/* Left: Brand */}
          <Brand />

          {/* Center: Navigation */}
          <nav className="flex items-center gap-3 bg-slate-50 px-3 py-2 rounded-xl border">
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/requests" className={linkClass}>
              Requests
            </NavLink>
            <NavLink to="/tasks" className={linkClass}>
              Tasks
            </NavLink>
            <NavLink to="/settings" className={linkClass}>
              Settings
            </NavLink>
          </nav>

          {/* Right: System Status */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              System Online
            </div>
            <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700">
              A
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
