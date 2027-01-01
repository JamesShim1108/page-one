import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.10", {
  summary:
    "How push and pull factors, intervening obstacles, and intervening opportunities influence migration.",
  minutes: 7,
  learningGoals: [
    "2.10 (IMP-2.C) Explain how different causal factors encourage migration.",
  ],
  bigIdea:
    "People do not move only because life is hard, or only because it is better elsewhere. They compare the two, and then they count the cost of the road.",
  context:
    "The unit now turns from births and deaths to the third thing that changes a population: moving.",
  sections: [
    section(
      "push-pull",
      "Push and pull.",
      [
        "A push factor is a reason to leave the place where you are. A pull factor is a reason to choose the place where you are going. Most moves involve both.",
        table(
          "Five kinds of factors",
          ["Kind", "Push", "Pull"],
          [
            ["Economic", "No jobs", "Higher wages"],
            ["Political", "War or persecution", "Safety and rights"],
            ["Environmental", "Drought or floods", "A mild climate"],
            ["Cultural", "A language or faith is banned", "People who share it"],
            ["Demographic", "Too many young people for the jobs", "Too few workers"],
          ],
        ),
        sort(
          "Push or pull?",
          "Think of someone who moves from a village to a city.",
          ["Push", "Pull"],
          [
            ["The village well has dried up.", 0, "It is a reason to leave."],
            ["The city has a university.", 1, "It is a reason to go there."],
            ["Soldiers burned the crops.", 0, "It drives people out."],
            [
              "A cousin in the city has a spare room.",
              1,
              "It draws people to that place.",
            ],
            [
              "The mine closed, and there is no other work.",
              0,
              "It is about the place that people leave.",
            ],
          ],
        ),
      ],
      "Push is at the origin. Pull is at the destination.",
    ),
    section(
      "in-between",
      "What lies between.",
      [
        image(
          "migration",
          "A path from an origin town on the left to a destination city on the right. A push arrow leaves the origin, and a pull arrow leads to the destination. Along the path stand a wall, labeled obstacle, and a small town, labeled opportunity.",
          "Many people never reach the place that they first had in mind.",
          [
            "Why might a family that set out for the city stop in the small town?",
            "It offered something good enough, such as a job, before they reached the city. This is an intervening opportunity.",
          ],
        ),
        table(
          "Two things on the way",
          ["Term", "Meaning", "Example"],
          [
            [
              "Intervening obstacle",
              "Something that makes the move harder or stops it",
              "A desert, a visa, or the cost of a ticket",
            ],
            [
              "Intervening opportunity",
              "Something good along the way that makes people stop",
              "A job in a town before the city",
            ],
          ],
        ),
      ],
      "Obstacles block the way. Opportunities make people stop sooner.",
    ),
    section(
      "explain",
      "Write a full explanation.",
      [
        "“People moved for jobs” is half of an answer. Name the factor, say if it is a push or a pull, and explain how it leads to a move.",
        "“In the 1930s, drought and dust storms ruined farms on the Great Plains. This was an environmental push factor. Families could not grow crops or pay their debts, so many left. The hope of farm work was an economic pull factor that led them to California.”",
        [
          "Pair them",
          "If a question asks why people moved from A to B, give a push from A and a pull to B. A push alone does not explain why they chose B.",
        ],
      ],
      "Factor, direction, and how it leads to a move.",
    ),
  ],
  terms: {
    Migration: "A move to a new home that is meant to last.",
    "Push factor": "A reason to leave a place.",
    "Pull factor": "A reason to move to a particular place.",
    "Intervening obstacle": "Something that makes a move harder or prevents it.",
    "Intervening opportunity":
      "Something attractive along the way that leads a migrant to stop there.",
    Emigration: "Leaving a country to live in another.",
    Immigration: "Entering a country to live there.",
  },
  connections: [
    {
      type: "History",
      title: "The Great Migration",
      body: "Between about 1910 and 1970, some six million Black Americans left the rural South for cities in the North and West. Violence, unfair laws, and poor pay on farms pushed them out. Factory jobs, and family members who had gone ahead, drew them to cities such as Chicago and Detroit.",
      transferQuestion:
        "Find one political push, one economic push, and one economic pull.",
      feedback:
        "Unfair laws were a political push. Poor pay on farms was an economic push. Factory jobs were an economic pull. The family members who had gone ahead were a social pull, and they show why people chose certain cities.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
