import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "How passive transport, active transport, endocytosis, and exocytosis move materials across membranes.",
  minutes: 6,
  learningGoals: [
    "2.5.A Describe the mechanisms that organisms use to maintain solute and water balance.",
    "2.5.B Describe the mechanisms that organisms use to transport large molecules across the plasma membrane.",
  ],
  bigIdea:
    "Ask one question first: is it moving down its gradient or up? Everything else follows.",
  context: "Topic 2.4 said who can cross. This topic asks what it costs.",
  sections: [
    section(
      "gradients",
      "Down or up?",
      [
        "A concentration gradient is a difference in concentration between two places. Molecules move at random, and so, over time, more of them move from where there are many to where there are few. This is diffusion. It needs no energy from the cell.",
        table(
          "Passive and active transport",
          ["Question", "Passive", "Active"],
          [
            [
              "Direction",
              "Down the gradient, high to low",
              "Usually up the gradient, low to high",
            ],
            ["Energy from the cell", "None", "Needed"],
            [
              "Examples",
              "Diffusion, osmosis, facilitated diffusion",
              "Pumps, endocytosis, exocytosis",
            ],
          ],
        ),
        sort(
          "Passive or active?",
          "Look for the direction or the energy.",
          ["Passive", "Active"],
          [
            [
              "Oxygen enters a cell where there is less of it.",
              0,
              "It moves from high to low.",
            ],
            [
              "A root takes in minerals that are already more concentrated inside.",
              1,
              "It moves from low to high.",
            ],
            [
              "A white blood cell swallows a bacterium.",
              1,
              "Moving the membrane takes energy.",
            ],
            ["A smell spreads across a room.", 0, "This is diffusion."],
          ],
        ),
      ],
      "Down is passive. Up is active.",
    ),
    section(
      "bulk",
      "Moving large cargo.",
      [
        "Proteins, and even whole bacteria, are too large for any channel. The cell moves them in vesicles.",
        table(
          "Two directions",
          ["Process", "What happens", "Example"],
          [
            [
              "Endocytosis",
              "The membrane folds in and closes around material outside",
              "A white blood cell takes in a bacterium",
            ],
            [
              "Exocytosis",
              "A vesicle joins the membrane and lets its contents out",
              "A nerve cell releases a signal",
            ],
          ],
        ),
        order(
          "Swallow a bacterium",
          "Put the steps in order.",
          [
            "The membrane begins to fold around the bacterium",
            "The edges meet, and a vesicle closes around it",
            "The vesicle moves into the cell",
            "The vesicle joins with a lysosome",
            "Enzymes break the bacterium down",
          ],
          "The bacterium never touches the cytosol. It stays inside a membrane the whole time.",
        ),
        [
          "Remember the direction",
          "“Endo” means into, and “exo” means out, as in “exit.” Both need energy.",
        ],
      ],
      "Endo: in. Exo: out. Both cost energy.",
    ),
    section(
      "balance",
      "Why bother with gradients?",
      [
        "Because the membrane is selective, a cell can keep the inside different from the outside. It can hold more potassium, less sodium, and more food than its surroundings. That difference is stored energy, like water behind a dam.",
        "A cell that reached the same concentrations as its surroundings in every way would be dead.",
      ],
      "Living cells keep gradients. Dead ones lose them.",
    ),
  ],
  terms: {
    "Concentration gradient":
      "A difference in the concentration of a substance between two places.",
    Diffusion: "The movement of a substance from higher to lower concentration.",
    "Passive transport": "Movement across a membrane that needs no energy from the cell.",
    "Active transport":
      "Movement across a membrane that needs energy, often up a gradient.",
    Endocytosis: "The taking in of material by folding the membrane around it.",
    Exocytosis: "The release of material when a vesicle joins the membrane.",
  },
  connections: [
    {
      type: "Think it through",
      title: "Does diffusion ever stop?",
      body: "Put a drop of ink in a glass of still water. After a few hours, the color is even. The ink molecules have not stopped moving.",
      transferQuestion: "Why does the color stay even if the molecules keep moving?",
      feedback:
        "At equilibrium, as many molecules move in one direction as in the other, so there is no net change. Movement goes on, but the concentrations stay the same.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
