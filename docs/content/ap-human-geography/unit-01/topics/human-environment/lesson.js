import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "How environmental determinism and possibilism explain the relationship between people and the environment.",
  minutes: 7,
  learningGoals: [
    "1.5 (PSO-1.B) Explain how major geographic concepts illustrate spatial relationships.",
  ],
  bigIdea:
    "The environment sets limits, and people choose what to do within them. Their choices then change the environment.",
  context: "Topic 1.4 linked places to one another. This topic links people to the land.",
  sections: [
    section(
      "two-theories",
      "Two answers to one question.",
      [
        "Environmental determinism is the older idea that the physical environment controls how a society develops. Its supporters claimed, for example, that people in hot places could not build strong economies.",
        "Possibilism is the view that geographers hold today. The environment sets limits, but people use culture and technology to choose among many possibilities. Deserts do not stop people from farming if they can bring water.",
        table(
          "Two views of a city in the desert",
          ["Theory", "What it would say"],
          [
            [
              "Environmental determinism",
              "The desert decides how these people live, so a large city will fail",
            ],
            [
              "Possibilism",
              "The desert is a limit, but people can bring water and cool their buildings",
            ],
          ],
        ),
        [
          "Why determinism was rejected",
          "It ignored human choice, and it was used to defend colonialism by claiming that some peoples were naturally better. If a question asks about it, describe it as a theory that geographers have rejected.",
        ],
        sort(
          "Which theory?",
          "Decide which view each statement shows.",
          ["Environmental determinism", "Possibilism"],
          [
            [
              "“Mountain people are always independent because of the mountains.”",
              0,
              "The land is said to control character.",
            ],
            [
              "“The Dutch built walls and pumps, and farmed below sea level.”",
              1,
              "People changed what was possible.",
            ],
            [
              "“A cold climate makes a nation hardworking.”",
              0,
              "Climate is said to control behavior.",
            ],
            [
              "“Farmers cut steps into steep slopes to grow rice.”",
              1,
              "People adapted the land.",
            ],
          ],
        ),
      ],
      "Determinism: nature controls. Possibilism: nature limits, and people choose.",
    ),
    section(
      "resources",
      "Resources and land use.",
      [
        "A natural resource is something from the environment that people use. A renewable resource, such as wind or timber, is replaced within a human lifetime. A nonrenewable one, such as oil, is not.",
        "Even renewable resources can run out if people use them faster than they return. Fish are a common example.",
        "Land use is what people do with land: homes, farms, factories, parks. Each use changes the land for the next one. Paving a field makes rain run off instead of soaking in.",
      ],
      "Renewable means that it can return, not that it is endless.",
    ),
    section(
      "sustainability",
      "Will it last?",
      [
        "Sustainability means meeting the needs of people today without making it harder for people in the future to meet theirs.",
        "The Aral Sea, in Central Asia, shows what happens without it. In the 1960s, the Soviet Union turned the rivers that fed it toward cotton fields. The sea lost most of its water. Fishing towns were left far from the shore, and salty dust blew across the land.",
        table(
          "One decision, many effects",
          ["Kind of effect", "Around the Aral Sea"],
          [
            ["Economic", "More cotton at first, and then the end of most fishing"],
            ["Environmental", "A smaller, saltier sea and dust storms"],
            ["Social", "Illness and lost jobs, so many people moved away"],
          ],
        ),
      ],
      "Sustainable use leaves enough for later.",
    ),
  ],
  terms: {
    "Environmental determinism":
      "The rejected theory that the physical environment controls how societies develop.",
    Possibilism:
      "The theory that the environment sets limits, and people choose how to live within them.",
    "Natural resource": "Something from the environment that people use.",
    Sustainability:
      "Using resources in a way that leaves enough for people in the future.",
    "Land use": "The way that people use a piece of land, such as for homes or farms.",
  },
  connections: [
    {
      type: "Today",
      title: "Cities in hot places",
      body: "Phoenix is one of the hottest large cities in the United States, and for decades it grew quickly. Canals and air conditioning made that possible. But water in the region is limited, so the question is now how long the growth can last.",
      transferQuestion:
        "How does Phoenix show both possibilism and a question of sustainability?",
      feedback:
        "Technology let people live in a place that seemed too hot and dry, which fits possibilism. But if the city uses water faster than it is replaced, it will leave less for the future, so it may not be sustainable.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
