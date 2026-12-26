import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.3", {
  summary:
    "People come in, people go out, and you want to know how many are in the room.",
  minutes: 8,
  learningGoals: [
    "CHA-4.D Interpret the meaning of a definite integral in accumulation problems.",
    "CHA-4.E Determine net change using definite integrals in applied contexts.",
  ],
  bigIdea: "Amount now = amount at the start + ∫ (rate in − rate out).",
  context:
    "The first free-response question on many exams is one of these. The story changes from year to year, and the calculus does not.",
  sections: [
    section(
      "meaning",
      "What the integral says",
      [
        "If W′(t) is in pounds per week, then ∫[0, 8] W′(t) dt is in pounds. It is the weight gained in the first 8 weeks, and not the weight.",
        "When you interpret an integral, give three things: what it is an amount of, the units, and the interval of time.",
      ],
      "Amount, units, and interval.",
    ),
    section(
      "start",
      "Do not forget the start",
      [
        "A tank holds 50 liters, and water enters at R(t) liters per hour. After 6 hours, it holds 50 + ∫[0, 6] R(t) dt.",
        "You can also go backward. If a reservoir holds 800 at t = 3, then at t = 1 it held 800 − ∫[1, 3] V′(t) dt. You take away the change that had not happened yet.",
      ],
      "Then plus change is now.",
    ),
    section(
      "in-out",
      "In and out",
      [
        "People enter a museum at a rate of E(t) = 200 − 20t and leave at a rate of L(t) = 30t, in people per hour. It is empty at the start.",
        graph(
          "E(t) = 200 − 20t and L(t) = 30t",
          "Two lines. E falls from (0, 200), and L rises from (0, 0). They cross at (4, 120). The region between them from 0 to 4 is shaded.",
          [-0.5, 8.6],
          [-20, 250],
          {
            height: 270,
            ticks: { x: 1, y: 50 },
            axisLabels: { x: "t", y: "rate" },
            interactive: false,
            regions: [{ expr: "200 - 20x", base: "30x", from: 0, to: 4 }],
            functions: [
              { expr: "200 - 20x", domain: [0, 8], label: "E", labelAt: 6.6 },
              { expr: "30x", domain: [0, 7.6], color: 2, label: "L", labelAt: 6.6 },
            ],
            points: [{ at: [4, 120], label: "(4, 120)", position: "e" }],
          },
        ),
        "While E is above L, the number inside rises. At t = 4 the two rates are equal, and after that the number falls. So the greatest number is at t = 4: ∫[0, 4] (200 − 50t) dt = 400 people.",
        order(
          "Find the greatest number inside",
          "Put the steps in order.",
          [
            "Set the rate in equal to the rate out.",
            "Find the time.",
            "Integrate the difference to find the number at that time.",
            "Compare it with the number at each end of the interval.",
          ],
          "This is the Candidates Test, with an integral in place of a formula.",
        ),
        sort(
          "Which one answers the question?",
          "Match each question to an expression.",
          ["E(t) − L(t) at one time", "∫ E(t) dt", "∫ (E(t) − L(t)) dt"],
          [
            [
              "How many people have come in by t = 3?",
              1,
              "Count only the ones who entered.",
            ],
            [
              "How many people are inside at t = 3?",
              2,
              "Those who entered, less those who left.",
            ],
            [
              "Is the number of people rising at t = 3?",
              0,
              "Look at the sign of the rate.",
            ],
            [
              "How many tickets were sold in the first hour, one to each person who came in?",
              1,
              "Each person who came in bought one.",
            ],
          ],
        ),
      ],
      "Net rate = in − out.",
    ),
  ],
  terms: {
    "Net change": "The integral of a rate of change over an interval.",
    "Net rate": "The rate in minus the rate out.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Is the amount increasing?”",
      body: "A question asks whether the amount of water in a tank is increasing at t = 5.",
      transferQuestion: "What do you compare, and what do you write?",
      feedback:
        "Compare the two rates at t = 5. “E(5) = 100 and L(5) = 150. Since E(5) < L(5), the number of people is decreasing at t = 5.” Give both numbers. You do not need an integral, because the question is about a rate and not an amount.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
