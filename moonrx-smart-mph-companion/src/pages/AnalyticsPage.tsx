import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import GlassCard from "../components/GlassCard";
import { analytics } from "../data/seed";
import { useMoonRxStore } from "../store/useMoonRxStore";

export default function AnalyticsPage() {
  const subjects = useMoonRxStore((state) => state.subjects);

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Study Analytics</p>
        <h1 className="page-title">Performance insight</h1>
      </div>
      <section className="grid gap-4 xl:grid-cols-2">
        <GlassCard className="p-5">
          <h2 className="section-title">Weekly hours</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer>
              <AreaChart data={analytics}>
                <defs>
                  <linearGradient id="hours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D89AAE" stopOpacity={0.75} />
                    <stop offset="95%" stopColor="#D89AAE" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.45)" />
                <YAxis stroke="rgba(255,255,255,0.45)" />
                <Tooltip contentStyle={{ background: "#111525", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16 }} />
                <Area type="monotone" dataKey="hours" stroke="#D89AAE" fill="url(#hours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="section-title">Subject progress</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer>
              <BarChart data={subjects}>
                <XAxis dataKey="code" stroke="rgba(255,255,255,0.45)" />
                <YAxis stroke="rgba(255,255,255,0.45)" />
                <Tooltip contentStyle={{ background: "#111525", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16 }} />
                <Bar dataKey="progress" fill="#7dd3fc" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
