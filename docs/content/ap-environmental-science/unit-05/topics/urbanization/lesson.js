import { graph, lesson as build, order, section } from "../../../kit.js";

export const lesson = build("5.10", {
  summary:
    "Rain that falls on a field sinks in. Rain that falls on a parking lot has only one place to go.",
  minutes: 7,
  learningGoals: ["EIN-2.M Describe the effects of urbanization on the environment."],
  bigIdea:
    "Cities change where water goes, what is in the air, and how far people travel.",
  context:
    "You met runoff and infiltration in Topic 4.6. A city tips the balance toward runoff.",
  sections: [
    section(
      "water",
      "Water that cannot sink in",
      [
        graph(
          "One storm, two streams (a simple model)",
          "Two curves of stream flow over 20 hours. The curve for a city rises steeply to a high peak at 3 hours and falls quickly. The curve for a forest rises slowly to a much lower peak at about 8 hours.",
          [0, 20],
          [0, 100],
          {
            axisLabels: { x: "hours", y: "stream flow" },
            ticks: { x: 5, y: 25 },
            functions: [
              {
                expr: "85*exp(-((x - 3)^2)/4)",
                label: "city",
                labelAt: 4.2,
                labelPosition: "ne",
                color: 2,
              },
              {
                expr: "32*exp(-((x - 8)^2)/26)",
                label: "forest",
                labelAt: 11,
                labelPosition: "ne",
              },
            ],
          },
        ),
        "Roads, roofs, and parking lots are impervious surfaces. Water cannot pass through them. After a storm, it rushes into drains and streams all at once. The stream rises higher and sooner, and floods are more likely. On the way, the water picks up oil, salt, and trash.",
        "Less water reaches the ground, so aquifers are not refilled. Meanwhile, a growing city pumps more from them.",
        [
          "Pavement does not help groundwater",
          "Some students write that a city has more groundwater because it has more runoff. Runoff leaves. Only water that infiltrates can refill an aquifer.",
        ],
      ],
      "More pavement, faster floods, less groundwater.",
    ),
    section(
      "salt",
      "When the sea moves in",
      [
        order(
          "Saltwater intrusion",
          "A city on the coast is growing. Put the steps in order.",
          [
            "The city pumps a great deal of fresh groundwater.",
            "The water table falls.",
            "The fresh water no longer pushes back the sea.",
            "Salt water moves into the aquifer.",
            "Wells near the coast become salty.",
          ],
          "Fresh water in the ground normally holds the sea back. Take enough of it away, and the sea moves inland.",
        ),
        [
          "Two kinds of salt",
          "Salinization is salt left in the soil of a farm when water evaporates. Saltwater intrusion is seawater that enters an aquifer. One happens in fields, and the other happens under a coast.",
        ],
      ],
      "Pump too much beside the sea, and you drink the sea.",
    ),
    section(
      "sprawl",
      "Out, and not up",
      [
        "Urban sprawl is the spread of low-density suburbs into the countryside. It covers farms and habitats, and it needs more roads and pipes for each home. People drive farther, so they burn more fuel.",
        "Cities also add carbon dioxide by burning fossil fuels for power, heat, and transport. Landfills add methane and carbon dioxide as trash breaks down.",
        "City living is not all bad news. In a dense city, homes are small and share walls, and people can walk or ride a train. For each person, this can mean less land and less energy than life in a suburb.",
      ],
      "The more a city spreads, the more it drives and paves.",
    ),
  ],
  terms: {
    "Impervious surface":
      "A surface, such as a road or a roof, that water cannot pass through.",
    "Saltwater intrusion": "The movement of seawater into a freshwater aquifer.",
    "Urban sprawl": "The spread of low-density suburbs into rural land.",
    Urbanization: "The growth of cities and of the share of people who live in them.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read the two streams",
      body: "Look again at the graph of stream flow after one storm.",
      transferQuestion:
        "Describe two differences between the city and the forest, and explain one of them.",
      feedback:
        "The city’s stream peaks sooner, at 3 hours and not 8, and its peak is much higher. Pavement stops rain from soaking in, so most of it runs straight to the stream. In the forest, water sinks into the soil and reaches the stream slowly.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
