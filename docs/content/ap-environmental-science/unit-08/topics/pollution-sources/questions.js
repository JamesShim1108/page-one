import { bank as build, question, stimulus, table } from "../../../kit.js";

const stream = stimulus(
  table(
    "Nitrate in one stream (made up for practice)",
    ["Distance (km)", "Nitrate (mg/L)"],
    [
      ["0", "1.0"],
      ["2", "1.1"],
      ["4", "8.6"],
      ["6", "7.9"],
      ["8", "7.1"],
    ],
  ),
);

export const bank = build("8.1", [
  question(
    "pair",
    1,
    "easy",
    "Which is a point source of pollution?",
    [
      [
        "Fertilizer that washes off the farms of a whole valley",
        "Many fields add to it, so no single place can be named.",
      ],
      ["A pipe from a factory", null],
      ["Oil that rain washes off city streets", "It comes from thousands of cars."],
      ["Pesticide that drifts from sprayed orchards", "It spreads over a wide area."],
    ],
    "C",
    "You can go to the pipe and measure what comes out.",
    "Which one could you point at?",
  ),
  question(
    "pair",
    1,
    "easy",
    "Which is a nonpoint source of pollution?",
    [
      ["The smokestack of a steel mill", "It is one place."],
      ["A leaking tank under a gas station", "It is one place that can be found."],
      ["The outlet of a sewage plant", "It is one pipe."],
      ["Runoff from suburban lawns", null],
    ],
    "A",
    "The fertilizer and pesticide come from thousands of yards.",
    "Which one comes from many places at once?",
  ),
  question(
    "control",
    1,
    "medium",
    "Why is nonpoint pollution harder to control than point pollution?",
    [
      ["No single source can be found.", null],
      [
        "It is always more poisonous than pollution from a pipe.",
        "The difference is about where it comes from.",
      ],
      ["It happens only in countries that have no laws.", "It happens everywhere."],
      ["It never reaches rivers or lakes, so no one can see it.", "It often does."],
    ],
    "B",
    "Inspectors can test a pipe and fine its owner. They cannot do this with every lawn and field.",
    "What does an inspector need to know?",
  ),
  question(
    "pair",
    5,
    "medium",
    "What do the data suggest about the source of the nitrate?",
    [
      [
        "It is spread evenly along the whole stream.",
        "The level would then rise a little at each point.",
      ],
      [
        "It lies above the first place that was tested.",
        "The level was low at 0 and 2 km.",
      ],
      ["It enters between 2 and 4 km.", null],
      ["It enters the stream at about 8 km.", "The level is falling by then."],
    ],
    "A",
    "Nitrate jumps from 1.1 to 8.6 mg/L between 2 and 4 km, which is a sign of a point source.",
    "Where does the level change suddenly?",
    stream,
  ),
  question(
    "pair",
    6,
    "medium",
    "By what percent does nitrate fall from 4 km to 8 km?",
    [
      ["1.5%", "This is the change in mg/L and not a percent."],
      ["21%", "This divides by the later value, 7.1."],
      ["83%", "This is the share that is still there at 8 km."],
      ["17%", null],
    ],
    "B",
    "(8.6 − 7.1) ÷ 8.6 × 100 ≈ 17%.",
    "Divide the change by the value at 4 km.",
    stream,
  ),
  question(
    "control",
    7,
    "medium",
    "Which step would best reduce nonpoint pollution of a river by farms?",
    [
      [
        "Put a meter on the pipe of the nearest factory",
        "This deals with a point source.",
      ],
      ["Plant strips of trees along the banks", null],
      [
        "Move the river away from the farms with a new canal",
        "This is costly and would not stop the runoff.",
      ],
      [
        "Fine the owner of one field that is far from the river",
        "One field is a small part of the problem.",
      ],
    ],
    "A",
    "The plants slow the runoff and take up nutrients from all of the fields beside the river.",
    "What could catch runoff from many fields at once?",
  ),
  question(
    "control",
    1,
    "medium",
    "A feedlot with 5,000 cattle sends its waste into a creek through one ditch. How should it be classified?",
    [
      [
        "As a nonpoint source, because it has many animals",
        "The number of animals does not decide this.",
      ],
      [
        "As a nonpoint source, because it is a kind of farm",
        "Farms can have point sources.",
      ],
      ["As a point source, because the ditch can be identified", null],
      [
        "As neither one, because manure is a natural material",
        "Natural materials can pollute.",
      ],
    ],
    "A",
    "What matters is that the pollution comes out at one place that can be found.",
    "Can you point at the place where it enters the creek?",
  ),
  question(
    "pair",
    4,
    "hard",
    "A student wants to find out whether a river’s pollution comes from a point source. Which plan is best?",
    [
      ["Test the water at many places along the river", null],
      [
        "Ask people along the river which factory they like least",
        "Opinions are not measurements.",
      ],
      [
        "Test the river at one place every day for a year",
        "This shows change over time and not over distance.",
      ],
      [
        "Test the water once at the mouth of the river",
        "One sample cannot show where the pollution enters.",
      ],
    ],
    "C",
    "A sudden jump between two places points to a source between them.",
    "How did the stream table show the source?",
  ),
]);
