import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "The third essay gives you a question and no passage. Bring a book that you know, and an idea with two sides.",
  minutes: 10,
  learningGoals: [
    "7.B (LAN-1) Develop a thesis statement that conveys a defensible claim about an interpretation of literature.",
    "7.C (LAN-1) Develop commentary that establishes and explains relationships among evidence, reasoning, and thesis.",
  ],
  bigIdea:
    "A complex thesis holds two true things together. The essay is the work of keeping both in the air.",
  context:
    "Unit 3 introduced this essay. Here the goal is the thesis that a reader has not already seen fifty times that day.",
  sections: [
    section(
      "complex",
      "Two true things",
      [
        "Look again at a man who is arguing with himself.",
        excerpts.macbethIf,
        table(
          "From flat to complex",
          ["Flat", "Complex"],
          [
            [
              "Macbeth is evil.",
              "Macbeth knows exactly what evil is, and it does not help him.",
            ],
            [
              "Gatsby is a dreamer.",
              "Gatsby’s dream is the finest thing about him, and it cannot survive the person whom he dreams of.",
            ],
            [
              "Tom and Daisy are bad people.",
              "Tom and Daisy do more harm than a villain would, because they never notice.",
            ],
          ],
        ),
        "Each sentence on the right has two halves that pull against each other. That pull is what will keep the essay moving.",
      ],
      "Join two true things with “and,” “but,” or “because,” and feel whether they pull.",
    ),
    section(
      "choose",
      "Know a few scenes well",
      [
        "You do not need long quotations. You need scenes. Choose two or three long works, and learn five scenes in each: what happens, who wants what, one or two phrases, and what is different afterward.",
        sort(
          "Which is more useful to know?",
          "You have one evening left. Decide where to spend it.",
          ["Spend time here", "Let it go"],
          [
            [
              "Why Macbeth hesitates before the murder, and what changes his mind",
              0,
              "It fits questions on conflict, ambition, guilt, and marriage.",
            ],
            ["The order of the kings of Scotland", 1, "No question will ask for it."],
            [
              "What Gatsby does when Daisy sees his house",
              0,
              "It fits questions on dreams, wealth, and the past.",
            ],
            [
              "The date on which each chapter takes place",
              1,
              "Dates are not an interpretation.",
            ],
            [
              "The last thing that Nick says to Tom",
              0,
              "It fits questions on judgment and endings.",
            ],
          ],
        ),
      ],
      "Five scenes that you understand are worth more than fifty names.",
    ),
    section(
      "step",
      "Keep the argument moving",
      [
        "Suppose that the thesis is about Macbeth’s knowledge. The body should not be a list of three times when he knows something. Each paragraph should leave him in a worse place.",
        order(
          "Build the essay",
          "Put the claims in order.",
          [
            "Before the murder, he can put the case against it into words.",
            "On the way to the murder, his mind shows it to him as a dagger, and he follows it.",
            "Afterward, he cannot stop seeing what he has done.",
            "By the end, he has stopped seeing anything, and he calls life a tale told by an idiot.",
          ],
          "First he can speak, then he can only see, then he sees too much, and at last he sees nothing. This is an argument, and not a list.",
        ),
        "Be careful with plot. After each event, write a sentence that begins with an idea and not with “then.”",
      ],
      "Every paragraph should make something possible that was not possible before.",
    ),
  ],
  terms: {
    Complexity:
      "The holding together of ideas that are both true and that pull against each other.",
    "Literary argument":
      "An essay that defends an interpretation of a work with evidence and reasoning.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The first five minutes",
      body: "On the third essay, students often begin with the book that they know best and force the question to fit it.",
      transferQuestion: "What would be a better way to begin?",
      feedback:
        "Underline the verb and the main idea in the question. Then ask which of your scenes would change if that idea were taken out of the book. If the question is about secrets, and your best scene would be the same without any, choose another scene, or another book.",
    },
  ],
  sourceIds: ["fiveable-6"],
});
