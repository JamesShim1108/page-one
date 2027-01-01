import { bank as build, question } from "../../../kit.js";

export const bank = build("1.8", [
  question(
    "gross-and-net",
    6,
    "easy",
    "The GPP of a pond is 5,200 kcal/m²/yr, and its producers use 3,100 kcal/m²/yr in respiration. What is the NPP?",
    [
      ["1,700 kcal/m²/yr", "This is a subtraction error. Check 5,200 − 3,100 again."],
      ["2,100 kcal/m²/yr", null],
      ["3,100 kcal/m²/yr", "This is the energy used in respiration."],
      ["8,300 kcal/m²/yr", "This adds respiration instead of subtracting it."],
    ],
    "D",
    "NPP = GPP − R = 5,200 − 3,100 = 2,100 kcal/m²/yr.",
    "Net is always less than gross.",
  ),
  question(
    "gross-and-net",
    1,
    "easy",
    "Which quantity shows how much energy is available to the consumers in an ecosystem?",
    [
      ["Gross primary productivity", "Part of it is used by the producers themselves."],
      [
        "The energy used in producers’ respiration",
        "This energy is released as heat and cannot be eaten.",
      ],
      [
        "The total sunlight that reaches the ground",
        "Producers capture only a small part of the sunlight.",
      ],
      ["Net primary productivity", null],
    ],
    "A",
    "NPP is the energy stored in the producers’ tissues, which is what consumers can eat.",
    "Gross counts everything made. Net counts what is left to eat.",
  ),
  question(
    "comparing-ecosystems",
    1,
    "medium",
    "Why is the NPP of a desert low, even though it receives a lot of sunlight?",
    [
      ["Water limits photosynthesis there.", null],
      [
        "There is too little carbon dioxide in desert air.",
        "The air has about the same amount of CO₂ everywhere.",
      ],
      ["Desert plants do not carry out respiration.", "All plants respire."],
      [
        "Strong sunlight stops photosynthesis in every plant.",
        "Desert plants do photosynthesize when they have water.",
      ],
    ],
    "D",
    "Productivity is held back by whatever is in shortest supply, and in a desert that is water.",
    "Plenty of one resource cannot compensate for a shortage of another.",
  ),
  question(
    "light-in-water",
    1,
    "medium",
    "Which color of light reaches the greatest depth in very clear ocean water?",
    [
      ["Red", "Red light is mostly absorbed in the top meter."],
      ["Orange", "Orange light is absorbed soon after red."],
      ["Blue", null],
      [
        "All colors reach the same depth",
        "Water absorbs some colors faster than others.",
      ],
    ],
    "A",
    "Blue light is absorbed least by water, so it can go deeper than 100 meters in the clearest water.",
    "This is also why objects look blue in deep water.",
  ),
  question(
    "gross-and-net",
    6,
    "medium",
    "A forest has an NPP of 9,000 kcal/m²/yr. Its producers use 60% of their GPP in respiration. What is the GPP?",
    [
      ["5,400 kcal/m²/yr", "This is 60% of the NPP."],
      ["14,400 kcal/m²/yr", "This adds 60% of the NPP to the NPP."],
      ["15,000 kcal/m²/yr", "This divides by 0.60 instead of by 0.40."],
      ["22,500 kcal/m²/yr", null],
    ],
    "C",
    "If 60% is used, NPP is 40% of GPP. Therefore, GPP = 9,000/0.40 = 22,500 kcal/m²/yr.",
    "NPP is the part that is left, so divide by the share that is left.",
  ),
  question(
    "comparing-ecosystems",
    5,
    "medium",
    "Ecosystem 1 has an NPP of 2,000 g/m²/yr and covers 10 km². Ecosystem 2 has an NPP of 125 g/m²/yr and covers 400 km². Which comparison is correct?",
    [
      [
        "Ecosystem 1 has the greater NPP per square meter and the greater total production.",
        "The total for ecosystem 2 is greater, because it is so large.",
      ],
      [
        "Ecosystem 1 has the greater NPP per square meter, but ecosystem 2 has the greater total production.",
        null,
      ],
      [
        "Ecosystem 2 has the greater NPP per square meter and the greater total production.",
        "125 is less than 2,000.",
      ],
      [
        "The two ecosystems have equal total production.",
        "The totals are in the ratio of 20,000 to 50,000.",
      ],
    ],
    "A",
    "Multiply by area: 2,000 × 10 = 20,000, and 125 × 400 = 50,000, in the same units.",
    "A rate per square meter and a total are different questions. This is how the open ocean can matter so much.",
  ),
  question(
    "gross-and-net",
    4,
    "hard",
    "To measure productivity, a student places pond water with algae in a clear bottle and in a dark bottle for one day. In the clear bottle, oxygen rises by 5 mg/L. In the dark bottle, it falls by 3 mg/L. What is the gross productivity, in mg of O₂ per liter per day?",
    [
      ["2", "This subtracts the two changes."],
      ["5", "This is net productivity, which is what the clear bottle shows."],
      ["8", null],
      ["3", "This is respiration, which is what the dark bottle shows."],
    ],
    "B",
    "The clear bottle shows photosynthesis minus respiration, 5. The dark bottle shows respiration, 3. Gross = 5 + 3 = 8.",
    "Algae in the light are also respiring, so the clear bottle shows only the net.",
  ),
  question(
    "light-in-water",
    1,
    "hard",
    "A river begins carrying a large amount of sediment into a clear bay. Which prediction about the seagrass on the bottom is best?",
    [
      ["Its GPP will fall, because less light reaches it.", null],
      [
        "Its GPP will rise, because sediment reflects light downward.",
        "Sediment scatters and absorbs light, so less gets through.",
      ],
      [
        "Its respiration will stop, because the water is darker.",
        "Respiration does not need light.",
      ],
      [
        "Its NPP will rise, because it no longer must photosynthesize.",
        "With less photosynthesis, there is less energy to store.",
      ],
    ],
    "C",
    "Turbid water blocks light. Photosynthesis slows, but respiration continues, so NPP falls as well.",
    "Darkness slows photosynthesis rather than respiration.",
  ),
]);
