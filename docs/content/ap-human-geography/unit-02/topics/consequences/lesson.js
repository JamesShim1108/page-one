import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "Crowded or empty, a pattern of people shapes votes, clinics, roads, and rivers.",
  minutes: 6,
  learningGoals: [
    "2.2 (PSO-2.D) Explain how population distribution and density affect society and the environment.",
  ],
  bigIdea:
    "It is cheap to serve people who live close together and hard on the land that has to support them.",
  context:
    "Topic 2.1 measured where people are. This topic asks what difference it makes.",
  sections: [
    section(
      "society",
      "What density does to a society.",
      [
        "A hospital needs enough patients nearby. In a dense city, one hospital can serve a million people within a few miles. In a thinly settled region, the nearest one may be hours away, and each patient costs more to reach.",
        table(
          "The same service in two places",
          ["Area", "Dense", "Sparse"],
          [
            [
              "Medical care",
              "Many clinics, but long lines",
              "Few clinics, and long drives",
            ],
            ["Politics", "More people, so more seats", "Fewer seats for a large area"],
            ["Economy", "Many workers and customers", "Few of both, so fewer businesses"],
            ["Roads and pipes", "Low cost for each person", "High cost for each person"],
          ],
        ),
        sort(
          "Economic, political, or social?",
          "Sort the effects of a crowded coast and an empty interior.",
          ["Economic", "Political", "Social"],
          [
            [
              "Most companies open offices on the coast.",
              0,
              "It is about business and jobs.",
            ],
            ["The coast elects most of the national assembly.", 1, "It is about power."],
            [
              "Children inland travel an hour to school.",
              2,
              "It is about services and daily life.",
            ],
            ["Land prices on the coast are ten times higher.", 0, "It is about money."],
          ],
        ),
      ],
      "People who live close together are easier to serve, and they have more votes.",
    ),
    section(
      "environment",
      "What density does to the land.",
      [
        "More people in one place use more water, make more waste, and clear more land. A crowded river may be used for drinking, farming, and sewage at the same time.",
        "Carrying capacity is the number of people that an environment can support without being damaged. Beyond it, soil wears out, wells run dry, and forests shrink.",
        [
          "Carrying capacity can change",
          "Better seeds, irrigation, and trade can raise it. Drought or worn-out soil can lower it. A city lives far beyond what its own land could feed, because food comes from somewhere else.",
        ],
      ],
      "Carrying capacity depends on the land and on how people use it.",
    ),
    section(
      "both-ways",
      "Dense is not always worse.",
      [
        "People in dense cities often drive less, live in smaller homes, and share walls that hold in heat. So each person may use less energy than someone in a spread-out suburb, even though the city as a whole uses more.",
        [
          "Check the unit",
          "“The city uses more energy” and “each person in the city uses more energy” are two claims. The first can be true when the second is false. Look for the words “per person.”",
        ],
      ],
      "Ask if a number is a total or an amount for each person.",
    ),
  ],
  terms: {
    "Carrying capacity":
      "The number of people that an environment can support without lasting damage.",
    Infrastructure:
      "The basic systems that a place needs, such as roads, pipes, and power lines.",
    "Per capita": "For each person.",
  },
  connections: [
    {
      type: "Place to know",
      title: "A doctor who flies",
      body: "In the Australian interior, farms can be a hundred miles apart. A clinic in each place would stand almost empty. So since 1928, doctors have traveled by airplane. The pattern of people decided the shape of the service.",
      transferQuestion: "Why would the same system make little sense in the Netherlands?",
      feedback:
        "The Netherlands is small and dense, so almost everyone lives a short drive from a hospital. Planes would cost more and save no time.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
