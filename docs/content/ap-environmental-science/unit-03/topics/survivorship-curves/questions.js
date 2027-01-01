import { bank as build, question, stimulus, table } from "../../../kit.js";

const cohorts = stimulus(
  table(
    "Survivors from three cohorts of 1,000 (data made up for practice)",
    ["Age (% of life span)", "0", "25", "50", "75", "100"],
    [
      ["Species A", "1,000", "975", "940", "790", "0"],
      ["Species B", "1,000", "178", "32", "6", "1"],
      ["Species C", "1,000", "9", "6", "4", "1"],
    ],
  ),
);

export const bank = build("3.3", [
  question(
    "three-types",
    2,
    "easy",
    "On which type of survivorship curve do most individuals die very young?",
    [
      ["Type I", "On this curve, most deaths come in old age."],
      ["Type II", "On this curve, the death rate is steady."],
      ["Type III", null],
      ["All three types", "The three types differ in exactly this way."],
    ],
    "A",
    "A Type III curve falls steeply at the start and then levels off.",
    "I is for the old, and III is for the young.",
  ),
  question(
    "three-types",
    1,
    "easy",
    "Which organism most likely has a Type I survivorship curve?",
    [
      ["An oyster", "Most young oysters die, which is Type III."],
      ["An elephant", null],
      ["A dandelion", "Most of its seeds die, which is Type III."],
      ["A cod", "Most of its eggs and young die, which is Type III."],
    ],
    "C",
    "Elephants care for a few young, and most of them live to old age.",
    "Identify a species with few young and a lot of care.",
  ),
  question(
    "three-types",
    2,
    "easy",
    "A survivorship curve is a straight line that slopes down on a scale of 1, 10, 100, and 1,000. What does this demonstrate?",
    [
      [
        "No members die until old age.",
        "This would be a flat line at first, as in Type I.",
      ],
      [
        "Most members die in their first weeks.",
        "This would be a steep drop at first, as in Type III.",
      ],
      [
        "The population is not changing in size.",
        "The curve follows one cohort rather than the entire population.",
      ],
      ["The chance of dying is about the same at every age.", null],
    ],
    "B",
    "This is a Type II curve. The same fraction of the survivors dies in each time period.",
    "Straight means steady. Identify “the same at every age.”",
  ),
  question(
    "three-types",
    5,
    "medium",
    "Based on the table, which species has a Type III curve?",
    [
      ["Species C", null],
      ["Species A", "Most of its members are alive at 75 percent of the life span."],
      ["Species B", "Its numbers fall by about the same fraction in each period."],
      ["None of the three", "One of them loses almost all of its members at the start."],
    ],
    "C",
    "Only 9 of 1,000 are alive after the first quarter of the life span, and few of those die later.",
    "Consider the first drop. In a Type III species, it is by far the largest.",
    cohorts,
  ),
  question(
    "explain-the-shape",
    5,
    "medium",
    "Based on the table, what percent of species A dies in the last quarter of the life span?",
    [
      ["21%", "This is the percent that has died by the 75 percent point."],
      ["0%", "The numbers fall from 790 to 0."],
      ["79%", null],
      ["15%", "This is the percent that dies in the third quarter."],
    ],
    "A",
    "790 of the original 1,000 die between 75 and 100 percent of the life span, which is 79%.",
    "Find the two values at the ends of the last quarter, and subtract.",
    cohorts,
  ),
  question(
    "explain-the-shape",
    1,
    "medium",
    "Which explanation best accounts for a Type III curve?",
    [
      ["Parents protect a small number of young.", "This leads to a Type I curve."],
      ["Many young are produced, and they receive little care.", null],
      [
        "Adults are more likely to die than young are.",
        "On a Type III curve, the young are much more likely to die.",
      ],
      ["Predators attack all ages equally.", "This leads to a Type II curve."],
    ],
    "D",
    "Without care, most of the young are eaten or starve, and only a few become adults.",
    "The steep part of the curve is at the start, so the explanation must be about the young.",
  ),
  question(
    "three-types",
    1,
    "hard",
    "A species has a Type III curve. Which of the following statements about an individual that has survived its early life is most accurate?",
    [
      [
        "It will probably die within days.",
        "The curve is almost flat after the early losses.",
      ],
      [
        "It has the same probability of dying as a newborn.",
        "Newborns are much more likely to die.",
      ],
      ["It must belong to a different species.", "Every species has some survivors."],
      ["It has a good chance of living for a long time.", null],
    ],
    "B",
    "After the steep drop, the curve levels off, so few of the survivors die in each later period.",
    "Read the part of the curve that matches the age in the question.",
  ),
  question(
    "explain-the-shape",
    7,
    "hard",
    "Sea turtles have a Type III curve. A group can protect nests on beaches or can reduce the number of adults caught in fishing nets. Which argument for protecting adults is the strongest?",
    [
      ["Few turtles reach adulthood, so each adult lost is difficult to replace.", null],
      [
        "Adults are more likely to die of natural causes than hatchlings are.",
        "On a Type III curve, the young are much more likely to die.",
      ],
      [
        "Protecting nests has no effect on the number of hatchlings.",
        "It does increase the number of hatchlings.",
      ],
      [
        "Adults need protection because parents care for the hatchlings.",
        "Sea turtles give no care after the eggs are laid.",
      ],
    ],
    "C",
    "Perhaps one hatchling in a thousand becomes an adult, and that adult may reproduce for decades.",
    "Use the shape of the curve. It says how rare adults are.",
  ),
]);
