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
  },
  skills: {
    1: "concept-application",
    2: "research-methods",
    3: "data-interpretation",
    4: "argumentation",
  },
});
export const { lesson, bank, mix } = kit;
