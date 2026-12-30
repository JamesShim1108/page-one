import { bank as build, question, stimulus, table } from "../../../kit.js";

const uv = stimulus(
  table(
    "Ozone and skin cancer in four regions (made up for practice)",
    [
      "Region",
      "Ozone (Dobson units)",
      "UV at the ground (index)",
      "New cases of skin cancer per 100,000",
    ],
    [
      ["K", "350", "4", "12"],
      ["L", "310", "6", "21"],
      ["M", "280", "8", "34"],
      ["N", "250", "10", "49"],
    ],
  ),
);

export const bank = build("9.1", [
  question(
    "shield",
    1,
    "easy",
    "What does ozone in the stratosphere do for life on Earth?",
    [
      [
        "It traps heat that keeps the oceans from freezing.",
        "This is the work of greenhouse gases.",
      ],
      ["It absorbs ultraviolet light.", null],
      [
        "It supplies most of the oxygen that animals breathe.",
        "The oxygen that we breathe is O₂.",
      ],
      [
        "It makes clouds that carry rain over the land.",
        "Clouds form lower down, from water.",
      ],
    ],
    "C",
    "Less UV reaches the ground, so living cells are damaged less.",
    "What does sunscreen protect you from?",
  ),
  question(
    "loss",
    1,
    "easy",
    "Which chemicals are the main human cause of ozone loss in the stratosphere?",
    [
      ["Nitrates from fertilizer on farms", "They pollute water."],
      ["Sulfur compounds from burning coal", "They cause acid rain."],
      [
        "Heavy metals from mines and old paint",
        "They are toxic, but they do not reach the stratosphere.",
      ],
      ["Chlorofluorocarbons", null],
    ],
    "A",
    "CFCs were used in refrigerators, air conditioners, and spray cans.",
    "Which ones contain chlorine?",
  ),
  question(
    "loss",
    1,
    "medium",
    "Why can one chlorine atom destroy thousands of ozone molecules?",
    [
      ["It is set free after each reaction.", null],
      ["It splits into thousands of smaller atoms.", "Atoms do not split in this way."],
      [
        "It is thousands of times as large as ozone.",
        "It is smaller than an ozone molecule.",
      ],
      ["It pulls ozone down to the ground.", "The reactions happen in the stratosphere."],
    ],
    "B",
    "The chlorine takes an oxygen atom, lets it go, and is ready to react again.",
    "Is the chlorine used up?",
  ),
  question(
    "loss",
    1,
    "medium",
    "Why does the ozone hole form over Antarctica in its spring?",
    [
      ["Penguins release gases that destroy ozone.", "Animals do not release CFCs."],
      ["Ships burn more fuel there in the spring.", "This is not the cause."],
      ["Sunlight returns and frees chlorine from ice crystals.", null],
      [
        "The ground becomes hot and lifts the ozone away.",
        "Antarctica is still very cold.",
      ],
    ],
    "D",
    "In winter, ice crystals in cold clouds hold chlorine. In spring, sunlight sets it free all at once.",
    "What comes back in spring after a long, dark winter?",
  ),
  question(
    "shield",
    5,
    "medium",
    "What do the data demonstrate?",
    [
      [
        "Regions with more ozone have more skin cancer.",
        "Region K has the most ozone and the fewest cases.",
      ],
      ["UV at the ground does not depend on ozone.", "It rises as ozone falls."],
      ["Skin cancer is the same in every region.", "It goes from 12 to 49."],
      ["Regions with less ozone have more UV and more skin cancer.", null],
    ],
    "B",
    "As ozone falls from 350 to 250 units, the UV index rises from 4 to 10 and cases from 12 to 49.",
    "Follow the three columns down.",
    uv,
  ),
  question(
    "shield",
    6,
    "medium",
    "How many times as many new cases per 100,000 does region N have as region K?",
    [
      ["37 times", "This is the difference, 49 − 12."],
      ["4.1 times", null],
      ["2.5 times", "This compares the UV index, 10 ÷ 4."],
      ["0.24 times", "This is 12 ÷ 49. Turn the division around."],
    ],
    "A",
    "49 ÷ 12 ≈ 4.1.",
    "Divide the larger number by the smaller one.",
    uv,
  ),
  question(
    "shield",
    1,
    "medium",
    "A student says, “The hole in the ozone layer lets in heat, and this causes global warming.” What is the error?",
    [
      ["The ozone layer has never had a hole.", "Scientists measure it each year."],
      ["Global warming is caused by less sunlight.", "This is not the cause."],
      ["The hole lets in ultraviolet light, and warming comes from trapped heat.", null],
      [
        "Ozone loss makes the Earth much darker.",
        "Ozone blocks very little visible light.",
      ],
    ],
    "A",
    "Ozone loss and climate change have different causes and different effects.",
    "What does ozone block, and what do greenhouse gases trap?",
  ),
  question(
    "shield",
    7,
    "hard",
    "Which group would benefit most directly if the ozone layer recovered?",
    [
      ["People with light skin who work outdoors", null],
      [
        "Fish that live in the deepest parts of the ocean",
        "UV light does not reach them.",
      ],
      ["Miners who work underground all day", "They receive little sunlight at work."],
      ["People who live near noisy airports", "Noise is unrelated to ozone."],
    ],
    "C",
    "They receive the most UV light and have the highest risk of skin cancer.",
    "Who receives the most ultraviolet light?",
  ),
]);
