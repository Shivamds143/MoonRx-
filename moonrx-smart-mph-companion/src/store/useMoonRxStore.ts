import { create } from "zustand";
import { exams, flashcards, notes, papers, subjects } from "../data/seed";
import type { Exam, Flashcard, Note, Paper, Subject, SubjectCode } from "../types";

type Theme = "dark" | "light";

type MoonRxState = {
  theme: Theme;
  moonClicks: number;
  showEasterEgg: boolean;
  subjects: Subject[];
  notes: Note[];
  flashcards: Flashcard[];
  papers: Paper[];
  exams: Exam[];
  toggleTheme: () => void;
  tapMoon: () => string;
  toggleTopic: (subjectCode: SubjectCode, chapterTitle: string, topicTitle: string) => void;
  toggleBookmark: (noteId: string) => void;
  addPaper: (paper: Paper) => void;
  addExam: (exam: Exam) => void;
  addFlashcard: (card: Flashcard) => void;
};

const motivation = [
  "Future Pharmacist Loading...",
  "Every chapter completed matters.",
  "Small progress is still progress.",
  "Keep going.",
  "You are doing better than you think."
];

function recalcProgress(subject: Subject) {
  const topics = subject.chapters.flatMap((chapter) => chapter.topics);
  const done = topics.filter((topic) => topic.done).length;
  return Math.round((done / Math.max(topics.length, 1)) * 100);
}

export const useMoonRxStore = create<MoonRxState>((set, get) => ({
  theme: "dark",
  moonClicks: 0,
  showEasterEgg: false,
  subjects,
  notes,
  flashcards,
  papers,
  exams,
  toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
  tapMoon: () => {
    const nextCount = get().moonClicks + 1;
    set({ moonClicks: nextCount, showEasterEgg: nextCount >= 10 });
    return motivation[nextCount % motivation.length];
  },
  toggleTopic: (subjectCode, chapterTitle, topicTitle) =>
    set((state) => ({
      subjects: state.subjects.map((subject) => {
        if (subject.code !== subjectCode) return subject;
        const chapters = subject.chapters.map((chapter) => {
          if (chapter.title !== chapterTitle) return chapter;
          return {
            ...chapter,
            topics: chapter.topics.map((topic) =>
              topic.title === topicTitle ? { ...topic, done: !topic.done } : topic,
            )
          };
        });
        const updated = { ...subject, chapters };
        return { ...updated, progress: recalcProgress(updated) };
      })
    })),
  toggleBookmark: (noteId) =>
    set((state) => ({
      notes: state.notes.map((note) => (note.id === noteId ? { ...note, bookmarked: !note.bookmarked } : note))
    })),
  addPaper: (paper) => set((state) => ({ papers: [paper, ...state.papers] })),
  addExam: (exam) => set((state) => ({ exams: [exam, ...state.exams] })),
  addFlashcard: (card) => set((state) => ({ flashcards: [card, ...state.flashcards] }))
}));
