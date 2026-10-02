// All "backend" data for the app lives here as plain arrays/objects.
// This is what requirement F (Data-Driven UI) refers to: screens map over
// this data instead of hand-duplicating JSX for every course/notification.

export const student = {
  name: "Tanees Fatima",
  rollNo: "23I-3003",
  program: "BS (Software Engineering)",
  semester: "Fall 2026 · 7th Semester",
  section: "BSE-7B",
  campus: "Islamabad",
  avatarInitials: "TF",
  // Prior academic record, used as the default seed for the CGPA Calculator
  // so it opens with a realistic projection instead of empty fields.
  previousCgpa: 3.21,
  completedCredits: 78,
};

export const initialCourses = [
  {
    id: "c1",
    code: "SE-3213",
    title: "Software for Mobile Devices",
    creditHours: 3,
    instructor: "Dr. Ayesha Khalid",
    feedbackStatus: "pending",
    attendance: { present: 27, total: 30 },
    assessments: [
      {
        type: "Assignment",
        items: [
          { weightage: 4.16, obtained: 27, total: 30, average: 25.4, min: 18, max: 30 },
          { weightage: 4.16, obtained: 24, total: 25, average: 22.1, min: 14, max: 25 },
          { weightage: 4.16, obtained: 20, total: 25, average: 19.05, min: 10, max: 25 },
        ],
      },
      {
        type: "Quiz",
        items: [
          { weightage: 3, obtained: 9, total: 10, average: 7.8, min: 3, max: 10 },
          { weightage: 3, obtained: 8, total: 10, average: 7.15, min: 2, max: 10 },
        ],
      },
      { type: "Sessional-I", items: [{ weightage: 15, obtained: 21, total: 25, average: 18.4, min: 9, max: 25 }] },
      { type: "Sessional-II", items: [] },
      { type: "Project", items: [{ weightage: 10, obtained: 18, total: 20, average: 16.2, min: 8, max: 20 }] },
      { type: "Final Exam", items: [] },
    ],
    finalGrade: null,
  },
  {
    id: "c2",
    code: "CS-3105",
    title: "Database Systems",
    creditHours: 4,
    instructor: "Mr. Hamza Tariq",
    feedbackStatus: "pending",
    attendance: { present: 18, total: 28 },
    assessments: [
      {
        type: "Assignment",
        items: [
          { weightage: 4.16, obtained: 22, total: 30, average: 24.8, min: 12, max: 29 },
          { weightage: 4.16, obtained: 19, total: 25, average: 20.1, min: 9, max: 24 },
          { weightage: 4.16, obtained: 17, total: 25, average: 18.55, min: 8, max: 23 },
        ],
      },
      {
        type: "Quiz",
        items: [
          { weightage: 3, obtained: 7, total: 10, average: 7.4, min: 2, max: 10 },
          { weightage: 3, obtained: 7, total: 10, average: 6.9, min: 1, max: 9 },
        ],
      },
      { type: "Sessional-I", items: [{ weightage: 15, obtained: 16, total: 25, average: 17.8, min: 6, max: 24 }] },
      { type: "Sessional-II", items: [] },
      { type: "Project", items: [{ weightage: 10, obtained: 14, total: 20, average: 15.4, min: 5, max: 19 }] },
      { type: "Final Exam", items: [] },
    ],
    finalGrade: null,
  },
  {
    id: "c3",
    code: "SE-3108",
    title: "Software Design & Architecture",
    creditHours: 3,
    instructor: "Dr. Bilal Ahmed",
    feedbackStatus: "pending",
    attendance: { present: 29, total: 31 },
    assessments: [
      {
        type: "Assignment",
        items: [
          { weightage: 4.16, obtained: 29, total: 30, average: 26.7, min: 19, max: 30 },
          { weightage: 4.16, obtained: 24, total: 25, average: 22.9, min: 15, max: 25 },
          { weightage: 4.16, obtained: 23, total: 25, average: 21.6, min: 12, max: 25 },
        ],
      },
      {
        type: "Quiz",
        items: [
          { weightage: 3, obtained: 10, total: 10, average: 8.3, min: 4, max: 10 },
          { weightage: 3, obtained: 9, total: 10, average: 7.9, min: 3, max: 10 },
        ],
      },
      { type: "Sessional-I", items: [{ weightage: 15, obtained: 23, total: 25, average: 19.6, min: 10, max: 25 }] },
      { type: "Sessional-II", items: [{ weightage: 15, obtained: 24, total: 25, average: 20.1, min: 11, max: 25 }] },
      { type: "Project", items: [{ weightage: 10, obtained: 19, total: 20, average: 17.0, min: 9, max: 20 }] },
      { type: "Final Exam", items: [{ weightage: 30, obtained: 46, total: 50, average: 38.4, min: 20, max: 49 }] },
    ],
    finalGrade: "A",
  },
  {
    id: "c4",
    code: "MS-3021",
    title: "Technical & Business Writing",
    creditHours: 2,
    instructor: "Ms. Sara Farooq",
    feedbackStatus: "pending",
    attendance: { present: 15, total: 26 },
    assessments: [
      {
        type: "Assignment",
        items: [
          { weightage: 4.16, obtained: 20, total: 30, average: 23.1, min: 10, max: 28 },
          { weightage: 4.16, obtained: 16, total: 25, average: 18.4, min: 7, max: 23 },
          { weightage: 4.16, obtained: 14, total: 25, average: 16.9, min: 6, max: 22 },
        ],
      },
      {
        type: "Quiz",
        items: [
          { weightage: 3, obtained: 6, total: 10, average: 6.9, min: 1, max: 10 },
          { weightage: 3, obtained: 6, total: 10, average: 6.5, min: 1, max: 9 },
        ],
      },
      { type: "Sessional-I", items: [{ weightage: 15, obtained: 14, total: 25, average: 16.7, min: 5, max: 23 }] },
      { type: "Sessional-II", items: [] },
      { type: "Project", items: [{ weightage: 10, obtained: 12, total: 20, average: 14.6, min: 4, max: 18 }] },
      { type: "Final Exam", items: [] },
    ],
    finalGrade: null,
  },
  {
    id: "c5",
    code: "SE-3214",
    title: "Cloud Computing",
    creditHours: 3,
    instructor: "Dr. Omar Siddiqui",
    feedbackStatus: "pending",
    attendance: { present: 24, total: 29 },
    assessments: [
      {
        type: "Assignment",
        items: [
          { weightage: 4.16, obtained: 26, total: 30, average: 24.4, min: 16, max: 29 },
          { weightage: 4.16, obtained: 22, total: 25, average: 21.0, min: 13, max: 25 },
          { weightage: 4.16, obtained: 21, total: 25, average: 20.1, min: 11, max: 25 },
        ],
      },
      {
        type: "Quiz",
        items: [
          { weightage: 3, obtained: 9, total: 10, average: 7.6, min: 3, max: 10 },
          { weightage: 3, obtained: 8, total: 10, average: 7.2, min: 2, max: 10 },
        ],
      },
      { type: "Sessional-I", items: [{ weightage: 15, obtained: 20, total: 25, average: 18.0, min: 9, max: 24 }] },
      { type: "Sessional-II", items: [{ weightage: 15, obtained: 21, total: 25, average: 18.5, min: 10, max: 25 }] },
      { type: "Project", items: [{ weightage: 10, obtained: 17, total: 20, average: 15.8, min: 7, max: 20 }] },
      { type: "Final Exam", items: [{ weightage: 30, obtained: 40, total: 50, average: 35.2, min: 18, max: 48 }] },
    ],
    finalGrade: "B+",
  },
];

