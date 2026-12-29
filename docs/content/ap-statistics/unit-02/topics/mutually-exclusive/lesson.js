import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary: "Can both happen at once? If not, you may simply add.",
  minutes: 5,
  learningGoals: ["2.5.A Justify whether two events are mutually exclusive."],
  bigIdea: "Mutually exclusive events never happen together, so P(A and B) = 0.",
  context:
    "This is a short topic with one famous trap. Students mix up “mutually exclusive” and “independent.”",
  sections: [
    section(
      "no-overlap",
      "No overlap.",
      [
        "The joint probability P(A ∩ B) is the probability that A and B both happen. If they can never both happen, the events are mutually exclusive. Another word for this is disjoint.",
        image(
          "venn",
          "Two diagrams. On the left, circles A and B do not touch: they are mutually exclusive, and P(A and B) is 0. On the right, circles A and B overlap, and the overlap is shaded and labeled A and B.",
          "Left: mutually exclusive. Right: both can happen.",
          [
            "One card is drawn. A is “a heart,” and B is “a king.” Which picture fits?",
            "The one on the right. The king of hearts is in both events.",
          ],
        ),
        sort(
          "Can both happen?",
          "One person or one card is chosen at random. Are the events mutually exclusive?",
          ["Mutually exclusive", "Not"],
          [
            ["A card is red. The card is a spade.", 0, "Every spade is black."],
            [
              "A student is in 10th grade. The same student is in 11th grade.",
              0,
              "Nobody is in both.",
            ],
            [
              "A person has brown eyes. The person is left-handed.",
              1,
              "Some people are both.",
            ],
            [
              "A die shows an even number. It shows a number greater than 4.",
              1,
              "A 6 is both.",
            ],
          ],
        ),
      ],
      "If both can happen, even once, they are not mutually exclusive.",
    ),
    section(
      "justify",
      "Prove it with a number.",
      [
        table(
          "Travel to school of 100 students (made up for practice)",
          ["Grade", "Bus", "Bicycle", "Total"],
          [
            ["9th", "50", "0", "50"],
            ["10th", "35", "15", "50"],
            ["Total", "85", "15", "100"],
          ],
        ),
        "Are “9th grade” and “bicycle” mutually exclusive? Find the cell where they meet. It is 0, so P(9th and bicycle) = 0/100 = 0. Yes, they are.",
        "Are “10th grade” and “bicycle” mutually exclusive? P(10th and bicycle) = 15/100, which is not 0. No, they are not.",
        [
          "Say the number",
          "On the exam, “they can’t both happen” is a start. Add “because P(A ∩ B) = 0,” and show where the 0 comes from.",
        ],
      ],
      "Find P(A ∩ B). Is it 0?",
    ),
    section(
      "add",
      "Then you may add.",
      [
        "If A and B are mutually exclusive, P(A or B) = P(A) + P(B). If they overlap, adding counts the overlap twice. Topic 2.7 shows how to fix that.",
        "The chance of rolling a 1 or a 2 on a fair die is 1/6 + 1/6 = 1/3, because one roll cannot be both.",
      ],
      "No overlap: just add.",
    ),
  ],
  terms: {
    "Mutually exclusive": "Unable to happen at the same time, so that P(A ∩ B) = 0.",
    Disjoint: "Another word for mutually exclusive.",
    "Joint probability": "The probability that two events both happen, written P(A ∩ B).",
    Intersection: "The outcomes that are in both of two events, written A ∩ B.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "The trap",
      body: "“Mutually exclusive” sounds like “separate,” and so does “independent.” But they are close to opposites. If you learn that a card is a heart, you know for certain that it is not a spade.",
      transferQuestion:
        "Why does this mean that “heart” and “spade” are not independent?",
      feedback:
        "Independent events give no information about each other. Here, knowing that one happened tells you that the other did not. Its probability falls from 1/4 to 0.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
