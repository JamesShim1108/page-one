import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.11", {
  summary:
    "Acid rain eats statues, and an antacid dissolves in your stomach. Both are Le Châtelier at work.",
  minutes: 5,
  learningGoals: [
    "8.11.A Identify the qualitative effect of changes in pH on the solubility of a salt.",
  ],
  bigIdea:
    "If one of a salt’s ions reacts with H⁺ or is OH⁻, its solubility depends on pH.",
  context: "Bring back Ksp from Unit 7, and look at it through the eyes of an acid.",
  sections: [
    section(
      "why",
      "Take an ion away, and more dissolves",
      [
        "CaCO₃(s) ⇌ Ca²⁺(aq) + CO₃²⁻(aq). Carbonate is a base. Add acid, and H⁺ reacts with CO₃²⁻. The concentration of CO₃²⁻ falls, so Q < Ksp, and more CaCO₃ dissolves.",
        "Mg(OH)₂(s) ⇌ Mg²⁺(aq) + 2 OH⁻(aq). Acid uses up OH⁻, so more dissolves. Base adds OH⁻, a common ion, so less dissolves.",
        order(
          "Why does CaF₂ dissolve better in acid?",
          "Put the steps in order.",
          [
            "CaF₂(s) ⇌ Ca²⁺ + 2 F⁻ is at equilibrium.",
            "H⁺ is added, and it reacts with F⁻ to make HF.",
            "[F⁻] falls, so Q < Ksp.",
            "More CaF₂ dissolves until Q = Ksp again.",
          ],
          "F⁻ is a base because HF is a weak acid.",
        ),
      ],
      "Acid removes the basic ion.",
    ),
    section(
      "which",
      "Which salts care about pH?",
      [
        sort(
          "Does adding strong acid make it more soluble?",
          "Ask whether the negative ion is a base.",
          ["Yes", "No change"],
          [
            ["Mg(OH)₂", 0, "H⁺ reacts with OH⁻."],
            ["AgCl", 1, "Cl⁻ comes from a strong acid, so it does not react with H⁺."],
            ["CaCO₃", 0, "CO₃²⁻ is a base."],
            ["PbI₂", 1, "I⁻ comes from a strong acid, HI."],
          ],
        ),
        [
          "The quick test",
          "Add H⁺ to the negative ion. If you get a strong acid, such as HCl, pH does not matter. If you get a weak acid or water, it does.",
        ],
        "The exam asks only for the direction of the change and the reason. You will not have to calculate a solubility from a pH.",
      ],
      "Weak acid’s ion: yes. Strong acid’s ion: no.",
    ),
  ],
  terms: {
    "Basic anion": "A negative ion that accepts H⁺, such as OH⁻, F⁻, or CO₃²⁻.",
    "pH-dependent solubility":
      "Solubility that changes with pH because one of the ions is an acid or a base.",
  },
  connections: [
    {
      type: "Connection",
      title: "Shells in a sour sea",
      body: "When seawater takes up CO₂, it becomes more acidic.",
      transferQuestion: "Why is this a problem for animals with shells of CaCO₃?",
      feedback:
        "More H⁺ reacts with CO₃²⁻, so [CO₃²⁻] falls. The equilibrium CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻ then shifts toward the ions. It is harder to build a shell, and shells can dissolve.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