// Seed notifications shown on first launch — these are pure awareness
// alerts (requirement: "tell me when marks/attendance/grade/feedback/fee
// have been updated"), not entry points into dedicated payment/feedback
// screens. New ones are appended at runtime from App.js (e.g. the
// "Simulate New Grade Upload" action on Home).
export const initialNotifications = [
  {
    id: "n1",
    type: "grade",
    title: "Grade Uploaded",
    message: "Your final grade for Software Design & Architecture (SE-3108) has been posted: A.",
    timestamp: "2026-09-16T10:15:00.000Z",
    read: false,
    targetView: "transcript", 
  },
  {
    id: "n2",
    type: "fee",
    title: "Fee Challan Generated",
    message: "Your Fall 2026 fee challan has been generated and is now available on FLEX.",
    timestamp: "2026-09-15T08:30:00.000Z",
    read: false,
    targetView: "fee",
  },
  {
    id: "n3",
    type: "attendance",
    title: "Low Attendance Warning",
    message: "Your attendance in Technical & Business Writing (MS-3021) has dropped to 58%.",
    timestamp: "2026-09-14T14:00:00.000Z",
    read: true,
    targetView: "attendance",
  },
    {
    id: "n4",
    type: "feedback",
    title: "Course Feedback Window Open",
    message: "Course feedback for Technical & Business Writing (MS-3021) is now open on FLEX.",
    timestamp: "2026-09-12T09:00:00.000Z",
    read: true,
    targetView: "feedback",      
  },
  {
    id: "n5",
    type: "marks",
    title: "Quiz Marks Uploaded",
    message: "Quiz 3 marks for Database Systems (CS-3105) have been uploaded.",
    timestamp: "2026-09-10T13:00:00.000Z",
    read: true,
     targetView: "marks",
  },
];


