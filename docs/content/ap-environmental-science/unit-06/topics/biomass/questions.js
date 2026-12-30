import { bank as build, question, stimulus, table } from "../../../kit.js";

const stoves = stimulus(
  table(
    "Two ways to cook for one family (made up for practice)",
    ["Measure", "Open fire", "Closed stove with a chimney"],
    [
      ["Wood used (kg/day)", "8.0", "4.5"],
      ["Particulates in the kitchen (µg/m³)", "900", "120"],
    ],
  ),
);

export const bank = build("6.7", [
  question(
    "what",
    1,
    "easy",
    "Which is a biomass fuel?",
    [
      ["Coal", "It is a fossil fuel."],
      ["Charcoal", null],
      ["Uranium", "It is a metal that is mined."],
      ["Natural gas", "It is a fossil fuel as well."],
    ],
    "C",
    "Charcoal is made from wood, so its energy came from plants that lived not long ago.",
    "Which one comes from trees?",
  ),
  question(
    "what",
    1,
    "easy",
    "Why do many people in developing countries cook with wood?",
    [
      ["It makes no smoke.", "It makes a great deal."],
      ["It is required by law.", "This is not the usual reason."],
      [
        "It gives more energy per kilogram than any other fuel.",
        "Coal, oil, and gas all give more.",
      ],
      ["It is easy to find and costs little.", null],
    ],
    "A",
    "Families can gather it themselves, even where there is no gas or electricity.",
    "Consider price and access.",
  ),
  question(
    "what",
    1,
    "medium",
    "Why is burning wood indoors harmful to health?",
    [
      ["It releases harmful smoke.", null],
      [
        "It releases dangerous radiation.",
        "Wood smoke is not a source of dangerous radiation.",
      ],
      ["It dries out drinking water.", "This is not the main harm."],
      ["It raises the level of oxygen in the room.", "Burning uses oxygen."],
    ],
    "C",
    "Particulates damage the lungs, and carbon monoxide keeps blood from carrying oxygen.",
    "What is in smoke?",
  ),
  question(
    "neutral",
    1,
    "medium",
    "Why is burning wood sometimes called carbon neutral?",
    [
      ["Wood contains no carbon at all.", "About half of dry wood is carbon."],
      ["Wood smoke contains no carbon dioxide.", "It contains a great deal."],
      ["The tree absorbed that carbon while it grew.", null],
      [
        "The carbon turns into ash and stays on the ground.",
        "Most of it goes into the air.",
      ],
    ],
    "A",
    "The carbon was in the air not long ago. If new trees grow, they take it in again.",
    "Where did the tree get its carbon?",
  ),
  question(
    "ethanol",
    1,
    "medium",
    "What is a drawback of ethanol made from corn?",
    [
      [
        "It cannot be burned in the engine of a car.",
        "Many cars can burn a mix of ethanol and gasoline.",
      ],
      [
        "It adds more ancient carbon than gasoline does.",
        "Its carbon came from the air not long ago.",
      ],
      ["It is made from a nonrenewable crop.", "Corn is planted again each year."],
      ["It takes nearly as much energy to make as it gives.", null],
    ],
    "A",
    "Tractors, fertilizer, and distilling all take energy, so the return on the investment is low.",
    "How much energy does it take to grow corn and distill the alcohol?",
  ),
  question(
    "what",
    6,
    "medium",
    "How much wood would a family save in a year of 365 days with the closed stove?",
    [
      ["3.5 kg", "This is the saving for one day."],
      ["1,277.5 kg", null],
      ["1,642.5 kg", "This is what the closed stove uses in a year."],
      ["2,920 kg", "This is what the open fire uses in a year."],
    ],
    "A",
    "8.0 − 4.5 = 3.5 kg a day. 3.5 × 365 = 1,277.5 kg.",
    "Find the saving for one day first.",
    stoves,
  ),
  question(
    "ethanol",
    6,
    "medium",
    "It takes 50 MJ of energy to make fuel A, which holds 65 MJ, and 10 MJ to make fuel B, which holds 40 MJ. Which of the following statements is correct?",
    [
      [
        "Fuel A has the better ratio, because it holds more energy.",
        "Compare the energy out with the energy in.",
      ],
      ["The two fuels have the same ratio.", "65 ÷ 50 = 1.3 and 40 ÷ 10 = 4.0."],
      ["Fuel B has the better ratio, 4.0 compared with 1.3.", null],
      [
        "Fuel B has the better ratio, 30 compared with 15.",
        "These are differences rather than ratios.",
      ],
    ],
    "A",
    "Energy return on energy investment is energy out ÷ energy in. A: 65 ÷ 50 = 1.3. B: 40 ÷ 10 = 4.0.",
    "Divide the energy out by the energy in.",
  ),
  question(
    "neutral",
    7,
    "hard",
    "A company says, “Our power plant burns wood, so it is carbon neutral.” Which fact would weaken this claim most?",
    [
      ["The forests that supply it are not replanted.", null],
      [
        "The wood was once part of living trees.",
        "This is why people make the claim at all.",
      ],
      [
        "The plant’s chimney is 60 meters tall.",
        "Its height does not change the carbon.",
      ],
      ["The plant makes electricity day and night.", "This does not concern carbon."],
    ],
    "D",
    "If no trees grow back, the carbon remains in the air. The claim depends on regrowth.",
    "What must happen after the trees are burned for the claim to be true?",
  ),
]);
