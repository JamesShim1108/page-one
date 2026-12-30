import { bank as build, pes, question, stimulus, table } from "../../../kit.js";

const elementQ = stimulus(
  pes(
    "Simplified photoelectron spectrum of element Q",
    "Five peaks from left to right with heights 2, 2, 6, 2, and 4. Their binding energies are 239, 22.7, 16.5, 2.05, and 1.00.",
    [
      [239, 2],
      [22.7, 2],
      [16.5, 6],
      [2.05, 2],
      [1.0, 4],
    ],
  ),
);
const firstPeaks = stimulus(
  table(
    "Binding energies of electrons (MJ/mol)",
    ["Element", "1s", "2s", "2p"],
    [
      ["B", "19.3", "1.36", "0.80"],
      ["C", "28.6", "1.72", "1.09"],
      ["N", "39.6", "2.45", "1.40"],
    ],
  ),
);

export const bank = build("1.6", [
  question(
    "reading-pes",
    4,
    "easy",
    "In a photoelectron spectrum, what does the relative height of a peak show?",
    [
      [
        "The energy needed to remove an electron",
        "This is shown by the position of the peak.",
      ],
      ["The number of electrons in the subshell", null],
      [
        "The number of protons in the nucleus",
        "The heights show electrons, and protons affect the positions.",
      ],
      [
        "The distance of the electron from the nucleus",
        "Distance affects the position of a peak rather than its height.",
      ],
    ],
    "A",
    "Each electron removed adds to the signal, so a subshell with more electrons has a taller peak.",
    "Position is energy, and height is a count.",
  ),
  question(
    "how-it-works",
    4,
    "easy",
    "Which electron in a magnesium atom has the highest binding energy?",
    [
      ["A 3s electron", "This is a valence electron, which is the easiest to remove."],
      ["A 2p electron", "It is farther from the nucleus than a 1s electron."],
      [
        "A 2s electron",
        "It is held more tightly than 2p but is still in the second shell.",
      ],
      ["A 1s electron", null],
    ],
    "C",
    "The 1s electrons are closest to the nucleus and have the least shielding.",
    "Binding energy is highest where the attraction to the nucleus is strongest.",
  ),
  question(
    "reading-pes",
    4,
    "medium",
    "Which element is Q?",
    [
      ["Sulfur", null],
      ["Oxygen", "Oxygen has only three subshells, so it would have three peaks."],
      ["Silicon", "Silicon’s last peak would have a height of 2, for 3p²."],
      ["Selenium", "Selenium would have more peaks, including 3d and 4s."],
    ],
    "C",
    "The heights 2, 2, 6, 2, 4 give 1s² 2s² 2p⁶ 3s² 3p⁴, for a total of 16 electrons.",
    "Add the heights to obtain the number of electrons in a neutral atom.",
    elementQ,
  ),
  question(
    "reading-pes",
    5,
    "medium",
    "In the spectrum of element Q, which peak comes from the electrons that would be removed first in a chemical reaction?",
    [
      ["The peak at 239 MJ/mol", "These 1s electrons are the hardest to remove."],
      [
        "The peak at 16.5 MJ/mol",
        "This is the tallest peak, but these are core electrons.",
      ],
      ["The peak at 1.00 MJ/mol", null],
      ["The peak at 22.7 MJ/mol", "These 2s electrons are core electrons."],
    ],
    "B",
    "The peak with the lowest binding energy comes from the electrons that are held least tightly, the 3p electrons.",
    "The tallest peak has the most electrons, but that does not make them easy to remove.",
    elementQ,
  ),
  question(
    "comparing-elements",
    4,
    "medium",
    "Based on the table, why does the 1s binding energy increase from B to C to N?",
    [
      [
        "The number of 1s electrons increases.",
        "Each of these atoms has two 1s electrons.",
      ],
      [
        "The 1s electrons are farther from the nucleus in N.",
        "They are closer, because the attraction is stronger.",
      ],
      [
        "Shielding of the 1s electrons increases a great deal.",
        "There are no electrons inside 1s to shield it.",
      ],
      ["The number of protons increases, so the attraction is stronger.", null],
    ],
    "C",
    "B, C, and N have 5, 6, and 7 protons. By Coulomb’s law, a larger nuclear charge pulls harder on the 1s electrons.",
    "For the same subshell in neighboring elements, the main change is the nuclear charge.",
    firstPeaks,
  ),
  question(
    "comparing-elements",
    4,
    "medium",
    "How would the spectrum of the ion Na⁺ differ from the spectrum of a neutral Na atom?",
    [
      ["It would have no peak for 3s.", null],
      [
        "It would have no peak for 1s.",
        "The 1s electrons are core electrons and are not lost.",
      ],
      ["Its 2p peak would be shorter.", "The 2p subshell keeps all 6 electrons."],
      ["It would have one more peak.", "Losing an electron cannot add a subshell."],
    ],
    "C",
    "Sodium loses its only 3s electron to form Na⁺, so that peak disappears.",
    "A cation loses electrons from the outermost shell.",
  ),
  question(
    "comparing-elements",
    6,
    "hard",
    "A student says that an unknown element with a 1s peak at 33 MJ/mol cannot be B, C, or N, and must be a new element. Based on the table, which is the best evaluation?",
    [
      [
        "The claim is correct, because 33 falls between C and N.",
        "No element has a number of protons between 6 and 7.",
      ],
      [
        "The claim is correct, because each element can have only one spectrum.",
        "Elements do have their own spectra, but the periodic table has no gap here.",
      ],
      [
        "The claim is doubtful, because no element lies between C and N. The measurement should be checked.",
        null,
      ],
      [
        "The claim is doubtful, because the 1s energy does not depend on the element.",
        "The table shows that it does depend on the element.",
      ],
    ],
    "A",
    "Protons come in whole numbers, so no element can have a nuclear charge between those of C and N. An error in measurement is more likely.",
    "When data conflict with a well-tested model, check the data first.",
    firstPeaks,
  ),
  question(
    "how-it-works",
    5,
    "hard",
    "Light with an energy of 120 MJ/mol knocks an electron out of an atom. The electron leaves with a kinetic energy of 36 MJ/mol. What is the electron’s binding energy?",
    [
      ["36 MJ/mol", "This is the energy remaining as motion."],
      ["84 MJ/mol", null],
      ["120 MJ/mol", "This is the energy of the light."],
      ["156 MJ/mol", "This adds the energies instead of subtracting."],
    ],
    "D",
    "Binding energy = energy of the light − kinetic energy = 120 − 36 = 84 MJ/mol.",
    "The light’s energy is split into two parts, so subtract one part to obtain the other.",
  ),
]);
