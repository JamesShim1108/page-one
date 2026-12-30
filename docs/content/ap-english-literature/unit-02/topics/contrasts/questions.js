import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const road = stimulus(excerpts.frostRoad);
const second = stimulus(excerpts.millaySecond);
const mistress = stimulus(excerpts.sonnet130);
const success = stimulus(excerpts.dickinsonSuccess);

export const bank = build("2.3", [
  question(
    "signals",
    3,
    "easy",
    "Which word is most likely to mark a shift in a poem?",
    [
      ["Yet", null],
      ["The", "This is too common to be a signal."],
      ["And", "This usually adds more of the same."],
      ["Of", "This links two nouns."],
    ],
    "C",
    "“Yet” indicates that what follows goes against what came before.",
    "Identify a word that turns.",
  ),
  question(
    "road",
    3,
    "easy",
    "According to the second and third stanzas, how do the two roads compare?",
    [
      [
        "One is much more worn than the other.",
        "The passing there had worn them “really about the same.”",
      ],
      ["One is beautiful, and the other is ugly.", "The other is “just as fair.”"],
      ["They are nearly alike.", null],
      ["One is a dead end.", "Neither end can be seen."],
    ],
    "A",
    "He calls them “about the same” and says that they “equally lay” in leaves.",
    "Identify words that compare.",
    road,
  ),
  question(
    "signals",
    3,
    "easy",
    "What is juxtaposition?",
    [
      ["A change of tone in the middle of a poem", "This is a shift."],
      ["The repeating of a word", "This is repetition."],
      ["A comparison that uses “like” or “as”", "This is a simile."],
      ["Two unlike things placed side by side", null],
    ],
    "A",
    "Nothing turns. The two things stand next to each other, and we compare them.",
    "The word comes from “next to” and “place.”",
  ),
  question(
    "road",
    3,
    "medium",
    "What changes at the beginning of the last stanza?",
    [
      [
        "The speaker goes back to try the other road.",
        "He doubts that he will ever come back.",
      ],
      ["The speaker leaps ahead to a later telling.", null],
      ["A second speaker begins to answer him.", "There is only one voice."],
      ["The season turns from autumn to spring.", "No season is named here."],
    ],
    "D",
    "“I shall be telling this . . . ages and ages hence” moves from the woods to the far future.",
    "Consider the verb tense.",
    road,
  ),
  question(
    "kinds",
    3,
    "medium",
    "What is contrasted in the two lines?",
    [
      ["What is safe and dull with what is splendid", null],
      [
        "What is rich with what is poor",
        "The word “ugly” concerns looks, and nothing is said of money.",
      ],
      ["What is past with what is future", "Both houses stand now."],
      [
        "What is real with what is only a dream",
        "She invites us to come and see the palace.",
      ],
    ],
    "B",
    "The houses are “safe” and “ugly.” The palace is “shining,” and it is “upon the sand,” where it cannot last.",
    "List the words that go with each building.",
    second,
  ),
  question(
    "signals",
    3,
    "medium",
    "Where is the main shift in this sonnet, and what does it do?",
    [
      [
        "In line 5, where he begins to describe the roses that she wears",
        "He says that he sees “no such roses” in her cheeks.",
      ],
      [
        "In line 9, where he says that he does not like her voice",
        "He says, “I love to hear her speak.”",
      ],
      ["In line 13, where a list of faults turns into praise", null],
      [
        "In line 11, where he compares her to a goddess",
        "He says that she “treads on the ground.”",
      ],
    ],
    "B",
    "“And yet by heaven” turns the poem around. He loves her as she is and does not need to lie.",
    "Find “and yet.”",
    mistress,
  ),
  question(
    "kinds",
    3,
    "medium",
    "Which two people does the poem set against each other?",
    [
      [
        "A soldier who is brave and one who is a coward",
        "Nothing is said about courage.",
      ],
      ["An old soldier and a young one", "Age is not mentioned."],
      [
        "A king and one of his subjects",
        "“Purple” suggests royalty, but both sides are soldiers.",
      ],
      ["Those who have won and one who has lost", null],
    ],
    "C",
    "The winners cannot say what victory is. The dying soldier who has lost it understands it best.",
    "Who “took the flag,” and who is “defeated”?",
    success,
  ),
  question(
    "road",
    3,
    "hard",
    "Which reading of the last three lines takes account of the entire poem?",
    [
      [
        "He is proud, because he chose the hard road when everybody else chose the easy one.",
        "The roads were worn “about the same.”",
      ],
      ["He expects to tell a neater story than the one that he has just told us.", null],
      [
        "He is angry, because somebody gave him bad directions.",
        "Nobody else is in the poem.",
      ],
      [
        "He has learned that choices make no difference and that all roads lead to the same place.",
        "He does not know where the other road leads.",
      ],
    ],
    "A",
    "He will say “less traveled by,” although he has told us that the roads were alike. The contrast shows how memory shapes a life into a story.",
    "Compare “less traveled by” with lines 9 to 12.",
    road,
  ),
  question(
    "kinds",
    3,
    "hard",
    "How does the first part of the sonnet help the couplet to succeed?",
    [
      [
        "It proves that he has never looked at her closely.",
        "The details show that he has.",
      ],
      [
        "It makes her seem unkind, so that his love is more surprising.",
        "Nothing is said about her character.",
      ],
      ["It shows that he will not flatter, so we trust his praise.", null],
      [
        "It shows that other women are lovelier, so he must be mistaken.",
        "He laughs at the comparisons that other poets make.",
      ],
    ],
    "B",
    "Someone who refuses to lie for twelve lines has earned our trust. When he calls his love “rare,” it means something.",
    "Whom are you more likely to believe: someone who always praises, or someone who seldom does?",
    mistress,
  ),
]);
