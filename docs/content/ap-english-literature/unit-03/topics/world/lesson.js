import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "Setting is more than a place. It is also a set of rules about who may do what.",
  minutes: 11,
  learningGoals: [
    "2.A (SET-1) Identify and describe specific textual details that convey or reveal a setting.",
  ],
  bigIdea:
    "A setting includes the time, the place, and the social world. The social world decides what a character can want out loud.",
  context:
    "In Unit 1, setting meant where and when. This unit adds the social, cultural, and historical situation. In a long work, the rules of a society can press on a character for hundreds of pages.",
  sections: [
    section(
      "rooms",
      "A room can tell you about the person who keeps it.",
      [
        "Pip visits a house where all of the clocks show the same time.",
        excerpts.pipClocks,
        "A stopped watch may be broken. A watch and a clock that stopped at the same minute have been stopped on purpose. Miss Havisham has kept the room as it was at the moment that she was hurt. The setting shows you her mind before she says “Broken!”",
        [
          "One detail is a fact. Two are a pattern.",
          "Dickens gives you the watch and then the clock, with the same words. When a detail comes back, slow down. Repetition is how an object starts to mean something.",
        ],
      ],
      "Ask who arranged this place, and what the arrangement is for.",
    ),
    section(
      "rules",
      "Find the rules that nobody has to say.",
      [
        "Every setting has rules. Some are laws. Most are habits: who speaks first, who pays, whose work counts as work. You can often see a rule when someone breaks it, or when two groups understand a scene differently.",
        excerpts.triflesKitchen,
        "The men are looking for a motive. They look around a kitchen, see “nothing here but kitchen things,” and go on to the rooms that they think matter. The women stay with the frozen fruit and the towels. The play was first performed in 1916, when women could not vote in most of the United States or serve on most juries.",
        table(
          "One kitchen, two readings",
          ["Detail", "What the men see", "What the women see"],
          [
            [
              "Frozen jars of fruit",
              "a small worry",
              "a summer’s work lost in one night",
            ],
            ["Dirty towels", "a bad housekeeper", "too much work, and men’s dirty hands"],
            ["The kitchen", "nothing important", "the place where she spent her life"],
          ],
        ),
      ],
      "Ask who has power in this world, and what they fail to notice.",
    ),
    section(
      "history",
      "Use history with care.",
      [
        "It helps to know when a work was written. But the exam is about the text. Let the words on the page lead, and bring in history to explain them.",
        sort(
          "Does the history help?",
          "Each sentence is about Trifles. Decide whether the history explains a detail from the text or replaces it.",
          ["Explains the text", "Replaces the text"],
          [
            [
              "The men’s jokes about preserves show how little the law of that time expected women to notice.",
              0,
              "It begins with a detail and adds the time.",
            ],
            [
              "In 1916, life was hard for women, and many people were unhappy.",
              1,
              "It could be about anything written in that year.",
            ],
            [
              "On a lonely farm with no telephone, a silent husband is more than a bad companion. He is the whole of her world.",
              0,
              "It uses the setting to explain what she felt.",
            ],
            [
              "The author worked as a reporter, so the play must be a true story.",
              1,
              "It leaves the play to talk about the author.",
            ],
          ],
        ),
      ],
      "Start from a detail in the text, and use history to explain why it matters.",
    ),
  ],
  terms: {
    "Social setting":
      "The customs, classes, and expectations of the world in which a story happens.",
    Norm: "A rule of behavior that people in a group follow without being told.",
    Motif: "An image, object, or idea that comes back several times in a work.",
  },
  connections: [
    {
      type: "Try it",
      title: "The rules of a kitchen",
      body: "Think of a kitchen that you know well. Somebody decides where the cups go. Somebody is allowed to complain about the food, and somebody is not.",
      transferQuestion:
        "Write two sentences in which a visitor breaks one of these rules without knowing it. Do not explain the rule.",
      feedback:
        "One answer: “He sat down in the chair by the window. Everyone looked at the soup.” The reader now knows that the chair belongs to someone, and that nobody will say so.",
    },
  ],
  sourceIds: ["overview", "fiveable-3", "albert-3"],
});
