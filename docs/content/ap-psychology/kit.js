// AP Psychology topic titles and practices, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "psych",
  learn: "Understand the science.",
  topics: {
    1.1: "Interaction of Heredity and Environment",
    1.2: "Overview of the Nervous System",
    1.3: "The Neuron and Neural Firing",
    1.4: "The Brain",
    1.5: "Sleep",
    1.6: "Sensation",
    2.1: "Perception",
    2.2: "Thinking, Problem-Solving, Judgments, and Decision-Making",
    2.3: "Introduction to Memory",
    2.4: "Encoding Memories",
    2.5: "Storing Memories",
    2.6: "Retrieving Memories",
    2.7: "Forgetting and Other Memory Challenges",
    2.8: "Intelligence and Achievement",
  },
  frqStyle: {
    exam: "AP Psychology",
    instructions:
      "Allow 25 minutes for an Article Analysis Question and 45 minutes for an Evidence-Based Question, including reading time. Answer each part in complete sentences.",
    placeholder: "Answer in complete sentences, with details from the study.",
    scaffold: [
      ["Use the study", "Point to details of the study in every part."],
      [
        "Apply, and do not only define",
        "Connect the term to what the participants did or how they scored.",
      ],
      ["One idea at a time", "Label each part and answer it directly."],
    ],
  },
  skills: {
    1: "concept-application",
    2: "research-methods",
    3: "data-interpretation",
    4: "argumentation",
  },
});
export const { lesson, bank, mix, frq } = kit;
