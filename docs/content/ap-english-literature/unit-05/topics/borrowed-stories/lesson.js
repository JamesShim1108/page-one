import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "Two statues, two poems. One says, “Look on my works.” The other says, “Give me your tired, your poor.”",
  minutes: 9,
  learningGoals: [
    "6.D (FIG-1) Identify and explain the function of an allusion.",
    "7.B and 7.C (LAN-1) Develop a thesis and commentary for an essay about a poem.",
  ],
  bigIdea:
    "An allusion lays an old story under a new one. The meaning is in what has been kept and what has been changed.",
  context:
    "You do not need to recognize every allusion. The exam explains the hard ones in a note. Use the note.",
  sections: [
    section(
      "refer",
      "A whole story in three words",
      [
        excerpts.newColossus,
        "The title gives it away: there was an old Colossus. The note tells you what it was, a bronze giant beside a harbor in ancient Greece. Emma Lazarus could have described her statue without it. Instead, she makes us look at the old one first, so that we can watch her take it apart.",
        [
          "If you do not know the story",
          "Read the note, and then ask what the poem itself tells you. Here the old giant is “brazen” and has “conquering limbs.” That is all that you need.",
        ],
      ],
      "Ask what the old story brings in with it.",
    ),
    section(
      "contrast",
      "What she kept and what she changed",
      [
        table(
          "The old giant and the new one",
          ["The Colossus of Rhodes", "The new Colossus"],
          [
            ["“brazen giant”", "“a mighty woman with a torch”"],
            ["“conquering limbs”", "“mild eyes”"],
            ["“astride from land to land”", "stands at the “gates”"],
            ["stands for power", "“Mother of Exiles”"],
          ],
        ),
        "She keeps the size, and changes what it is for. The word “mighty” would have suited the old statue. “Mild” would not.",
        sort(
          "Old world or new?",
          "In the poem, does each phrase belong to the old statue and its world, or to the new one?",
          ["The old", "The new"],
          [
            ["“storied pomp”", 0, "The statue tells the ancient lands to keep it."],
            ["“imprisoned lightning”", 1, "It is the flame of her torch."],
            ["“conquering limbs”", 0, "They belong to the Greek giant."],
            ["“world-wide welcome”", 1, "It glows from her hand."],
            ["“silent lips”", 1, "She speaks without speaking, as a statue must."],
          ],
        ),
      ],
      "Put the two side by side, and look for the word that would not fit the other.",
    ),
    section(
      "write",
      "Turn the comparison into an essay",
      [
        "A good thesis about an allusion says what the borrowing does. “Lazarus alludes to the Colossus” is a fact. “Lazarus keeps the giant and takes away the conquering” is a reading.",
        order(
          "Plan the essay",
          "Put the parts of the argument in order.",
          [
            "The poem begins by telling us what the statue is not.",
            "The new statue keeps the size of the old one, but her power is in a lamp and not in her limbs.",
            "She refuses the “pomp” of the old world and asks for the people whom it has thrown away.",
            "So greatness, in this poem, means how much you can take in.",
          ],
          "Refusal, replacement, request, and what it all means. Each step needs the one before.",
        ),
        "Now set this poem beside “Ozymandias.” One statue orders you to look at it. The other is looking out for you.",
      ],
      "Say what was kept, what was changed, and why it matters.",
    ),
  ],
  terms: {
    Allusion:
      "A reference to another work, or to a person, place, or event outside the text.",
    Exile: "A person who has had to leave his or her own country.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not write the history report",
      body: "An allusion can tempt you to tell everything that you know about the thing it refers to.",
      transferQuestion:
        "You know that the Colossus of Rhodes fell in an earthquake. Should you put this into an essay on the poem?",
      feedback:
        "Only if it helps you to explain a line. The poem never mentions the earthquake. You might use it in a single clause: “the old giant, long since fallen, …” If it takes more than a clause, it has become a history report.",
    },
  ],
  sourceIds: ["fiveable-5"],
});
