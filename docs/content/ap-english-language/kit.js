// AP English Language topic titles and skills, passed to the shared course kit. The CED
// lists one skill for each part of Unit 1 and gives the parts no titles, so these titles
// are Page One's.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";
export { excerpts } from "./excerpts.js";

const kit = courseKit({
  courseId: "lang",
  learn: "Read like a writer.",
  topics: {
    1.1: "The Rhetorical Situation",
    1.2: "Claims and Evidence",
    1.3: "Writing a Paragraph with a Claim and Evidence",
    2.1: "Writing for What an Audience Believes",
    2.2: "Choosing Evidence with a Purpose",
    2.3: "The Thesis",
    3.1: "The Line of Reasoning",
    3.2: "When Reasoning Breaks",
    3.3: "Using and Crediting Sources",
    3.4: "Cause and Effect, and Stories",
    4.1: "Beginnings and Endings",
    4.2: "What a Thesis Promises",
    4.3: "Comparison and Contrast",
    4.4: "Definition and Description",
    5.1: "Every Paragraph Has a Job",
    5.2: "What Holds Writing Together",
    5.3: "Signposts",
    5.4: "The Exact Word",
    6.1: "Position, Perspective, and Bias",
    6.2: "Putting Sources to Work",
    6.3: "Tone, and When It Turns",
    7.1: "Say No More Than You Can Prove",
    7.2: "What a Sentence Puts First",
    7.3: "Punctuation with a Purpose",
    8.1: "Comparisons Your Reader Can Use",
    8.2: "Style and Irony",
    8.3: "Modifiers and Asides",
    9.1: "Concede, Rebut, Refute",
    9.2: "Letting the Other Side Speak",
  },
  frqStyle: {
    exam: "AP English Language",
    instructions:
      "Allow about 40 minutes. Read the prompt twice, plan for five minutes, and then write. Your thesis goes in the first box and the rest of your essay in the second.",
    placeholder: "Make a point, show the words or facts, and say how they prove it.",
    scaffold: [
      [
        "Answer the prompt",
        "Your thesis has to take a position. Repeating the prompt earns nothing.",
      ],
      [
        "Use short quotations",
        "A few well-chosen words are better than a long sentence. Then explain them.",
      ],
      [
        "Say how, and say why",
        "Most of the points are for commentary: the sentences that link the evidence to your thesis.",
      ],
    ],
  },
  skills: {
    1: "situation-reading",
    2: "situation-writing",
    3: "claims-reading",
    4: "claims-writing",
    5: "reasoning-reading",
    6: "reasoning-writing",
    7: "style-reading",
    8: "style-writing",
  },
});
export const { lesson, bank, mix, frq } = kit;

// The rows of the 6-point essay rubric, in Page One's words. A writer earns the four
// evidence and commentary points in order, from weakest to strongest.
export const essayRows = {
  thesis: (guidance) => ["Thesis", guidance],
  body: (guidance) => [
    ["Evidence", guidance.evidence],
    ["Some commentary", guidance.some],
    ["A line of reasoning", guidance.line],
    ["Consistent commentary", guidance.consistent],
    ["Sophistication", guidance.sophistication],
  ],
};

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `lang-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});
