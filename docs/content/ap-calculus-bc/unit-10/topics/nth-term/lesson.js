import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.3", {
  summary:
    "The quickest test there is. It can catch a series that diverges, but it can never prove that one converges.",
  minutes: 5,
  learningGoals: ["LIM-7.A Determine whether a series converges or diverges."],
  bigIdea:
    "If aₙ does not go to 0, the series diverges. If it does go to 0, you know nothing yet.",
  context:
    "You now have two kinds of series that you know. Before you try anything clever on a new one, spend five seconds on this test.",
  sections: [
    section(
      "test",
      "Do the terms go to 0?",
      [
        "Add numbers that stay close to 1/2, over and over, and the total grows forever. For a series to settle down, what you add must shrink to nothing.",
        "So find the limit of aₙ. For Σ n/(2n + 1), the terms go to 1/2. The limit is not 0, so the series diverges by the nth term test.",
        order(
          "Write a complete answer for Σ n²/(3n² + 1)",
          "Put the sentences in order.",
          [
            "The terms are aₙ = n²/(3n² + 1).",
            "lim[n → ∞] aₙ = 1/3.",
            "This limit is not 0.",
            "So the series diverges by the nth term test.",
          ],
          "Name the test, show the limit, and compare it with 0.",
        ),
      ],
      "Limit not 0: diverges.",
    ),
    section(
      "trap",
      "The most common mistake in this unit",
      [
        "The terms of 1 + 1/2 + 1/3 + 1/4 + ⋯ go to 0. The series still diverges, as you will see in Topic 10.5. The terms of 1/2 + 1/4 + 1/8 + ⋯ also go to 0, and that series converges.",
        "So a limit of 0 proves nothing. Write “the test is inconclusive,” and try another test.",
        sort(
          "What does the nth term test tell you?",
          "Find the limit of the terms.",
          ["Diverges", "Inconclusive"],
          [
            ["Σ (n + 1)/n", 0, "The limit is 1."],
            ["Σ 1/n²", 1, "The limit is 0."],
            ["Σ cos(1/n)", 0, "The limit is cos 0 = 1."],
            [
              "Σ 1/√n",
              1,
              "The limit is 0. The series happens to diverge, but this test does not show it.",
            ],
          ],
        ),
      ],
      "Limit 0: keep looking.",
    ),
  ],
  terms: {
    "nth term test":
      "If the limit of aₙ is not 0 or does not exist, then the series Σ aₙ diverges.",
    Inconclusive: "Giving no answer. Another test is needed.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Turn it around",
      body: "The test also says something about every series that converges.",
      transferQuestion:
        "If Σ aₙ converges, what is lim[n → ∞] aₙ? What about Σ (aₙ + 3)?",
      feedback:
        "The limit of aₙ must be 0. Then aₙ + 3 goes to 3, so Σ (aₙ + 3) diverges by the nth term test.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
