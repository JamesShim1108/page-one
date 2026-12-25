// AP Human Geography topic titles and skills, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "hug",
  learn: "Understand the geography.",
  topics: {
    1.1: "Introduction to Maps",
    1.2: "Geographic Data",
    1.3: "The Power of Geographic Data",
    1.4: "Spatial Concepts",
    1.5: "Human–Environmental Interaction",
    1.6: "Scales of Analysis",
    1.7: "Regional Analysis",
  },
  frqStyle: {
    exam: "AP Human Geography",
    instructions:
      "Allow about 25 minutes. Label each part, and write in complete sentences. You do not need a thesis or an essay.",
    placeholder: "Answer the verb in the question, and name a place or a detail.",
    scaffold: [
      [
        "Read the verb",
        "Identify and define need a short answer. Describe needs details. Explain needs a how or a why.",
      ],
      [
        "Use “because”",
        "An “explain” point needs a cause and its effect, linked in one or two sentences.",
      ],
      [
        "Check the scale",
        "If a part names a scale, such as local or national, answer at that scale.",
      ],
    ],
  },
  skills: {
    1: "concepts-and-processes",
    2: "spatial-relationships",
    3: "data-analysis",
    4: "source-analysis",
    5: "scale-analysis",
  },
});
export const { lesson, bank, mix, frq } = kit;

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `hug-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});
