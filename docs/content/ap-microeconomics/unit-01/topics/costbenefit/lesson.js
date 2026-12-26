import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "Some choices are all or nothing. Add up everything, including what never shows on a receipt.",
  minutes: 8,
  learningGoals: [
    "CBA-1.A Define opportunity cost, and explain and calculate the opportunity costs of a choice.",
    "CBA-1.B Explain and calculate a decision by comparing total benefits and total costs.",
  ],
  bigIdea:
    "Choose the option with the largest net benefit, and count implicit costs along with explicit ones.",
  context:
    "You have used opportunity cost for countries and roommates. Now use it on yourself.",
  sections: [
    section(
      "costs",
      "Two kinds of cost",
      [
        "Leo is deciding whether to spend his Saturday at a music festival. The ticket is $70, and the bus is $15. He would also miss a shift at work that pays $90. What does the festival cost?",
        table(
          "The full cost of the festival",
          ["Cost", "Amount", "Kind"],
          [
            ["Ticket", "$70", "Explicit: money leaves his pocket"],
            ["Bus", "$15", "Explicit"],
            ["Pay that he misses", "$90", "Implicit: money that never arrives"],
            ["Total opportunity cost", "$175", "Both"],
          ],
        ),
        "He goes only if the day is worth more than $175 to him. The $90 never appears on a receipt, and that is why people forget it.",
      ],
      "Explicit plus implicit.",
    ),
    section(
      "count",
      "What does not count",
      [
        sort(
          "Is it a cost of going to the festival?",
          "Ask one question: would this change if Leo stayed home?",
          ["Count it", "Leave it out"],
          [
            [
              "The $12 lunch that he would eat at either place, at the same price",
              1,
              "He pays it either way.",
            ],
            [
              "The $20 that he will spend on a poncho at the festival",
              0,
              "He spends it only if he goes.",
            ],
            [
              "The $40 that he paid last week for a band shirt",
              1,
              "It is gone whatever he does.",
            ],
            [
              "The babysitting job, worth $30, that he turns down for that evening",
              0,
              "He gives it up only if he goes.",
            ],
          ],
        ),
      ],
      "Count only what changes.",
    ),
    section(
      "choose",
      "Net benefit",
      [
        "Total net benefit = total benefit − total cost. For consumers, the benefit is utility, or satisfaction. For firms, it is revenue. When options cannot be split into small steps, such as which college to attend or whether to open a second store, compare the totals and take the largest net benefit.",
        table(
          "Three sites for one café",
          ["Site", "Total benefit", "Total cost", "Net benefit"],
          [
            ["Station", "$210,000", "$190,000", "$20,000"],
            ["Harbor", "$160,000", "$125,000", "$35,000"],
            ["Mall", "$185,000", "$160,000", "$25,000"],
          ],
        ),
        "The station brings in the most money. The harbor leaves the most. Choose the harbor.",
      ],
      "Largest gap, not largest benefit.",
    ),
  ],
  terms: {
    "Explicit cost": "A cost that is paid in money.",
    "Implicit cost":
      "The value of something given up without a payment, such as time or missed wages.",
    "Total net benefit": "Total benefit minus total cost.",
    Utility: "The satisfaction that a person gets from a choice.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Profit, counted twice",
      body: "In Unit 3, accountants will leave out implicit costs, and economists will put them in.",
      transferQuestion:
        "Leo’s aunt gives him a free ticket. What is the opportunity cost of the festival now?",
      feedback:
        "$105: the bus, $15, and the missed pay, $90. A free ticket does not make the day free.",
    },
  ],
  sourceIds: ["princeton", "fiveable-1", "albert-1"],
});
