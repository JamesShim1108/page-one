import { lesson as build, order, pes, section, sort, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "How a photoelectron spectrum shows an atom’s subshells, and how to identify an element from one.",
  minutes: 9,
  learningGoals: [
    "1.6.A Explain the relationship between the photoelectron spectrum of an atom or ion and its ground-state electron configuration and the interactions between the electrons and the nucleus.",
  ],
  bigIdea:
    "Knock electrons out of an atom, measure how much energy each one needed, and you get a map of its subshells.",
  context:
    "Topic 1.5 asked you to trust that electrons fill 1s, then 2s, then 2p. This is the evidence.",
  sections: [
    section(
      "how-it-works",
      "Energy in, electron out.",
      [
        "In photoelectron spectroscopy, or PES, high-energy light hits a sample and knocks electrons out of its atoms. The instrument measures how fast they leave. From that you can find the binding energy, which is the energy needed to remove each electron.",
        "An electron that is close to the nucleus is held tightly, so its binding energy is high. A valence electron is farther away and shielded, so its binding energy is low.",
        order(
          "From light to spectrum",
          "Put the steps in order.",
          [
            "High-energy light hits an atom",
            "An electron is knocked out",
            "The instrument measures the electron’s kinetic energy",
            "The binding energy is found by subtracting it from the energy of the light",
            "A peak is recorded at that binding energy",
          ],
          "Energy is conserved. What the light brings in is spent on freeing the electron, and what is left is the electron’s motion.",
        ),
      ],
      "Binding energy is the energy needed to remove an electron. Tighter hold, higher binding energy.",
    ),
    section(
      "reading-pes",
      "Position is energy, and height is number.",
      [
        "Each peak is one subshell. Its position gives the binding energy. Its height is proportional to the number of electrons in that subshell.",
        pes(
          "Simplified photoelectron spectrum of neon",
          "Three peaks from left to right: 84.0 with height 2, 4.68 with height 2, and 2.08 with height 6.",
          [
            [84.0, 2],
            [4.68, 2],
            [2.08, 6],
          ],
        ),
        "Most spectra put high energies on the left, so the 1s peak comes first. Neon’s peaks have heights 2, 2, and 6. That is 1s² 2s² 2p⁶.",
        table(
          "Matching peaks to subshells in neon",
          ["Binding energy (MJ/mol)", "Relative height", "Subshell"],
          [
            ["84.0", "2", "1s"],
            ["4.68", "2", "2s"],
            ["2.08", "6", "2p"],
          ],
        ),
        [
          "Look for the big gap",
          "Peaks in the same shell are close together. A large gap means that you have moved to a different shell. Here 1s is far from 2s and 2p.",
        ],
      ],
      "Read the heights from left to right to get the electron configuration.",
    ),
    section(
      "comparing-elements",
      "More protons shift every peak.",
      [
        "Sodium has one more proton than neon. Its 1s electrons are held more tightly, so the 1s peak moves from 84.0 to 104 MJ/mol. Sodium also has a new, small peak at only 0.50 MJ/mol, from its single 3s electron.",
        pes(
          "Simplified photoelectron spectrum of sodium",
          "Four peaks from left to right: 104 with height 2, 6.84 with height 2, 3.67 with height 6, and 0.50 with height 1.",
          [
            [104, 2],
            [6.84, 2],
            [3.67, 6],
            [0.5, 1],
          ],
        ),
        "To explain a difference between two spectra, use Coulomb’s law. For the same subshell, compare numbers of protons. For different shells, compare distance and shielding.",
        sort(
          "What explains it?",
          "Choose the main reason.",
          [
            "More protons",
            "Greater distance and more shielding",
            "More electrons in the subshell",
          ],
          [
            [
              "The 1s peak of oxygen is at higher energy than the 1s peak of nitrogen.",
              0,
              "The subshell is the same, and oxygen has one more proton.",
            ],
            [
              "The 3s peak of sodium is at far lower energy than its 2p peak.",
              1,
              "The 3s electron is in an outer shell.",
            ],
            [
              "The 2p peak of fluorine is taller than the 2p peak of carbon.",
              2,
              "Fluorine has 5 electrons in 2p, and carbon has 2.",
            ],
            [
              "The 1s peak of helium is at higher energy than the 1s peak of hydrogen.",
              0,
              "Helium has 2 protons, and hydrogen has 1.",
            ],
          ],
        ),
      ],
      "Same subshell, more protons: the peak moves to higher binding energy.",
    ),
  ],
  terms: {
    "Photoelectron spectroscopy":
      "A method that measures the energy needed to remove electrons from each subshell of an atom.",
    "Binding energy": "The energy needed to remove an electron from an atom.",
    "Photoelectron spectrum":
      "A graph of the number of electrons against binding energy.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain, and do not just describe",
      body: "“The peak is farther left” describes the graph. To earn credit, add why: “because oxygen has more protons, so the attraction to its 1s electrons is stronger.”",
      transferQuestion:
        "How many peaks would the spectrum of aluminum have, and what would their heights be?",
      feedback:
        "Aluminum is 1s² 2s² 2p⁶ 3s² 3p¹, so it has five peaks with heights 2, 2, 6, 2, and 1.",
    },
  ],
  sourceIds: ["fiveable", "albert-pes", "albert"],
});
