import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "How to determine whether events are independent, and how to find the probability of a union.",
  minutes: 8,
  learningGoals: [
    "2.7.A Calculate probabilities for independent events and for the union of two events.",
  ],
  bigIdea: "For “and,” you multiply. For “or,” you add and take away the overlap.",
  context:
    "This topic finishes the rules. It also untangles “independent” from “mutually exclusive.”",
  sections: [
    section(
      "independent",
      "Independent: no news.",
      [
        "A and B are independent if P(A | B) = P(A). Learning that B happened does not change the probability of A. Then the multiplication rule becomes simpler: P(A ∩ B) = P(A) × P(B).",
        table(
          "Eye color and hand of 200 people (hypothetical data)",
          ["Hand", "Brown eyes", "Other", "Total"],
          [
            ["Left", "12", "8", "20"],
            ["Right", "108", "72", "180"],
            ["Total", "120", "80", "200"],
          ],
        ),
        "P(left) = 20/200 = 0.10. P(left | brown) = 12/120 = 0.10. These are equal, so in this group the events are independent.",
        [
          "You need a check, not a feeling",
          "On the exam, show two numbers and compare them. “Eyes have nothing to do with hands” earns no points.",
        ],
      ],
      "Is P(A | B) equal to P(A)?",
    ),
    section(
      "at-least-one",
      "Many independent tries.",
      [
        "If events are independent, multiply them all. A basketball player makes 80% of her free throws, and her shots are independent. The chance that she makes three in a row is 0.8³ = 0.512.",
        "The chance that she misses at least one of the three is 1 − 0.512 = 0.488. Here again, “at least one” is 1 minus “none.”",
      ],
      "All of them: multiply. At least one: 1 − none.",
    ),
    section(
      "union",
      "Or: take away the overlap.",
      [
        "The union A ∪ B means that A happens, B happens, or both do. If you add P(A) and P(B), anything in both is counted twice. So take it away once:",
        "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
        "Draw one card from a deck. P(heart or king) = 13/52 + 4/52 − 1/52 = 16/52. The king of hearts was counted as a heart and as a king.",
      ],
      "Add both, and subtract the overlap once.",
    ),
    section(
      "not-the-same",
      "Independent is not mutually exclusive.",
      [
        table(
          "Compare the two ideas",
          ["Question", "Mutually exclusive", "Independent"],
          [
            [
              "What does it mean?",
              "They cannot both happen",
              "One does not change the chance of the other",
            ],
            ["The test", "P(A ∩ B) = 0", "P(A ∩ B) = P(A) × P(B)"],
            [
              "Example",
              "A card is a heart, and it is a spade",
              "One coin is heads, and another coin is heads",
            ],
          ],
        ),
        sort(
          "Which is it?",
          "Decide for each pair of events.",
          ["Mutually exclusive", "Independent", "Neither"],
          [
            [
              "Two dice: the first shows a 3. The second shows a 3.",
              1,
              "One die does not affect the other.",
            ],
            ["One die: it shows a 3. It shows a 5.", 0, "One roll cannot be both."],
            [
              "One person: owns a car. Is over 60.",
              2,
              "Both can happen, and age is linked to owning a car.",
            ],
            [
              "Two cards without replacement: the first is an ace. The second is an ace.",
              2,
              "Both can happen, but the first draw changes the chance of the second.",
            ],
          ],
        ),
      ],
      "If both have a chance, they cannot be both kinds at once.",
    ),
  ],
  terms: {
    "Independent events":
      "Events for which knowing that one happened does not change the probability of the other.",
    Union: "The event that A happens, B happens, or both do, written A ∪ B.",
    "Addition rule": "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
    "With replacement":
      "Putting each item back before the next one is chosen, which keeps the draws independent.",
  },
  connections: [
    {
      type: "Law",
      title: "When multiplying goes wrong",
      body: "In 1968, a couple in California was convicted after an expert multiplied the chances of several traits, such as a beard and a mustache, and got 1 in 12 million. A higher court threw out the verdict.",
      transferQuestion:
        "What was wrong with multiplying the chance of a beard by the chance of a mustache?",
      feedback:
        "The two are not independent. Many men with beards also have mustaches. Multiplying made the combination look much rarer than it was. The numbers themselves had no evidence behind them either.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
