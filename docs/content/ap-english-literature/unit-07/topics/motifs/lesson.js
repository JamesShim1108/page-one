import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.5", {
  summary:
    "Snow falls on a window, on a river, on a grave, and on everyone who has ever lived. Joyce says “falling” until you can hear it.",
  minutes: 9,
  learningGoals: [
    "5.C and 5.D (FIG-1) Explain the function of a symbol, a symbolic setting, and a motif.",
    "6.A and 6.C (FIG-1) Explain the function of a simile, and of giving human or nonhuman qualities to things and people.",
  ],
  bigIdea:
    "What returns, matters. Follow it from one place to the next, and ask what has changed each time.",
  context:
    "Symbols were the subject of Unit 6. A motif is what happens when an image will not leave the story alone.",
  sections: [
    section(
      "motif",
      "Here it is again",
      [
        excerpts.deadSnow,
        "Count the forms of “fall.” The snow is “falling” against the light, falling on the plain, “falling softly” on the bog, “softly falling” into the river, “falling faintly,” and “faintly falling.” You are not being given new facts. You are being rained on.",
        "A motif is an image, an object, or an idea that keeps coming back. Once, it is a detail. The fourth time, you begin to listen for it.",
        order(
          "Follow the snow",
          "Put the places in the order in which the snow reaches them.",
          [
            "The window of the hotel",
            "The dark central plain",
            "The waves of the Shannon",
            "The churchyard where Michael Furey lies",
            "The universe",
          ],
          "It moves from one man’s window to all the living and the dead. Gabriel is lying still the whole time.",
        ),
      ],
      "List each return, and say what is different.",
    ),
    section(
      "place",
      "When a whole place means something",
      [
        "The west of Ireland is a real place, with a real river. In this story, it is also where the dead boy is, and where Gabriel has not wanted to go. “The time had come for him to set out on his journey westward.” He might be planning a trip. He might not.",
        "Snow does something particular. It covers a road and a grave in the same way. It takes the edges off. So when it falls “upon all the living and the dead,” we have been watching the two become hard to tell apart for a whole paragraph.",
        [
          "Two meanings at once",
          "The snow is cold, and it is gentle. Do not choose. Say what it is like for both to be true.",
        ],
      ],
      "Ask what the thing does, physically, and then what that could mean.",
    ),
    section(
      "choose",
      "Which thing did they pick?",
      [
        excerpts.boatTower,
        "Crane could have compared the tower to a finger, a mast, or a guard. He chose a giant with his back turned. Everything depends on the back.",
        sort(
          "Person or thing?",
          "In each line, is a thing given human qualities, or is a person given the qualities of a thing?",
          ["A thing becomes human", "A person becomes a thing"],
          [
            [
              "The wind-tower stood with its back to the boat.",
              0,
              "Towers do not have backs.",
            ],
            ["The banker clicked shut.", 1, "He is a purse or a lock."],
            ["The stairs complained as she went up.", 0, "The noise becomes an opinion."],
            [
              "He was furniture at his own party.",
              1,
              "Nobody noticed him, and people leaned on him.",
            ],
          ],
        ),
        "Personification makes the world seem to have feelings. The opposite takes feelings away from a person. Both of them show you the attitude of whoever is talking.",
      ],
      "Ask why this comparison, and not the next one.",
    ),
  ],
  terms: {
    Motif:
      "An image, object, or idea that returns throughout a text and points to something important.",
    Simile: "A comparison that uses a word such as “like” or “as.”",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Follow it, do not count it",
      body: "“Snow is mentioned many times, which shows that it is important.” The first half is a count, and the second is a guess.",
      transferQuestion: "What would a better sentence about the snow say?",
      feedback:
        "It would follow the movement. For example: “The snow begins as weather in a newspaper and ends as ‘the descent of their last end’; by the time it reaches the grave, it has carried Gabriel’s pity farther than he has ever been willing to go himself.”",
    },
  ],
  sourceIds: ["fiveable-7"],
});
