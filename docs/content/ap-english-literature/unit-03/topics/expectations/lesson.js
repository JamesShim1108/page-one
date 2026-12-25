import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "A long work teaches you to expect something from a character, and then it tests you.",
  minutes: 11,
  learningGoals: [
    "1.A (CHR-1) Identify and describe what specific textual details reveal about a character, that character’s perspective, and that character’s motives.",
  ],
  bigIdea:
    "The way a character is described sets up a prediction. Whether the character meets it is where the meaning starts.",
  context:
    "Unit 1 used short stories. A novel or a play gives you hundreds of pages with the same people. This unit uses four works that are free to read online: Frankenstein, Great Expectations, A Doll’s House, and Trifles. You do not need to have read them.",
  sections: [
    section(
      "first-look",
      "A description is also a prediction.",
      [
        "Before a character has done anything, someone describes him. You start to guess what he will do. Here is a famous first look.",
        excerpts.frankWake,
        "Victor uses the words “wretch” and “horror” before the being has moved more than an eye and some limbs. The reader is told to expect a monster. Notice what the being has done so far. It has breathed.",
        "Now count the kind words: “beautiful,” “lustrous,” “pearly.” Victor chose each part because it was beautiful. What frightens him is the sum.",
      ],
      "Ask what a description leads you to expect, and who wants you to expect it.",
    ),
    section(
      "whose-eyes",
      "Ask whose eyes you are using.",
      [
        "What you know about one character often comes from another character. In a novel with a narrator, that narrator has feelings too. So a description gives you two people: the one who is described, and the one who describes.",
        "Later in the same novel, the being speaks for himself.",
        excerpts.frankCreature,
        "He calls himself “thy Adam,” the first man, and then “the fallen angel.” Both come from the story of a creator. One was loved and one was thrown out. The comparison tells you how he sees himself, and it accuses Victor without using a harsh word.",
        table(
          "Two views of one being",
          ["Victor says", "The being says", "What the gap shows"],
          [
            [
              "“wretch”",
              "“thy creature”",
              "One names a thing. The other names a relationship.",
            ],
            [
              "“we are enemies”",
              "“I ought to be thy Adam”",
              "One ends a bond, and the other claims it.",
            ],
            [
              "“horror and disgust”",
              "“benevolent and good”",
              "Victor judges the body. The being talks about his heart.",
            ],
          ],
        ),
        [
          "You do not have to pick a side",
          "The being has already killed when he makes this speech. He may be telling the truth about his misery and still be dangerous. A strong reading holds both.",
        ],
      ],
      "When two characters disagree about a third, study the disagreement.",
    ),
    section(
      "act-or-not",
      "Watch what a character does, and what he does not do.",
      [
        "You can often work out a motive from an action. You can also work it out from an action that never comes. Victor never gives the being a name. He never explains why. The gap says a great deal.",
        "Plays work this way all the time, because most plays have no narrator to tell you what people think. You have speech, action, and stage directions.",
        excerpts.noraLark,
        "Helmer’s names for Nora are all small animals. She answers to them. But look at the parentheses. She hides the macaroons and wipes her mouth. In one small movement, we learn that she has a secret and that hiding things is a habit.",
        sort(
          "What tells you this?",
          "For each idea about Nora or Helmer, choose the evidence that supports it best.",
          ["What someone says", "What someone does"],
          [
            ["Helmer thinks of Nora as a pet.", 0, "He calls her a lark and a squirrel."],
            ["Nora hides things from Helmer.", 1, "She puts away the macaroons."],
            [
              "Helmer worries about money.",
              0,
              "He asks whether his “little spendthrift” has been wasting it.",
            ],
            [
              "Nora is used to being checked.",
              1,
              "She wipes her mouth before she calls him in.",
            ],
          ],
        ),
      ],
      "In a play, read the stage directions as closely as the speeches.",
    ),
  ],
  terms: {
    "Character expectation":
      "What a description leads readers to think a character will do.",
    Foil: "A character whose differences from another character make that other character easier to see.",
    "Stage direction":
      "A note in a play that tells what the actors do or how the stage looks. It is usually in parentheses or italics.",
  },
  connections: [
    {
      type: "Try it",
      title: "The dog that bites",
      body: "A story introduces a dog as “the worst animal in the county.” On the next page, the dog lets a small child climb onto its back.",
      transferQuestion:
        "What are two ways to read this, and what would you look for on the third page?",
      feedback:
        "The county may be wrong about the dog, or the dog may treat children differently. On the next page, look for who called the dog the worst, and why. The answer may tell you more about that person than about the dog.",
    },
  ],
  sourceIds: ["overview", "fiveable-3", "albert-3"],
});
