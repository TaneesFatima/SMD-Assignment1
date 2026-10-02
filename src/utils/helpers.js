// Pure helper functions — no React here. Kept separate from components/screens
// so the same calculation logic can be reused and reasoned about on its own
// (useful during the viva when asked to change a threshold or condition).

export const ATTENDANCE_WARNING_THRESHOLD = 75; // % — below this, a course is "at risk"
export const ATTENDANCE_CRITICAL_THRESHOLD = 65; // % — below this, a course blocks the exam

/** present/total -> whole-number percentage, guarding against divide-by-zero. */
export function calcAttendancePercent(present, total) {
  if (!total || total <= 0) return 0;
  return Math.round((present / total) * 100);
}

/** Returns a status bucket used for color-coding and filtering. */
export function attendanceStatus(percent) {
  if (percent < ATTENDANCE_CRITICAL_THRESHOLD) return "critical";
  if (percent < ATTENDANCE_WARNING_THRESHOLD) return "warning";
  return "good";
}

/** Sums obtained/total marks across grouped assessment types (each with an `items` array). */
export function totalMarks(assessments) {
  return assessments.reduce(
    (acc, group) => {
      group.items.forEach((it) => {
        acc.obtained += it.obtained;
        acc.total += it.total;
      });
      return acc;
    },
    { obtained: 0, total: 0 }
  );
}

/** Simple obtained/total -> percentage helper used across marks + fee + attendance UI. */
export function percentOf(obtained, total) {
  if (!total || total <= 0) return 0;
  return Math.round((obtained / total) * 100);
}

/** Maps an overall percentage to a letter grade using a standard grading scale. */
export function percentToGrade(percent) {
  if (percent >= 85) return "A";
  if (percent >= 80) return "A-";
  if (percent >= 75) return "B+";
  if (percent >= 71) return "B";
  if (percent >= 68) return "B-";
  if (percent >= 64) return "C+";
  if (percent >= 61) return "C";
  if (percent >= 58) return "C-";
  if (percent >= 50) return "D";
  return "F";
}

/** Grade -> GPA points (4.0 scale), used for the GPA/CGPA summary on the dashboard. */
export function gradeToGpa(grade) {
  const map = {
    A: 4.0, "A-": 3.7, "B+": 3.3, B: 3.0, "B-": 2.7,
    "C+": 2.3, C: 2.0, "C-": 1.7, D: 1.0, F: 0.0,
  };
  return map[grade] ?? 0;
}

/** Weighted-average semester GPA across courses that already have a final grade. */
export function calcSemesterGPA(courses) {
  const graded = courses.filter((c) => c.finalGrade);
  if (graded.length === 0) return 0;
  const totalCredits = graded.reduce((sum, c) => sum + c.creditHours, 0);
  const points = graded.reduce(
    (sum, c) => sum + gradeToGpa(c.finalGrade) * c.creditHours,
    0
  );
  return totalCredits > 0 ? Number((points / totalCredits).toFixed(2)) : 0;
}

/** Short relative-time label ("2h ago", "Just now") for notifications. */
export function timeAgo(isoString) {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function generateId(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

// ---------------------------------------------------------------------------
// Academic Calculator helpers (Attendance Calculator + SGPA/CGPA Calculator).
// These are the core of the app's problem statement: instead of a student
// doing this math by hand, these pure functions power the calculator forms.
// ---------------------------------------------------------------------------

/**
 * Smallest number of additional classes (attended consecutively, none missed)
 * needed to bring attendance from present/total up to `targetPercent`.
 * Returns 0 if the target is already met.
 */
export function classesNeededToReachTarget(present, total, targetPercent) {
  const target = targetPercent / 100;
  if (total <= 0) return 0;
  if (present / total >= target) return 0;
  if (target >= 1) return Infinity; // 100% target can never be "caught up to" by attending more
  const needed = (target * total - present) / (1 - target);
  return Math.max(0, Math.ceil(needed));
}

/**
 * Largest number of additional classes a student can miss (i.e. not attend,
 * out of classes still to come) while keeping attendance at or above
 * `targetPercent`, assuming total class count still grows by those misses.
 * Returns 0 if already below target.
 */
export function maxClassesCanMiss(present, total, targetPercent) {
  const target = targetPercent / 100;
  if (target <= 0) return Infinity;
  if (total <= 0) return 0;
  if (present / total < target) return 0;
  const missable = present / target - total;
  return Math.max(0, Math.floor(missable));
}

/**
 * Weighted CGPA after adding a new semester's SGPA/credits to a prior
 * CGPA/credit-hour total. Standard weighted-average GPA formula.
 */
export function projectedCgpa(prevCgpa, prevCredits, currentSgpa, currentCredits) {
  const totalCredits = prevCredits + currentCredits;
  if (totalCredits <= 0) return 0;
  const points = prevCgpa * prevCredits + currentSgpa * currentCredits;
  return Number((points / totalCredits).toFixed(2));
}

/**
 * The SGPA this semester would need to be for the resulting CGPA to reach
 * `targetCgpa`, given prior CGPA/credits and this semester's credit load.
 * Can return a value above 4.0 (meaning it's mathematically unreachable),
 * which the UI should flag rather than hide.
 */
export function requiredSgpaForTargetCgpa(prevCgpa, prevCredits, targetCgpa, currentCredits) {
  if (currentCredits <= 0) return null;
  const totalCredits = prevCredits + currentCredits;
  const required = (targetCgpa * totalCredits - prevCgpa * prevCredits) / currentCredits;
  return Number(required.toFixed(2));
}

/** SGPA for an arbitrary list of { creditHours, grade } rows (used by the calculator, not tied to real enrollment). */
export function calcSgpaFromRows(rows) {
  const valid = rows.filter((r) => r.creditHours > 0 && r.grade);
  const totalCredits = valid.reduce((sum, r) => sum + Number(r.creditHours), 0);
  if (totalCredits === 0) return 0;
  const points = valid.reduce((sum, r) => sum + gradeToGpa(r.grade) * Number(r.creditHours), 0);
  return Number((points / totalCredits).toFixed(2));
}



export function formatCurrency(amount) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

export function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
