import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "How bacteria turn nitrogen gas into a form that plants can use, and back again.",
  minutes: 9,
  learningGoals: [
    "ERT-1.E Explain the steps and reservoir interactions in the nitrogen cycle.",
  ],
  bigIdea:
    "Air is 78% nitrogen, but most living things cannot use it. Bacteria do the converting, so they run this cycle.",
  context:
    "This is the most detailed cycle in the course. Learn what goes in and what comes out at each step.",
  sections: [
    section(
      "why-fixation-matters",
      "Surrounded by nitrogen, but short of it.",
      [
        "Every protein and all DNA contain nitrogen. The atmosphere is the largest reservoir, but it holds nitrogen as N₂, two atoms joined by a very strong bond. Plants cannot break it.",
        "Because usable nitrogen is scarce, it often limits how much plants can grow. That is why farmers add nitrogen fertilizer.",
        "Certain bacteria can break the bond. Some live freely in soil or water. Others live in lumps, called nodules, on the roots of legumes such as beans, peas, and clover. The bacteria get sugar, and the plant gets nitrogen, which makes this a mutualism.",
      ],
      "N₂ is plentiful but unusable to plants. Nitrogen-fixing bacteria make it available.",
    ),
    section(
      "five-steps",
      "Five steps, with bacteria at almost every one.",
      [
        table(
          "The steps of the nitrogen cycle",
          ["Step", "Change", "Who does it"],
          [
            [
              "Fixation",
              "N₂ → ammonia (NH₃) and ammonium (NH₄⁺)",
              "Nitrogen-fixing bacteria; also lightning",
            ],
            [
              "Nitrification",
              "NH₄⁺ → nitrite (NO₂⁻) → nitrate (NO₃⁻)",
              "Nitrifying bacteria",
            ],
            [
              "Assimilation",
              "NH₄⁺ or NO₃⁻ → proteins and DNA",
              "Plants, and then animals that eat them",
            ],
            ["Ammonification", "Wastes and dead matter → NH₄⁺", "Decomposers"],
            [
              "Denitrification",
              "NO₃⁻ → N₂",
              "Denitrifying bacteria, where oxygen is low",
            ],
          ],
        ),
        order(
          "Follow one nitrogen atom",
          "Start and end in the air.",
          [
            "It is part of N₂ in the air",
            "Bacteria on a clover root fix it into ammonium",
            "Nitrifying bacteria change it into nitrate",
            "A grass plant assimilates it into a protein",
            "The grass dies, and decomposers release it as ammonium",
            "It is nitrified again, and denitrifying bacteria return it to the air as N₂",
          ],
          "The atom may go around the soil part of the cycle many times before it returns to the air.",
        ),
        [
          "Memory hook",
          "“Ammonification” makes ammonium. “Nitrification” makes nitrate. “De-nitrification” undoes nitrate. “Assimilation” means becoming part of something.",
        ],
      ],
      "Fix, nitrify, assimilate, ammonify, denitrify.",
    ),
    section(
      "human-changes",
      "People have changed the cycle.",
      [
        "Factories now fix nitrogen to make fertilizer, and the crops use only part of it. Nitrate dissolves easily, so rain can carry it into streams and groundwater. In lakes and coastal waters, it can feed blooms of algae.",
        sort(
          "Name the step",
          "Match each event to a step.",
          [
            "Fixation",
            "Nitrification",
            "Assimilation",
            "Ammonification",
            "Denitrification",
          ],
          [
            [
              "Bacteria in a wet, low-oxygen marsh turn nitrate into N₂.",
              4,
              "The product is nitrogen gas.",
            ],
            [
              "A corn plant builds protein from nitrate.",
              2,
              "The nitrogen becomes part of a living thing.",
            ],
            [
              "Bacteria in soybean nodules turn N₂ into ammonia.",
              0,
              "Nitrogen gas becomes usable.",
            ],
            ["Soil bacteria turn ammonium into nitrate.", 1, "The product is nitrate."],
            [
              "Fungi break down a dead mouse and release ammonium.",
              3,
              "Decomposers return nitrogen to the soil.",
            ],
          ],
        ),
      ],
      "Extra fertilizer adds usable nitrogen faster than the land can hold it, and the rest washes away.",
    ),
  ],
  terms: {
    "Nitrogen fixation":
      "The change of N₂ gas into ammonia or ammonium, mostly by bacteria.",
    Nitrification:
      "The change of ammonium into nitrite and then nitrate by soil bacteria.",
    Assimilation: "The uptake of nitrogen by plants and its use in proteins and DNA.",
    Ammonification: "The release of ammonium from wastes and dead matter by decomposers.",
    Denitrification: "The change of nitrate into N₂ gas by bacteria where oxygen is low.",
    "Limiting nutrient":
      "The nutrient in shortest supply, which limits the growth of producers.",
  },
  connections: [
    {
      type: "Link",
      title: "Compare with carbon",
      body: "Both cycles have a large gas reservoir. The difference is that plants can use CO₂ directly from the air, but they need bacteria to use N₂.",
      transferQuestion:
        "A farmer grows clover one year and corn the next. Why might the corn need less fertilizer?",
      feedback:
        "Clover is a legume. Bacteria in its roots fix nitrogen, and when the clover decomposes, that nitrogen is available to the corn.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
