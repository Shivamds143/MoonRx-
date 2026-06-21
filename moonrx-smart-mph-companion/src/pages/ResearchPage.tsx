import { ExternalLink, Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import GlassCard from "../components/GlassCard";
import { useMoonRxStore } from "../store/useMoonRxStore";
import type { Paper } from "../types";

type FormValues = Omit<Paper, "id">;

export default function ResearchPage() {
  const papers = useMoonRxStore((state) => state.papers);
  const addPaper = useMoonRxStore((state) => state.addPaper);
  const { register, handleSubmit, reset } = useForm<FormValues>({ defaultValues: { status: "To Read" } });

  function onSubmit(values: FormValues) {
    addPaper({ id: crypto.randomUUID(), ...values });
    reset({ title: "", link: "", notes: "", status: "To Read" });
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Research Paper Tracker</p>
        <h1 className="page-title">Reading pipeline</h1>
      </div>
      <section className="grid gap-4 xl:grid-cols-[0.75fr_1.25fr]">
        <GlassCard className="p-5">
          <h2 className="section-title">Save paper</h2>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit(onSubmit)}>
            <input className="form-input" placeholder="Paper title" {...register("title", { required: true })} />
            <input className="form-input" placeholder="https://..." {...register("link", { required: true })} />
            <select className="form-input" {...register("status")}>
              <option>To Read</option>
              <option>Reading</option>
              <option>Completed</option>
            </select>
            <textarea className="form-input min-h-24" placeholder="Research notes" {...register("notes")} />
            <button className="primary-button w-full" type="submit"><Plus className="size-4" /> Save paper</button>
          </form>
        </GlassCard>
        <div className="grid gap-4 md:grid-cols-3">
          {(["To Read", "Reading", "Completed"] as const).map((status) => (
            <GlassCard className="p-4" key={status}>
              <h2 className="font-semibold text-white theme-light:text-slate-950">{status}</h2>
              <div className="mt-4 space-y-3">
                {papers.filter((paper) => paper.status === status).map((paper) => (
                  <article className="rounded-2xl border border-white/10 bg-white/5 p-3 theme-light:border-slate-900/10 theme-light:bg-white" key={paper.id}>
                    <p className="font-medium text-white theme-light:text-slate-950">{paper.title}</p>
                    <p className="mt-2 text-sm text-white/55 theme-light:text-slate-600">{paper.notes}</p>
                    <a className="mt-3 inline-flex items-center gap-2 text-sm text-moon-200 theme-light:text-moon-700" href={paper.link} target="_blank" rel="noreferrer">
                      Open <ExternalLink className="size-3" />
                    </a>
                  </article>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
