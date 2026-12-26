import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "Three questions face every society. The systems differ in who gets to answer them.",
  minutes: 7,
  learningGoals: [
    "MKT-1.B Define how resource allocation is influenced by the economic system of a society.",
  ],
  bigIdea:
    "Prices do the allocating in a market economy, and planners do it in a command economy. Every real economy mixes the two.",
  context: "Scarcity makes a society choose. An economic system is its way of choosing.",
  sections: [
    section(
      "questions",
      "What, how, and for whom",
      [
        "Which goods should be made? With which resources and methods? Who gets them? Every society answers these three questions, even if nobody ever says them aloud.",
        table(
          "Who answers?",
          ["System", "Who owns resources", "What guides the choices"],
          [
            ["Command", "The government", "A plan"],
            ["Market", "Private people and firms", "Prices, profit, and self-interest"],
            ["Mixed", "Both", "Prices, with public rules and services"],
          ],
        ),
      ],
      "Three questions for every society.",
    ),
    section(
      "prices",
      "How a price gives orders",
      [
        "Suppose that a disease kills a third of the country’s hens. In a market economy, no office has to announce it. The price of eggs climbs. Bakers who can switch recipes do so, and families who care most about eggs keep buying. Farmers see a reason to raise more hens.",
        "The price carried the news, gave everyone a reason to act on it, and decided who got the eggs. A planner would have to collect the same facts and give the orders one by one.",
        sort(
          "Prices or a plan?",
          "Decide what allocates the resource.",
          ["Prices", "A plan"],
          [
            [
              "Steel goes to the factories that a ministry has listed.",
              1,
              "An office decides.",
            ],
            [
              "Tickets go to whoever will pay the most at an auction.",
              0,
              "Willingness to pay decides.",
            ],
            [
              "Engineers move to the firm that offers the best wage.",
              0,
              "A wage is the price of labor.",
            ],
            [
              "Every family is assigned an apartment by the city.",
              1,
              "The city answers “for whom.”",
            ],
          ],
        ),
      ],
      "A price is news and a reason to act.",
    ),
    section(
      "property",
      "Why ownership matters",
      [
        "Markets need property rights: rules that say who owns something and that let the owner use it, sell it, or keep others away. Would you plant an orchard on land that anyone could take next year? When rights are clear, people have a reason to invest and to trade.",
        "Real economies are mixed. In the United States, prices allocate most goods, but the government runs schools, courts, and roads, and it sets rules for safety.",
      ],
      "Clear ownership makes trade possible.",
    ),
  ],
  terms: {
    "Economic system":
      "The way in which a society decides what to produce, how to produce it, and who gets it.",
    "Command economy":
      "A system in which the government owns most resources and plans their use.",
    "Market economy": "A system in which private owners decide, guided by prices.",
    "Mixed economy":
      "A system that combines markets with government ownership and rules.",
    "Property rights": "The legal rights to own, use, and sell something.",
  },
  connections: [
    {
      type: "In the world",
      title: "A system inside a system",
      body: "Large firms often give orders inside and use prices outside.",
      transferQuestion:
        "Think of a school. Name one thing that it allocates by a plan and one that it allocates by price.",
      feedback:
        "Classrooms and class times are usually assigned by a plan. Food from the vending machine goes to whoever pays. Most organizations are mixed too.",
    },
  ],
  sourceIds: ["khan", "fiveable-1", "albert-1"],
});
