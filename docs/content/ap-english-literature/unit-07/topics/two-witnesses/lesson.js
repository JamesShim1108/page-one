import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.4", {
  summary:
    "The doctor says that nothing is the matter. The patient writes down what he says. Whose story are you reading?",
  minutes: 9,
  learningGoals: [
    "4.D (NAR-1) Explain how a narrator’s reliability affects a narrative.",
    "4.C (NAR-1) Identify details, diction, or syntax that reveal a narrator’s perspective.",
  ],
  bigIdea:
    "Two accounts of one thing do not cancel each other. Each tells you what the other could not see.",
  context:
    "Some stories have several narrators. Others have one narrator who reports what other people say. Either way, you are comparing witnesses.",
  sections: [
    section(
      "versions",
      "What John says",
      [
        excerpts.wallpaperJohn,
        sort(
          "His view or hers?",
          "Decide who holds each opinion.",
          ["John’s", "The narrator’s"],
          [
            [
              "There is really nothing the matter with her.",
              0,
              "He tells this to friends and relatives.",
            ],
            [
              "Work would do her good.",
              1,
              "“Personally, I believe that congenial work . . . would do me good.”",
            ],
            ["She must not work until she is well.", 0, "She is “absolutely forbidden.”"],
            [
              "Being married to a doctor may be keeping her ill.",
              1,
              "She says it only to the “dead paper.”",
            ],
          ],
        ),
        "John is not a villain, or he does not think that he is. He is “very careful and loving.” He is also a man who believes only in what can be “put down in figures.” So the story tells us at the outset what he will miss.",
      ],
      "Ask what each person is able to see from where he or she is standing.",
    ),
    section(
      "hidden",
      "What only she can tell us",
      [
        "She is not supposed to be writing. She is doing it anyway, and she tells us so in parentheses, as if she were whispering. We are the only ones who know. This is a powerful place for a narrator to put us.",
        "“John laughs at me, of course, but one expects that in marriage.” She steps over this sentence as if it were a loose board. The words “of course” ask us not to look down. When a narrator says “of course,” look down.",
      ],
      "Look for what the narrator passes over quickly.",
    ),
    section(
      "doubt",
      "Trust her about what?",
      [
        "Later in the story, she will begin to see things in the wallpaper that nobody else can see. Should we stop believing her? John would say so. But if we do, we have joined John.",
        table(
          "A witness to what?",
          ["Question", "Can we trust her?"],
          [
            ["Is there really a woman behind the wallpaper?", "Probably not."],
            ["Does her husband listen to her?", "Yes. We can hear that he does not."],
            ["Is she unhappy?", "She is the only one who knows."],
          ],
        ),
        order(
          "Hear the question change",
          "She asks nearly the same thing three times. Put the lines in order.",
          ["“And what can one do?”", "“What is one to do?”", "“But what is one to do?”"],
          "Hardly a word is different. The last one begins with “But,” and it comes just after she has said what she really believes.",
        ),
      ],
      "Do not ask, “Is she reliable?” Ask, “Reliable about what?”",
    ),
  ],
  terms: {
    Account: "One person’s report of what happened.",
    Credible: "Able to be believed.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "When the narrator is ill",
      body: "Some essays dismiss this narrator in a sentence: “She is insane, and so she is unreliable.”",
      transferQuestion: "Why is this a weak reading, even if the first half is true?",
      feedback:
        "Because the story has already shown us someone who dismisses her in just this way, and it has asked us what we think of him. A stronger reading would say what her illness lets her see: “The woman whom she finds behind the bars of the pattern may not be there, and she is not wrong about the bars.”",
    },
  ],
  sourceIds: ["fiveable-7"],
});
