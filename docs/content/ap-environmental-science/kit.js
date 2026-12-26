// AP Environmental Science topic titles and practices, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "apes",
  learn: "Understand the science.",
  topics: {
    1.1: "Introduction to Ecosystems",
    1.2: "Terrestrial Biomes",
    1.3: "Aquatic Biomes",
    1.4: "The Carbon Cycle",
    1.5: "The Nitrogen Cycle",
    1.6: "The Phosphorus Cycle",
    1.7: "The Hydrologic (Water) Cycle",
    1.8: "Primary Productivity",
    1.9: "Trophic Levels",
    "1.10": "Energy Flow and the 10% Rule",
    1.11: "Food Chains and Food Webs",
    2.1: "Introduction to Biodiversity",
    2.2: "Ecosystem Services",
    2.3: "Island Biogeography",
    2.4: "Ecological Tolerance",
    2.5: "Natural Disruptions to Ecosystems",
    2.6: "Adaptations",
    2.7: "Ecological Succession",
    3.1: "Generalist and Specialist Species",
    3.2: "K-Selected r-Selected Species",
    3.3: "Survivorship Curves",
    3.4: "Carrying Capacity",
    3.5: "Population Growth and Resource Availability",
    3.6: "Age Structure Diagrams",
    3.7: "Total Fertility Rate",
    3.8: "Human Population Dynamics",
    3.9: "Demographic Transition",
    4.1: "Plate Tectonics",
    4.2: "Soil Formation and Erosion",
    4.3: "Soil Composition and Properties",
    4.4: "Earth’s Atmosphere",
    4.5: "Global Wind Patterns",
    4.6: "Watersheds",
    4.7: "Solar Radiation and Earth’s Seasons",
    4.8: "Earth’s Geography and Climate",
    4.9: "El Niño and La Niña",
    5.1: "The Tragedy of the Commons",
    5.2: "Clearcutting",
    5.3: "The Green Revolution",
    5.4: "Impact of Agricultural Practices",
    5.5: "Irrigation Methods",
    5.6: "Pest Control Methods",
    5.7: "Meat Production Methods",
    5.8: "Impacts of Overfishing",
    5.9: "Impacts of Mining",
    "5.10": "Impacts of Urbanization",
    5.11: "Ecological Footprints",
    5.12: "Introduction to Sustainability",
    5.13: "Methods to Reduce Urban Runoff",
    5.14: "Integrated Pest Management",
    5.15: "Sustainable Agriculture",
    5.16: "Aquaculture",
    5.17: "Sustainable Forestry",
  },
  frqStyle: {
    exam: "AP Environmental Science",
    instructions:
      "A calculator is allowed. Allow about 23 minutes. Write in complete sentences where a part says describe or explain, and show your work for calculations.",
    placeholder: "Answer the verb in the question. Show the setup for calculations.",
    scaffold: [
      [
        "Read the verb",
        "Identify needs a short answer. Describe needs details. Explain needs a cause and its effect.",
      ],
      [
        "Use the data",
        "When a part mentions the data, include values or the direction of the trend.",
      ],
      [
        "Show the setup",
        "For calculations, write the numbers with units before the answer.",
      ],
    ],
  },
  skills: {
    1: "concept-explanation",
    2: "visual-representations",
    3: "text-analysis",
    4: "scientific-experiments",
    5: "data-analysis",
    6: "mathematical-routines",
    7: "environmental-solutions",
  },
});
export const { lesson, bank, mix, frq } = kit;

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `apes-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});

// graph(caption, alt, x window, y window, drawing)
export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});
