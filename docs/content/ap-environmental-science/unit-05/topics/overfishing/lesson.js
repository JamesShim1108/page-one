import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.8", {
  summary:
    "For about 500 years, people fished for cod off Newfoundland. In 1992, the fishery closed, because there was almost nothing left to catch.",
  minutes: 6,
  learningGoals: ["EIN-2.J Describe causes of and problems related to overfishing."],
  bigIdea:
    "Fish are renewable only if enough are left to replace the ones that people take.",
  context:
    "This is the tragedy of the commons at sea. Most of the ocean belongs to no one.",
  sections: [
    section(
      "why",
      "How we caught too many",
      [
        "Factory ships can stay at sea for weeks, find fish with sonar, and freeze the catch on board. When one species runs low, they move to another or go deeper. In waters outside any country’s control, no one can easily tell them to stop.",
        order(
          "The collapse of a fishery",
          "Put the steps in order.",
          [
            "Better ships and nets catch more fish each year.",
            "Fish are caught faster than they can reproduce.",
            "The catch falls, though boats work harder.",
            "Too few adults are left to rebuild the population.",
            "The fishery closes, and people lose their jobs.",
          ],
          "The third step is the warning. When more effort brings fewer fish, the population is already in trouble.",
        ),
      ],
      "Better boats, open water, and no limit.",
    ),
    section(
      "curve",
      "How many can you take?",
      [
        graph(
          "Yearly growth of a fish population (a simple model)",
          "A curve shaped like a hill. It starts at zero, rises to a peak of 125 tons a year at a population of 500 tons, and falls back to zero at 1,000 tons.",
          [0, 1050],
          [0, 150],
          {
            axisLabels: { x: "population (tons)", y: "growth (tons/yr)" },
            ticks: { x: 250, y: 25 },
            functions: [{ expr: "0.5x(1 - x/1000)", domain: [0, 1000] }],
            points: [{ at: [500, 125], label: "most growth", position: "n" }],
          },
        ),
        "A small population grows slowly, because it has few parents. A crowded one grows slowly too, because it runs short of food. Growth is fastest in between. If people catch no more than the yearly growth, the population stays the same. If they catch more, it shrinks, and it may slide down the left side of the hill.",
      ],
      "Take the growth, and leave the stock.",
    ),
    section(
      "harm",
      "Who is harmed?",
      [
        "Losing one species changes the rest of the food web. When cod vanished, the animals that cod had eaten increased. Nets also catch turtles, dolphins, and young fish that no one wanted. This is bycatch. Nets that are dragged along the bottom destroy the places where fish live.",
        "People are harmed as well. About 30,000 people in Newfoundland and Labrador lost their work in 1992. In many poor countries, fish is the main source of protein.",
        table(
          "Ways to help",
          ["Tool", "What it does"],
          [
            ["Catch limits (quotas)", "keep the catch below the yearly growth"],
            ["Marine reserves", "give fish a safe place to breed"],
            ["Better nets", "let turtles and small fish escape"],
            ["Labels for buyers", "reward boats that fish with care"],
          ],
        ),
      ],
      "Less life in the sea, and less food and work on land.",
    ),
  ],
  terms: {
    Overfishing: "The catching of fish faster than they can reproduce.",
    Bycatch: "Animals that are caught by accident in fishing gear.",
    Fishery: "A place where fish are caught, or the industry that catches them.",
    Quota: "A limit on how much each person, boat, or country may take.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Describe a response",
      body: "A country wants to rebuild its tuna population but does not want to end fishing.",
      transferQuestion: "Describe one approach, and explain how it would help.",
      feedback:
        "It could set a yearly quota that is lower than the number of tuna added each year. More adults would then be left to breed, so the population would grow. “Stop overfishing” would not earn the point, because it names the goal and not a way to reach it.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5", "cod"],
});
