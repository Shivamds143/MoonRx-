import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import GlassCard from "../components/GlassCard";
import { useMoonRxStore } from "../store/useMoonRxStore";
import type { Flashcard, SubjectCode } from "../types";

type FormValues = {
  subject: SubjectCode;
  front: string;
  back: string;
};

export default function FlashcardsPage() {
  const flashcards = useMoonRxStore((state) => state.flashcards);
  const addFlashcard = useMoonRxStore((state) => state.addFlashcard);
  const subjects = useMoonRxStore((state) => state.subjects);
  const { register, handleSubmit, reset } = useForm<FormValues>({ defaultValues: { subject: "MPH" } });

  function onSubmit(values: FormValues) {
    const card: Flashcard = { id: crypto.randomUUID(), confidence: "New", ...values };
    addFlashcard(card);
    reset({ subject: "MPH", front: "", back: "" });
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Flashcard Revision</p>
        <h1 className="page-title">Spaced recall deck</h1>
      </div>
      <section className="grid gap-4 xl:grid-cols-[0.75fr_1.25fr]">
        <GlassCard className="p-5">
          <h2 className="section-title">Create card</h2>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit(onSubmit)}>
            <select className="form-input" {...register("subject")}>
              {subjects.map((subject) => <option key={subject.code} value={subject.code}>{subject.code} - {subject.name}</option>)}
            </select>
            <textarea className="form-input min-h-24" placeholder="Question" {...register("front", { required: true })} />
            <textarea className="form-input min-h-24" placeholder="Answer" {...register("back", { required: true })} />
            <button className="primary-button w-full" type="submit"><Plus className="size-4" /> Add flashcard</button>
          </form>
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="section-title">Daily queue</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {flashcards.map((card) => (
              <article className="rounded-2xl border border-white/10 bg-white/5 p-4 theme-light:border-slate-900/10 theme-light:bg-white" key={card.id}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-moon-700/20 px-3 py-1 text-xs text-moon-100 theme-light:text-moon-800">{card.subject}</span>
                  <span className="text-xs text-white/50 theme-light:text-slate-500">{card.confidence}</span>
                </div>
                <p className="mt-4 font-medium text-white theme-light:text-slate-950">{card.front}</p>
                <p className="mt-2 text-sm text-white/60 theme-light:text-slate-600">{card.back}</p>
              </article>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
