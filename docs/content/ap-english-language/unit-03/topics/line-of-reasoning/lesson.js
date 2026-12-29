import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "An argument is a path. Can your reader follow it from the first step to the last?",
  minutes: 8,
  learningGoals: [
    "5.A (REO-1) Describe the line of reasoning and explain whether it supports an argument’s overarching thesis.",
    "6.A (REO-1) Develop a line of reasoning and commentary that explains it throughout an argument.",
  ],
  bigIdea:
    "Evidence does not speak. You have to say what it proves and how that leads to the next step.",
  context:
    "Four of the six points on every essay are for evidence and commentary. The line of reasoning is what separates two of those points from four.",
  sections: [
    section(
      "two-orders",
      "Two ways to walk the path.",
      [
        "A line of reasoning is the order in which claims and evidence lead a reader to accept the thesis. Some writers state the thesis first and then defend it. Others begin with something that everyone accepts and arrive at the thesis at the end.",
        image(
          "reasoning-order",
          "Two columns of boxes joined by arrows. On the left, the thesis comes first, then reason 1 with evidence, reason 2 with evidence, and why it matters. On the right, a case we know comes first, then what the case shows, the same in other cases, and the thesis last.",
          "The same thesis, at the start or at the end.",
          [
            "Your audience strongly disagrees with you. Which order might be better?",
            "The second. If you open with the thesis, they begin to argue with it at once. If you open with a case that they accept, you can lead them to the thesis one step at a time.",
          ],
        ),
      ],
      "Thesis first: here is my point, and here is why. Thesis last: look at this, so you see…",
    ),
    section(
      "follow-one",
      "Follow one.",
      [
        excerpts.huxleyApple,
        order(
          "What is he doing?",
          "Put Huxley’s steps in order.",
          [
            "He tells a story that anyone could have lived",
            "He says that the story hides something surprising",
            "He names the first step: making a rule from two cases",
            "He names the second step: using the rule on a new case",
          ],
          "Later in the lecture, he reaches his thesis: this is just how scientists reason. By then his listeners have already agreed, because they have all bought apples.",
        ),
        "To describe a line of reasoning, use verbs. “He begins with…, then breaks it into…, and so prepares his listeners to accept…” Do not only retell what each paragraph is about.",
      ],
      "Describe what each part does for the next part.",
    ),
    section(
      "commentary",
      "Commentary is the glue.",
      [
        table(
          "The same evidence, with and without commentary",
          ["Version", "Sentence"],
          [
            ["Evidence alone", "Huxley begins with a sour apple."],
            ["What it means", "The apple is something that every listener has tasted."],
            [
              "Why it matters here",
              "So when he says that they have “performed the operation of Induction,” the long word names something that they can already do, and science stops being a closed door.",
            ],
          ],
        ),
        sort(
          "Evidence or commentary?",
          "Choose what each sentence is.",
          ["Evidence", "Commentary"],
          [
            [
              "Huxley says that the apples were “hard and green.”",
              0,
              "It reports what the text says.",
            ],
            [
              "The plain words keep his listeners from feeling tested.",
              1,
              "It explains an effect.",
            ],
            ["In 2024, the town had 41 crashes at that corner.", 0, "It is a fact."],
            [
              "A corner with 41 crashes is badly designed, not unlucky.",
              1,
              "It says what the fact means.",
            ],
          ],
        ),
        [
          "A test for commentary",
          "Cover your quotation. If the rest of the paragraph only repeats it in other words, you have a summary. If the rest answers “so what?”, you have commentary.",
        ],
      ],
      "After every piece of evidence, answer “so what?”",
    ),
  ],
  terms: {
    "Line of reasoning": "The order in which claims and evidence lead to a thesis.",
    Commentary:
      "Sentences that explain how evidence supports a claim and why it matters.",
    Induction: "Reasoning from particular cases to a general rule.",
    Deduction: "Reasoning from a general rule to a particular case.",
  },
  connections: [
    {
      type: "Try it",
      title: "Check your own path",
      body: "Take an essay that you have already written. Copy the first sentence of each paragraph onto a new page, and nothing else.",
      transferQuestion:
        "Read the list aloud. What should you hear if the line of reasoning works?",
      feedback:
        "You should hear a short argument in which each sentence needs the one before it. If you can swap two of the sentences and nothing changes, you have a list and not a line. Add the word that connects them, such as “because,” “but,” or “so,” and rewrite the sentence around it.",
    },
  ],
  sourceIds: ["fiveable-3"],
});
