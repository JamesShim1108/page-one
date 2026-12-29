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
    3.1: "Themes and Methods in Developmental Psychology",
    3.2: "Physical Development Across the Lifespan",
    3.3: "Gender and Sexual Orientation",
    3.4: "Cognitive Development Across the Lifespan",
    3.5: "Communication and Language Development",
    3.6: "Social-Emotional Development Across the Lifespan",
    3.7: "Classical Conditioning",
    3.8: "Operant Conditioning",
    3.9: "Social, Cognitive, and Neurological Factors in Learning",
    4.1: "Attribution Theory and Person Perception",
    4.2: "Attitude Formation and Attitude Change",
    4.3: "Psychology of Social Situations",
    4.4: "Psychodynamic and Humanistic Theories of Personality",
    4.5: "Social-Cognitive and Trait Theories of Personality",
    4.6: "Motivation",
    4.7: "Emotion",
    5.1: "Introduction to Health Psychology",
    5.2: "Positive Psychology",
    5.3: "Explaining and Classifying Psychological Disorders",
    5.4: "Selection of Categories of Psychological Disorders",
    5.5: "Treatment of Psychological Disorders",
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

// graph(caption, alt, x window, y window, drawing)
export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});
