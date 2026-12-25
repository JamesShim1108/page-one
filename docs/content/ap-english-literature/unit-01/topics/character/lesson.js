import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "Writers seldom tell you what a person is like. They let you catch the person in the act.",
  minutes: 9,
  learningGoals: [
    "1.A (CHR-1) Identify and describe what specific textual details reveal about a character, that character’s perspective, and that character’s motives.",
  ],
  bigIdea:
    "A character is a set of clues. Your job is to say what they add up to, and to notice when they pull in two directions.",
  context:
    "Short fiction is 42–49 percent of the multiple-choice section, over Units 1, 4, and 7. This unit uses three stories: “A Pair of Silk Stockings,” “Miss Brill,” and “Araby.” All of them are short and free to read online.",
  sections: [
    section(
      "clues",
      "Five kinds of clues.",
      [
        table(
          "How a writer reveals a character",
          ["Clue", "Ask", "Example"],
          [
            [
              "Description",
              "What is noticed, and by whom?",
              "“her worn old porte-monnaie”",
            ],
            [
              "Speech",
              "What is said, and how?",
              "She stammers after she copies her mother’s voice",
            ],
            ["Thought", "What does the character tell herself?", "“She had no time”"],
            [
              "Action",
              "What does the character do, or fail to do?",
              "She walks past the bakery",
            ],
            ["Others", "How do people treat the character?", "The young couple laughs"],
          ],
        ),
        sort(
          "Which kind of clue?",
          "Choose the best label.",
          ["Description", "Speech", "Thought", "Action"],
          [
            [
              "He folded the letter twice and put it in the fire.",
              3,
              "It shows what he does.",
            ],
            [
              "“I suppose you think that’s funny,” she said to the dog.",
              1,
              "The words are hers.",
            ],
            [
              "His coat had been mended with thread of the wrong color.",
              0,
              "It is a visible detail.",
            ],
            [
              "If she smiled first, he decided, he would forgive her.",
              2,
              "We are inside his mind.",
            ],
          ],
        ),
      ],
      "Say what the detail shows, and not only that it is there.",
    ),
    section(
      "perspective",
      "Perspective: how the world looks from inside.",
      [
        "A character’s perspective is the way that he or she understands things. It comes from background, relationships, and habits. Two people can stand in the same room and see two rooms.",
        excerpts.silkOpening,
        "Fifteen dollars seems “a very large amount” to her. That tells you about the money and more about her. The narrator never says that she is poor. The worn purse, the neighbors’ talk of “better days,” and her fear of the future let you work it out.",
        [
          "Look for what a character avoids",
          "She has “no time” to think of the past. Is that quite true? People often say that they are too busy for the thing that hurts.",
        ],
      ],
      "Perspective is what the character sees, and what the character will not see.",
    ),
    section(
      "motive",
      "Motive: why people do what they do.",
      [
        "A motive is a reason for acting. In a good story, a character often has more than one, and they may conflict. She wants to be a careful mother. She also wants, for one afternoon, to be somebody else.",
        table(
          "From a flat label to a real reading",
          ["Weak", "Stronger"],
          [
            [
              "Mrs. Sommers is selfish.",
              "She is so used to giving things up that wanting something surprises her.",
            ],
            [
              "Miss Brill is lonely.",
              "Miss Brill is lonely, and she works hard to keep from knowing it.",
            ],
            [
              "Laura is shy.",
              "Laura wants to be in charge and to be liked, and she cannot do both.",
            ],
          ],
        ),
        [
          "Look for the word “and”",
          "On the exam, the best answer about a character often names two feelings at once. Do not judge people as good or bad. Say what pulls at them.",
        ],
      ],
      "Real characters want two things at the same time.",
    ),
  ],
  terms: {
    Characterization: "The ways in which a writer reveals what a character is like.",
    Perspective: "How a character or narrator understands his or her circumstances.",
    Motive: "The reason that a character acts.",
    "Direct characterization":
      "A statement by a narrator or character about what someone is like.",
    "Indirect characterization":
      "Clues such as speech, actions, and thoughts, from which a reader works out what someone is like.",
  },
  connections: [
    {
      type: "Try it",
      title: "One object, two people",
      body: "Think of a full trash can. A teenager who was told to empty it sees a nag. A raccoon sees dinner. A man who has lost his wedding ring sees a last hope. The object has not changed.",
      transferQuestion:
        "Describe the same can in one sentence from the view of the man with the lost ring. Do not name his feeling.",
      feedback:
        "One answer: “He spread the newspaper on the kitchen floor, turned the can over, and began with the coffee grounds.” The care with which he works tells you how much the ring matters.",
    },
  ],
  sourceIds: ["overview", "fiveable", "albert"],
});
