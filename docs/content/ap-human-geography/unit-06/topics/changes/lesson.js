import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.10", {
  summary:
    "The causes and effects of urban challenges, including housing discrimination and segregation.",
  minutes: 9,
  learningGoals: [
    "SPS-6.A Explain causes and effects of geographic change within urban areas.",
  ],
  bigIdea:
    "When people and money move within a city, some places gain and others lose. Policies have often decided which.",
  context:
    "Many terms in this topic describe harm that was done to real people, some of it within living memory. Learn them exactly.",
  sections: [
    section(
      "housing",
      "Kept out, and pushed out",
      [
        table(
          "Three practices",
          ["Practice", "What happened", "Effect"],
          [
            [
              "Redlining",
              "Lenders refused loans in areas that maps marked as risky, many of them Black neighborhoods.",
              "Families could not buy or repair homes, and wealth did not build up.",
            ],
            [
              "Blockbusting",
              "Agents frightened white owners into selling cheaply by saying that Black families were moving in. They resold the homes at high prices.",
              "Agents profited, and neighborhoods changed quickly.",
            ],
            [
              "Zones of abandonment",
              "People and investors left areas where jobs had gone.",
              "Empty buildings, fewer services, and often more crime.",
            ],
          ],
        ),
        "The Fair Housing Act of 1968 banned redlining and blockbusting. The effects remain. Many areas that were marked in red in the 1930s still have lower home values, fewer trees, and more pollution. When harmful land uses such as dumps and highways are placed mostly near poor people or minorities, it is called environmental injustice.",
        [
          "Keep the two apart",
          "Redlining is about loans that were refused. Blockbusting is about homes that were sold through fear.",
        ],
      ],
      "No loans, or sales by fear.",
    ),
    section(
      "renewal",
      "When money comes back",
      [
        "Urban renewal was a policy, mostly from the 1950s to the 1970s. Cities cleared old neighborhoods and built highways, offices, or public housing. It removed some unsafe buildings. It also destroyed communities.",
        "Gentrification is usually led by buyers and builders and not by a government plan. Wealthier people move into a poorer area. Buildings are repaired, shops open, taxes and rents go up, and some of the earlier residents have to leave.",
        sort(
          "Gain or cost of gentrification?",
          "Sort each effect.",
          ["Gain", "Cost"],
          [
            ["Empty houses are repaired.", 0, "The housing gets better."],
            [
              "A family that rents has to move 15 miles away.",
              1,
              "This is displacement.",
            ],
            ["The city collects more in taxes.", 0, "It can pay for more services."],
            [
              "The old barbershop cannot pay the new rent.",
              1,
              "Long-time businesses close too.",
            ],
            [
              "Homeowners can sell for more.",
              0,
              "Owners gain, though their taxes also rise.",
            ],
          ],
        ),
        "Inclusionary zoning is one response. A builder has to offer some of the new homes at a lower price. Community gardens and local food markets are another, especially where stores have left.",
      ],
      "Always give both sides.",
    ),
    section(
      "informal",
      "Homes without a title",
      [
        "In many large cities of the developing world, a large share of the people live in squatter settlements. They have built on land that they do not legally own, often a steep hillside or a flood plain where no one else would build. Rio de Janeiro’s are called favelas.",
        "Conflicts over land tenure, the right to hold land, are common. Some cities have sent bulldozers. Others have given residents titles, water, and buses. A family that is sure that it can stay is more likely to replace a tin roof with a solid one.",
      ],
      "The question is who has a right to the land.",
    ),
    section(
      "government",
      "Too many governments",
      [
        "A metropolitan area may have dozens of towns, several counties, a transit agency, and school districts, each with its own budget. This is fragmentation. A homeless family, a polluted creek, or a bus line crosses their borders, and each body can say that it is someone else’s job.",
      ],
      "Problems cross lines. Budgets do not.",
    ),
  ],
  terms: {
    Redlining:
      "The refusal of loans or insurance in certain areas, often because of the race of the people who live there.",
    Blockbusting:
      "The practice of frightening owners into selling cheaply by warning that people of another race are moving in.",
    Gentrification:
      "The arrival of wealthier people in a poorer area, which raises prices and may push out earlier residents.",
    "Urban renewal": "Government programs that cleared and rebuilt parts of cities.",
    "Squatter settlement":
      "An area of homes built on land that the residents do not legally own.",
    "Inclusionary zoning": "A rule that some new homes must be offered at lower prices.",
    "Environmental injustice":
      "The placing of pollution and hazards mostly near poor people or minorities.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the neighborhood",
      body: "A question asks you to explain ONE positive and ONE negative effect of gentrification.",
      transferQuestion:
        "Write two sentences that would earn both points, with a real place if you can.",
      feedback:
        "“In parts of Harlem in New York, investment has repaired old buildings and brought new grocery stores. However, rents have gone up, and some long-time residents have had to leave.” Each sentence has an effect, and the place makes it concrete.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
