import {
  graph,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("8.2", {
  summary:
    "Below a sewage pipe, a river can lose its oxygen and then, many kilometers later, get it back.",
  minutes: 10,
  learningGoals: [
    "STB-3.B Describe the impacts of human activities on aquatic ecosystems.",
  ],
  bigIdea:
    "Each organism has a range that it can tolerate. Pollution pushes the water out of that range.",
  context:
    "This is the longest topic in the unit. Learn each pollutant as a chain: what goes in, what changes, and who is harmed.",
  sections: [
    section(
      "tolerance",
      "The edge of the range",
      [
        "You met ecological tolerance in Topic 2.4. Within the optimum range, an organism grows and breeds well. Outside it, the organism is stressed: it grows slowly, has fewer young, and in the end dies. Trout need cold water with a great deal of oxygen. Carp can live with much less.",
        table(
          "Chains to know",
          ["Pollutant", "What it does", "Who is harmed"],
          [
            [
              "Oil",
              "coats feathers and fur, poisons, and sinks",
              "birds, otters, and life on the sea floor",
            ],
            [
              "Sediment",
              "blocks light and settles on the bottom",
              "plants, fish that hunt by sight, eggs",
            ],
            ["Litter", "is eaten or wraps around animals", "turtles, seabirds, seals"],
            [
              "Mercury",
              "bacteria change it to toxic methylmercury",
              "large fish, and people who eat them",
            ],
            ["Warm water and sediment", "stress corals", "reefs and all that live there"],
          ],
        ),
      ],
      "Out of range: stress, fewer young, death.",
    ),
    section(
      "sag",
      "The oxygen sag curve",
      [
        graph(
          "Dissolved oxygen in a river below a sewage pipe (a simple model)",
          "A curve that is level at 9 mg/L before the pipe at 0 km, drops to about 2 mg/L near 12 km, and climbs back to nearly 8 by 50 km.",
          [-10, 60],
          [0, 12],
          {
            axisLabels: { x: "km from the pipe", y: "mg/L" },
            ticks: { x: 10, y: 3 },
            functions: [
              { expr: "9", domain: [-10, 0] },
              { expr: "9 - 1.62*x*exp(-x/11.8)", domain: [0, 60] },
            ],
          },
        ),
        order(
          "Why oxygen falls and comes back",
          "Put the steps in order.",
          [
            "Organic waste enters the river.",
            "Bacteria multiply as they feed on it.",
            "The bacteria use up oxygen, and fish die or leave.",
            "The waste is broken down, and the bacteria decline.",
            "Oxygen mixes in from the air, and fish return.",
          ],
          "The lowest point is some distance below the pipe, because the bacteria need time to multiply.",
        ),
        "In the ocean, the same process makes dead zones. Nutrients from the Mississippi River cause one in the Gulf of Mexico each summer.",
      ],
      "Waste feeds bacteria, and bacteria use the oxygen.",
    ),
    section(
      "spill",
      "Oil on the water",
      [
        image(
          "oil-slick",
          "A gray satellite image of the sea. A dark, swirling patch shows where oil lies on the surface.",
          "Oil on the Gulf of Mexico in May 2010, after the Deepwater Horizon explosion. NASA/JPL MISR Team, public domain.",
          [
            "Why does a bird that is covered with oil die of cold?",
            "Clean feathers trap air and keep out water. Oil mats them together, so the bird loses its warmth and can no longer float well.",
          ],
        ),
        sort(
          "Which effect of oil?",
          "Sort each case.",
          ["Harm to wildlife", "Harm to the economy"],
          [
            [
              "Otters lose the air in their fur and freeze.",
              0,
              "Oil ruins the insulation of fur.",
            ],
            ["Hotels are empty because the beach is black.", 1, "Tourists stay away."],
            [
              "Heavy parts of the oil smother clams on the bottom.",
              0,
              "Some of the oil sinks.",
            ],
            [
              "A fishing port closes for the season.",
              1,
              "The catch is not safe to sell.",
            ],
          ],
        ),
      ],
      "Oil coats, poisons, and closes beaches.",
    ),
  ],
  terms: {
    "Dissolved oxygen":
      "Oxygen gas that is mixed into water and can be used by organisms.",
    "Oxygen sag curve":
      "A graph of dissolved oxygen against distance from a source of pollution.",
    "Dead zone": "An area of water with too little oxygen for most animals.",
    Methylmercury: "A highly toxic form of mercury that bacteria make in water.",
    "Heavy metal": "A dense metal, such as lead or mercury, that is toxic at low levels.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read the curve",
      body: "Look at the oxygen sag curve again. Trout need at least 6 mg/L, and carp need about 3 mg/L.",
      transferQuestion: "Where along the river would you find no trout but some carp?",
      feedback:
        "Where the oxygen is between 3 and 6 mg/L. That is in two stretches, one a few kilometers below the pipe as oxygen falls and one farther down as it recovers. Between them, even the carp are gone.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "princeton-9", "nasa-oil"],
});
