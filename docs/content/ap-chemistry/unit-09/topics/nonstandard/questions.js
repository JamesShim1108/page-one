import { bank as build, question, stimulus, table } from "../../../kit.js";

const cell = stimulus(
  table(
    "Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), E° = 1.10 V",
    ["Cell", "[Zn²⁺] (M)", "[Cu²⁺] (M)"],
    [
      ["1", "1.0", "1.0"],
      ["2", "0.10", "1.0"],
      ["3", "1.0", "0.010"],
    ],
  ),
);

export const bank = build("9.10", [
  question(
    "q",
    3,
    "easy",
    "Which cell has the largest voltage?",
    [
      ["Cell 1", "Its Q is 1, so its voltage is E°."],
      ["Cell 2", null],
      ["All three are equal.", "The concentrations differ."],
      ["Cell 3", "Its Q is 100, so its voltage is below E°."],
    ],
    "D",
    "Q = 0.10/1.0 = 0.10, so it is the farthest from equilibrium.",
    "Find Q for each one.",
    cell,
  ),
  question(
    "nernst",
    1,
    "easy",
    "What is the voltage of a cell that has reached equilibrium?",
    [
      ["E°", "This is the voltage at Q = 1."],
      ["1.10 V", "This is E° for one cell."],
      ["It depends on K.", "At equilibrium, it is always the same."],
      ["0 V", null],
    ],
    "A",
    "There is no net reaction, so nothing pushes electrons through the wire.",
    "What does a dead battery give?",
  ),
  question(
    "q",
    5,
    "medium",
    "What is Q for cell 3?",
    [
      ["100", null],
      ["1.0", "The two concentrations are not equal."],
      ["1.10", "This is the voltage."],
      ["0.010", "Zn²⁺ is the product, so it belongs in the numerator."],
    ],
    "D",
    "[Zn²⁺]/[Cu²⁺] = 1.0/0.010 = 100.",
    "Omit the solids.",
    cell,
  ),
  question(
    "q",
    6,
    "medium",
    "In a Zn/Cu cell, water is added to the Cu²⁺ solution. What happens to the voltage?",
    [
      [
        "It rises, because there is more solution.",
        "The concentration matters rather than the volume.",
      ],
      ["It does not change, because water does not react.", "[Cu²⁺] changes."],
      ["It falls, because [Cu²⁺] falls and Q rises.", null],
      ["It becomes 0 at once.", "The cell is not at equilibrium yet."],
    ],
    "D",
    "The cell is closer to equilibrium.",
    "What happens to [Cu²⁺], and then to Q?",
  ),
  question(
    "nernst",
    6,
    "medium",
    "Why does the voltage of a battery fall as it is used?",
    [
      ["Its electrons are used up.", "Electrons go around the circuit."],
      ["E° becomes smaller.", "E° is a constant at a given temperature."],
      ["The activation energy rises.", "This does not set the voltage."],
      ["Q gets closer to K.", null],
    ],
    "B",
    "Reactants are used up and products accumulate.",
    "Which quantity changes as the reaction continues?",
  ),
  question(
    "concentration",
    6,
    "medium",
    "A concentration cell has Ag electrodes in 0.010 M and 1.0 M Ag⁺. What happens as it runs?",
    [
      ["Nothing, because E° = 0", "The concentrations are not equal, so E is not 0."],
      ["The two concentrations become more equal.", null],
      [
        "Electrons flow to the 0.010 M side.",
        "Reduction occurs on the concentrated side.",
      ],
      [
        "The 1.0 M side becomes more concentrated.",
        "The cell moves toward equal concentrations.",
      ],
    ],
    "A",
    "Ag dissolves on the dilute side, and Ag⁺ turns into Ag on the concentrated side.",
    "What is equilibrium for this cell?",
  ),
  question(
    "nernst",
    4,
    "medium",
    "Why is Le Châtelier’s principle not appropriate for explaining a change in the voltage of a working cell?",
    [
      ["It is only for gases.", "It works for solutions as well."],
      ["It is only for heating and cooling.", "It covers several types of stress."],
      ["A working cell is not at equilibrium.", null],
      ["A cell contains solids.", "This does not matter."],
    ],
    "A",
    "Compare Q with K in place of it.",
    "For which systems is the principle meant?",
  ),
  question(
    "nernst",
    5,
    "hard",
    "For a cell at 298 K with n = 2 and E° = 0.80 V, Q = 1.0 × 10⁴. What is E? (RT/F = 0.0257 V)",
    [
      ["0.68 V", null],
      ["0.56 V", "Divide by n = 2."],
      ["0.75 V", "Use ln rather than log."],
      ["0.92 V", "Q > 1, so the voltage is lower than E°."],
    ],
    "C",
    "E = 0.80 − (0.0257/2) ln(10⁴) = 0.80 − 0.01285 × 9.21 = 0.68 V.",
    "First decide whether E is above or below E°.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "concentration",
    6,
    "medium",
    "A concentration cell has zinc electrodes in 0.050 M and 1.0 M Zn²⁺. At which electrode does zinc metal dissolve?",
    [
      [
        "The one in 1.0 M Zn²⁺, which is the anode",
        "On this side, Zn²⁺ ions turn into metal, so it is the cathode.",
      ],
      ["The one in 0.050 M Zn²⁺, which is the anode", null],
      [
        "The one in 0.050 M Zn²⁺, which is the cathode",
        "The side is correct, but metal that dissolves is oxidized, and oxidation is at the anode.",
      ],
      [
        "Neither, because both electrodes are zinc",
        "E° is 0, but the different concentrations still give a small current.",
      ],
    ],
    "A",
    "The cell makes the concentrations more equal. Zinc dissolves on the dilute side, which raises its Zn²⁺ concentration.",
    "Ask which side has to gain ions.",
    { bookOnly: true },
  ),
]);
