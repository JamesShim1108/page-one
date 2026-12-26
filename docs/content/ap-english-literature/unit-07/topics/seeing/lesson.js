import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "A boy crosses Dublin to buy a present. He comes home with nothing in his hands, and he has seen himself.",
  minutes: 9,
  learningGoals: [
    "1.B (CHR-1) Explain the function of a character changing or remaining unchanged.",
  ],
  bigIdea:
    "A character can change slowly, or all at once. A sudden change has usually been getting ready for pages.",
  context:
    "Unit 3 followed Pip’s change over many years. A short story does not have years. It often turns on a single moment.",
  sections: [
    section(
      "what",
      "Suddenly, you see it",
      [
        "An epiphany is a moment when a character sees something that was there all the time. James Joyce gave the word this meaning in literature. It does not have to be happy, it does not have to be spoken, and nobody else in the room has to notice.",
        sort(
          "Is it an epiphany?",
          "Decide whether each moment is a change in seeing or only an event.",
          ["A change in seeing", "An event"],
          [
            [
              "A man loses his job.",
              1,
              "Something has happened to him. We do not know what he sees.",
            ],
            [
              "A girl hears her mother laugh on the telephone and understands that her mother was once young.",
              0,
              "Nothing has happened, and everything looks different.",
            ],
            [
              "A boy wins a race.",
              1,
              "It may lead to an epiphany, but it is not one yet.",
            ],
            [
              "Holding the cup, the boy finds that he does not care about it.",
              0,
              "Now he has seen something about himself.",
            ],
          ],
        ),
      ],
      "Ask what the character sees now that was there before.",
    ),
    section(
      "lead",
      "Getting ready for the dark",
      [
        "In “Araby,” a boy has fallen in love with a friend’s older sister. He has hardly spoken to her. He promises to bring her something from a bazaar with a beautiful foreign name. He has imagined it for days. He gets there late, and it is closing.",
        excerpts.arabyEnd,
        order(
          "How the picture comes down",
          "Put the small disappointments in order.",
          [
            "The young lady speaks to him only because she has to.",
            "She goes back to her silly conversation.",
            "He pretends to look at things that he cannot buy.",
            "The lights go out.",
            "He sees himself.",
          ],
          "None of the first four is important. Together, they take away everything that he had put between himself and the truth.",
        ),
      ],
      "Look for the small things that wear an illusion away.",
    ),
    section(
      "shift",
      "What he sees in the dark",
      [
        "“Gazing up into the darkness I saw myself.” The sentence ought to be impossible. You cannot see in the dark, and you cannot see yourself by looking up. But now there is nothing else to look at.",
        "What does he see? “A creature driven and derided by vanity.” Nobody has laughed at him. He supplies the laughter. And notice how grand it is. Even now, he is the hero of something, though it has turned into a tragedy. He is right about himself, and he is also still a boy. A good reader keeps hold of both.",
      ],
      "Say what the character has seen, and then ask whether he has seen everything.",
    ),
  ],
  terms: {
    Epiphany: "A moment when a character suddenly sees something in a new way.",
    Illusion: "A false picture of how things are.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The word is not the point",
      body: "“The narrator has an epiphany” will not earn a point by itself. It is a label for a thing that you still have to describe.",
      transferQuestion:
        "How could you write about the end of “Araby” without using the word at all?",
      feedback:
        "For example: “The boy has spent the story looking at the girl’s door, at her figure in the light, and at the word ‘Araby’; when at last the lights go out, he turns the same hungry attention on himself, and it is not kind.”",
    },
  ],
  sourceIds: ["fiveable-7"],
});
