import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.8", {
  summary:
    "Suppose that you could walk to school, to work, and to a bakery. Who would like this, and who could still afford the rent?",
  minutes: 7,
  learningGoals: [
    "IMP-6.C Identify the different urban design initiatives and practices.",
    "IMP-6.D Explain the effects of different urban design initiatives and practices.",
  ],
  bigIdea:
    "Compact, walkable places save land and energy. They can also cost more and leave people out.",
  context:
    "Sprawl was the problem in Topic 6.2. This lesson looks at some of the answers and what people say against them.",
  sections: [
    section(
      "ideas",
      "The toolbox",
      [
        table(
          "Seven terms, one goal",
          ["Idea", "In a few words"],
          [
            ["Mixed land use", "homes, shops, and offices together"],
            ["Walkability", "short blocks, sidewalks, and things to walk to"],
            ["Transit-oriented development", "dense building around a station"],
            [
              "Smart growth",
              "policies that steer building to areas that already have services",
            ],
            [
              "New Urbanism",
              "neighborhoods designed like older towns, with narrow streets and front porches",
            ],
            ["Greenbelt", "a ring of protected open land around a city"],
            ["Slow-growth city", "a city that limits how fast it may grow"],
          ],
        ),
        sort(
          "Which tool is it?",
          "Choose the best term for each case.",
          [
            "Mixed land use",
            "Transit-oriented development",
            "Greenbelt",
            "Slow-growth city",
          ],
          [
            [
              "Apartments stand above a pharmacy and a school.",
              0,
              "Several uses share one building.",
            ],
            [
              "No one may build on the ring of farms around the city.",
              2,
              "The ring stops the city from spreading.",
            ],
            [
              "Towers of homes and offices go up beside a rail stop.",
              1,
              "The station is at the center of the plan.",
            ],
            [
              "A city approves only 500 new homes a year.",
              3,
              "It limits the pace of growth.",
            ],
          ],
        ),
      ],
      "Closer together, less driving.",
    ),
    section(
      "zoning",
      "How we got sprawl",
      [
        "For much of the 1900s, zoning rules in American suburbs kept each use in its own area. Homes were in one place, shops in another, and offices in a third. The rules were meant to keep factories away from houses. They also made it nearly impossible to buy milk without a car.",
      ],
      "Separate uses mean longer drives.",
    ),
    section(
      "results",
      "Praise and criticism",
      [
        table(
          "Two columns to know",
          ["People praise", "People criticize"],
          [
            ["less sprawl", "higher housing costs"],
            [
              "better walking and transit",
              "segregation in fact, if only some can afford to live there",
            ],
            ["more kinds of housing", "loss of a place’s history or character"],
            [
              "a more livable, sustainable city",
              "new rules that some residents did not ask for",
            ],
          ],
        ),
        "The problem is one of supply and demand. If many people want to live in a pleasant, walkable area, and few such areas exist, prices go up. Teachers and waiters may have to live far away and drive in, which is the very thing that the design was meant to prevent.",
        [
          "De facto and de jure",
          "De facto segregation exists in practice, though no law requires it. High prices can cause it. De jure segregation is required by law.",
        ],
      ],
      "Name a gain and a cost.",
    ),
  ],
  terms: {
    "Mixed land use": "The placing of homes, shops, and offices in the same area.",
    "Smart growth":
      "Policies that direct new building to existing areas and limit sprawl.",
    "New Urbanism":
      "A design movement for walkable neighborhoods with a variety of homes and shops.",
    "Transit-oriented development":
      "Dense building of homes and shops around a transit station.",
    Greenbelt: "A ring of protected open land around a city.",
    "De facto segregation":
      "The separation of groups in practice, without a law that requires it.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Answer the critic",
      body: "A critic says, “Your walkable neighborhood is only for the rich.”",
      transferQuestion: "Which policy could a city add, and how would it help?",
      feedback:
        "Inclusionary zoning. The city could require builders to offer some of the homes at lower prices. Families with lower incomes could then live near transit and jobs too. You will meet this term again in Topic 6.10.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
