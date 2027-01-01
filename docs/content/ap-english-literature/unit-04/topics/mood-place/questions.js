import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const u = stimulus(excerpts.usherHouse);

export const bank = build("4.2", [
  question(
    "mood",
    2,
    "easy",
    "What is the mood of a passage?",
    [
      ["the time of day at which it takes place", "Time is a part of the setting."],
      ["the feeling that it creates in a reader", null],
      [
        "the opinion that its author has about politics",
        "This has little to do with mood.",
      ],
      ["the order in which its events are told", "This is plot."],
    ],
    "A",
    "The details of a place work together to create a feeling, sometimes before anything has happened.",
    "How do you feel as you read it?",
  ),
  question(
    "mood",
    2,
    "easy",
    "Which words in the first sentence do the most to set the mood?",
    [
      [
        "“during,” “whole,” “day,” and “autumn”",
        "These give the time, and they could begin a cheerful story.",
      ],
      [
        "“passing,” “horseback,” and “country”",
        "These tell how he is traveling, and where.",
      ],
      ["“length,” “evening,” and “view”", "These do not carry much feeling."],
      ["“dull,” “dark,” “soundless,” and “dreary”", null],
    ],
    "C",
    "Each of these adjectives takes something away: brightness, light, sound, and hope.",
    "Which words would you omit if you wanted a happy scene?",
    u,
  ),
  question(
    "details",
    2,
    "easy",
    "When does the narrator begin to feel gloomy?",
    [
      ["at his first sight of the building", null],
      ["in the morning, before he sets out on his journey", "He speaks of the evening."],
      ["when he hears a strange noise coming from inside", "The day is “soundless.”"],
      [
        "only after he has talked with the owner of the house",
        "He has not met anyone yet.",
      ],
    ],
    "D",
    "“With the first glimpse of the building, a sense of insufferable gloom pervaded my spirit.” The place acts on him at once.",
    "Consider the words just before “insufferable gloom.”",
    u,
  ),
  question(
    "details",
    2,
    "medium",
    "The windows are “eye-like” and “vacant.” What is the effect of putting these two words together?",
    [
      ["They tell us how many windows the house has.", "No number is given."],
      [
        "They show that somebody inside is watching the narrator and smiling.",
        "The eyes are “vacant,” so nobody is behind them.",
      ],
      ["The house seems like a face with nobody behind it.", null],
      [
        "They make the house seem friendly, as if it had been waiting for him.",
        "“Vacant” does not suggest a welcome.",
      ],
    ],
    "A",
    "“Eye-like” gives the house a face. “Vacant” takes the life out of the face again.",
    "What would a person with vacant eyes look like?",
    u,
  ),
  question(
    "details",
    2,
    "medium",
    "The narrator says that the scene contains only “very simple natural objects”: walls, windows, sedges, and trees. Why does this matter?",
    [
      [
        "It shows that he is bored by the empty country and would much prefer to be living in a city.",
        "He is disturbed rather than bored.",
      ],
      [
        "It proves that he has made the whole journey up in his mind, together with the house and its owner.",
        "The riding, the clouds, and the evening are all reported as real.",
      ],
      [
        "It shows that the owner of the house has very little money left.",
        "Money is not mentioned.",
      ],
      [
        "It makes the fear harder to explain, since nothing in the scene is frightening by itself.",
        null,
      ],
    ],
    "A",
    "A monster would explain his fear. A wall and a few dead trees do not, and so he keeps asking what is wrong.",
    "If you listed the objects for a friend, would she be afraid?",
    u,
  ),
  question(
    "person",
    2,
    "medium",
    "What do we learn about the narrator from the way he responds to the house?",
    [
      [
        "He is a practical man who is interested mostly in what the house is worth.",
        "He never thinks about its value.",
      ],
      ["He tries to reason about his feelings, and reason does not help him.", null],
      [
        "He enjoys being frightened and has come here for this reason.",
        "He finds no pleasure in the feeling.",
      ],
      [
        "He has been to the house many times before and is used to it.",
        "He speaks of a “first glimpse” that unnerves him.",
      ],
    ],
    "C",
    "He stops to ask “What was it?” and is “forced to fall back upon the unsatisfactory conclusion” that he cannot tell.",
    "What does he do when he feels afraid? Does it work?",
    u,
  ),
  question(
    "mood",
    2,
    "medium",
    "Poe’s first sentence is long, and the house appears only at its very end. How does this affect the mood?",
    [
      [
        "It makes the ride seem quick, so that the house comes as a pleasant surprise.",
        "The ride seems slow, and the house is “melancholy.”",
      ],
      [
        "It makes the reader forget that the narrator is on a horse.",
        "This would have no effect on the mood.",
      ],
      [
        "It makes the reader travel through the gloom before the house comes into view.",
        null,
      ],
      [
        "It shows that the narrator does not know the way to the house.",
        "He does not say that he is lost.",
      ],
    ],
    "A",
    "The sentence is a road. By the time we arrive at the house, the clouds, the silence, and the evening have done their work.",
    "What do you pass through before you reach the last three words?",
    u,
  ),
  question(
    "person",
    2,
    "medium",
    "A character keeps her kitchen spotless but has never opened the letters on the table. What does the setting suggest about her?",
    [
      [
        "That she keeps order where she can and avoids something that she cannot control",
        null,
      ],
      [
        "That she has moved into the house within the last few days and does not know anyone yet",
        "Unopened letters do not show this.",
      ],
      [
        "That she cannot read, and is ashamed to tell anyone about it",
        "This is possible, but the kitchen does not point to it.",
      ],
      [
        "That the story will turn out to be about cooking",
        "The kitchen tells us about her rather than about the subject.",
      ],
    ],
    "C",
    "The place a character lives in is a type of evidence. Here, two details pull against each other, and the gap between them is the character.",
    "What do the clean floor and the closed letters have in common?",
  ),
  question(
    "person",
    2,
    "hard",
    "The narrator wonders whether a “different arrangement of the particulars of the scene” would take away its power. What idea about setting does this suggest?",
    [
      [
        "That a story would be the same wherever its author chose to place it",
        "He suggests the opposite.",
      ],
      [
        "That mood comes from how details are put together, and not from any one of them",
        null,
      ],
      [
        "That a house should be repaired before guests are invited",
        "This misses the point.",
      ],
      [
        "That places are frightening only to people who have read too many stories",
        "He does not say this.",
      ],
    ],
    "A",
    "It is also a description of what Poe is doing. He has arranged a few plain things so that they trouble us.",
    "Who really did arrange these particulars?",
    u,
  ),
  question(
    "mood",
    7,
    "hard",
    "Which sentence of commentary explains the mood best?",
    [
      [
        "Poe uses many adjectives in order to set a gloomy mood for the reader.",
        "This names a tool and a label, and goes no further.",
      ],
      [
        "The setting is a house in the autumn, and the weather is dull and dark.",
        "This only reports the setting.",
      ],
      [
        "The mood of the story is scary, which makes the reader want to read on.",
        "This could be said of many stories.",
      ],
      [
        "Because the gloom is “unrelieved” even by the pleasure of a good scare, the house offers the narrator no way to enjoy it.",
        null,
      ],
    ],
    "A",
    "It picks one word, “unrelieved,” and thinks about what is missing. We often like a gloomy scene. This one refuses to be liked.",
    "Which sentence indicates something that you had not noticed?",
    u,
  ),
]);
