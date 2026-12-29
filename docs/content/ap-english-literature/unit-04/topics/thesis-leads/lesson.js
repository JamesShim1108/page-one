import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "How to write a thesis that tells you what to do next, and commentary that says something new.",
  minutes: 10,
  learningGoals: [
    "7.B (LAN-1) Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning.",
    "7.C (LAN-1) Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis.",
  ],
  bigIdea:
    "A strong thesis has a direction in it. Each paragraph takes one step that way, and commentary is the walking.",
  context:
    "On each essay, one point is for the thesis and four are for evidence and commentary. The four are easier to earn if the thesis is going somewhere.",
  sections: [
    section(
      "leads",
      "A thesis with a direction",
      [
        "Go back to the scene between Aylmer and his wife.",
        excerpts.birthmarkAsk,
        table(
          "Four tries at a thesis",
          ["Thesis", "What it gives you"],
          [
            [
              "Hawthorne uses dialogue and diction to develop his characters.",
              "Nothing. It fits any story.",
            ],
            ["Aylmer asks his wife about a mark, and she cries.", "A summary."],
            [
              "Aylmer cares more about perfection than about love.",
              "A claim, but where does it begin?",
            ],
            [
              "A compliment turns out to be a complaint, and his wife hears it before he does.",
              "Three steps, already in order.",
            ],
          ],
        ),
        "The last one could be wrong. Someone could argue that Aylmer knows quite well what he is saying. This is a good sign. It means that there is something to prove.",
      ],
      "If the thesis contains a “turns out” or an “until,” it has a direction.",
    ),
    section(
      "line",
      "Steps that need each other",
      [
        order(
          "Build the line of reasoning",
          "The thesis is that Aylmer hides his disgust, even from himself. Put the claims in order.",
          [
            "He begins with a question, as if the idea were hers to consider.",
            "He praises her, and the praise contains the word “nearly.”",
            "He stops to wonder whether the mark is “a defect or a beauty,” and for a moment, he might be saved.",
            "Then he says “shocks,” and it is out.",
          ],
          "Each step gets nearer to what he is hiding. You could not begin with the last one.",
        ),
        [
          "The swap test",
          "Trade the places of two body paragraphs. If nothing has to change, you have a list. If something breaks, you have a line of reasoning.",
        ],
      ],
      "Ask what each paragraph makes possible for the next.",
    ),
    section(
      "link",
      "Commentary that adds something",
      [
        "Here is a detail from the end of Mathilde’s ten years: “With frowsy hair, skirts askew and red hands, she talked loud while washing the floor.”",
        sort(
          "Repeating or explaining?",
          "Does each sentence only repeat the evidence, or does it explain it?",
          ["Repeats", "Explains"],
          [
            [
              "This shows that she has messy hair and red hands.",
              0,
              "We could see this already.",
            ],
            [
              "Nobody has given her permission to be loud, and she no longer waits for it.",
              1,
              "It finds a meaning in the loud voice.",
            ],
            [
              "The author describes her appearance and her voice in detail.",
              0,
              "It says that a description describes.",
            ],
            [
              "The hands that were made for a tiara’s clasp have learned to be useful.",
              1,
              "It sets the red hands beside her old dream.",
            ],
          ],
        ),
        "Then she says that she is “very glad” that the debt is paid. If your thesis was that her suffering was pointless, you now have a problem. Do not hide the line. Make room for it.",
      ],
      "Quote a little, and say something that the quotation does not.",
    ),
  ],
  terms: {
    "Line of reasoning": "The order of claims that leads a reader to accept a thesis.",
    Commentary: "Your explanation of how evidence supports a claim.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "What “complexity” means",
      body: "The prompt for the prose essay usually asks about a “complex” relationship, attitude, or response.",
      transferQuestion: "What is the simplest way to find complexity in a passage?",
      feedback:
        "Look for two things that are both true and do not sit well together. She pities him, and she knows that he has killed her. She hates the work, and it has made her strong. Put both halves in the thesis, and join them with a word such as “although” or “until.”",
    },
  ],
  sourceIds: ["fiveable-4"],
});
