import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const mask = stimulus(excerpts.dunbarMask);
const death = stimulus(excerpts.dickinsonDeath);
const storm = stimulus(excerpts.frostStorm);

export const bank = build("2.4", [
  question(
    "repetition",
    5,
    "easy",
    "Which phrase has alliteration?",
    [
      ["“torn and bleeding hearts”", "The first sounds are all different."],
      ["“the dark and distant drum”", null],
      ["“our tears and sighs”", "The first sounds are different."],
      ["“a yellow wood”", "The first sounds are different."],
    ],
    "A",
    "“Dark,” “distant,” and “drum” begin with the same sound.",
    "Say each phrase aloud, and listen to the beginnings of the words.",
  ),
  question(
    "reference",
    5,
    "easy",
    "In line 2, “It hides our cheeks and shades our eyes,” what does “it” point to?",
    [
      ["The debt", "This comes later, in line 3."],
      ["Human guile", "This comes later, in line 3."],
      ["The world", "This comes in the second stanza."],
      ["The mask", null],
    ],
    "A",
    "The mask was named in line 1, and it covers the face.",
    "What covers cheeks and eyes?",
    mask,
  ),
  question(
    "repetition",
    5,
    "easy",
    "What is a refrain?",
    [
      ["A line that returns in a poem", null],
      ["A line that is shorter than the others", "Length does not matter here."],
      [
        "The first line of a poem",
        "A refrain may begin a poem, but it has to come back.",
      ],
      ["A line that has no rhyme", "Rhyme does not matter here."],
    ],
    "C",
    "“We wear the mask” is one.",
    "Songs often have one.",
  ),
  question(
    "repetition",
    5,
    "medium",
    "The last line repeats the end of the second stanza but adds an exclamation point. What is the best explanation of the effect?",
    [
      [
        "The speaker is now glad to wear the mask.",
        "The lines before it speak of “tortured souls.”",
      ],
      ["The speaker has decided to take off the mask.", "The line says the reverse."],
      ["The words now carry the pain of the lines before.", null],
      ["The poet has made a mistake in copying the line.", "Look for a purpose."],
    ],
    "D",
    "After the cries to Christ and the “long” mile, the statement sounds like a cry of its own.",
    "What have we heard since the line came last?",
    mask,
  ),
  question(
    "mask",
    5,
    "medium",
    "In line 3, wearing the mask is called a “debt.” What does this word suggest?",
    [
      [
        "The wearers have borrowed the mask from a friend.",
        "The word is not used so literally.",
      ],
      ["The wearers feel forced to pay it.", null],
      ["The wearers will be paid for smiling.", "They are the ones who pay."],
      ["The wearers enjoy fooling the world.", "Their hearts are “torn and bleeding.”"],
    ],
    "A",
    "A debt is something that you must pay, whether you want to or not.",
    "Who owes a debt, and can that person refuse?",
    mask,
  ),
  question(
    "repetition",
    5,
    "medium",
    "In the third stanza, the words “We passed” come three times. What is the effect?",
    [
      [
        "They show that the carriage is lost and going in circles.",
        "It passes new things each time.",
      ],
      [
        "They show that the speaker is impatient.",
        "The ride is slow, and she has “put away” her work.",
      ],
      [
        "They show that the children are following the carriage.",
        "The children stay at school.",
      ],
      ["They make the ride feel steady and unstoppable.", null],
    ],
    "B",
    "The even rhythm is like the turning of wheels. School, grain, and the setting sun go by like the stages of a life.",
    "What are the three things that she passes, in order?",
    death,
  ),
  question(
    "reference",
    5,
    "medium",
    "In lines 7 and 8, “It costs no inward struggle not to go, / Ah, no!” Where does the speaker NOT want to go?",
    [
      ["Outside, into the storm", null],
      [
        "To the lowest room of the house",
        "He mentions the window there, and the danger is outside.",
      ],
      [
        "To sleep",
        "Two of the family are asleep, but the wind has just called him to “come out.”",
      ],
      ["To the town, to get help", "No town is mentioned."],
    ],
    "C",
    "The wind has called, “Come out! Come out!” He says that it is easy to refuse.",
    "What has the beast just said?",
    storm,
  ),
  question(
    "mask",
    5,
    "hard",
    "“But let the world dream otherwise” (line 14). What does “dream” add that “think” would not?",
    [
      [
        "It suggests that the world is kind and hopeful.",
        "The world is told nothing and does not seem to ask.",
      ],
      ["It suggests that the speaker is asleep.", "It is the world that dreams."],
      ["It suggests that the world is not awake to the truth.", null],
      ["It suggests that the world will soon learn the truth.", "The mask stays on."],
    ],
    "A",
    "A dreamer is at ease and mistaken. The word quietly blames those who do not look closely.",
    "What is a dreamer not doing?",
    mask,
  ),
  question(
    "mask",
    5,
    "hard",
    "The house in the fourth stanza is “a swelling of the ground,” and its roof is “scarcely visible.” Which statement best explains these words?",
    [
      ["The house has been ruined by a storm.", "Nothing suggests a storm."],
      ["The speaker’s eyes have grown weak with age.", "Her sight is not mentioned."],
      ["The house is far away, so it looks small.", "They have “paused before” it."],
      ["The house is really a grave.", null],
    ],
    "B",
    "She calls it a house, calmly, as if she were visiting. The details of earth and a low roof tell us what it is.",
    "Who is driving the carriage?",
    death,
  ),
]);
