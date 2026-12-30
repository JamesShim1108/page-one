import { bank as build, question } from "../../../kit.js";

export const bank = build("6.3", [
  question(
    "collisions",
    1,
    "easy",
    "A hot metal block touches a cold one. How is energy transferred between them?",
    [
      [
        "Atoms move from the hot block to the cold one.",
        "The atoms remain in their blocks.",
      ],
      ["Atoms at the surface collide and pass energy on.", null],
      [
        "The blocks exchange electrons and become ions.",
        "This is not how heat is transferred.",
      ],
      ["Cold flows from the cold block to the hot one.", "Only energy moves."],
    ],
    "D",
    "On average, energy goes from the faster atoms to the slower ones.",
    "What happens where the two surfaces touch?",
  ),
  question(
    "equal",
    1,
    "easy",
    "What is always equal when two objects are at thermal equilibrium?",
    [
      ["Their masses", "Mass is unrelated to it."],
      ["Their total energies", "A larger object can have more energy."],
      ["Their specific heats", "These depend on the substance."],
      ["Their temperatures", null],
    ],
    "A",
    "The same temperature means the same average kinetic energy.",
    "What does a thermometer compare?",
  ),
  question(
    "collisions",
    1,
    "easy",
    "In which direction does heat flow between ice at −10°C and ice at −30°C?",
    [
      ["From −10°C to −30°C", null],
      ["From −30°C to −10°C", "Heat flows from hot to cold."],
      ["Both ways equally", "This occurs only at equal temperatures."],
      ["It does not flow, because both are solid.", "The phase does not matter."],
    ],
    "D",
    "−10°C is the higher temperature.",
    "Which piece is warmer?",
  ),
  question(
    "equal",
    6,
    "medium",
    "A cup of water and a bathtub of water are both at 40°C. Which of the following statements is true?",
    [
      ["The bathtub has a higher temperature.", "Both are at 40°C."],
      [
        "The molecules in the bathtub move faster on average.",
        "The average is the same.",
      ],
      ["The bathtub holds more thermal energy.", null],
      [
        "Heat flows from the bathtub to the cup if they touch.",
        "The temperatures are equal.",
      ],
    ],
    "D",
    "It has far more molecules, each with the same average kinetic energy.",
    "Separate an average from a total.",
  ),
  question(
    "equal",
    6,
    "medium",
    "Helium and argon are in the same box at the same temperature. Which is true?",
    [
      [
        "Argon atoms have more kinetic energy on average.",
        "The average depends only on temperature.",
      ],
      ["Helium atoms have less kinetic energy on average.", "The average is the same."],
      [
        "Both move at the same average speed.",
        "Lighter atoms must move faster to have the same energy.",
      ],
      ["Both have the same average kinetic energy.", null],
    ],
    "B",
    "Helium atoms are lighter, so they move faster on average.",
    "What does temperature measure?",
  ),
  question(
    "collisions",
    6,
    "medium",
    "Hot tea is poured into a cold cup. Which describes the particles after a few minutes?",
    [
      ["Both sets of particles have stopped moving.", "They always move."],
      ["The tea’s particles have lost energy, and the cup’s have gained it.", null],
      [
        "The cup’s particles now move with less energy than before.",
        "They gained energy.",
      ],
      [
        "Only the particles of the tea are still moving.",
        "The particles of the cup vibrate as well.",
      ],
    ],
    "A",
    "Collisions go on until the averages are equal.",
    "Which side was hotter?",
  ),
  question(
    "equal",
    3,
    "medium",
    "On a graph of temperature against time, what indicates that two objects have reached thermal equilibrium?",
    [
      [
        "The lines cross and continue in the same directions.",
        "Heat stops flowing when they meet.",
      ],
      ["One of the lines reaches 0°C.", "Zero has no special meaning here."],
      ["The lines come together and remain flat.", null],
      ["Both lines have their steepest slope.", "This is when heat flows fastest."],
    ],
    "A",
    "The temperatures are equal and no longer change.",
    "What does no more change look like on a graph?",
  ),
  question(
    "equal",
    6,
    "hard",
    "100 g of water at 20°C and 100 g of water at 60°C are mixed. Then 100 g of iron at 60°C is placed in another 100 g of water at 20°C. How do the final temperatures compare?",
    [
      ["The iron and water end at the lower temperature.", null],
      [
        "The iron and water end at the higher temperature.",
        "Iron carries less energy for each degree.",
      ],
      ["Neither one changes.", "Heat flows in both cases."],
      ["Both are 40°C.", "This is true only of water mixed with the same mass of water."],
    ],
    "C",
    "Iron has a much smaller specific heat, so it gives up less energy as it cools.",
    "Which holds more energy for each degree, iron or water?",
  ),
]);
