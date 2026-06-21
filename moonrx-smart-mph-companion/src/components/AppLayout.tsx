import {
  BarChart3,
  BookOpenCheck,
  Brain,
  CalendarDays,
  FlaskConical,
  Home,
  Library,
  Moon,
  NotebookPen,
  Search,
  Settings,
  Sun
} from "lucide-react";
import { motion } from "framer-motion";
import { NavLink, Outlet } from "react-router";
import { useMoonRxStore } from "../store/useMoonRxStore";

const navItems = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/syllabus", label: "Syllabus", icon: BookOpenCheck },
  { to: "/library", label: "Notes", icon: Library },
  { to: "/flashcards", label: "Cards", icon: Brain },
  { to: "/research", label: "Papers", icon: FlaskConical },
  { to: "/exams", label: "Exams", icon: CalendarDays },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/journal", label: "Journal", icon: NotebookPen },
  { to: "/profile", label: "Profile", icon: Settings }
];

export default function AppLayout() {
  const theme = useMoonRxStore((state) => state.theme);
  const toggleTheme = useMoonRxStore((state) => state.toggleTheme);

  return (
    <div className={theme === "dark" ? "theme-dark min-h-screen" : "theme-light min-h-screen"}>
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_10%,rgba(216,154,174,0.2),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(125,211,252,0.12),transparent_22%),linear-gradient(135deg,#090b14,#16192a_48%,#1b1622)] theme-light:bg-[linear-gradient(135deg,#fff8fa,#f4fbff_48%,#fff3e8)]" />
        {Array.from({ length: 28 }).map((_, index) => (
          <motion.span
            aria-hidden="true"
            className="particle"
            key={index}
            animate={{ opacity: [0.18, 0.65, 0.18], y: [0, -18, 0] }}
            transition={{ duration: 4 + (index % 5), repeat: Infinity, delay: index * 0.18 }}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 19) % 100}%`
            }}
          />
        ))}
      </div>

      <aside className="fixed left-0 top-0 z-20 hidden h-full w-72 border-r border-white/10 bg-night-950/70 p-5 backdrop-blur-xl lg:block theme-light:border-slate-900/10 theme-light:bg-white/70">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid size-12 place-items-center rounded-2xl bg-moon-700 text-night-950 shadow-glow">
            <Moon className="size-6" />
          </div>
          <div>
            <p className="text-xl font-semibold text-white theme-light:text-slate-950">MoonRx</p>
            <p className="text-sm text-white/55 theme-light:text-slate-600">M.Pharm Companion</p>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `nav-link ${isActive ? "bg-white/12 text-white theme-light:bg-slate-950 theme-light:text-white" : ""}`
              }
              to={item.to}
              key={item.to}
            >
              <item.icon className="size-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-h-screen px-4 pb-28 pt-4 sm:px-6 lg:ml-72 lg:px-8 lg:pb-10">
        <header className="mb-6 flex items-center justify-between rounded-3xl border border-white/10 bg-white/8 p-3 backdrop-blur-xl theme-light:border-slate-900/10 theme-light:bg-white/75">
          <div className="relative hidden flex-1 sm:block">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/45 theme-light:text-slate-500" />
            <input className="w-full rounded-2xl border border-white/10 bg-black/15 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-moon-600 theme-light:bg-white theme-light:text-slate-950 theme-light:placeholder:text-slate-400" placeholder="Search subjects, notes, drugs, papers..." />
          </div>
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
            <div className="sm:hidden">
              <p className="text-lg font-semibold text-white theme-light:text-slate-950">MoonRx</p>
              <p className="text-xs text-white/55 theme-light:text-slate-600">Smart study suite</p>
            </div>
            <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
          </div>
        </header>
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-white/10 bg-night-950/90 px-2 py-2 backdrop-blur-xl lg:hidden theme-light:border-slate-900/10 theme-light:bg-white/90">
        {navItems.slice(0, 5).map((item) => (
          <NavLink className={({ isActive }) => `mobile-nav ${isActive ? "text-moon-300 theme-light:text-slate-950" : ""}`} to={item.to} key={item.to}>
            <item.icon className="size-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
