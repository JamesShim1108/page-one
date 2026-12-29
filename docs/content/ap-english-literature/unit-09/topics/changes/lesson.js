import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.4", {
  summary:
    "Huck Finn decides to do the right thing. He is certain that it is the wrong one, and that he will burn for it.",
  minutes: 10,
  learningGoals: [
    "4.C (NAR-1) Identify and describe details, diction, or syntax that reveal a narrator’s perspective, including perspectives that change or conflict.",
  ],
  bigIdea:
    "A narrator can change without knowing it. When the reader can see what the narrator cannot, there is irony, and often something close to love.",
  context:
    "This is the last lesson on narrators. The question is no longer only whether you can trust the narrator. It is whether the narrator has understood himself.",
  sections: [
    section(
      "voice",
      "Joined by “and”",
      [
        excerpts.huckLetter,
        "The memories do not come in any order. They come with “and”: “and we a-floating along,” “and see him how glad he was,” “and how good he always was.” Huck is not making a case for Jim. He is trying to make one against him: he wants to find “places to harden me.” He cannot find any.",
        "Notice what he remembers. There is nothing heroic in it. Jim stood his watch for him, so that he could sleep. Try to think of an argument against that.",
      ],
      "Listen to how the sentences are joined. It is how the mind is moving.",
    ),
    section(
      "turn",
      "What he gives up",
      [
        "He has felt “all washed clean of sin for the first time.” This is not a joke. He has been a lonely, frightened boy, and for once he feels good. All that he has to do is to mail a piece of paper.",
        order(
          "The decision",
          "Put the steps in order.",
          [
            "He writes the letter and feels clean.",
            "He puts it down and starts to think about the river.",
            "He looks for a reason to harden himself against Jim, and finds none.",
            "He picks up the letter, trembling.",
            "He tears it up.",
          ],
          "He does not argue himself into it. He remembers himself into it.",
        ),
        "“All right, then, I’ll go to hell.” He believes in hell. For Huck, this is not a way of talking.",
      ],
      "Ask what the character loses by the choice.",
    ),
    section(
      "irony",
      "Two judges",
      [
        sort(
          "Huck’s words or ours?",
          "Who would describe his action in this way?",
          ["Huck", "The reader"],
          [
            ["wickedness", 0, "“I would take up wickedness again.”"],
            [
              "the bravest thing that he has ever done",
              1,
              "He would be astonished to hear it.",
            ],
            ["going to hell", 0, "He says it, and he means it."],
            ["loyalty", 1, "He does not have this word for it."],
          ],
        ),
        "His society has taught him its words. “Good” means returning a man to slavery. “Sin” means helping a friend. He has no other words, so he uses these, and he chooses the wrong side of them. He has changed, and the only person who does not know it is the narrator.",
        "This is why Twain does not let Huck work it out. If he said, “I realize now that slavery is wrong,” we could nod and go home. Since he does not say it, we have to.",
      ],
      "When the narrator judges himself wrongly, ask who taught him how.",
    ),
  ],
  terms: {
    Perspective:
      "The way a narrator or character sees events, shaped by background and experience.",
    Irony: "A gap between what is said or believed and what is true.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not explain it for him",
      body: "Many essays say, “Huck realizes that slavery is wrong.” It is the most common mistake about this novel.",
      transferQuestion: "What does the text say, and why is it better?",
      feedback:
        "It says that he will “take up wickedness again.” He thinks that he has failed. For example: “Huck never learns that he is right, and Twain makes sure that we notice, because a society that can teach a boy to call this ‘hell’ has a good deal more to answer for than one that merely made a mistake.”",
    },
  ],
  sourceIds: ["fiveable-9"],
});
