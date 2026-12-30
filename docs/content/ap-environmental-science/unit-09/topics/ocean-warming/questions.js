import { bank as build, question, stimulus, table } from "../../../kit.js";

const reef = stimulus(
  table(
    "One reef over six years (made up for practice)",
    ["Year", "Warmest month (°C)", "Coral that was bleached", "Live coral cover"],
    [
      ["2014", "28.4", "2%", "48%"],
      ["2015", "28.6", "4%", "48%"],
      ["2016", "31.2", "71%", "46%"],
      ["2017", "30.8", "63%", "24%"],
      ["2018", "28.7", "8%", "19%"],
      ["2019", "28.5", "3%", "21%"],
    ],
  ),
);

export const bank = build("9.6", [
  question(
    "bleach",
    1,
    "easy",
    "What happens to a coral when it bleaches?",
    [
      [
        "It grows a new layer of white shell.",
        "The white is the skeleton under the tissue.",
      ],
      ["It loses the algae that live inside it.", null],
      ["It becomes a different species of coral.", "Species do not change in this way."],
      ["It absorbs too many algae and turns green.", "It loses algae."],
    ],
    "A",
    "The algae give the coral its color and most of its food.",
    "What gives a healthy coral its color?",
  ),
  question(
    "bleach",
    1,
    "easy",
    "What is the primary cause of coral bleaching?",
    [
      [
        "Too little salt in the water",
        "This can stress corals but is not the primary cause.",
      ],
      ["Noise from boats", "This does not cause bleaching."],
      ["Too many fish on the reef", "Fish help reefs to stay healthy."],
      ["Water that is too warm", null],
    ],
    "A",
    "Heat stress makes corals push out their algae.",
    "Which change in the ocean is this topic about?",
  ),
  question(
    "bleach",
    1,
    "medium",
    "Why can a bleached coral die even if nothing else harms it?",
    [
      ["It no longer gets enough food.", null],
      ["It becomes too heavy and breaks.", "It does not become heavier."],
      ["It absorbs too much oxygen from the sea.", "This is not the problem."],
      [
        "White surfaces attract predators that eat it.",
        "This is not the primary reason.",
      ],
    ],
    "D",
    "The algae supply sugars from photosynthesis. Without them, the coral starves.",
    "What did the algae give to the coral?",
  ),
  question(
    "others",
    1,
    "medium",
    "Why do warm beaches produce more female sea turtles?",
    [
      [
        "Male eggs roll into the sea and float away.",
        "The eggs stay buried in the sand.",
      ],
      [
        "Females eat the males soon after they hatch.",
        "The young turtles go straight to the sea.",
      ],
      ["The temperature of the nest determines the sex of the young.", null],
      [
        "Males hatch at night, when no one can count them.",
        "Counting is not the reason.",
      ],
    ],
    "A",
    "In warm sand, most eggs become females. With few males, the population may fail to reproduce.",
    "What is different about a warm nest?",
  ),
  question(
    "bleach",
    5,
    "medium",
    "Which of the following conclusions do the data support?",
    [
      ["Bleaching is highest in cool years.", "It was highest in the warmest years."],
      ["Bleaching has no link to temperature.", "The two rise and fall together."],
      [
        "The reef had fully recovered by 2019.",
        "Live cover was 21%, compared with 48% in 2014.",
      ],
      ["Severe bleaching came when the water was above 30°C.", null],
    ],
    "A",
    "In 2016 and 2017, the warmest months were 31.2 and 30.8°C, and 71% and 63% of the coral bleached.",
    "Find the two years with the most bleaching.",
    reef,
  ),
  question(
    "bleach",
    6,
    "medium",
    "By what percent did live coral cover fall from 2014 to 2018?",
    [
      ["29%", "This is the difference in percentage points. Divide it by 48."],
      ["60%", null],
      ["40%", "This is the share that was left, 19 ÷ 48."],
      ["153%", "This divides by 19 rather than by 48."],
    ],
    "C",
    "(48 − 19) ÷ 48 × 100 ≈ 60%.",
    "Divide the change by the value for 2014.",
    reef,
  ),
  question(
    "others",
    1,
    "medium",
    "The bay inhabited by a cool-water fish species has warmed by 3°C. What is most likely to happen?",
    [
      [
        "It will turn into a tropical species within a year.",
        "Evolution takes many generations.",
      ],
      [
        "It will need less food and less oxygen.",
        "It will need more, because its metabolism speeds up.",
      ],
      ["It will move toward the pole or into deeper water.", null],
      ["It will grow fur to keep out the heat.", "Fish do not grow fur."],
    ],
    "A",
    "Many species of fish have shifted their ranges to remain in water that they can tolerate.",
    "Where could it find cooler water?",
  ),
  question(
    "bleach",
    7,
    "hard",
    "A park wants to help this reef survive the next warm year. Which measure could the park implement itself?",
    [
      ["Reduce other stress, such as sewage and overfishing", null],
      [
        "Paint the bleached corals to restore their color",
        "Color does not feed a coral.",
      ],
      [
        "Remove all of the fish that eat algae",
        "Without them, seaweed would smother the corals.",
      ],
      ["Lower the temperature of the ocean by 2°C", "No park can do this."],
    ],
    "C",
    "A reef that is healthy in other ways is more likely to recover from heat.",
    "What can people control near the reef?",
    reef,
  ),
]);
