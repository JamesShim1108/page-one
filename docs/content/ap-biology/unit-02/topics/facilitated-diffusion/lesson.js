import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How channel and carrier proteins allow substances to cross the membrane down their gradients without energy.",
  minutes: 6,
  learningGoals: [
    "2.6.A Explain how the structure of a molecule affects its ability to pass through the plasma membrane.",
  ],
  bigIdea: "Needing a protein is not the same as needing energy.",
  context:
    "Many students see a protein and write “active transport.” After this topic, you will not.",
  sections: [
    section(
      "doors",
      "Doors in the wall.",
      [
        "Facilitated diffusion is passive transport through a protein. The substance still moves from high to low. The protein only gives it a way through the oily middle.",
        table(
          "Two kinds of helpers",
          ["Protein", "How it works", "Carries"],
          [
            [
              "Channel",
              "A tunnel, sometimes with a gate",
              "Ions such as Na⁺ and K⁺. Aquaporins carry water",
            ],
            ["Carrier", "Holds a molecule and changes shape", "Glucose and amino acids"],
          ],
        ),
        sort(
          "Simple, facilitated, or active?",
          "Ask two questions: does it use a protein, and is it going up or down its gradient?",
          ["Simple diffusion", "Facilitated diffusion", "Active transport"],
          [
            [
              "Carbon dioxide leaves a cell through the bilayer.",
              0,
              "It uses no protein, and it goes down.",
            ],
            [
              "Potassium leaves through a channel to where there is less of it.",
              1,
              "It uses a protein, and it goes down.",
            ],
            [
              "Glucose enters through a carrier, from high to low.",
              1,
              "It uses a protein, and it goes down.",
            ],
            [
              "Protons are pushed to the side that already has more.",
              2,
              "They go up, so energy is needed.",
            ],
            [
              "Water rushes through an aquaporin.",
              1,
              "It uses a protein, and it goes down.",
            ],
          ],
        ),
      ],
      "Protein, but no ATP. Down the gradient.",
    ),
    section(
      "saturation",
      "When every door is busy.",
      [
        "In simple diffusion, twice the difference means twice the rate. In facilitated diffusion, there are only so many proteins. When all of them are in use, adding more of the substance does not help. The rate levels off.",
        graph(
          "Change the number of carrier proteins",
          "Rate of entry against the concentration outside. A straight dashed line, simple diffusion, rises steadily. A curve, facilitated diffusion, rises quickly and then levels off at a height that depends on the number of carriers. A slider changes that number.",
          [0, 10],
          [0, 12],
          {
            axisLabels: { x: "concentration outside", y: "rate" },
            ticks: { x: 2, y: 2 },
            sliders: [
              {
                name: "N",
                label: "Carrier proteins",
                min: 3,
                max: 12,
                step: 1,
                value: 8,
              },
            ],
            functions: [{ expr: "N*x/(x+1)" }, { expr: "0.5*x", dashed: true }],
          },
        ),
        [
          "What the flat part means",
          "It does not mean that transport has stopped. It means that it is going as fast as it can.",
        ],
      ],
      "A plateau means that the proteins are full.",
    ),
    section(
      "charge",
      "Ions carry charge.",
      [
        "When ions cross, they move electric charge as well. If positive ions leave a cell, the inside becomes more negative. The membrane is then polarized, with a difference in charge from one side to the other.",
        "Nerve cells use this. They open channels for sodium and then for potassium, and the change in charge races down the cell as a signal.",
      ],
      "Moving ions moves charge.",
    ),
  ],
  terms: {
    "Facilitated diffusion": "Passive transport through a membrane protein.",
    "Channel protein": "A protein that forms a tunnel through a membrane.",
    "Carrier protein":
      "A protein that moves a substance across a membrane by changing shape.",
    Aquaporin: "A channel protein that lets large amounts of water cross.",
    "Membrane potential": "A difference in electric charge across a membrane.",
    Saturation: "The state in which all of the transport proteins are in use.",
  },
  connections: [
    {
      type: "Evidence",
      title: "Frog eggs in fresh water",
      body: "Frog eggs sit in fresh water and hardly swell. In 1992, scientists put the instructions for making aquaporins into frog eggs. In fresh water, these eggs swelled and burst within minutes.",
      transferQuestion: "What does this show about how water crosses membranes?",
      feedback:
        "Water crosses a plain bilayer slowly. Aquaporins let it cross much faster. The eggs differed only in this protein, so the protein must have caused the change.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
