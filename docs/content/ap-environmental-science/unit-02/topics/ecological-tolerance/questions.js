import { bank as build, graph, question, stimulus } from "../../../kit.js";

const curve = stimulus(
  graph(
    "Number of mussels at different salinities (invented data for practice)",
    "A hump-shaped curve. The number of mussels is highest at a salinity of 24, is about 60 at 18 and at 30, and reaches 0 near 6 and 42.",
    [0, 48],
    [0, 110],
    {
      axisLabels: { x: "salinity", y: "mussels" },
      ticks: { x: 6, y: 20 },
      functions: [{ expr: "102*exp(-((x - 24)^2)/68) - 1", domain: [6.5, 41.5] }],
      interactive: false,
    },
  ),
);

export const bank = build("2.4", [
  question(
    "tolerance-curve",
    1,
    "easy",
    "What is ecological tolerance?",
    [
      [
        "The number of different species that can live in one habitat",
        "This is closer to species richness.",
      ],
      ["The largest population that an area can support", "This is carrying capacity."],
      [
        "The range of conditions that an organism can endure before injury or death",
        null,
      ],
      ["The ability of an ecosystem to recover after a fire", "This is resilience."],
    ],
    "D",
    "Tolerance describes limits, such as the lowest and highest temperatures that an organism can survive.",
    "Tolerance belongs to organisms and species rather than to a whole ecosystem.",
  ),
  question(
    "tolerance-curve",
    2,
    "easy",
    "Based on the graph, at which salinity is the mussel population largest?",
    [
      ["6", "The curve is close to 0 here."],
      ["24", null],
      ["100", "This is close to the greatest number of mussels rather than a salinity."],
      ["42", "The curve is close to 0 here."],
    ],
    "C",
    "The peak of the curve is above 24 on the horizontal axis.",
    "Read the horizontal axis for the condition and the vertical axis for the number.",
    curve,
  ),
  question(
    "tolerance-curve",
    2,
    "medium",
    "Based on the graph, what would most likely happen to mussels in water with a salinity of 12?",
    [
      ["Some would survive, but not many.", null],
      ["All of them would die.", "The curve is low at 12, but it is above 0."],
      ["The population would be at its largest.", "The peak is at 24."],
      [
        "They would evolve a new tolerance within a few days.",
        "Evolution takes generations.",
      ],
    ],
    "B",
    "A salinity of 12 is in the zone of stress: within the limits, but far from the optimum.",
    "Low is not zero. Identify where the curve touches the axis.",
    curve,
  ),
  question(
    "individuals-and-species",
    1,
    "medium",
    "A heat wave kills most of the fish in a pond, but a few survive. What does this demonstrate best?",
    [
      [
        "The fish that survived belong to a different species.",
        "Members of one species can differ in tolerance.",
      ],
      [
        "Tolerance is the same for all members of a species.",
        "If it were, all of the fish would have died or none would have.",
      ],
      ["Water temperature does not affect fish.", "Most of the fish died."],
      ["Individuals of one species differ in their tolerance.", null],
    ],
    "A",
    "Variation among individuals means that some can endure conditions that kill others.",
    "The survivors are not a new species. They are the hardiest members of the old one.",
  ),
  question(
    "individuals-and-species",
    1,
    "medium",
    "Species A survives from 2°C to 35°C. Species B survives from 18°C to 24°C. Which prediction is best?",
    [
      [
        "Species B will be found over a larger area.",
        "Its narrow range limits where it can live.",
      ],
      [
        "Both species will respond in the same way to warming.",
        "Their limits are very different.",
      ],
      ["Species A will be found over a larger area.", null],
      [
        "Species A will die if the temperature reaches 25°C.",
        "25°C is within its range.",
      ],
    ],
    "D",
    "A wide tolerance lets a species live in more types of places.",
    "Match the width of the range with the number of places that would fit it.",
  ),
  question(
    "individuals-and-species",
    4,
    "medium",
    "Students want to find the salt tolerance of a plant. Which design is best?",
    [
      [
        "Give five groups of 10 plants different salt levels, and keep all other conditions the same",
        null,
      ],
      [
        "Water one plant with a little more salt each day until it dies",
        "One plant cannot show variation, and it may adjust as the salt increases.",
      ],
      [
        "Water 50 plants with the same salt level and compare their heights",
        "The independent variable does not change.",
      ],
      [
        "Grow 10 of the plants in salt water in full sun, and grow 10 others in fresh water in the shade",
        "Light also differs, so the cause would be unclear.",
      ],
    ],
    "D",
    "Salt level is the only variable that differs, and several plants at each level show how much individuals vary.",
    "A fair test changes one thing. Check whether light and temperature are the same for all.",
  ),
  question(
    "tolerance-curve",
    3,
    "hard",
    "A company claims, “Our warm water is harmless, because the river’s fish can survive at 25°C.” The fish reproduce well only between 11°C and 21°C. What is the best response?",
    [
      [
        "The claim is correct, because survival is all that matters to a population.",
        "A population also has to reproduce.",
      ],
      [
        "The claim is incorrect, because every fish dies at 25°C.",
        "The fish can survive at that temperature.",
      ],
      [
        "The claim is correct, because warm water holds more oxygen.",
        "Warm water holds less oxygen than cold water does.",
      ],
      ["The claim is weak, because fish that survive may not reproduce.", null],
    ],
    "B",
    "25°C is outside the optimum. The fish are under stress, and few young will replace the adults that die.",
    "The company tells the truth about survival and omits reproduction.",
  ),
  question(
    "tolerance-curve",
    6,
    "hard",
    "A stream has a flow rate of 0.8 meter per second. A drought lowers the rate by 35%. A fish needs a flow of at least 0.5 meter per second. What is the new rate, and can the fish tolerate it?",
    [
      ["0.28 meter per second; no", "This is the amount that was lost."],
      ["0.52 meter per second; yes", null],
      [
        "0.45 meter per second; no",
        "This subtracts 0.35 from 0.8. The decrease is 35% of 0.8.",
      ],
      ["1.08 meters per second; yes", "This increases the rate by 35%."],
    ],
    "C",
    "0.8 × (1 − 0.35) = 0.52 meter per second, which is just above the limit of 0.5.",
    "35% is a share of 0.8. It is not 0.35 meter per second.",
  ),
]);
