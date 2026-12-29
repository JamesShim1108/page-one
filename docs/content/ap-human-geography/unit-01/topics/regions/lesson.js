import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.7", {
  summary:
    "Three ways to draw a line around places, and why people argue about the lines.",
  minutes: 7,
  learningGoals: [
    "1.7 (SPS-1.A) Describe different ways that geographers define regions.",
  ],
  bigIdea:
    "Regions are not found on the ground. People make them, by choosing what counts as alike or connected.",
  context:
    "This topic closes the unit. You will use the three kinds of regions for cultures, governments, farms, and cities.",
  sections: [
    section(
      "three-kinds",
      "Alike, connected, or felt.",
      [
        image(
          "regions",
          "Three panels. Formal: an area where every spot has the same color. Functional: a center point with arrows running to and from the places around it. Perceptual: a shaded area with a blurry edge and three different dashed outlines.",
          "A shared trait, a center with links, and an idea in people’s minds.",
          [
            "Which panel could show the area served by one airport?",
            "The middle one. The airport is the center, and people and goods move to and from it.",
          ],
        ),
        table(
          "Three kinds of regions",
          ["Kind", "Held together by", "Example"],
          [
            [
              "Formal (uniform)",
              "A trait that is shared throughout",
              "The state of Ohio, or a wheat belt",
            ],
            [
              "Functional (nodal)",
              "Links to a center, or node",
              "The area where a pizza shop delivers",
            ],
            [
              "Perceptual (vernacular)",
              "What people believe or feel",
              "“The South,” or “the Middle East”",
            ],
          ],
        ),
        sort(
          "Which kind of region?",
          "Ask what holds it together.",
          ["Formal", "Functional", "Perceptual"],
          [
            [
              "The area where most people speak French",
              0,
              "They share a measurable trait.",
            ],
            [
              "The towns that send workers into a city each day",
              1,
              "They are tied to a center.",
            ],
            ["“The bad part of town”", 2, "It depends on whom you ask."],
            [
              "The area that a television station’s signal reaches",
              1,
              "The station is the node.",
            ],
            ["The country of Japan", 0, "The same laws apply throughout."],
            ["“Up north”", 2, "People draw it in different places."],
          ],
        ),
      ],
      "Formal: same trait. Functional: same center. Perceptual: same idea.",
    ),
    section(
      "borders",
      "Where does it end?",
      [
        "On a map, a region has a sharp edge. In life, most edges are zones where one thing fades into another. The Sahara does not stop at a line. Grass becomes thinner over many miles.",
        "Borders can also be contested. People disagree about which states belong to “the Midwest.” Countries go to war over where a national region ends.",
        "And regions overlap. A family can live in a formal region (a state), a functional region (a city’s commuter zone), and a perceptual region (“the Heartland”) at the same time.",
      ],
      "Edges are often fuzzy, argued over, and overlapping.",
    ),
    section(
      "why-regions",
      "Why bother?",
      [
        "Regions help you to organize what you know, as chapters organize a book. They let you compare, and they let you explain. But every region hides differences inside it. “Africa” has 54 countries and thousands of languages.",
        "Regional analysis works at every scale: a shopping district, a corn belt, or a trade group of 27 countries.",
        [
          "Use the test and not the look",
          "A delivery area may look like an even block of color on a map. That does not make it formal. Ask what holds it together. If the answer is a center and its links, it is functional.",
        ],
      ],
      "Regions are tools. Ask what they show and what they hide.",
    ),
  ],
  terms: {
    Region: "An area defined by a shared trait, by links, or by how people see it.",
    "Formal region":
      "An area in which a trait is shared throughout. Also called a uniform region.",
    "Functional region":
      "An area organized around a center and tied to it by links. Also called a nodal region.",
    "Perceptual region":
      "An area that exists because people believe in it. Also called a vernacular region.",
    Node: "The center of a functional region.",
    "Transitional boundary": "A zone where one region fades into another.",
  },
  connections: [
    {
      type: "Try it",
      title: "Draw the South",
      body: "Ask five people to mark the edge of “the South” on a map of the United States. You will get five lines. Some people think of the Civil War, others of accents or food. Each line tells you what that person thinks the South is.",
      transferQuestion: "How could you turn “the South” into a formal region?",
      feedback:
        "Choose a trait that can be measured, such as the states that left the Union in 1861, or counties where a certain accent is most common. Then the edge depends on data and not on feeling.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
