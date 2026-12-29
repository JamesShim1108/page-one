import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "Nothing seems to be happening in the flask. In fact, two reactions are running at full speed, in opposite directions.",
  minutes: 7,
  learningGoals: [
    "7.1.A Explain the relationship between the occurrence of a reversible chemical or physical process, and the establishment of equilibrium, to experimental observations.",
  ],
  bigIdea:
    "At equilibrium, the forward and reverse rates are equal, so the amounts stop changing.",
  context:
    "In Unit 4, reactions ran until something was used up. Many reactions never get that far.",
  sections: [
    section(
      "reversible",
      "Two-way streets",
      [
        "Water evaporates, and vapor condenses. A salt dissolves, and its ions come back together. A proton moves from an acid to a base, and back again. These processes are reversible, and we write them with a double arrow, ⇌.",
        sort(
          "Which is the reverse process?",
          "Match each forward process with its reverse.",
          ["Condensation", "Precipitation", "Desorption"],
          [
            ["Water evaporates in a closed jar.", 0, "Gas turns back into liquid."],
            ["Salt dissolves in water.", 1, "Ions come out of solution as a solid."],
            ["A gas sticks to a solid surface.", 2, "Gas particles leave the surface."],
            ["Liquid bromine turns into vapor.", 0, "The vapor turns back into liquid."],
          ],
        ),
      ],
      "Forward and reverse, at the same time.",
    ),
    section(
      "graph",
      "How equilibrium is reached",
      [
        graph(
          "Rates of the forward and reverse reactions",
          "The forward rate starts high and falls. The reverse rate starts at 0 and rises. After about 6 seconds, the two curves meet and stay together.",
          [0, 12],
          [0, 1.1],
          {
            height: 260,
            tickLabels: false,
            axisLabels: { x: "time", y: "rate" },
            interactive: false,
            functions: [
              { expr: "0.4 + 0.6exp(-0.7x)", label: "forward", labelAt: 1.6 },
              {
                expr: "0.4 - 0.4exp(-0.7x)",
                color: 2,
                label: "reverse",
                labelAt: 1.6,
                labelPosition: "se",
              },
            ],
          },
        ),
        order(
          "From pure reactants to equilibrium",
          "Put the events in order.",
          [
            "Only reactants are present, so only the forward reaction happens.",
            "Reactants are used up, and the forward rate falls.",
            "Products build up, and the reverse rate rises.",
            "The two rates become equal.",
            "The concentrations stay constant.",
          ],
          "You could also start with pure products and reach equilibrium from the other side.",
        ),
      ],
      "The rates meet.",
    ),
    section(
      "dynamic",
      "Constant, but not equal",
      [
        "At equilibrium, the concentrations are constant. They are not usually equal to each other. There may be a hundred times as much product as reactant, or the other way around.",
        [
          "Equal rates, not equal amounts",
          "This is the most common mistake in the unit. What is equal is the speed of the two reactions.",
        ],
        "Equilibrium is dynamic. Particles go on reacting in both directions, but nothing that you can measure changes: not the color, the pressure, or the concentrations.",
      ],
      "Equal rates. Constant amounts.",
    ),
  ],
  terms: {
    "Reversible process": "A process that can go in both directions.",
    "Dynamic equilibrium":
      "The state in which the forward and reverse reactions happen at the same rate, so nothing seems to change.",
    "Closed system": "A system that no matter can enter or leave. Equilibrium needs one.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read a concentration graph",
      body: "On a graph of concentration against time, three curves become flat at 4 minutes.",
      transferQuestion:
        "When is equilibrium reached, and what would you see if the curves crossed at 1 minute?",
      feedback:
        "At 4 minutes, when all of the curves become flat. The crossing at 1 minute only means that two concentrations happened to be equal. They were still changing.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
