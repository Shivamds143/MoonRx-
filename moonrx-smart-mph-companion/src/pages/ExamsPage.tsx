import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import GlassCard from "../components/GlassCard";
import { useMoonRxStore } from "../store/useMoonRxStore";
import type { Exam, SubjectCode } from "../types";

type FormValues = Omit<Exam, "id">;

function daysUntil(date: string) {
  const diff = new Date(date).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400000));
}

export default function ExamsPage() {
  const exams = useMoonRxStore((state) => state.exams);
  const subjects = useMoonRxStore((state) => state.subjects);
  const addExam = useMoonRxStore((state) => state.addExam);
  const { register, handleSubmit, reset } = useForm<FormValues>({ defaultValues: { subject: "MPH" as SubjectCode } });

  function onSubmit(values: FormValues) {
    addExam({ id: crypto.randomUUID(), ...values });
    reset({ subject: "MPH", date: "", focus: "" });
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Exam Planner & CGPA</p>
        <h1 className="page-title">Preparation control room</h1>
      </div>
      <section className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <GlassCard className="p-5">
          <h2 className="section-title">Add exam</h2>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit(onSubmit)}>
            <select className="form-input" {...register("subject")}>
              {subjects.map((subject) => <option key={subject.code} value={subject.code}>{subject.code} - {subject.name}</option>)}
            </select>
            <input className="form-input" type="date" {...register("date", { required: true })} />
            <textarea className="form-input min-h-24" placeholder="Focus areas" {...register("focus", { required: true })} />
            <button className="primary-button w-full" type="submit"><Plus className="size-4" /> Plan exam</button>
          </form>
        </GlassCard>
        <div className="space-y-4">
          {exams.map((exam) => (
            <GlassCard className="p-5" key={exam.id}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-moon-300 theme-light:text-moon-700">{exam.subject}</p>
                  <h2 className="text-lg font-semibold text-white theme-light:text-slate-950">{exam.focus}</h2>
                  <p className="mt-1 text-sm text-white/55 theme-light:text-slate-600">{exam.date}</p>
                </div>
                <div className="rounded-2xl bg-moon-700/20 px-5 py-3 text-center text-moon-100 theme-light:text-moon-800">
                  <p className="text-3xl font-semibold">{daysUntil(exam.date)}</p>
                  <p className="text-xs uppercase tracking-[0.16em]">days</p>
                </div>
              </div>
            </GlassCard>
          ))}
          <GlassCard className="p-5">
            <h2 className="section-title">CGPA Predictor</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <input className="form-input" placeholder="Current CGPA" />
              <input className="form-input" placeholder="Target CGPA" />
              <input className="form-input" placeholder="Remaining semesters" />
            </div>
            <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm text-white/65 theme-light:bg-slate-100 theme-light:text-slate-700">
              Enter your values to estimate the SGPA needed per remaining semester.
            </p>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