export const initialFeeChallans = [
  {
    id: "f1",
    semester: "Fall 2026",
    voucherNo: "23I-3003-F26",
    amount: 68500,
    dueDate: "2026-09-30",
    status: "unpaid",
    breakdown: [
      { label: "Tuition Fee", amount: 58000 },
      { label: "Lab & Library Fee", amount: 6500 },
      { label: "Student Activity Fee", amount: 4000 },
    ],
  },
  {
    id: "f2",
    semester: "Spring 2026",
    voucherNo: "23I-3003-S26",
    amount: 66000,
    dueDate: "2026-02-20",
    status: "paid",
    breakdown: [
      { label: "Tuition Fee", amount: 56000 },
      { label: "Lab & Library Fee", amount: 6000 },
      { label: "Student Activity Fee", amount: 4000 },
    ],
  },
  {
    id: "f3",
    semester: "Fall 2025",
    voucherNo: "23I-3003-F25",
    amount: 64000,
    dueDate: "2025-09-28",
    status: "paid",
    breakdown: [
      { label: "Tuition Fee", amount: 54500 },
      { label: "Lab & Library Fee", amount: 5500 },
      { label: "Student Activity Fee", amount: 4000 },
    ],
  },
];

export const transcript = [
  {
    semester: "Fall 2023",
    creditsAttempted: 16,
    creditsEarned: 16,
    cgpa: 2.98,
    sgpa: 2.98,
    courses: [
      { code: "CL1000", name: "Introduction to Information and Communication Technology", creditHours: 1, grade: "B", points: 3 },
      { code: "CL1002", name: "Programming Fundamentals - Lab", creditHours: 1, grade: "B-", points: 2.67 },
      { code: "CS1002", name: "Programming Fundamentals", creditHours: 3, grade: "C", points: 2 },
      { code: "MT1003", name: "Calculus and Analytical Geometry", creditHours: 3, grade: "C", points: 2 },
      { code: "NS1001", name: "Applied Physics", creditHours: 3, grade: "A", points: 4 },
      { code: "SL1012", name: "Functional English - Lab", creditHours: 1, grade: "B+", points: 3.33 },
      { code: "SS1012", name: "Functional English", creditHours: 2, grade: "B+", points: 3.33 },
      { code: "SS1013", name: "Ideology and Constitution of Pakistan", creditHours: 2, grade: "A", points: 4 },
    ],
  },
  {
    semester: "Spring 2024",
    creditsAttempted: 33,
    creditsEarned: 33,
    cgpa: 3.02,
    sgpa: 3.06,
    courses: [
      { code: "CL1004", name: "Object Oriented Programming - Lab", creditHours: 1, grade: "B-", points: 2.67 },
      { code: "CS1004", name: "Object Oriented Programming", creditHours: 3, grade: "B", points: 3 },
      { code: "CS1005", name: "Discrete Structures", creditHours: 3, grade: "B+", points: 3.33 },
      { code: "EE1005", name: "Digital Logic Design", creditHours: 3, grade: "B-", points: 2.67 },
      { code: "EL1005", name: "Digital Logic Design - Lab", creditHours: 1, grade: "B+", points: 3.33 },
      { code: "MT1008", name: "Multivariable Calculus", creditHours: 3, grade: "C+", points: 2.33 },
      { code: "SE1001", name: "Introduction to Software Engineering", creditHours: 3, grade: "A", points: 4 },
      { code: "SS1018", name: "Understanding Holy Quran", creditHours: 1, grade: "S", points: 0 },
      { code: "SS1019", name: "Understanding Sirat-Un-Nabi (PBUH)", creditHours: 1, grade: "S", points: 0 },
    ],
  },
  {
    semester: "Fall 2024",
    creditsAttempted: 51,
    creditsEarned: 51,
    cgpa: 3.14,
    sgpa: 3.35,
    courses: [
      { code: "CL2001", name: "Data Structures - Lab", creditHours: 1, grade: "A", points: 4 },
      { code: "CS2001", name: "Data Structures", creditHours: 3, grade: "B", points: 3 },
      { code: "EE2003", name: "Computer Organization and Assembly Language", creditHours: 3, grade: "B", points: 3 },
      { code: "EL2003", name: "Computer Organization and Assembly Language - Lab", creditHours: 1, grade: "B+", points: 3.33 },
      { code: "MT1004", name: "Linear Algebra", creditHours: 3, grade: "C+", points: 2.33 },
      { code: "SE2001", name: "Software Requirements Engineering", creditHours: 3, grade: "A", points: 4 },
    ],
  },
  {
    semester: "Spring 2025",
    creditsAttempted: 68,
    creditsEarned: 68,
    cgpa: 3.21,
    sgpa: 3.43,
    courses: [
      { code: "CL2005", name: "Database Systems - Lab", creditHours: 1, grade: "B", points: 3 },
      { code: "CL2006", name: "Operating Systems - Lab", creditHours: 1, grade: "A-", points: 3.67 },
      { code: "CS2005", name: "Database Systems", creditHours: 3, grade: "B+", points: 3.33 },
      { code: "CS2006", name: "Operating Systems", creditHours: 3, grade: "A", points: 4 },
      { code: "MT2005", name: "Probability and Statistics", creditHours: 3, grade: "B", points: 3 },
      { code: "SE2004", name: "Software Design and Architecture", creditHours: 3, grade: "B", points: 3 },
      { code: "SL1014", name: "Expository Writing - Lab", creditHours: 1, grade: "A-", points: 3.67 },
      { code: "SS1014", name: "Expository Writing", creditHours: 2, grade: "B+", points: 3.33 },
    ],
  },
];
