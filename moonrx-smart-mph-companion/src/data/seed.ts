import type { Exam, Flashcard, Note, Paper, Subject } from "../types";

export const subjects: Subject[] = [
  {
    code: "MPH",
    name: "Pharmaceutics",
    progress: 74,
    chapters: [
      {
        title: "Advanced Drug Delivery",
        topics: [
          { title: "Controlled release systems", done: true },
          { title: "Nanoparticles", done: true },
          { title: "Transdermal delivery", done: false }
        ]
      },
      {
        title: "Biopharmaceutics",
        topics: [
          { title: "Bioavailability", done: true },
          { title: "Dissolution models", done: false }
        ]
      }
    ]
  },
  {
    code: "MIP",
    name: "Industrial Pharmacy",
    progress: 61,
    chapters: [
      {
        title: "Pilot Plant Scale-Up",
        topics: [
          { title: "Scale-up factors", done: true },
          { title: "Validation batches", done: false }
        ]
      }
    ]
  },
  {
    code: "MPC",
    name: "Pharmaceutical Chemistry",
    progress: 82,
    chapters: [
      {
        title: "Drug Design",
        topics: [
          { title: "QSAR", done: true },
          { title: "Molecular docking", done: true }
        ]
      }
    ]
  },
  {
    code: "MPA",
    name: "Pharmaceutical Analysis",
    progress: 69,
    chapters: [
      {
        title: "Instrumental Methods",
        topics: [
          { title: "HPLC", done: true },
          { title: "LC-MS", done: false }
        ]
      }
    ]
  },
  {
    code: "MQA",
    name: "Pharmaceutical Quality Assurance",
    progress: 57,
    chapters: [
      {
        title: "Quality Systems",
        topics: [
          { title: "ICH guidelines", done: true },
          { title: "CAPA", done: false }
        ]
      }
    ]
  },
  {
    code: "MRA",
    name: "Pharmaceutical Regulatory Affairs",
    progress: 44,
    chapters: [
      {
        title: "Global Regulations",
        topics: [
          { title: "USFDA submissions", done: false },
          { title: "EMA procedures", done: false }
        ]
      }
    ]
  },
  {
    code: "MPB",
    name: "Pharmaceutical Technology",
    progress: 52,
    chapters: [
      {
        title: "Process Technology",
        topics: [
          { title: "Granulation", done: true },
          { title: "Coating systems", done: false }
        ]
      }
    ]
  },
  {
    code: "MPP",
    name: "Pharmacy Practice",
    progress: 66,
    chapters: [
      {
        title: "Clinical Pharmacy",
        topics: [
          { title: "Medication review", done: true },
          { title: "Patient counselling", done: false }
        ]
      }
    ]
  },
  {
    code: "MPL",
    name: "Pharmacology",
    progress: 79,
    chapters: [
      {
        title: "Advanced Pharmacology",
        topics: [
          { title: "Signal transduction", done: true },
          { title: "Toxicology screening", done: true }
        ]
      }
    ]
  },
  {
    code: "MPG",
    name: "Pharmacognosy",
    progress: 48,
    chapters: [
      {
        title: "Phytochemistry",
        topics: [
          { title: "Alkaloids", done: true },
          { title: "Marker compounds", done: false }
        ]
      }
    ]
  },
  {
    code: "MRM",
    name: "Research Methodology & Biostatistics",
    progress: 72,
    chapters: [
      {
        title: "Biostatistics",
        topics: [
          { title: "Hypothesis testing", done: true },
          { title: "Regression", done: false }
        ]
      }
    ]
  }
];

export const notes: Note[] = [
  { id: "n1", title: "HPLC Method Validation", subject: "MPA", type: "PDF", bookmarked: true },
  { id: "n2", title: "ICH Q8 Pharmaceutical Development", subject: "MQA", type: "DOCX", bookmarked: false },
  { id: "n3", title: "Nanocarriers Review Notes", subject: "MPH", type: "PDF", bookmarked: true }
];

export const flashcards: Flashcard[] = [
  { id: "f1", subject: "MPH", front: "What controls zero-order release?", back: "A constant release rate independent of concentration.", confidence: "Learning" },
  { id: "f2", subject: "MPA", front: "ICH guideline for analytical validation?", back: "ICH Q2(R2).", confidence: "Mastered" },
  { id: "f3", subject: "MPL", front: "Define therapeutic index.", back: "Ratio of toxic dose to effective dose.", confidence: "New" }
];

export const papers: Paper[] = [
  { id: "p1", title: "Lipid nanoparticles in targeted delivery", link: "https://pubmed.ncbi.nlm.nih.gov/", status: "Reading", notes: "Extract formulation variables." },
  { id: "p2", title: "AI-assisted pharmacovigilance review", link: "https://scholar.google.com/", status: "To Read", notes: "Useful for seminar introduction." }
];

export const exams: Exam[] = [
  { id: "e1", subject: "MPA", date: "2026-07-18", focus: "Chromatographic validation and forced degradation" },
  { id: "e2", subject: "MRM", date: "2026-08-04", focus: "Statistics, sampling, and research design" }
];

export const medicines = [
  {
    generic: "Metformin",
    category: "Biguanide antidiabetic",
    mechanism: "Reduces hepatic glucose production and improves insulin sensitivity.",
    uses: "Type 2 diabetes mellitus, insulin resistance.",
    sideEffects: "GI upset, metallic taste, rare lactic acidosis.",
    contraindications: "Severe renal impairment, acute metabolic acidosis."
  },
  {
    generic: "Atorvastatin",
    category: "HMG-CoA reductase inhibitor",
    mechanism: "Inhibits cholesterol synthesis and increases LDL receptor expression.",
    uses: "Hyperlipidemia, cardiovascular risk reduction.",
    sideEffects: "Myalgia, elevated transaminases.",
    contraindications: "Active liver disease, pregnancy."
  },
  {
    generic: "Omeprazole",
    category: "Proton pump inhibitor",
    mechanism: "Irreversibly inhibits gastric H+/K+ ATPase.",
    uses: "GERD, peptic ulcer disease, H. pylori regimens.",
    sideEffects: "Headache, abdominal pain, hypomagnesemia with long use.",
    contraindications: "Hypersensitivity to PPIs."
  }
];

export const analytics = [
  { day: "Mon", hours: 2.4, revision: 3 },
  { day: "Tue", hours: 3.1, revision: 4 },
  { day: "Wed", hours: 1.5, revision: 2 },
  { day: "Thu", hours: 4.2, revision: 5 },
  { day: "Fri", hours: 2.8, revision: 4 },
  { day: "Sat", hours: 3.7, revision: 6 },
  { day: "Sun", hours: 2.2, revision: 3 }
];
