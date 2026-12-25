import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "List what can happen, count what you want, and divide. Then learn the shortcut for “at least one.”",
  minutes: 6,
  learningGoals: ["2.4.A Calculate probabilities for events and their complements."],
  bigIdea:
    "All of the outcomes together have a probability of 1. If you know one part, you know the rest.",
  context:
    "The last topic estimated probabilities by acting them out. This one calculates them exactly.",
  sections: [
    section(
      "sample-space",
      "List everything that can happen.",
      [
        "The sample space is the set of all possible outcomes. An event is any set of outcomes that you care about. If the outcomes are equally likely, then P(E) is the number of outcomes in E divided by the number in the sample space.",
        table(
          "The sum of two fair dice: 36 equally likely outcomes",
          ["Sum", "Ways", "Probability"],
          [
            ["2 or 12", "1 each", "1/36 each"],
            ["3 or 11", "2 each", "2/36 each"],
            ["4 or 10", "3 each", "3/36 each"],
            ["5 or 9", "4 each", "4/36 each"],
            ["6 or 8", "5 each", "5/36 each"],
            ["7", "6", "6/36"],
          ],
        ),
        [
          "Are they equally likely?",
          "There are 11 possible sums, but each does not have a probability of 1/11. A sum of 7 can happen in six ways, and a sum of 2 in only one. Check before you count.",
        ],
      ],
      "P(E) = outcomes in E ÷ all outcomes, if they are equally likely.",
    ),
    section(
      "rules",
      "Three rules that never break.",
      [
        "First, every probability is from 0 to 1. Second, the probabilities of all the outcomes add to 1. Third, P(not E) = 1 − P(E).",
        sort(
          "Possible or impossible?",
          "Could each set of numbers be the probabilities of all of the outcomes?",
          ["Possible", "Impossible"],
          [
            ["0.2, 0.5, 0.3", 0, "They add to 1, and each is from 0 to 1."],
            ["0.4, 0.4, 0.4", 1, "They add to 1.2."],
            ["0.6, 0.7, −0.3", 1, "No probability is negative."],
            ["1, 0, 0", 0, "One outcome is certain. This is allowed."],
          ],
        ),
      ],
      "From 0 to 1, and adding to 1.",
    ),
    section(
      "complement",
      "The shortcut for “at least one.”",
      [
        "The complement of an event is everything that is not in it. The complement of “at least one” is “none.” There are many ways to have at least one and only one way to have none, so find “none” and subtract it from 1.",
        "Flip a fair coin 4 times. What is the probability of at least one head? There are 16 equally likely outcomes, and only one has no heads. So the answer is 1 − 1/16 = 15/16.",
        [
          "When to use it",
          "If you see “at least one,” think “1 − none.” It is almost always less work.",
        ],
      ],
      "P(at least one) = 1 − P(none).",
    ),
  ],
  terms: {
    "Sample space": "The set of all possible outcomes of a random process.",
    Event: "A set of one or more outcomes.",
    Outcome: "One possible result of a random process.",
    Complement: "All of the outcomes that are not in an event.",
  },
  connections: [
    {
      type: "History",
      title: "A gambler’s question",
      body: "In the 1600s, a French gambler asked why one of his bets on dice kept losing. The mathematicians Blaise Pascal and Pierre de Fermat wrote letters to each other about questions like his, and the study of probability grew from there.",
      transferQuestion:
        "One of the bets was to roll at least one 6 in 4 rolls of a die. Is this a good bet?",
      feedback:
        "The probability of no 6 in 4 rolls is (5/6)⁴, or about 0.48. So the probability of at least one 6 is about 0.52. It wins a little more than half of the time.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
