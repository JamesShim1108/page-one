// Builders for the two activity blocks, shared by every course. See "Sort and order
// activities" in handbook/authoring.md.

// items: [[text, group index, why], ...]
export const sort = (title, prompt, bins, items) => ({
  type: "sort",
  title,
  prompt,
  bins,
  items: items.map(([text, bin, why]) => ({ text, bin, why })),
});

// steps are listed in the correct order; why says what holds the order together.
export const order = (title, prompt, steps, why) => ({
  type: "order",
  title,
  prompt,
  steps,
  why,
});
