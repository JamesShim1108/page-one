import { bank as build, question, stimulus, table } from "../../../kit.js";

const rate = stimulus(
  table(
    "Rate at which a sugar enters cells (data made up for practice)",
    ["Sugar outside (mM)", "Rate"],
    [
      ["1", "20"],
      ["2", "36"],
      ["5", "62"],
      ["10", "78"],
      ["20", "80"],
      ["40", "80"],
    ],
  ),
);

export const bank = build("2.6", [
  question(
    "doors",
    1,
    "easy",
    "How is facilitated diffusion like simple diffusion?",
    [
      ["Both need a membrane protein.", "Only facilitated diffusion does."],
      ["Both need ATP.", "Neither does."],
      ["Both move substances down a gradient.", null],
      [
        "Both move only small nonpolar molecules.",
        "Facilitated diffusion moves polar molecules and ions.",
      ],
    ],
    "A",
    "In both, the gradient does the work.",
    "What is true of all passive transport?",
  ),
  question(
    "doors",
    1,
    "easy",
    "What do aquaporins do?",
    [
      ["They let water cross the membrane quickly.", null],
      [
        "They use ATP to pump water out of the cell.",
        "They are channels rather than pumps.",
      ],
      ["They keep all water from entering.", "They do the reverse."],
      ["They turn water into oxygen.", "This occurs in photosynthesis."],
    ],
    "B",
    "They are channel proteins for water.",
    "“Aqua” means water, and “pore” means a small hole.",
  ),
  question(
    "charge",
    1,
    "easy",
    "Potassium ions (K⁺) flow out of a cell. What happens to the inside of the cell?",
    [
      ["It becomes more positive.", "Positive charge is leaving."],
      ["It loses all of its water.", "Water does not have to follow in this way."],
      ["Its charge does not change.", "Ions carry charge with them."],
      ["It becomes more negative.", null],
    ],
    "A",
    "Losing positive charge leaves the inside more negative.",
    "Follow the plus signs.",
  ),
  question(
    "saturation",
    5,
    "medium",
    "Why does the rate level off above 10 to 20 mM?",
    [
      ["The sugar has run out.", "There is more sugar outside at each step."],
      ["The transport proteins are all in use.", null],
      ["The cell has used up its ATP.", "Facilitated diffusion does not use ATP."],
      [
        "The sugar has begun to leave through the bilayer.",
        "Sugar hardly crosses the bilayer.",
      ],
    ],
    "C",
    "With every carrier busy, more sugar outside cannot make it enter any faster.",
    "Consider a store with only so many doors.",
    rate,
  ),
  question(
    "saturation",
    6,
    "medium",
    "Which change would most likely raise the highest rate in the table?",
    [
      ["Raising the sugar outside to 80 mM", "The rate has already leveled off."],
      ["Adding a poison that stops the making of ATP", "This process does not need ATP."],
      ["Adding more carrier proteins to the membrane", null],
      [
        "Removing the gradient across the membrane",
        "Without it, there would be no net movement.",
      ],
    ],
    "A",
    "The number of proteins sets the limit.",
    "What is in short supply on the flat part of the curve?",
    rate,
  ),
  question(
    "doors",
    6,
    "medium",
    "A student writes, “Glucose uses a protein to enter the cell, so this must be active transport.” What is the best correction?",
    [
      [
        "Glucose never uses a protein, because it is nonpolar.",
        "Glucose is polar and needs a protein.",
      ],
      [
        "All transport through a protein needs ATP, so the student is right.",
        "Facilitated diffusion does not.",
      ],
      [
        "Only ions can use proteins, so this must be simple diffusion.",
        "Glucose uses carriers.",
      ],
      ["If glucose moves from high to low, it needs a protein but no energy.", null],
    ],
    "B",
    "What makes transport active is energy, which is needed to move up a gradient.",
    "Check the direction before you name the process.",
  ),
  question(
    "saturation",
    2,
    "hard",
    "On a graph of rate against concentration, line A rises in a straight line, and line B rises and then levels off. Which of the following statements is best?",
    [
      ["A is simple diffusion, and B uses transport proteins.", null],
      [
        "A uses transport proteins, and B is simple diffusion.",
        "Simple diffusion does not level off.",
      ],
      [
        "Both are active transport, because the rate increases.",
        "A rising rate does not show that energy is used.",
      ],
      [
        "B has stopped moving the substance after it levels off.",
        "It continues at its highest rate.",
      ],
    ],
    "B",
    "A limited number of proteins gives a highest rate. A bilayer has no such limit.",
    "Which process can run out of helpers?",
  ),
  question(
    "charge",
    6,
    "hard",
    "A mutation causes a cell’s sodium channels to remain closed. The gradient for sodium is normal. What is the most direct effect?",
    [
      [
        "Sodium will cross the bilayer directly.",
        "Ions cannot do this in useful amounts.",
      ],
      ["Sodium will not be able to enter.", null],
      ["The channels will use ATP to open.", "Channels do not pump."],
      [
        "Sodium will change into potassium.",
        "One element does not turn into another in a cell.",
      ],
    ],
    "A",
    "A gradient can push only if there is a way through.",
    "Two things are needed: a gradient and an open path.",
  ),
]);
