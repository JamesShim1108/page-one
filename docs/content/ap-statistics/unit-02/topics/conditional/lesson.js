import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary: "New information shrinks the group, and the probability changes with it.",
  minutes: 8,
  learningGoals: ["2.6.A Calculate conditional probabilities."],
  bigIdea: "“Given B” means that you may throw away everyone who is not in B.",
  context: "You did this with tables in Topic 2.2. Now it has a symbol and a formula.",
  sections: [
    section(
      "shrink",
      "Shrink the group.",
      [
        "P(A | B) is read “the probability of A given B.” You already know that B happened. So B becomes the whole group, and you ask what part of it is also A.",
        "P(A | B) = P(A ∩ B) ÷ P(B)",
        table(
          "Age and phone of 300 customers (made up for practice)",
          ["Age", "Phone X", "Phone Y", "Total"],
          [
            ["Under 30", "90", "30", "120"],
            ["30 or over", "60", "120", "180"],
            ["Total", "150", "150", "300"],
          ],
        ),
        "P(phone X) = 150/300 = 0.50. But P(phone X | under 30) = 90/120 = 0.75. Knowing the age changed the probability.",
        [
          "Order matters",
          "P(X | under 30) = 90/120 = 0.75, but P(under 30 | X) = 90/150 = 0.60. The one after the bar is the group.",
        ],
      ],
      "What comes after the bar goes on the bottom.",
    ),
    section(
      "multiply",
      "Go the other way: multiply.",
      [
        "Turn the formula around, and you get the multiplication rule: P(A ∩ B) = P(A) × P(B | A). To find the chance that both happen, multiply the chance of the first by the chance of the second given the first.",
        "A bag holds 5 red and 3 blue marbles. You take two without putting the first one back. P(both red) = 5/8 × 4/7 = 20/56. After one red is gone, 4 of the 7 that are left are red.",
        sort(
          "With or without the bar?",
          "Does each phrase describe a joint or a conditional probability?",
          ["Joint: A and B", "Conditional: A given B"],
          [
            [
              "The chance that a customer is under 30 and has phone X",
              0,
              "“And” means both.",
            ],
            [
              "The chance that a customer under 30 has phone X",
              1,
              "The group is customers under 30.",
            ],
            [
              "If a customer has phone Y, the chance that she is 30 or over",
              1,
              "“If” gives the group.",
            ],
            ["The chance that both marbles are red", 0, "Both must happen."],
          ],
        ),
      ],
      "And: multiply. Given: divide.",
    ),
    section(
      "tree",
      "Draw a tree.",
      [
        "When one event comes before another, a tree keeps things straight. Multiply along the branches. Add the ends that you want.",
        image(
          "tree",
          "A tree diagram for a medical test. The first branches are has it, 0.02, and does not, 0.98. From has it: positive 0.95 and negative 0.05. From does not: positive 0.10 and negative 0.90. The ends are 0.019, 0.001, 0.098, and 0.882.",
          "A test for a rare illness: 2% of people have it.",
          [
            "A person tests positive. What is the probability that she has the illness?",
            "Add the two positive ends: 0.019 + 0.098 = 0.117. Then 0.019 ÷ 0.117 is about 0.16. Most positive tests come from healthy people, because there are so many of them.",
          ],
        ),
      ],
      "Multiply along a path, and add across paths.",
    ),
  ],
  terms: {
    "Conditional probability":
      "The probability of an event given that another event has happened, written P(A | B).",
    "Multiplication rule": "P(A ∩ B) = P(A) × P(B | A).",
    "Tree diagram": "A drawing with a branch for each possible result at each stage.",
    "False positive":
      "A positive test for a person who does not have what the test is for.",
  },
  connections: [
    {
      type: "Medicine",
      title: "A positive test is not a diagnosis",
      body: "Doctors often repeat a positive screening test, or follow it with a different one, before they say that a person is ill.",
      transferQuestion: "Use the tree to explain why a second test is useful.",
      feedback:
        "After one positive test, the probability of illness rises from 2% to about 16%. This new group has a much larger share of ill people, so a second positive test means far more than the first one did.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
