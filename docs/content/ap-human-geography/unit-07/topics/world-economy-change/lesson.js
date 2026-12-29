import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.7", {
  summary:
    "The steel mill closes in Ohio. The same year, a factory opens near Ho Chi Minh City. The two events are parts of one story.",
  minutes: 9,
  learningGoals: [
    "PSO-7.A Explain causes and geographic consequences of recent economic changes such as the increase in international trade, deindustrialization, and growing interdependence in the world economy.",
  ],
  bigIdea:
    "Factory jobs moved from the core to newly industrialized countries, and the way that goods are made changed too.",
  context:
    "This topic has many terms. They answer three questions: who moved, where to, and how is the work done now?",
  sections: [
    section(
      "moves",
      "Who moved",
      [
        "Deindustrialization is the loss of factory jobs in a region. In the 1950s, Detroit, Pittsburgh, and Sheffield were built around factories. Then companies found cheaper labor abroad, and machines replaced many of the workers who were left.",
        table(
          "Jobs in one city (made up for practice)",
          ["Year", "Total jobs", "In factories", "In services", "Other"],
          [
            ["1970", "310,000", "46%", "48%", "6%"],
            ["2020", "295,000", "9%", "88%", "3%"],
          ],
        ),
        "The total hardly changed. The kind of work did. This is economic restructuring. It does not mean that nobody was hurt. A steelworker of 55 seldom became a software engineer, and many service jobs pay less.",
        [
          "Outsourcing or offshoring?",
          "Outsourcing means hiring another company to do the work. Offshoring means moving the work to another country. A company can do one, the other, or both.",
        ],
      ],
      "From making to serving.",
    ),
    section(
      "zones",
      "Where to",
      [
        "Countries that wanted those factories set up special areas for them, with low taxes, few tariffs, and good ports. They go by several names: special economic zones in China, free-trade zones, and export-processing zones. Mexico’s maquiladoras, near the U.S. border, are a well-known case.",
        "The result is a new international division of labor. Design, finance, and advertising stay in the core and pay well. Assembly goes to places where wages are lower. Many countries accept this as a first step. Some, such as South Korea, have climbed beyond it.",
      ],
      "Better-paid work stays in the core.",
    ),
    section(
      "methods",
      "How it is done now",
      [
        "Henry Ford’s factory in 1913 made one model, in huge numbers, with each worker doing one task. This is Fordism. Post-Fordist production is flexible. Teams and robots make many models in small batches, and parts come from many suppliers.",
        sort(
          "Name the idea",
          "Choose the best term for each case.",
          [
            "Agglomeration",
            "Just-in-time delivery",
            "Multiplier effect",
            "Growth pole",
            "Economies of scale",
          ],
          [
            [
              "Seats arrive at the car factory two hours before they are needed.",
              1,
              "Nothing waits in a warehouse.",
            ],
            [
              "Hundreds of software companies cluster around San Jose.",
              0,
              "They share workers, suppliers, and ideas.",
            ],
            [
              "A new factory’s workers spend their pay, so shops hire more people.",
              2,
              "One job helps to create others.",
            ],
            [
              "A plant makes a million units, and each one costs less.",
              4,
              "The cost of machines is spread over more units.",
            ],
            [
              "The government builds a research park, hoping that the region will grow around it.",
              3,
              "A growth pole is a center that pulls its region along.",
            ],
          ],
        ),
        "Just-in-time delivery saves money until something goes wrong. In 2021, a shortage of computer chips stopped car factories on several continents.",
      ],
      "Flexible, clustered, and just in time.",
    ),
  ],
  terms: {
    Deindustrialization: "The loss of manufacturing jobs in a region.",
    Outsourcing: "Hiring another company to do work that a company once did itself.",
    Offshoring: "Moving work to another country.",
    "Export-processing zone":
      "An area with low taxes and tariffs where goods are made for export.",
    "International division of labor":
      "The pattern in which high-paying work is done in core countries and low-paying work elsewhere.",
    "Post-Fordist production":
      "Flexible manufacturing that uses teams, robots, and many suppliers.",
    Agglomeration: "The grouping of similar or related businesses in one place.",
    "Just-in-time delivery":
      "A system in which parts arrive shortly before they are used.",
    "Multiplier effect":
      "The growth of further jobs and spending that follows from a new business.",
    "Growth pole":
      "A center of growth, often built around advanced industry, that helps the region around it.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One event, two places",
      body: "A company closes a furniture factory in North Carolina and opens one in Vietnam.",
      transferQuestion:
        "Give one effect in each place, and use a term from this lesson in each sentence.",
      feedback:
        "North Carolina: deindustrialization costs the town its largest employer, and shops close as people spend less. Vietnam: new wages have a multiplier effect, as workers rent rooms and buy food near the factory. The multiplier works in both directions.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
