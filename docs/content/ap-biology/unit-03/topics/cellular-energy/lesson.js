import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "How living systems maintain order through a constant input of energy, in accordance with the laws of thermodynamics.",
  minutes: 6,
  learningGoals: [
    "3.3.A Describe the role of energy in living organisms.",
    "3.3.B Explain how shared, conserved, and fundamental processes and features support the concept of common ancestry for all organisms.",
  ],
  bigIdea:
    "Life needs a steady supply of energy to stay in order. Cells spend it by linking a reaction that pays to one that costs.",
  context:
    "Fiveable students miss this topic about 36 percent of the time. You do not need the equation for free energy. You do need the idea.",
  sections: [
    section(
      "order-costs",
      "Order costs energy.",
      [
        "Things tend to become disordered. A room gets messy by itself and never gets tidy by itself. Yet a cell builds large, orderly molecules from small ones. This does not break the laws of energy, because the cell takes in energy all the time and gives off heat and waste.",
        "More energy has to come in than goes out. If the supply stops, order is lost, and the cell dies.",
        [
          "Plants, animals, everyone",
          "Some organisms capture energy from light. Others eat. All of them need a constant supply.",
        ],
      ],
      "Energy in must be greater than energy lost.",
    ),
    section(
      "coupling",
      "Let one reaction pay for another.",
      [
        "Some reactions release energy, such as breaking down sugar. Others need it, such as building a protein. A cell couples them: the energy released by one drives the other. The usual go-between is ATP.",
        "When a cell breaks the last phosphate off ATP, it gets ADP and a phosphate, and energy is released. The cell then uses energy from food to put the phosphate back. You use and rebuild each ATP many times a day.",
        table(
          "Which way does energy go?",
          ["Reaction", "Energy", "Linked to ATP"],
          [
            ["Breaking down glucose", "Released", "ADP + phosphate → ATP"],
            ["Building a protein", "Needed", "ATP → ADP + phosphate"],
            ["Pumping sodium out of a cell", "Needed", "ATP → ADP + phosphate"],
          ],
        ),
        sort(
          "Releases or needs?",
          "Does each process release energy or need it?",
          ["Releases energy", "Needs energy"],
          [
            ["Starch is broken down to sugar.", 0, "Large molecules are taken apart."],
            [
              "Amino acids are joined into an enzyme.",
              1,
              "Something large and orderly is built.",
            ],
            ["A muscle shortens.", 1, "Movement is work, and ATP pays for it."],
            ["ATP loses a phosphate.", 0, "This is how it pays."],
          ],
        ),
      ],
      "ATP carries energy from the reactions that release it to the ones that need it.",
    ),
    section(
      "pathways",
      "Step by step.",
      [
        "A cell does not burn sugar in one flash. It uses a pathway, a chain of reactions in which the product of one step is the reactant of the next. Each step has its own enzyme. This lets the cell catch the energy in small amounts and control the speed.",
        "The central pathways are nearly the same in all living things. Bacteria, archaea, mushrooms, and people all break down glucose by glycolysis. This is strong evidence that they share a common ancestor that did it first.",
      ],
      "Each product is the next reactant, and nearly everyone uses the same path.",
    ),
  ],
  terms: {
    ATP: "The molecule that carries energy from reactions that release it to processes that need it.",
    "Coupled reactions":
      "Reactions that are linked so that the energy released by one drives the other.",
    "Metabolic pathway":
      "A series of reactions in which the product of one is the reactant of the next.",
    Metabolism: "All of the chemical reactions in an organism.",
    "Common ancestry": "The descent of different organisms from one ancestor.",
  },
  connections: [
    {
      type: "Everyday",
      title: "A battery, not a warehouse",
      body: "Your body holds only a small amount of ATP at any moment, enough for a few seconds of hard work. In a day, you may use your own weight in it.",
      transferQuestion:
        "How can you use so much of something that you have so little of?",
      feedback:
        "It is recycled. Each ATP is broken down and rebuilt hundreds of times a day, as a phone battery is used and charged. Fat and glycogen are the warehouse.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
