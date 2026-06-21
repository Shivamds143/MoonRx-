import { Bookmark, Download, FileText, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import GlassCard from "../components/GlassCard";
import { medicines } from "../data/seed";
import { useMoonRxStore } from "../store/useMoonRxStore";

export default function LibraryPage() {
  const notes = useMoonRxStore((state) => state.notes);
  const toggleBookmark = useMoonRxStore((state) => state.toggleBookmark);
  const [query, setQuery] = useState("");
  const filteredNotes = useMemo(() => notes.filter((note) => note.title.toLowerCase().includes(query.toLowerCase()) || note.subject.toLowerCase().includes(query.toLowerCase())), [notes, query]);
  const filteredMedicines = medicines.filter((medicine) => medicine.generic.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Notes Vault & Drug Database</p>
        <h1 className="page-title">Reference library</h1>
      </div>
      <GlassCard className="p-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="form-input flex-1" placeholder="Search notes or medicines" />
          <label className="primary-button cursor-pointer">
            <Upload className="size-4" />
            Upload PDF/DOCX
            <input type="file" accept=".pdf,.docx" className="hidden" />
          </label>
        </div>
      </GlassCard>
      <section className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <GlassCard className="p-5">
          <h2 className="section-title">Notes</h2>
          <div className="mt-4 space-y-3">
            {filteredNotes.map((note) => (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 theme-light:border-slate-900/10 theme-light:bg-white" key={note.id}>
                <div className="flex items-center gap-3">
                  <FileText className="size-5 text-moon-300 theme-light:text-moon-700" />
                  <div>
                    <p className="font-medium text-white theme-light:text-slate-950">{note.title}</p>
                    <p className="text-sm text-white/50 theme-light:text-slate-500">{note.subject} · {note.type}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="icon-button" onClick={() => toggleBookmark(note.id)} aria-label="Bookmark note">
                    <Bookmark className={`size-4 ${note.bookmarked ? "fill-moon-300" : ""}`} />
                  </button>
                  <button className="icon-button" aria-label="Download note"><Download className="size-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="section-title">Medicine Cards</h2>
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {filteredMedicines.map((medicine) => (
              <article className="rounded-2xl border border-white/10 bg-white/5 p-4 theme-light:border-slate-900/10 theme-light:bg-white" key={medicine.generic}>
                <p className="text-lg font-semibold text-white theme-light:text-slate-950">{medicine.generic}</p>
                <p className="mt-1 text-sm text-moon-200 theme-light:text-moon-700">{medicine.category}</p>
                <dl className="mt-4 space-y-2 text-sm text-white/65 theme-light:text-slate-700">
                  <div><dt className="font-medium text-white theme-light:text-slate-950">Mechanism</dt><dd>{medicine.mechanism}</dd></div>
                  <div><dt className="font-medium text-white theme-light:text-slate-950">Uses</dt><dd>{medicine.uses}</dd></div>
                  <div><dt className="font-medium text-white theme-light:text-slate-950">Side effects</dt><dd>{medicine.sideEffects}</dd></div>
                  <div><dt className="font-medium text-white theme-light:text-slate-950">Contraindications</dt><dd>{medicine.contraindications}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
