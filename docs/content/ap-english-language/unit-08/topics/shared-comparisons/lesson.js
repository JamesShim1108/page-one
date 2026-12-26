import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.1", {
  summary:
    "A good comparison starts in the reader’s own kitchen. A bad one starts in the writer’s.",
  minutes: 9,
  learningGoals: [
    "1.B (RHS-1) Explain how an argument demonstrates understanding of an audience’s beliefs, values, or needs.",
    "2.B (RHS-1) Demonstrate an understanding of an audience’s beliefs, values, or needs.",
  ],
  bigIdea:
    "A simile, a metaphor, or a story works only if the audience already knows one end of it.",
  context:
    "On the exam, you will often have to explain why a writer picked this comparison for these people. The second half of that question is where the points are.",
  sections: [
    section(
      "shared",
      "A story about an ax",
      [
        "Franklin once tried to make himself perfect. He listed thirteen virtues and practiced them one at a time. He could manage silence and thrift. He could not learn to put his papers away. Here is how he tells us that he nearly gave up.",
        excerpts.franklinAx,
        "In Franklin’s day, nearly everyone had held an ax, and most people had turned a grindstone. They knew in their shoulders how heavy it gets. He does not have to explain why the man wants to stop. His readers want to stop, too.",
      ],
      "Borrow something that your audience already holds in its hands.",
    ),
    section(
      "sideways",
      "Coming in sideways",
      [
        "“People change their standards when they are tired” is a true sentence, and it makes a reader stiffen. Whom do you mean? But everyone can laugh at a man who decides, just as his arms give out, that he likes speckled axes best. Then Franklin turns the story around. “Something, that pretended to be reason,” was saying the same thing to him.",
        order(
          "How the comparison does its work",
          "Put the reader’s experience in order.",
          [
            "I see a man who wants a perfect ax.",
            "I feel how hard the wheel is to turn.",
            "I laugh at his excuse for stopping.",
            "I remember an excuse of my own.",
          ],
          "The last step is the one that a plain statement could not have reached so gently.",
        ),
        sort(
          "What stands for what?",
          "Match each part of the story with Franklin’s real subject.",
          ["The goal", "The effort", "The excuse"],
          [
            ["The ax that is bright all over", 0, "It is a character without faults."],
            ["The turning of the wheel", 1, "It is daily practice, and it is tiring."],
            [
              "“I think I like a speckled ax best”",
              2,
              "It turns giving up into a preference.",
            ],
            [
              "The smith pressing down on the ax",
              1,
              "The harder the work presses, the more it changes.",
            ],
            [
              "“A kind of foppery in morals”",
              2,
              "He tells himself that trying so hard would look silly.",
            ],
          ],
        ),
      ],
      "A story lets readers convict themselves.",
    ),
    section(
      "audience",
      "Which one for whom?",
      [
        excerpts.draftSoil,
        "All three sentences say something true. With shopkeepers, use the first. With bakers, use the second. The third would please about nine people. A comparison can also fail in the opposite way. Tell a room of veterans that opening a café is “like combat,” and you have borrowed something that they know far better than you do.",
        [
          "Two questions",
          "Does my audience know this thing? Do they know it better than I do?",
        ],
      ],
      "Test a comparison on the people who will hear it.",
    ),
  ],
  terms: {
    Analogy: "A comparison that explains one thing by showing how it works like another.",
    Anecdote: "A short story about a real or typical event, told to make a point.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Finish the sentence",
      body: "“Franklin uses an analogy to connect with his audience.” Which audience? Connect them with what?",
      transferQuestion: "How would you finish it?",
      feedback:
        "For example: “To readers who had turned a grindstone themselves, the buyer’s sudden love of speckled axes needs no explanation, and so they have forgiven him, and seen themselves in him, before Franklin says a word about virtue.”",
    },
  ],
  sourceIds: ["fiveable-8"],
});
