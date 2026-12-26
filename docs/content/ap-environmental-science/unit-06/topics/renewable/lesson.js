import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "Coal took hundreds of millions of years to form. A power plant can burn a trainload in a day.",
  minutes: 5,
  learningGoals: [
    "ENG-3.A Identify differences between nonrenewable and renewable energy sources.",
  ],
  bigIdea: "Ask one question about any source: is it replaced as fast as we use it?",
  context:
    "This topic gives you the words for the whole unit. Two sources, nuclear power and wood, cause most of the mistakes.",
  sections: [
    section(
      "two",
      "Fixed or refilled",
      [
        table(
          "Two kinds of source",
          ["Compare", "Nonrenewable", "Renewable"],
          [
            [
              "Supply",
              "a fixed amount",
              "refilled naturally, at or near the rate of use",
            ],
            [
              "Examples",
              "coal, oil, natural gas, uranium",
              "sun, wind, moving water, heat from the Earth, wood",
            ],
            [
              "In the end",
              "it runs out, or costs too much to reach",
              "it can last, if it is not overused",
            ],
          ],
        ),
        sort(
          "Renewable or not?",
          "Sort each source.",
          ["Renewable", "Nonrenewable"],
          [
            [
              "Uranium for a nuclear plant",
              1,
              "There is a fixed amount in the Earth’s crust, though using it releases little carbon.",
            ],
            ["Wind", 0, "The sun keeps moving the air, however many turbines we build."],
            ["Natural gas", 1, "It is a fossil fuel and forms over millions of years."],
            [
              "Heat from inside the Earth",
              0,
              "The Earth goes on making and releasing heat.",
            ],
            ["Oil from tar sands", 1, "It is crude oil in another form."],
          ],
        ),
      ],
      "Is it replaced as fast as it is used?",
    ),
    section(
      "care",
      "Two traps",
      [
        [
          "Clean does not mean renewable",
          "Nuclear plants release almost no carbon dioxide while they run, so some students call them renewable. Uranium is mined, and its supply is fixed. It is a low-carbon source that is nonrenewable.",
        ],
        [
          "Renewable does not mean endless",
          "Wood grows back, but only if people cut no more than the forest adds. If they cut faster, they use it up. The sun and the wind are different. No matter how much we use today, tomorrow’s supply is the same.",
        ],
      ],
      "Uranium runs out. Wood can run out too.",
    ),
  ],
  terms: {
    "Nonrenewable energy source":
      "An energy source that exists in a fixed amount and cannot easily be replaced.",
    "Renewable energy source":
      "An energy source that is refilled naturally at or near the rate at which it is used.",
    "Fossil fuel":
      "Coal, oil, or natural gas, formed over millions of years from the remains of living things.",
  },
  connections: [
    {
      type: "Course link",
      title: "Sustainable yield again",
      body: "A village burns 900 m³ of wood a year. Its forest adds 700 m³ a year.",
      transferQuestion: "Is the village using a renewable source in a renewable way?",
      feedback:
        "No. Wood is renewable, but the village uses 200 m³ a year more than the forest replaces. The forest will shrink until the village uses 700 m³ or less.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
