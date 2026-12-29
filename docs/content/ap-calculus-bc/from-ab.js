// The CED gives AB and BC the same Units 1 to 8 apart from a few BC-only topics. A shared
// topic is written once, in ap-calculus-ab, and this gives it BC identity, so review
// links, saved attempts, and results stay separate for the two courses.
//
// Runs at build time only. To change a shared lesson or question, edit the AB file.
export const fromAB = (record) =>
  JSON.parse(JSON.stringify(record).replaceAll("calcab", "calcbc"));
