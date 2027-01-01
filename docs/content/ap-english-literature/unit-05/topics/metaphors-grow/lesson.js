import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "How extended metaphor and personification develop an idea, examined in works by Dickinson and Whitman.",
  minutes: 9,
  learningGoals: [
    "6.B (FIG-1) Identify and explain the function of a metaphor.",
    "6.C (FIG-1) Identify and explain the function of personification.",
  ],
  bigIdea:
    "A metaphor borrows some of the traits of a thing and leaves the rest. An extended metaphor keeps borrowing.",
  context:
    "Unit 2 asked what is compared with what. Now ask which traits have been carried over, and what each new detail adds.",
  sections: [
    section(
      "trait",
      "Which traits came along?",
      [
        "“My brother is a locked door.” You do not think that he is made of oak. You know at once which trait to take: he will not let you in. The word “locked” told you.",
        excerpts.hopeFeathers,
        "Dickinson does not say “bird” until the seventh line. First she gives the traits: feathers, perching, a song “without the words.” By the time that the bird has a name, we have already met it.",
        sort(
          "Does the poem use it?",
          "Which traits of a bird does the poem carry over to hope?",
          ["Used in the poem", "Left out"],
          [
            ["It is small.", 0, "It is “the little bird.”"],
            ["It lays eggs.", 1, "This would lead us away from hope."],
            ["It sings in bad weather.", 0, "It is “sweetest in the gale.”"],
            [
              "It can be frightened by a cat.",
              1,
              "Only a very great storm could silence it.",
            ],
            [
              "It might ask for a crumb.",
              0,
              "The poem uses this by saying that it never does.",
            ],
          ],
        ),
      ],
      "List the traits that the poem uses, and notice the ones that it leaves out.",
    ),
    section(
      "extend",
      "Keep going",
      [
        "An extended metaphor grows. Each new detail about the bird is a new thought about hope. It “perches”: it has come to stay but could be startled. It “never stops at all.” It “kept so many warm.” And then comes the crumb, which is the best detail of all, since only a bird would want one. Hope has never sent a bill.",
        order(
          "Build the bird",
          "Put the details in the order in which the poem gives them.",
          [
            "It has feathers.",
            "It perches in the soul.",
            "It sings without words.",
            "It is sweetest in a storm.",
            "It has never asked for a crumb.",
          ],
          "The bird gets clearer, and so does what the speaker owes it.",
        ),
        "Whitman’s spider works the same way. The poem takes patience, loneliness, and thread. It does not mention flies. If you write that the soul “traps its prey,” you have followed the spider and left the poem.",
      ],
      "Ask of each new detail, “What does this say about the real subject?”",
    ),
    section(
      "person",
      "When things behave like people",
      [
        "Personification is a metaphor in which the borrowed thing is a person. “The sea kept its hand on the back of the little boat.” The hand could be a father’s. It could also be a policeman’s. Good personification tells us what kind of person.",
        table(
          "What kind of person?",
          ["Line", "The sea is like"],
          [
            [
              "The sea kept its hand on the boat’s back.",
              "someone who guides, or who may not let go",
            ],
            [
              "The sea turned over in its sleep.",
              "someone who does not know that we are there",
            ],
            ["The sea counted its wrecks.", "a miser"],
          ],
        ),
      ],
      "Do not stop at “human.” Ask which human.",
    ),
  ],
  terms: {
    "Extended metaphor":
      "A comparison that continues through several lines or a whole text.",
    Personification:
      "A comparison that gives human traits to something that is not human.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Follow the metaphor to its last line",
      body: "Essays often explain the first line of an extended metaphor and then move on to something else.",
      transferQuestion: "What would you write about Dickinson’s crumb?",
      feedback:
        "For example: “By the last line the speaker has turned from describing hope to thanking it: ‘never, in extremity, / It asked a crumb of me’ is the sentence of someone who has only now noticed how much she was given.”",
    },
  ],
  sourceIds: ["fiveable-5"],
});
