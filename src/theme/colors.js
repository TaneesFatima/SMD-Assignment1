// Central theme file — change values here to re-skin the whole app.
// Kept separate from components so colors are data, not hard-coded per screen.

export const colors = {
  primary: "#0F2A4A", // deep navy — FAST portal header blue
  primaryLight: "#1C4570",
  accent: "#2F80ED", // bright blue accent
  gold: "#E7A427", // used for highlights / ratings
  success: "#1E9E5A",
  successBg: "#E6F6ED",
  warning: "#D98B12",
  warningBg: "#FDF2E1",
  danger: "#D64545",
  dangerBg: "#FBE7E7",
  info: "#2F80ED",
  infoBg: "#E8F1FD",
  background: "#F4F6FA",
  card: "#FFFFFF",
  border: "#E3E8EF",
  textPrimary: "#152238",
  textSecondary: "#5B6B82",
  textMuted: "#8B98AB",
  white: "#FFFFFF",
};

export const gradeColor = (grade) => {
  if (["A", "A-"].includes(grade)) return colors.success;
  if (["B+", "B", "B-"].includes(grade)) return colors.accent;
  if (["C+", "C", "C-"].includes(grade)) return colors.warning;
  return colors.danger;
};

export const attendanceColor = (percentage) => {
  if (percentage >= 85) return colors.success;
  if (percentage >= 75) return colors.warning;
  return colors.danger;
};
