import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.7", {
  summary:
    "How the relationship between pH and pKa determines the predominant form of an acid or a base.",
  minutes: 6,
  learningGoals: [
    "8.7.A Explain the relationship between the predominant form of a weak acid or base in solution at a given pH and the pKa of the conjugate acid or the pKb of the conjugate base.",
  ],
  bigIdea: "pH below pKa: mostly HA. pH above pKa: mostly A⁻.",
  context:
    "At the half-equivalence point, pH = pKa and the two forms are equal. What about everywhere else?",
  sections: [
    section(
      "compare",
      "Which form wins?",
      [
        "Think of the pH as the supply of protons. At a low pH, there are plenty, so most of the molecules keep theirs: HA. At a high pH, protons are scarce, so most have lost theirs: A⁻.",
        table(
          "An acid with pKa = 5",
          ["pH", "Ratio [A⁻]/[HA]", "Mostly"],
          [
            ["3", "1 to 100", "HA"],
            ["4", "1 to 10", "HA"],
            ["5", "1 to 1", "equal"],
            ["6", "10 to 1", "A⁻"],
            ["7", "100 to 1", "A⁻"],
          ],
        ),
        sort(
          "HF has pKa = 3.2, and NH₄⁺ has pKa = 9.3. Which form is mostly present?",
          "Compare pH with pKa.",
          ["With the proton", "Without the proton"],
          [
            ["HF at pH 1", 0, "1 < 3.2, so it is mostly HF."],
            ["HF at pH 7", 1, "7 > 3.2, so it is mostly F⁻."],
            ["NH₄⁺ at pH 7", 0, "7 < 9.3, so it is mostly NH₄⁺."],
            ["NH₄⁺ at pH 12", 1, "12 > 9.3, so it is mostly NH₃."],
          ],
        ),
      ],
      "Low pH: proton on. High pH: proton off.",
    ),
    section(
      "indicators",
      "Indicators are weak acids, too",
      [
        "An indicator, such as phenolphthalein, is a weak acid whose two forms have different colors. HIn has one color, and In⁻ has another. The color changes near its pKa.",
        order(
          "Choose an indicator for a titration",
          "Put the steps in order.",
          [
            "Decide whether the equivalence point is acidic, neutral, or basic.",
            "Estimate its pH.",
            "Look for an indicator whose pKa is close to this pH.",
            "Check that the curve is steep there.",
          ],
          "For a weak acid with a strong base, the pH is above 7. Phenolphthalein, with a pKa near 9, is a good choice.",
        ),
        [
          "The endpoint is not the equivalence point",
          "The endpoint is where the color changes. The equivalence point is where the moles match. A good indicator makes the two happen at almost the same volume.",
        ],
      ],
      "Match pKa with the pH at the equivalence point.",
    ),
  ],
  terms: {
    "Predominant form":
      "The form, with or without its proton, that is present in the larger amount.",
    Indicator: "A weak acid whose two forms have different colors.",
    Endpoint: "The point in a titration at which the indicator changes color.",
  },
  connections: [
    {
      type: "Connection",
      title: "Why a medicine may not get through",
      body: "Many drugs are weak acids. Molecules without a charge pass through membranes more easily than ions.",
      transferQuestion:
        "A drug has pKa = 4. In which place is it mostly uncharged, the stomach (pH 2) or the small intestine (pH 7)?",
      feedback:
        "In the stomach. There pH < pKa, so it is mostly HA, which has no charge. In the intestine, it is mostly A⁻.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
