import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.1", {
  summary: "How to distinguish point sources of pollution from nonpoint sources.",
  minutes: 4,
  learningGoals: [
    "STB-3.A Identify differences between point and nonpoint sources of pollution.",
  ],
  bigIdea:
    "A point source is one place that you can find and control. A nonpoint source is spread out, so it is hard to trace and hard to regulate.",
  context: "This pair of terms returns in nearly every topic of the unit.",
  sections: [
    section(
      "pair",
      "One place or many",
      [
        table(
          "Two kinds of source",
          ["Compare", "Point source", "Nonpoint source"],
          [
            ["Where", "one place that can be identified", "a wide area"],
            [
              "Examples",
              "a factory pipe, a smokestack, a leaking tank",
              "farm fields, streets, lawns, sprayed pesticides",
            ],
            [
              "Control",
              "set a limit and test it at the pipe",
              "change what many people do",
            ],
          ],
        ),
        sort(
          "Point or nonpoint?",
          "Sort each source.",
          ["Point", "Nonpoint"],
          [
            [
              "Oil that rain washes off city streets",
              1,
              "It comes from thousands of cars over the whole city.",
            ],
            [
              "A pipe from a paper mill into a river",
              0,
              "You can walk to it and test the water.",
            ],
            [
              "Fertilizer from all of the farms in a valley",
              1,
              "No single field can be blamed.",
            ],
            [
              "The smokestack of a power plant",
              0,
              "It is one identifiable source of air pollution.",
            ],
            [
              "A tanker that has run aground and leaks oil",
              0,
              "The oil comes from one ship.",
            ],
          ],
        ),
      ],
      "Can you point at it?",
    ),
    section(
      "control",
      "Why it matters",
      [
        "Laws have cleaned up many point sources, because an inspector can measure what leaves a pipe and fine the owner. Much of the pollution that is left in American rivers now comes from nonpoint sources. To reduce it, thousands of people have to plant strips of grass beside streams, use less fertilizer, or pick up after their dogs.",
        [
          "A large area is not always nonpoint",
          "One huge feedlot with a pipe into a creek is a point source. What counts is whether you can identify where the pollution comes out.",
        ],
      ],
      "Pipes can be fined. Fields need cooperation.",
    ),
  ],
  terms: {
    "Point source":
      "A single place, such as a pipe, from which pollution can be shown to come.",
    "Nonpoint source":
      "A source of pollution that is spread over a wide area and is hard to identify.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Find the source",
      body: "Scientists test a river every kilometer. Nitrate is 1 mg/L for 5 km, jumps to 9 mg/L just below a sewage plant, and then slowly falls.",
      transferQuestion:
        "Is the main source point or nonpoint? What would the data look like for the other kind?",
      feedback:
        "It is a point source, because the level jumps at one place. With a nonpoint source, such as farm fields along the river, nitrate would rise little by little over many kilometers.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "princeton-9"],
});
