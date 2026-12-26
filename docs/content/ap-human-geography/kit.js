// AP Human Geography topic titles and skills, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { routeMap } from "../maps/index.js";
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
    2.1: "Population Distribution",
    2.2: "Consequences of Population Distribution",
    2.3: "Population Composition",
    2.4: "Population Dynamics",
    2.5: "The Demographic Transition Model",
    2.6: "Malthusian Theory",
    2.7: "Population Policies",
    2.8: "Women and Demographic Change",
    2.9: "Aging Populations",
    "2.10": "Causes of Migration",
    2.11: "Forced and Voluntary Migration",
    2.12: "Effects of Migration",
    3.1: "Introduction to Culture",
    3.2: "Cultural Landscapes",
    3.3: "Cultural Patterns",
    3.4: "Types of Diffusion",
    3.5: "Historical Causes of Diffusion",
    3.6: "Contemporary Causes of Diffusion",
    3.7: "Diffusion of Religion and Language",
    3.8: "Effects of Diffusion",
    4.1: "Introduction to Political Geography",
    4.2: "Political Processes",
    4.3: "Political Power and Territoriality",
    4.4: "Defining Political Boundaries",
    4.5: "The Function of Political Boundaries",
    4.6: "Internal Boundaries",
    4.7: "Forms of Governance",
    4.8: "Defining Devolutionary Factors",
    4.9: "Challenges to Sovereignty",
    "4.10": "Consequences of Centrifugal and Centripetal Forces",
    5.1: "Introduction to Agriculture",
    5.2: "Settlement Patterns and Survey Methods",
    5.3: "Agricultural Origins and Diffusions",
    5.4: "The Second Agricultural Revolution",
    5.5: "The Green Revolution",
    5.6: "Agricultural Production Regions",
    5.7: "Spatial Organization of Agriculture",
    5.8: "Von Thünen Model",
    5.9: "The Global System of Agriculture",
    "5.10": "Consequences of Agricultural Practices",
    5.11: "Challenges of Contemporary Agriculture",
    5.12: "Women in Agriculture",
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
