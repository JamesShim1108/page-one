import { bank as build, question } from "../../../kit.js";

export const bank = build("1.5", [
  question(
    "shells-and-subshells",
    1,
    "easy",
    "What is the ground-state electron configuration of phosphorus, which has 15 electrons?",
    [
      ["1s² 2s² 2p⁶ 3s² 3p³", null],
      ["1s² 2s² 2p⁶ 3s² 3p⁵", "The superscripts add to 17, which is chlorine."],
      ["1s² 2s² 2p⁶ 3p⁵", "The 3s subshell fills before 3p."],
      ["1s² 2s² 2p⁶ 3s² 3d³", "The 3p subshell fills before 3d."],
    ],
    "B",
    "Filling from the lowest energy gives 2 + 2 + 6 + 2 + 3 = 15 electrons.",
    "Add the superscripts. They must equal the number of electrons.",
  ),
  question(
    "ions",
    1,
    "easy",
    "How many valence electrons does an atom with the configuration [Ne] 3s² 3p² have?",
    [
      ["2", "This counts only the 3p electrons."],
      ["12", "This adds the 10 core electrons to only two of the valence electrons."],
      ["14", "This is the total number of electrons."],
      ["4", null],
    ],
    "A",
    "The outermost shell is the third, and it holds 2 + 2 = 4 electrons.",
    "Valence electrons include the s and the p electrons of the outermost shell.",
  ),
  question(
    "coulombs-law",
    4,
    "medium",
    "According to Coulomb’s law, which change makes the attraction between a nucleus and an electron stronger?",
    [
      [
        "Moving the electron from the 1st shell to the 2nd shell",
        "A greater distance weakens the attraction.",
      ],
      ["Adding a neutron to the nucleus", "A neutron has no charge."],
      ["Increasing the number of protons", null],
      [
        "Adding more inner-shell electrons",
        "Inner electrons shield the nucleus and weaken its pull on outer ones.",
      ],
    ],
    "D",
    "Force is proportional to the product of the charges, so a larger nuclear charge attracts the electron more strongly.",
    "Extra inner electrons work against the nucleus by shielding it.",
  ),
  question(
    "ions",
    1,
    "medium",
    "What is the electron configuration of Fe³⁺? (Fe has 26 electrons.)",
    [
      [
        "[Ar] 4s² 3d³",
        "This removes all three electrons from 3d. The 4s electrons leave first.",
      ],
      ["[Ar] 3d⁵", null],
      ["[Ar] 4s¹ 3d⁴", "Both 4s electrons are removed before any 3d electron."],
      ["[Ar] 4s² 3d⁶", "This is a neutral iron atom."],
    ],
    "A",
    "Fe is [Ar] 4s² 3d⁶. Remove the two 4s electrons, and then one 3d electron.",
    "The 4s subshell fills first and also empties first, because it is in the outermost shell.",
  ),
  question(
    "ions",
    1,
    "medium",
    "Which set contains only particles with the same number of electrons?",
    [
      ["Na⁺, Mg²⁺, K⁺", "K⁺ has 18 electrons, and the others have 10."],
      ["Cl⁻, Br⁻, I⁻", "These have equal charges but 18, 36, and 54 electrons."],
      ["Ne, Ar, Kr", "Noble gases have different numbers of electrons."],
      ["F⁻, Ne, Na⁺", null],
    ],
    "A",
    "F⁻ has 9 + 1 = 10, Ne has 10, and Na⁺ has 11 − 1 = 10 electrons.",
    "Count protons and adjust for the charge. Being in the same row or group is not enough.",
  ),
  question(
    "coulombs-law",
    4,
    "medium",
    "Why is a 2s electron in lithium easier to remove than a 1s electron?",
    [
      [
        "The 2s electron is farther from the nucleus and is shielded by the 1s electrons.",
        null,
      ],
      [
        "The 2s electron has a smaller negative charge than a 1s electron.",
        "Every electron has the same charge.",
      ],
      [
        "The 2s electron is attracted to more protons than a 1s electron is.",
        "Both are in the same atom, which has 3 protons.",
      ],
      [
        "The 2s electron has more mass than a 1s electron.",
        "All electrons have the same mass.",
      ],
    ],
    "C",
    "Greater distance and shielding both reduce the attraction to the nucleus.",
    "The nucleus is the same for both. What differs is distance and shielding.",
  ),
  question(
    "shells-and-subshells",
    1,
    "hard",
    "Which element has the ground-state configuration [Ar] 4s² 3d¹⁰ 4p⁴?",
    [
      [
        "Sulfur (atomic number 16)",
        "Sulfur has 6 valence electrons too, but they are in the third shell.",
      ],
      [
        "Chromium (atomic number 24)",
        "This counts 18 + 2 + 4 and leaves out the 3d electrons.",
      ],
      ["Selenium (atomic number 34)", null],
      ["Krypton (atomic number 36)", "Krypton has a full 4p subshell, 4p⁶."],
    ],
    "A",
    "18 + 2 + 10 + 4 = 34 electrons, which is a neutral selenium atom.",
    "Same group, same number of valence electrons. The shell number tells you the row.",
  ),
  question(
    "coulombs-law",
    4,
    "hard",
    "The particles O²⁻, F⁻, and Na⁺ all have 10 electrons. Which holds its electrons most tightly, and why?",
    [
      [
        "O²⁻, because it has the most negative charge",
        "Extra negative charge means more electron repulsion for fewer protons.",
      ],
      ["Na⁺, because it has the most protons for the same number of electrons", null],
      [
        "F⁻, because fluorine is the most electronegative element",
        "Electronegativity describes attraction within a bond and is not the reason here.",
      ],
      [
        "All three are equal, because they have the same number of electrons",
        "They have different numbers of protons, so the attraction differs.",
      ],
    ],
    "D",
    "With equal numbers of electrons, the particle with the largest nuclear charge, 11 protons, pulls hardest.",
    "When electrons are equal, compare protons.",
  ),
]);
