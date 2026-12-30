import { bank as build, question, stimulus, table } from "../../../kit.js";

const ions = stimulus(
  table(
    "Ion concentrations in a cell and its surroundings (mM, typical values)",
    ["Ion", "Inside", "Outside", "Inside, 1 hour after a poison blocks the pump"],
    [
      ["Na⁺", "12", "145", "88"],
      ["K⁺", "140", "4", "61"],
    ],
  ),
);

export const bank = build("2.8", [
  question(
    "pump",
    1,
    "easy",
    "In one turn, what does the sodium–potassium pump move?",
    [
      ["2 Na⁺ out and 3 K⁺ in", "This interchanges the numbers."],
      ["3 Na⁺ in and 2 K⁺ out", "This reverses the directions."],
      ["3 Na⁺ out and 2 K⁺ in", null],
      ["1 Na⁺ out and 1 K⁺ in", "The numbers are not equal."],
    ],
    "A",
    "It uses one ATP to do this.",
    "Remember that more positive charge leaves than enters.",
  ),
  question(
    "pump",
    1,
    "easy",
    "What does the sodium–potassium pump require in order to function?",
    [
      ["ATP", null],
      ["Light", "Light powers photosynthesis."],
      ["A cell wall", "Animal cells have none."],
      ["A vesicle", "The pump is a protein in the membrane."],
    ],
    "D",
    "It moves ions up their gradients, which takes energy.",
    "What is the cell’s usual source of energy?",
  ),
  question(
    "gradient-power",
    1,
    "easy",
    "What are the two parts of an electrochemical gradient?",
    [
      ["Temperature and pressure", "Neither is part of it."],
      ["Size and shape", "These describe molecules."],
      ["Light and water", "These matter in photosynthesis."],
      ["Concentration and charge", null],
    ],
    "A",
    "“Electro” is about charge, and “chemical” is about concentration.",
    "Split the word in two.",
  ),
  question(
    "spot-it",
    5,
    "medium",
    "What happened after the pump was blocked?",
    [
      ["Na⁺ was pumped out faster.", "The pump had stopped."],
      ["Na⁺ leaked in, and K⁺ leaked out.", null],
      ["K⁺ became more concentrated inside.", "It fell from 140 to 61."],
      ["Both ions remained at the same levels.", "Both changed a great deal."],
    ],
    "C",
    "Each ion moved down its gradient, and nothing pushed it back.",
    "Compare the first and last columns.",
    ions,
  ),
  question(
    "spot-it",
    6,
    "medium",
    "Which evidence in the table best shows that a healthy cell uses active transport?",
    [
      ["Sodium and potassium are both positive ions.", "Charge alone does not show it."],
      [
        "The cell has more potassium than sodium inside.",
        "This compares two ions rather than the inside with the outside.",
      ],
      ["Potassium remains far higher inside than outside.", null],
      ["The concentrations are measured in mM.", "The unit is not evidence."],
    ],
    "B",
    "By diffusion alone, the two sides would become equal. Something must be working against that.",
    "Compare one ion on the two sides of the membrane.",
    ions,
  ),
  question(
    "gradient-power",
    6,
    "medium",
    "A protein brings glucose into a cell, up its gradient, as sodium flows in. A poison stops the sodium–potassium pump. What will happen to the glucose uptake?",
    [
      ["It will soon fall, because the sodium gradient disappears.", null],
      [
        "It will rise, because more sodium will be inside the cell.",
        "Sodium inside weakens the gradient.",
      ],
      [
        "It will not change, because this protein does not use ATP.",
        "It depends on ATP indirectly.",
      ],
      [
        "It will reverse direction at once and pump out all of the glucose.",
        "Nothing would pump the glucose out.",
      ],
    ],
    "C",
    "The pump keeps sodium low inside. Without it, sodium has no reason to flow in and pull glucose along.",
    "What powers the protein, and what keeps that power going?",
  ),
  question(
    "pump",
    2,
    "hard",
    "How does each turn of the pump affect the charge across the membrane?",
    [
      [
        "It makes the inside more positive, because potassium enters.",
        "More positive charge leaves than enters.",
      ],
      [
        "It has no effect, because both ions are positive.",
        "The numbers of ions differ.",
      ],
      [
        "It makes the inside neutral, because ATP is used.",
        "ATP does not cancel the charge.",
      ],
      ["It makes the inside more negative, because more positives leave.", null],
    ],
    "B",
    "Three positive charges go out, and two come in, for a net loss of one.",
    "Add up the charges that cross in each direction.",
  ),
  question(
    "spot-it",
    3,
    "hard",
    "A scientist thinks that root cells take in a mineral by active transport. Which result would best support this?",
    [
      [
        "Uptake is faster in warm soil than in cold soil.",
        "Many processes speed up when it is warmer.",
      ],
      ["Uptake continues until the inside is much more concentrated.", null],
      [
        "Uptake happens through a protein in the membrane.",
        "Facilitated diffusion uses proteins as well.",
      ],
      [
        "Uptake is higher in soil with more of the mineral.",
        "This fits diffusion as well.",
      ],
    ],
    "C",
    "Diffusion would stop when the two sides were equal.",
    "Which result could passive transport not explain?",
  ),
]);
