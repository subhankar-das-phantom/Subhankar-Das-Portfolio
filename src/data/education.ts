export interface SemesterGrade {
  semester: string;
  sgpa: string;
  status: "completed" | "in-progress";
}

export interface AchievementItem {
  title: string;
  context: string;
  detail: string;
}

export interface EducationInfo {
  degree: string;
  university: string;
  institution: string;
  timeline: string;
  location: string;
  averageNote: string;
  calculatedAverage: string;
  semesters: SemesterGrade[];
  coursework: string[];
  achievements: AchievementItem[];
}

export const educationInfo: EducationInfo = {
  degree: "BCA (Hons.)",
  university: "Kazi Nazrul University",
  institution: "RICIS Institutions",
  timeline: "2024 – Present · In Progress",
  location: "Andal, West Bengal, India",
  calculatedAverage: "8.87",
  averageNote:
    "Ongoing undergraduate honours degree (Semesters I–IV completed: 8.50, 9.10, 8.77, 9.09).",
  semesters: [
    { semester: "Semester I", sgpa: "8.50", status: "completed" },
    { semester: "Semester II", sgpa: "9.10", status: "completed" },
    { semester: "Semester III", sgpa: "8.77", status: "completed" },
    { semester: "Semester IV", sgpa: "9.09", status: "completed" },
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems (DBMS)",
    "Operating Systems",
    "Computer Networks",
    "Core Java & OOP",
    "C / C++ Programming",
    "Web Architecture",
    "Computer Architecture",
  ],
  achievements: [
    {
      title: "Production Operational SaaS Ownership",
      context: "Bharat Enterprise · Dec 2025 – Present",
      detail:
        "Built and evolved a multi-tenant GST billing, ledger, and FIFO batch platform from active pharmaceutical wholesale workflows.",
    },
    {
      title: "Measured Database & Payload Optimization",
      context: "MongoDB Aggregation & Indexing",
      detail:
        "Reduced ageing report payload from ~2.3 MB to ~5 KB (~99.8%) and cold-start customer ledger latency from 128.38 ms to 34.64 ms (~73%).",
    },
    {
      title: "Consistent Academic Honours Standing",
      context: "Kazi Nazrul University · Sem I–IV",
      detail:
        "Maintained 8.50–9.10 SGPA across four completed semesters alongside building five full-stack and native systems software projects.",
    },
  ],
};
