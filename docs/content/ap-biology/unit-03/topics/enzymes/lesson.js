import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "Your cells do in a thousandth of a second what would take years without help.",
  minutes: 6,
  learningGoals: ["3.1.A Explain how enzymes affect the rate of biological reactions."],
  bigIdea:
    "An enzyme makes it easier to start a reaction. It does not change what comes out of it or how much energy is released.",
  context:
    "You know from Unit 1 that a protein’s shape decides its job. Enzymes are the best example.",
  sections: [
    section(
      "hill",
      "Lower the hill.",
      [
        "Many reactions release energy and still do not start by themselves. Paper does not burst into flame on your desk. A reaction first needs a push, called activation energy. An enzyme is a catalyst: it lowers the activation energy, so that more molecules have enough energy to react.",
        graph(
          "Change the height of the hill",
          "Energy during a reaction. The curve begins at 6, rises over a hill, and ends at 3. A slider changes how high the hill is. The dashed line shows the reaction without an enzyme, with its top near 12. The start and the end do not move.",
          [0, 10],
          [0, 14],
          {
            axisLabels: { x: "progress", y: "energy" },
            ticks: { x: 2, y: 2 },
            sliders: [
              {
                name: "h",
                label: "Height of the hill",
                min: 1,
                max: 7.5,
                step: 0.5,
                value: 3,
              },
            ],
            functions: [
              { expr: "6 - 3/(1 + exp(-2.5*(x - 5))) + h*exp(-(x - 4.7)^2/1.6)" },
              {
                expr: "6 - 3/(1 + exp(-2.5*(x - 5))) + 7.5*exp(-(x - 4.7)^2/1.6)",
                dashed: true,
              },
            ],
          },
        ),
        [
          "What an enzyme does not do",
          "It does not add energy. It does not change the energy of the reactants or the products. In the graph, both ends of the curve stay where they are.",
        ],
      ],
      "Same start, same end, lower hill.",
    ),
    section(
      "fit",
      "A place that fits.",
      [
        "The molecule that an enzyme works on is its substrate. It binds at the active site, a pocket in the enzyme. For this to work, the shape and the charge of the substrate must match those of the site. That is why one enzyme works on one substrate or on a small group of similar ones.",
        "The fit is not stiff. When the substrate binds, the enzyme changes shape a little and holds it more closely. This is called induced fit.",
        table(
          "One turn of the cycle",
          ["Step", "What happens"],
          [
            ["Bind", "The substrate enters the active site"],
            ["React", "Bonds are strained, and the products form"],
            ["Release", "The products leave, and the enzyme is unchanged"],
            ["Repeat", "The same enzyme takes the next substrate"],
          ],
        ),
      ],
      "Shape and charge both have to match.",
    ),
    section(
      "check",
      "True of enzymes, or not?",
      [
        sort(
          "Sort the statements",
          "Decide if each one is true of enzymes.",
          ["True", "False"],
          [
            ["They can be used again and again.", 0, "They are not used up."],
            [
              "They make a reaction release more energy.",
              1,
              "The energy of the products and reactants does not change.",
            ],
            [
              "They lower the activation energy.",
              0,
              "This is how they speed up a reaction.",
            ],
            [
              "They work equally well on any substrate.",
              1,
              "The substrate has to fit the active site.",
            ],
            [
              "Most of them are proteins.",
              0,
              "Their shape comes from how the protein folds.",
            ],
          ],
        ),
      ],
      "Faster, and not more.",
    ),
  ],
  terms: {
    Enzyme: "A biological catalyst, usually a protein, that speeds up a reaction.",
    Catalyst: "Something that speeds up a reaction and is not used up.",
    "Activation energy": "The energy that is needed to start a reaction.",
    Substrate: "The molecule that an enzyme works on.",
    "Active site": "The part of an enzyme where the substrate binds.",
    "Induced fit": "The small change in an enzyme’s shape when the substrate binds.",
  },
  connections: [
    {
      type: "Body",
      title: "Why milk upsets some stomachs",
      body: "The enzyme lactase splits lactose, the sugar in milk. Many adults make little of it. The lactose passes on to the large intestine, where bacteria feed on it and make gas.",
      transferQuestion:
        "Another digestive enzyme, amylase, works on starch. Why can it not take over the work of lactase?",
      feedback:
        "Its active site fits starch and not lactose. The shape and charge of lactose do not match it, so lactose cannot bind there and react.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
