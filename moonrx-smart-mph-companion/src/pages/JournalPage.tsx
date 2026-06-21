import GlassCard from "../components/GlassCard";

const moods = ["Focused", "Calm", "Tired", "Confident", "Curious"];

export default function JournalPage() {
  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Moon Journal</p>
        <h1 className="page-title">Daily reflection</h1>
      </div>
      <GlassCard className="p-5">
        <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="section-title">Mood</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {moods.map((mood) => (
                <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:border-moon-500 theme-light:border-slate-900/10 theme-light:bg-white theme-light:text-slate-700" key={mood}>
                  {mood}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <textarea className="form-input min-h-36" placeholder="What did you study today?" />
            <textarea className="form-input min-h-28" placeholder="What should tomorrow's first task be?" />
            <button className="primary-button">Save reflection</button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
