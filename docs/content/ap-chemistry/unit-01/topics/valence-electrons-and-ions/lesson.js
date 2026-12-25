import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.8", {
  summary:
    "How valence electrons predict an element’s ions, its compounds, and how it reacts.",
  minutes: 8,
  learningGoals: [
    "1.8.A Explain the relationship between trends in the reactivity of elements and periodicity.",
  ],
  bigIdea:
    "Elements in the same column have the same number of valence electrons, so they react in similar ways and form similar compounds.",
  context:
    "This topic ends the unit by using everything before it to predict what atoms do. Unit 2 begins with the bonds that result.",
  sections: [
    section(
      "predicting-ions",
      "Position predicts charge.",
      [
        "Metals hold their valence electrons weakly and tend to lose them. Nonmetals have a high effective nuclear charge and tend to gain electrons until the valence shell is full.",
        table(
          "Typical charges of main-group ions",
          ["Group", "Valence electrons", "Usual ion", "Example"],
          [
            ["1", "1", "1+", "Na⁺"],
            ["2", "2", "2+", "Ca²⁺"],
            ["13", "3", "3+", "Al³⁺"],
            ["15", "5", "3−", "N³⁻"],
            ["16", "6", "2−", "O²⁻"],
            ["17", "7", "1−", "Cl⁻"],
          ],
        ),
        "Why does sodium form Na⁺ and not Na²⁺? The second electron would come from the core, and removing it takes about nine times as much energy.",
      ],
      "Metals lose all their valence electrons, and nonmetals gain enough to fill the shell.",
    ),
    section(
      "ionic-formulas",
      "Charges must balance.",
      [
        "An ionic compound has no net charge, so the total positive charge equals the total negative charge.",
        order(
          "Write the formula of aluminum oxide",
          "Put the steps in order.",
          [
            "Find the charge of the metal ion: Al³⁺",
            "Find the charge of the nonmetal ion: O²⁻",
            "Find the smallest total charge that both can reach: 6",
            "Use 2 Al³⁺ and 3 O²⁻",
            "Write the formula without charges: Al₂O₃",
          ],
          "The total positive charge, 2 × 3, equals the total negative charge, 3 × 2.",
        ),
        "Elements in the same group form analogous compounds. If sodium forms NaCl and Na₂O, then potassium forms KCl and K₂O.",
        sort(
          "Which formula type?",
          "M is the metal and X is the nonmetal. Find the ratio.",
          ["MX", "MX₂", "M₂X"],
          [
            ["Calcium and bromine", 1, "Ca²⁺ needs two Br⁻."],
            ["Lithium and sulfur", 2, "S²⁻ needs two Li⁺."],
            ["Magnesium and oxygen", 0, "Mg²⁺ and O²⁻ balance one to one."],
            ["Potassium and iodine", 0, "K⁺ and I⁻ balance one to one."],
            ["Barium and fluorine", 1, "Ba²⁺ needs two F⁻."],
          ],
        ),
      ],
      "Choose the smallest whole numbers of ions that make the total charge zero.",
    ),
    section(
      "reactivity",
      "Attraction explains reactivity.",
      [
        "Metals in group 1 become more reactive down the group. The valence electron is farther away and more shielded, so it is easier to lose. Potassium reacts with water more violently than sodium does.",
        "Halogens become less reactive down the group. A new electron joins a shell that is farther from the nucleus, so the attraction is weaker. Fluorine is the most reactive.",
        "Noble gases have full valence shells and high ionization energies, so they rarely react.",
        [
          "One idea, two directions",
          "For metals, a weak hold on electrons means more reactive. For nonmetals, a strong pull on electrons means more reactive.",
        ],
      ],
      "Down a group, metals become more reactive and halogens less, for the same reason: weaker attraction.",
    ),
  ],
  terms: {
    Cation: "A positive ion, formed when an atom loses electrons.",
    Anion: "A negative ion, formed when an atom gains electrons.",
    "Ionic compound":
      "A compound of cations and anions held together by Coulombic attraction.",
    "Analogous compounds":
      "Compounds with the same type of formula, formed by elements in the same group.",
  },
  connections: [
    {
      type: "Unit wrap-up",
      title: "One law, eight topics",
      body: "Spectra, trends, ions, and reactivity all come from the attraction between protons and electrons. When you are stuck, go back to charge and distance.",
      transferQuestion:
        "Selenium is below sulfur. If sulfur forms H₂S and Na₂S, what would you predict for selenium with hydrogen and with sodium?",
      feedback: "H₂Se and Na₂Se, because selenium also has 6 valence electrons.",
    },
  ],
  sourceIds: ["fiveable", "albert", "princeton"],
});
