import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.2", {
  summary:
    "There is no ghost on the first page of Poe’s story. There are some walls, some weeds, and a few dead trees. So why are we afraid?",
  minutes: 9,
  learningGoals: [
    "2.B (SET-1) Explain the function of setting in a narrative.",
    "2.C (SET-1) Describe the relationship between a character and a setting.",
  ],
  bigIdea:
    "Setting makes a mood out of plain details, and it tells us about the person who is looking at them.",
  context:
    "Unit 1 asked where and when. This topic asks what the place does: to the reader, and to the character.",
  sections: [
    section(
      "mood",
      "A mood is built, not announced",
      [
        excerpts.usherHouse,
        "Count what the first sentence takes away. “Dull” takes the brightness, “dark” the light, “soundless” the noise, and “alone” the company. The clouds press down. Only after all of this does the house come into view, in the last words of the sentence. The reader has had to ride there.",
        sort(
          "What does each detail do?",
          "Decide whether each phrase mostly takes something away or mostly presses in on the narrator.",
          ["Takes something away", "Presses in"],
          [
            ["“soundless day”", 0, "There is no sound at all."],
            ["“clouds hung oppressively low”", 1, "The sky comes down on him."],
            ["“vacant . . . windows”", 0, "Nobody is there."],
            ["“shadowy fancies that crowded upon me”", 1, "The thoughts push at him."],
            ["“bleak walls”", 0, "They are bare of anything pleasant."],
          ],
        ),
      ],
      "Ask what each detail adds, and what it takes away.",
    ),
    section(
      "details",
      "Two words that do not fit",
      [
        "The windows are “eye-like.” So the house has a face. They are also “vacant.” So there is nobody behind it. Either word alone would be ordinary. Together, they are hard to forget, because we are looked at by something that cannot see us.",
        "The narrator notices the puzzle, too. These are “very simple natural objects.” He even wonders whether “a mere different arrangement” of them would be harmless. This is as close as a writer can come to showing you his tools.",
      ],
      "When two details pull against each other, stop and think.",
    ),
    section(
      "person",
      "The place describes the person",
      [
        "What do we know about this narrator? He has told us nothing about himself. But we know that he argues with his own feelings, that he wants reasons, and that he does not find them. We learned it from the way he looks at a house.",
        order(
          "Follow his mind",
          "Put the narrator’s responses in order.",
          [
            "He catches sight of the house and is filled with gloom.",
            "He looks at the details, one by one.",
            "He asks himself what it is that frightens him.",
            "He admits that he cannot explain it.",
          ],
          "Feeling, evidence, question, defeat: he reasons like a careful man, and it does not help.",
        ),
        [
          "Setting is evidence",
          "When a character describes a place, you are reading two descriptions at once.",
        ],
      ],
      "Ask who is looking, and what they notice first.",
    ),
  ],
  terms: {
    Mood: "The feeling that a text creates in a reader.",
    Atmosphere: "The mood that belongs to a particular place in a story.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Gloomy” is a beginning",
      body: "“The author’s word choice creates a gloomy mood” appears in thousands of essays every May.",
      transferQuestion: "How would you say something about this gloom?",
      feedback:
        "Say what kind of gloom it is. For example: “Poe’s narrator is denied even the pleasure of being frightened; the gloom is ‘unrelieved,’ as though the house had taken away the usual comfort of a scary story, which is that we enjoy it.”",
    },
  ],
  sourceIds: ["fiveable-4"],
});
