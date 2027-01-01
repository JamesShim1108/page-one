import { bank as build, question, stimulus, table } from "../../../kit.js";

const observations = stimulus(
  table(
    "Observations from four trials (data made up for practice)",
    ["Trial", "What was done", "What was seen"],
    [
      ["1", "Water was heated to 100°C", "Bubbles formed"],
      ["2", "Two clear solutions were mixed at 22°C", "A white solid formed"],
      ["3", "Salt was stirred into water", "The salt disappeared"],
      ["4", "A solid was warmed gently", "It became a liquid"],
    ],
  ),
);

export const bank = build("4.1", [
  question(
    "two-changes",
    1,
    "easy",
    "Which of the following is a chemical change?",
    [
      [
        "Water boils in a pot.",
        "Water becomes water vapor, which is the same substance.",
      ],
      ["Sugar dissolves in tea.", "This makes a mixture. The sugar is still sugar."],
      ["Butter melts in a pan.", "Melting is a change of state."],
      ["Wood burns in a fire.", null],
    ],
    "B",
    "Burning turns wood into carbon dioxide, water, and ash, which are new substances.",
    "A substance that dissolves seems to vanish, but it can be recovered.",
  ),
  question(
    "the-clues",
    2,
    "easy",
    "Which observation is the strongest evidence of a chemical change?",
    [
      ["Mixing two clear solutions produces a yellow solid.", null],
      ["A liquid turns into a solid in a freezer.", "Freezing is a change of state."],
      [
        "A blue solution becomes lighter when water is added.",
        "The color is only spread through more liquid.",
      ],
      [
        "A gas fills a balloon when it is warmed.",
        "The gas expands, but it is the same gas.",
      ],
    ],
    "C",
    "A precipitate with a new color shows that a new substance has formed.",
    "Dilution changes how dark a color is. It does not make a new substance.",
  ),
  question(
    "the-clues",
    1,
    "easy",
    "What is a precipitate?",
    [
      [
        "A gas that bubbles out of a solution",
        "A gas can be a sign of a reaction, but it is not a precipitate.",
      ],
      [
        "A liquid that floats on top of another liquid",
        "These are two liquids that do not mix.",
      ],
      ["A solid that forms when solutions are mixed", null],
      [
        "A solid that dissolves when water is added",
        "A precipitate comes out of solution.",
      ],
    ],
    "D",
    "Ions from the two solutions join to form a solid that does not dissolve.",
    "Precipitates appear in a solution. They do not disappear into it.",
  ),
  question(
    "the-clues",
    6,
    "medium",
    "Based on the table, in which trial did a chemical change most likely occur?",
    [
      ["Trial 1", "Water was boiling, so the bubbles were water vapor."],
      ["Trial 2", null],
      ["Trial 3", "The salt dissolved to make a mixture."],
      ["Trial 4", "The solid melted, which is a change of state."],
    ],
    "A",
    "A solid formed when two clear solutions were mixed, and the temperature remained at 22°C, so nothing froze.",
    "For the bubbles in trial 1, ask what the gas was.",
    observations,
  ),
  question(
    "two-changes",
    1,
    "medium",
    "A piece of dry ice (solid CO₂) is dropped into warm water, and thick white fog pours out. What type of change happens to the CO₂?",
    [
      [
        "A chemical change, because fog is a new substance",
        "The fog is water from the air that has condensed into drops.",
      ],
      [
        "A chemical change, because a gas is produced",
        "The gas is CO₂, the same substance as the solid.",
      ],
      ["A physical change, because solid CO₂ becomes gaseous CO₂", null],
      [
        "A physical change, because CO₂ melts and then freezes",
        "The solid turns directly into a gas.",
      ],
    ],
    "B",
    "The CO₂ sublimes. The molecules move apart, but they are still CO₂.",
    "Gas is a clue for a reaction only if the gas is a new substance.",
  ),
  question(
    "the-clues",
    2,
    "medium",
    "A student sees bubbles when a tablet is dropped into water at 20°C. Which test would best show that a chemical change occurred?",
    [
      [
        "Measure how long the bubbles last.",
        "This tells how fast the gas forms rather than what it is.",
      ],
      [
        "Drop the tablet into a larger amount of water.",
        "The amount of water does not identify the gas.",
      ],
      [
        "Weigh the tablet before it is dropped into the water.",
        "One mass does not show that a new substance formed.",
      ],
      ["Collect the gas and determine which substance it is.", null],
    ],
    "A",
    "If the gas is not water vapor or air, a new substance has formed.",
    "The question is about identity, so the test must identify the gas.",
  ),
  question(
    "two-changes",
    6,
    "medium",
    "A student says, “Dissolving salt in water is a chemical change, because the salt disappears.” Which observation best challenges the student’s reason?",
    [
      ["When the water evaporates, solid salt is left.", null],
      [
        "Salt water boils at a slightly higher temperature than pure water.",
        "This is a property of the mixture and does not address whether the salt is gone.",
      ],
      [
        "Salt dissolves faster in hot water than it does in cold water.",
        "The speed does not show what happens to the salt.",
      ],
      [
        "The mass of the salt water is greater than that of the water alone.",
        "This shows that the salt adds mass, but it does not show that it is still salt.",
      ],
    ],
    "D",
    "Getting the same salt back shows that it did not turn into another substance.",
    "“Disappear” means only that you cannot see it. Identify proof that it is still there and unchanged.",
  ),
  question(
    "the-clues",
    6,
    "hard",
    "A copper wire glows red when a current passes through it. When the current stops, the wire cools, and its appearance and mass are unchanged. A second wire, heated in a flame, turns black and gains mass. Which of the following conclusions is best supported?",
    [
      [
        "Both wires changed chemically, because both released light or changed color.",
        "Light and color are clues, but the first wire returned to its first state.",
      ],
      [
        "Only the second wire changed chemically, because its mass and color changed permanently.",
        null,
      ],
      [
        "Only the first wire changed chemically, because light was released.",
        "The light came from the hot metal, which was still copper afterward.",
      ],
      [
        "Neither wire changed chemically, because both were still solid.",
        "A new solid can form. Copper oxide is a black solid.",
      ],
    ],
    "A",
    "The second wire joined with oxygen from the air. This added mass and made a black compound, copper oxide.",
    "A clue such as light needs a check: is the substance different afterward?",
  ),
]);
