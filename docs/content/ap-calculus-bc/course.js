// Course identity and catalog copy. AP Calculus AB and BC share one Course and Exam
// Description (CED), and BC adds Units 9 and 10. See from-ab.js for shared lessons.

export const course = {
  schemaVersion: 1,
  id: "calcbc",
  includes: "calcab",
  title: "AP Calculus BC",
  shortTitle: "AP Calculus BC",
  description:
    "Study all Calculus AB content, together with parametric and polar curves, vector-valued functions, and infinite series.",
  status: "ready",
  period: "Limits, derivatives, integrals, and series",
  subject: "Math",
  order: 6,
  previewDescription:
    "Study the AB topics and the additional BC topics, and practice the written justifications required on the AP Exam.",
};
