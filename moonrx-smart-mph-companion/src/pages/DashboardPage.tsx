import { CalendarClock, Flame, GraduationCap, ListChecks } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import GlassCard from "../components/GlassCard";
import MoonMotivation from "../components/MoonMotivation";
import ProgressRing from "../components/ProgressRing";
import { analytics } from "../data/seed";
import { useMoonRxStore } from "../store/useMoonRxStore";

export default function DashboardPage() {
  const subjects = useMoonRxStore((state) => state.subjects);
  const exams = useMoonRxStore((state) => state.exams);
  const averageProgress = Math.round(subjects.reduce((sum, subject) => sum + subject.progress, 0) / subjects.length);
  const nextExam = exams[0];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <GlassCard className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-moon-300 theme-light:text-moon-700">Good evening</p>
              <h1 className="mt-2 text-3xl font-semibold text-white theme-light:text-slate-950">Ready for a precise revision sprint?</h1>
              <p className="mt-3 max-w-2xl text-white/60 theme-light:text-slate-600">
                Your pharmacy workspace is synced around syllabus progress, notes, papers, exams, and reflective study habits.
              </p>
            </div>
            <ProgressRing value={averageProgress} label="Overall syllabus" />
          </div>
        </GlassCard>
        <MoonMotivation />
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Study streak", value: "12 days", icon: Flame },
          { label: "Subjects active", value: subjects.length, icon: GraduationCap },
          { label: "Next exam", value: nextExam.date, icon: CalendarClock },
          { label: "Today tasks", value: "5", icon: ListChecks }
        ].map((metric) => (
          <GlassCard className="p-5" key={metric.label}>
            <metric.icon className="mb-4 size-6 text-moon-300 theme-light:text-moon-700" />
            <p className="text-sm text-white/55 theme-light:text-slate-600">{metric.label}</p>
            <p className="mt-1 text-2xl font-semibold text-white theme-light:text-slate-950">{metric.value}</p>
          </GlassCard>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white theme-light:text-slate-950">Today&apos;s Revision</h2>
          <div className="mt-4 space-y-3">
            {["HPLC system suitability", "QSAR descriptor recap", "Transdermal patch polymers", "ICH Q9 risk matrix", "Hypothesis testing formulas"].map((task) => (
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white/75 theme-light:border-slate-900/10 theme-light:bg-white theme-light:text-slate-700" key={task}>
                <input type="checkbox" className="size-4 accent-moon-700" />
                {task}
              </label>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white theme-light:text-slate-950">Weekly Study Rhythm</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <BarChart data={analytics}>
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.45)" />
                <Tooltip contentStyle={{ background: "#111525", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16 }} />
                <Bar dataKey="hours" fill="#D89AAE" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
