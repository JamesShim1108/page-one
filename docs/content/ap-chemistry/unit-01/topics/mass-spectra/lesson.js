import { lesson as build, massSpectrum, section, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How to read an element’s mass spectrum and use it to find the average atomic mass.",
  minutes: 8,
  learningGoals: [
    "1.2.A Explain the quantitative relationship between the mass spectrum of an element and the masses of the element’s isotopes.",
  ],
  bigIdea:
    "Most elements are mixtures of isotopes. A mass spectrum shows which isotopes are present and how common each one is.",
  context:
    "Topic 1.1 told you to use 35.45 g/mol for chlorine even though no chlorine atom has that mass. Here is where the number comes from.",
  sections: [
    section(
      "reading-a-spectrum",
      "Each peak is one isotope.",
      [
        "Isotopes are atoms of the same element with different numbers of neutrons. They have the same number of protons, so they behave almost the same in reactions, but their masses differ.",
        "A mass spectrometer sorts atoms by mass. On the graph, the position of a peak gives the mass of an isotope, and its height gives the relative abundance, meaning the share of atoms with that mass.",
        massSpectrum(
          "Mass spectrum of chlorine",
          "Two vertical lines: mass 35 at 76 percent and mass 37 at 24 percent.",
          [33, 39],
          [
            [35, 76],
            [37, 24],
          ],
        ),
        "About 76% of chlorine atoms have a mass near 35 amu, and about 24% have a mass near 37 amu.",
        [
          "Position or height?",
          "Left to right is mass. Up and down is how common it is. Mixing these up is the most frequent mistake with spectra.",
        ],
      ],
      "Position tells you the isotope’s mass. Height tells you its share of the sample.",
    ),
    section(
      "weighted-average",
      "The average is weighted.",
      [
        "The average atomic mass counts common isotopes more. Multiply each mass by its fraction of the atoms, and add.",
        "For chlorine: 35(0.76) + 37(0.24) = 26.6 + 8.9 = 35.5 amu. A plain average of 35 and 37 would give 36, which is wrong because the two isotopes are not equally common.",
        table(
          "Average atomic mass of magnesium",
          ["Mass (amu)", "Abundance", "Mass × fraction"],
          [
            ["24", "79%", "18.96"],
            ["25", "10%", "2.50"],
            ["26", "11%", "2.86"],
            ["Total", "100%", "24.32"],
          ],
        ),
        "Estimate before you calculate. The average must fall between the lightest and heaviest isotopes, and it sits nearer to the tallest peak.",
      ],
      "Average atomic mass = the sum of (mass × fractional abundance).",
    ),
    section(
      "identify-the-element",
      "Use the average to identify an element.",
      [
        "If you are given a spectrum without a name, find the weighted average and match it to the periodic table.",
        massSpectrum(
          "Mass spectrum of an unknown element",
          "Two vertical lines: mass 69 at 60 percent and mass 71 at 40 percent.",
          [67, 73],
          [
            [69, 60],
            [71, 40],
          ],
        ),
        "Here the average is 69(0.60) + 71(0.40) = 69.8 amu. The closest element is gallium, at 69.72.",
        [
          "Exam scope",
          "The exam uses spectra of a single element with ions of charge 1+. Spectra of mixtures and of molecules are not assessed.",
        ],
      ],
      "Average the peaks, and then look for that mass on the periodic table.",
    ),
  ],
  terms: {
    Isotopes: "Atoms of the same element with different numbers of neutrons.",
    "Mass spectrum":
      "A graph of the masses of the isotopes in a sample and their relative abundances.",
    "Relative abundance":
      "The percentage of atoms in a sample that are a particular isotope.",
    "Average atomic mass": "The weighted average of the masses of an element’s isotopes.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Another spectrum is coming",
      body: "Topic 1.6 has a different graph with peaks, the photoelectron spectrum. There, position gives an energy and height gives a number of electrons. Read the axis labels first.",
      transferQuestion:
        "Boron has isotopes of mass 10 and 11, and its average atomic mass is 10.81. Which is more common?",
      feedback:
        "Boron-11, because 10.81 is much closer to 11 than to 10. It is about 80% of the atoms.",
    },
  ],
  sourceIds: ["fiveable", "albert", "princeton"],
});
