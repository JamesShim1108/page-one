import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "Setting is more than a backdrop. It tells people what they may do, and it often shows how they feel.",
  minutes: 7,
  learningGoals: [
    "2.A (SET-1) Identify and describe specific textual details that convey or reveal a setting.",
  ],
  bigIdea:
    "When a short story stops to describe a room, it is telling you something that it will not say outright.",
  context:
    "Unit 1 asks you to find the details that reveal a setting. Later units ask what the setting does. It helps to start asking both now.",
  sections: [
    section(
      "time-and-place",
      "When and where, and what is allowed.",
      [
        "Setting is the time and place of the events. It can be as wide as a country or as narrow as a kitchen. It also includes customs: who has money, who may speak, and what people will think.",
        table(
          "Three layers of a setting",
          ["Layer", "Ask", "In “A Pair of Silk Stockings”"],
          [
            ["Place", "Where are we?", "A city, a department store, a cable car"],
            ["Time", "When, and for how long?", "The 1890s, in one afternoon"],
            [
              "Society",
              "What is expected here?",
              "A good mother spends money on her children",
            ],
          ],
        ),
        sort(
          "What does the detail tell you?",
          "Sort each detail by the layer that it reveals most.",
          ["Place", "Time", "Society"],
          [
            ["The gas lamps were being lit.", 1, "It gives the hour and the period."],
            ["No woman in the village went to the bank alone.", 2, "It is a custom."],
            [
              "Salt had eaten through the paint on every door.",
              0,
              "The town must be near the sea.",
            ],
            ["The servants used the back stairs.", 2, "It shows who may go where."],
            ["It was the last week of the harvest.", 1, "It names the season."],
          ],
        ),
      ],
      "Place, time, and the rules that people live by.",
    ),
    section(
      "read-details",
      "Read the details as choices.",
      [
        excerpts.arabyStreet,
        "Joyce could have written, “We lived on a dull street.” Look at what he chose instead: “blind,” “uninhabited,” “musty,” “enclosed,” “useless.” Each word closes a door. Before we have met the boy, we know how it feels to be him.",
        "The houses “gazed at one another with brown imperturbable faces.” Houses cannot gaze. By giving them faces, the narrator makes the street into a row of watching neighbors who are proud of being “decent.”",
        [
          "Look for a group of words",
          "One gloomy word may be an accident. Five are a pattern. List the words that belong together, and then name what they share.",
        ],
      ],
      "Find the pattern in the details, and name it.",
    ),
    section(
      "setting-and-self",
      "What a place shows about a person.",
      [
        "A description of a place is also a description of the person who is looking. Another boy might have remembered the games on that street and not the stale air.",
        "Setting can also press against a character. It can be out of step with what he or she feels. In the crowded market, the boy in “Araby” imagines that he is carrying something holy. The noise and the pigs’ cheeks make his dream look brighter, and a little foolish.",
        table(
          "What a setting can do",
          ["Job", "Example"],
          [
            ["Create a mood", "Stale rooms make the house feel lifeless"],
            ["Limit a character", "A dead-end street offers no way out"],
            ["Mirror a feeling", "Miss Brill’s room is “like a cupboard”"],
            ["Clash with a feeling", "A holy dream in a dirty market"],
          ],
        ),
        [
          "Finish the sentence",
          "Do not stop at “the setting is dark.” Add “which shows” or “which makes.” The second half is the analysis.",
        ],
      ],
      "Ask who is looking, and what the place does to them.",
    ),
  ],
  terms: {
    Setting:
      "The time and place of a story, with the customs of the people who live there.",
    Mood: "The feeling that a work or a scene creates in a reader.",
    Imagery: "Words that appeal to the senses.",
    Personification: "Giving human qualities to something that is not human.",
  },
  connections: [
    {
      type: "Try it",
      title: "One room, two moods",
      body: "Describe your kitchen at 7:00 in the morning, as a person who has just been hired for a dream job would see it. Then describe it as a person who has just been fired would. Change no facts.",
      transferQuestion:
        "Which details did you choose for each, and which did you leave out?",
      feedback:
        "Most writers pick light, steam, and noise for the first, and the dripping tap, the cold toast, and the clock for the second. The room is the same. Selection is what makes the mood.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
