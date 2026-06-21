import { ChevronDown } from "lucide-react";
import GlassCard from "../components/GlassCard";
import { useMoonRxStore } from "../store/useMoonRxStore";

export default function SyllabusPage() {
  const subjects = useMoonRxStore((state) => state.subjects);
  const toggleTopic = useMoonRxStore((state) => state.toggleTopic);

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Syllabus Tracker</p>
        <h1 className="page-title">M.Pharm progress map</h1>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {subjects.map((subject) => (
          <GlassCard className="p-5" key={subject.code}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-moon-300 theme-light:text-moon-700">{subject.code}</p>
                <h2 className="text-lg font-semibold text-white theme-light:text-slate-950">{subject.name}</h2>
              </div>
              <span className="rounded-full bg-moon-700/20 px-3 py-1 text-sm font-semibold text-moon-100 theme-light:text-moon-800">{subject.progress}%</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10 theme-light:bg-slate-200">
              <div className="h-full rounded-full bg-moon-700" style={{ width: `${subject.progress}%` }} />
            </div>
            <div className="mt-4 space-y-3">
              {subject.chapters.map((chapter) => (
                <details className="rounded-2xl border border-white/10 bg-white/5 p-4 theme-light:border-slate-900/10 theme-light:bg-white" key={chapter.title}>
                  <summary className="flex cursor-pointer list-none items-center justify-between text-white theme-light:text-slate-950">
                    <span className="font-medium">{chapter.title}</span>
                    <ChevronDown className="size-4" />
                  </summary>
                  <div className="mt-3 space-y-2">
                    {chapter.topics.map((topic) => (
                      <label className="flex items-center gap-3 text-sm text-white/70 theme-light:text-slate-700" key={topic.title}>
                        <input
                          type="checkbox"
                          checked={topic.done}
                          onChange={() => toggleTopic(subject.code, chapter.title, topic.title)}
                          className="size-4 accent-moon-700"
                        />
                        {topic.title}
                      </label>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
