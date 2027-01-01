import { bank as build, massSpectrum, question, stimulus } from "../../../kit.js";

const unknown = stimulus(
  massSpectrum(
    "Mass spectrum of element X, for practice",
    "Three vertical lines: mass 50 at 10 percent, mass 52 at 60 percent, and mass 54 at 30 percent.",
    [48, 57],
    [
      [50, 10],
      [52, 60],
      [54, 30],
    ],
  ),
);

export const bank = build("1.2", [
  question(
    "reading-a-spectrum",
    5,
    "easy",
    "In the mass spectrum of element X, what does the height of the peak at 52 show?",
    [
      [
        "An atom of this isotope has 60 neutrons.",
        "The vertical axis shows abundance rather than neutrons.",
      ],
      [
        "This isotope has a mass of 60 amu.",
        "Mass is read from the horizontal axis, and it is 52 amu.",
      ],
      ["60% of the atoms in the sample are this isotope.", null],
      [
        "Element X has 60 protons.",
        "A mass spectrum does not show the number of protons directly.",
      ],
    ],
    "B",
    "The vertical axis is relative abundance, so 60% of the atoms have a mass of about 52 amu.",
    "Position is mass, and height is abundance.",
    unknown,
  ),
  question(
    "weighted-average",
    5,
    "easy",
    "An element has two isotopes: 90% with a mass of 20 amu and 10% with a mass of 22 amu. What is its average atomic mass?",
    [
      ["20.2 amu", null],
      ["21.0 amu", "This is a plain average that ignores how common each isotope is."],
      ["21.8 amu", "This switches the two abundances."],
      ["42.0 amu", "This adds the two masses."],
    ],
    "B",
    "20(0.90) + 22(0.10) = 18.0 + 2.2 = 20.2 amu.",
    "The average must be much closer to 20, because most of the atoms have that mass.",
  ),
  question(
    "weighted-average",
    5,
    "medium",
    "Based on the mass spectrum, what is the average atomic mass of element X?",
    [
      ["51.6 amu", "This switches the abundances of the isotopes at 50 and 54."],
      ["52.4 amu", null],
      [
        "52.0 amu",
        "This is the mass of the tallest peak, and the plain average. It ignores the other abundances.",
      ],
      [
        "54.0 amu",
        "This is the mass of the heaviest isotope, which is only 30% of the atoms.",
      ],
    ],
    "C",
    "50(0.10) + 52(0.60) + 54(0.30) = 5.0 + 31.2 + 16.2 = 52.4 amu.",
    "The isotope at 54 is more common than the one at 50, so the average is pulled above 52.",
    unknown,
  ),
  question(
    "reading-a-spectrum",
    1,
    "medium",
    "Which of the following statements about chlorine-35 and chlorine-37 is correct?",
    [
      [
        "They have different numbers of protons.",
        "Then they would be different elements.",
      ],
      [
        "Chlorine-37 has two more electrons in a neutral atom.",
        "Neutral atoms of one element have equal numbers of electrons.",
      ],
      [
        "Chlorine-35 atoms are heavier, because they are more common.",
        "Abundance is unrelated to the mass of one atom.",
      ],
      ["Chlorine-37 has two more neutrons.", null],
    ],
    "B",
    "Both have 17 protons. The mass numbers 35 and 37 differ by 2, which is the difference in neutrons.",
    "Isotopes differ in neutrons only.",
  ),
  question(
    "identify-the-element",
    5,
    "medium",
    "A pure element’s spectrum has peaks at 63 amu (69%) and 65 amu (31%). Which element is it?",
    [
      ["Copper (63.55)", null],
      ["Zinc (65.38)", "The average is well below 65, because most atoms have mass 63."],
      ["Nickel (58.69)", "The average cannot be lower than the lightest isotope."],
      [
        "Gadolinium (157.25, atomic number 64)",
        "The number 64 is an atomic number here rather than a mass.",
      ],
    ],
    "B",
    "63(0.69) + 65(0.31) = 43.47 + 20.15 = 63.6 amu, which matches copper.",
    "Match the weighted average, and not one of the peaks.",
  ),
  question(
    "weighted-average",
    5,
    "hard",
    "Element Z has two isotopes, with masses of 107 and 109 amu. Its average atomic mass is 107.9 amu. About what percent of the atoms have a mass of 107 amu?",
    [
      ["45%", "This is the share of the isotope with mass 109."],
      ["50%", "Equal shares would give an average of 108.0."],
      ["55%", null],
      ["90%", "This reads the 0.9 in 107.9 as a percentage."],
    ],
    "A",
    "Let f be the fraction with mass 107. Then 107f + 109(1 − f) = 107.9, so 109 − 2f = 107.9 and f = 0.55.",
    "The average is slightly closer to 107, so that isotope must be slightly more common.",
  ),
  question(
    "weighted-average",
    6,
    "hard",
    "A student says that the average atomic mass of bromine, 79.90 amu, shows that most bromine atoms have a mass of 80 amu. The spectrum has peaks at 79 amu (51%) and 81 amu (49%). Which response is best?",
    [
      [
        "The student is correct, because the average rounds to 80.",
        "The spectrum has no peak at 80.",
      ],
      [
        "The student is incorrect, because the average should be 160.",
        "Averages lie between the masses, so 160 is not possible.",
      ],
      [
        "The student is correct, because the two peaks combine into one at 80.",
        "The spectrum shows two separate peaks.",
      ],
      [
        "The student is incorrect, because no bromine atoms have a mass of 80. The average falls between two isotopes.",
        null,
      ],
    ],
    "A",
    "About half of the atoms are near 79 and half near 81. The average is near 80 even though no atom has that mass.",
    "An average describes a sample. It may not describe any single atom in it.",
  ),
  question(
    "reading-a-spectrum",
    2,
    "hard",
    "A sample of an element from a meteorite has the same peak positions as a sample from Earth, but the heights differ. What is the best conclusion?",
    [
      [
        "The two samples are different elements.",
        "The same isotopes appear in both samples.",
      ],
      ["The two samples have different average atomic masses.", null],
      [
        "The atoms in the meteorite have different numbers of protons.",
        "The number of protons identifies the element, which is the same.",
      ],
      [
        "The isotopes in the meteorite have different masses.",
        "The positions match, so the isotope masses are the same.",
      ],
    ],
    "D",
    "The same isotopes are present in different proportions, so the weighted averages differ.",
    "Position is about which isotopes there are. Height is about how much of each.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "identify-the-element",
    5,
    "medium",
    "A pure element’s mass spectrum has peaks at 79 amu (51%) and 81 amu (49%). Which element is it?",
    [
      [
        "Selenium (78.97)",
        "This is close to the lighter peak alone, not to the average.",
      ],
      ["Krypton (83.80)", "The average has to lie between 79 and 81."],
      ["Bromine (79.90)", null],
      ["Gold (196.97)", "79 is the atomic number of gold. The peaks show masses."],
    ],
    "A",
    "The average is 79(0.51) + 81(0.49) = 79.98 amu, which is closest to bromine.",
    "The average always lies between the lightest and the heaviest peak.",
    { bookOnly: true },
  ),
]);
