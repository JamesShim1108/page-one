import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.7", {
  summary: "Three kinds of reactions, and the one question that tells them apart.",
  minutes: 11,
  learningGoals: [
    "4.7.A Identify a reaction as acid-base, oxidation-reduction, or precipitation.",
  ],
  bigIdea:
    "Ask what moves. A proton: acid-base. Electrons: redox. Ions that join into a solid: precipitation.",
  context:
    "The next two topics look closely at acid-base and redox reactions. First you need to know which one is in front of you.",
  sections: [
    section(
      "three-kinds",
      "What is transferred?",
      [
        table(
          "The three kinds of reactions",
          ["Kind", "What happens", "Example"],
          [
            [
              "Acid-base",
              "A proton, H⁺, moves from one particle to another",
              "HCl + NH₃ → NH₄⁺ + Cl⁻",
            ],
            [
              "Oxidation-reduction (redox)",
              "Electrons move from one particle to another",
              "Zn + Cu²⁺ → Zn²⁺ + Cu",
            ],
            [
              "Precipitation",
              "Dissolved ions join to form a solid",
              "Ba²⁺ + SO₄²⁻ → BaSO₄(s)",
            ],
          ],
        ),
        "Combustion is a kind of redox reaction. A substance reacts with O₂. If it contains carbon and hydrogen, and there is enough oxygen, the products are CO₂ and H₂O.",
        sort(
          "Which kind of reaction is it?",
          "Look for a proton, a change in oxidation numbers, or a solid made of ions.",
          ["Acid-base", "Redox", "Precipitation"],
          [
            ["HNO₃ + KOH → KNO₃ + H₂O", 0, "H⁺ moves from HNO₃ to OH⁻."],
            ["2Na + Cl₂ → 2NaCl", 1, "Na goes from 0 to +1, and Cl from 0 to −1."],
            [
              "Pb²⁺ + 2I⁻ → PbI₂(s)",
              2,
              "Ions join to form a solid, and their charges do not change.",
            ],
            ["C₂H₄ + 3O₂ → 2CO₂ + 2H₂O", 1, "This is combustion. O goes from 0 to −2."],
          ],
        ),
      ],
      "Protons, electrons, or a solid.",
    ),
    section(
      "oxidation-numbers",
      "Track electrons with oxidation numbers.",
      [
        "An oxidation number tells how many electrons an atom has gained or lost compared with the neutral atom, if you treat every bond as ionic. If any oxidation number changes in a reaction, it is redox.",
        table(
          "How to assign oxidation numbers",
          ["Rule", "Example"],
          [
            ["An element by itself is 0", "Fe is 0, and O₂ is 0"],
            ["An ion of one atom has its own charge", "Ca²⁺ is +2"],
            ["Fluorine in a compound is −1", "F in HF is −1"],
            [
              "Oxygen in a compound is usually −2 (−1 in peroxides)",
              "O in H₂O is −2, and O in H₂O₂ is −1",
            ],
            ["Hydrogen with a nonmetal is +1", "H in CH₄ is +1"],
            [
              "The numbers add up to the total charge",
              "In SO₄²⁻: S + 4(−2) = −2, so S is +6",
            ],
          ],
        ),
        [
          "OIL RIG",
          "Oxidation Is Loss of electrons, and Reduction Is Gain. In oxidation the number goes up. In reduction it goes down.",
        ],
        "In Zn + Cu²⁺ → Zn²⁺ + Cu, zinc goes from 0 to +2, so it is oxidized. Copper goes from +2 to 0, so it is reduced. One cannot happen without the other.",
      ],
      "Number goes up: oxidized. Number goes down: reduced.",
    ),
    section(
      "solubility",
      "Which salts to know.",
      [
        "You need to remember one short rule: all sodium, potassium, ammonium, and nitrate salts are soluble in water. The exam will give you any other solubility information that you need.",
        "This rule is enough to find many precipitates. Mix Pb(NO₃)₂ and K₂CrO₄. The possible products are KNO₃ and PbCrO₄. KNO₃ is soluble, so the solid must be PbCrO₄.",
      ],
      "Na⁺, K⁺, NH₄⁺, and NO₃⁻ salts always dissolve. They are spectators in a precipitation reaction.",
    ),
  ],
  terms: {
    "Acid-base reaction": "A reaction in which a proton is transferred.",
    "Oxidation-reduction (redox) reaction":
      "A reaction in which electrons are transferred.",
    "Precipitation reaction": "A reaction in which dissolved ions form a solid.",
    Combustion: "A redox reaction of a substance with oxygen that gives off heat.",
    "Oxidation number":
      "A number that shows how many electrons an atom has lost or gained, if every bond is treated as ionic.",
    Oxidation: "A loss of electrons. The oxidation number goes up.",
    Reduction: "A gain of electrons. The oxidation number goes down.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Prove that it is redox",
      body: "To justify “redox,” name an element and give its oxidation number before and after. “Zn goes from 0 to +2” earns the point. “Electrons are transferred” alone may not.",
      transferQuestion: "Is CaCO₃ → CaO + CO₂ a redox reaction? Use oxidation numbers.",
      feedback:
        "No. Ca is +2, C is +4, and O is −2 on both sides. No oxidation number changes.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
