// AP U.S. Government topic titles and practices, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "gov",
  learn: "Understand the system.",
  topics: {
    1.1: "Ideals of Democracy",
    1.2: "Types of Democracy",
    1.3: "Government Power and Individual Rights",
    1.4: "Challenges of the Articles of Confederation",
    1.5: "Ratification of the U.S. Constitution",
    1.6: "Principles of American Government",
    1.7: "Relationship Between the States and National Government",
    1.8: "Constitutional Interpretations of Federalism",
    1.9: "Federalism in Action",
  },
  frqStyle: {
    exam: "AP U.S. Government and Politics",
    instructions:
      "Allow about 20 minutes for a shorter question and 40 for the essay. Write in complete sentences.",
    placeholder: "Answer the verb in the question, and use the details in the prompt.",
    scaffold: [
      [
        "Read the verb",
        "Identify needs a short answer. Describe needs details. Explain needs a how or a why.",
      ],
      [
        "Use the scenario",
        "Name the people and the actions in the prompt. A definition alone does not earn an “explain” point.",
      ],
      [
        "Name the source of the power",
        "Say which clause, amendment, document, or case you mean, and what it does.",
      ],
    ],
  },
  skills: {
    1: "concept-application",
    2: "scotus-application",
    3: "data-analysis",
    4: "source-analysis",
    5: "argumentation",
  },
});
export const { lesson, bank, mix, frq } = kit;

// A quotation shown above a question. attribution says who, what, and when.
export const quote = (text, attribution) => ({
  stimulusBlocks: [{ type: "callout", title: `${attribution}:`, text: `“${text}”` }],
});

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `gov-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});
