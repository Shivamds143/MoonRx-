export type SubjectCode =
  | "MPH"
  | "MIP"
  | "MPC"
  | "MPA"
  | "MQA"
  | "MRA"
  | "MPB"
  | "MPP"
  | "MPL"
  | "MPG"
  | "MRM";

export type Subject = {
  code: SubjectCode;
  name: string;
  progress: number;
  chapters: {
    title: string;
    topics: { title: string; done: boolean }[];
  }[];
};

export type Note = {
  id: string;
  title: string;
  subject: SubjectCode;
  type: "PDF" | "DOCX";
  bookmarked: boolean;
};

export type Flashcard = {
  id: string;
  subject: SubjectCode;
  front: string;
  back: string;
  confidence: "New" | "Learning" | "Mastered";
};

export type Paper = {
  id: string;
  title: string;
  link: string;
  status: "To Read" | "Reading" | "Completed";
  notes: string;
};

export type Exam = {
  id: string;
  subject: SubjectCode;
  date: string;
  focus: string;
};
