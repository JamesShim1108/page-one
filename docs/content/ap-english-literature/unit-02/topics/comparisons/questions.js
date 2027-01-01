import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const fig = stimulus(excerpts.millayFirst);
const death = stimulus(excerpts.dickinsonDeath);
const mistress = stimulus(excerpts.sonnet130);
const sonnet = stimulus(excerpts.sonnet73);

export const bank = build("2.5", [
  question(
    "two-parts",
    6,
    "easy",
    "Which of the following is a simile?",
    [
      [
        "The moon was a bright coin in a dark pocket.",
        "This is a metaphor. There is no “like” or “as.”",
      ],
      ["The moon rose over the empty road.", "This is a plain statement."],
      ["The moon rose like a slow balloon.", null],
      ["The moon looked down and sighed.", "This gives the moon a human action."],
    ],
    "A",
    "It uses “like” to compare the moon to a balloon.",
    "Identify the comparing word.",
  ),
  question(
    "two-parts",
    6,
    "easy",
    "In “My candle burns at both ends,” what is the main subject of the metaphor?",
    [
      ["The speaker’s life", null],
      ["The candle", "This is the comparison subject."],
      ["The night", "This is part of the picture rather than the thing described."],
      [
        "The foes and friends of the speaker",
        "They are addressed rather than described.",
      ],
    ],
    "B",
    "The candle stands for her life or her energy, which she is using up twice as fast.",
    "What is the poem really about?",
    fig,
  ),
  question(
    "two-parts",
    6,
    "easy",
    "A poem says that a man’s anger was “a dog on a short chain.” Which quality is most likely carried over?",
    [
      ["Loyalty to a master", "The chain points to something else."],
      ["Danger, barely held", null],
      ["A good sense of smell", "This is unrelated to anger."],
      ["Being old and tired", "Nothing suggests it."],
    ],
    "A",
    "The short chain is the detail that matters. Without it, something would happen.",
    "Which word limits the picture?",
  ),
  question(
    "extended",
    6,
    "medium",
    "Death is presented as a gentleman with a carriage. What does this carry over to the idea of dying?",
    [
      ["Speed, danger, and excitement", "“He knew no haste.”"],
      ["Cruelty and pain", "He is kind and civil."],
      ["Noise and confusion", "The ride is quiet and orderly."],
      ["Calm and lack of choice", null],
    ],
    "B",
    "He is polite, and he stops for her although she “could not stop” for him. She does not have to drive, and she cannot get down.",
    "Who decided that she would go for a ride?",
    death,
  ),
  question(
    "function",
    6,
    "medium",
    "Many poems of Shakespeare’s time said that a woman’s eyes were like the sun and her lips like coral. What does this poem do with such comparisons?",
    [
      [
        "It uses them to praise her even more highly.",
        "It says that they do not fit her.",
      ],
      ["It denies them, to make fun of false praise.", null],
      ["It explains where they came from.", "It gives no history."],
      ["It gives them to another woman.", "No other woman is described."],
    ],
    "A",
    "“Nothing like the sun” starts a list of refusals. The last line names the target: “false compare.”",
    "How many of the usual comparisons does he accept?",
    mistress,
  ),
  question(
    "function",
    6,
    "medium",
    "In lines 3 and 4, the bare branches become “Bare ruin’d choirs, where late the sweet birds sang.” What does this metaphor add?",
    [
      [
        "It shows that the speaker is a singer in a church.",
        "The speaker describes himself through the tree.",
      ],
      [
        "It tells us that the tree grows beside a church.",
        "This takes the comparison literally.",
      ],
      ["It adds a sense of holy music that is now silent.", null],
      [
        "It makes the branches seem strong enough to last for centuries.",
        "They “shake against the cold,” and the choirs are ruined.",
      ],
    ],
    "D",
    "A choir is where people sang. The branches once held birds. Both are empty, and we feel the loss of the song.",
    "What used to happen in each place?",
    sonnet,
  ),
  question(
    "function",
    6,
    "medium",
    "Which of the following statements best explains how the candle metaphor works in the poem?",
    [
      ["It makes a short life seem bright and chosen, and so not entirely sad.", null],
      [
        "It is a metaphor, because the poet does not use “like” or “as.”",
        "This names it and stops.",
      ],
      [
        "It shows that the speaker is careless with fire and may burn her house.",
        "This takes the picture literally.",
      ],
      [
        "It shows that candles gave better light than lamps did at that time.",
        "The poem is not about lighting.",
      ],
    ],
    "B",
    "She lit both ends herself and calls the light “lovely.” The picture holds the cost and the beauty together.",
    "Which statement says what we come to understand?",
    fig,
  ),
  question(
    "extended",
    6,
    "hard",
    "In the first line, the speaker says that she “could not stop for Death.” How does this prepare us for the rest of the metaphor?",
    [
      [
        "It shows that she has been waiting for Death and is glad that he came.",
        "She was too busy to stop for him.",
      ],
      [
        "It shows that she once escaped from Death and will do it again.",
        "She gets into the carriage.",
      ],
      [
        "It shows that she does not know who the driver is until the end.",
        "She names him in the first line.",
      ],
      [
        "It makes his stopping sound like a favor, but it is one that she cannot refuse.",
        null,
      ],
    ],
    "C",
    "She was busy with “my labor, and my leisure too.” He “kindly” stops, and she puts it all away. The manners cover the force.",
    "She could not stop. Did she have a choice when he did?",
    death,
  ),
  question(
    "extended",
    6,
    "hard",
    "In lines 9 to 12, the speaker is a fire that is “consum’d with that which it was nourish’d by.” What idea does this metaphor carry?",
    [
      [
        "Love has made him ill, and he would have been healthier without it.",
        "He is describing age. Love enters in the couplet.",
      ],
      ["What has kept him alive is also what uses him up.", null],
      [
        "He has been betrayed by a person who used to take care of him.",
        "Nobody else acts in these lines.",
      ],
      [
        "He could be young again, if someone would add more wood to the fire.",
        "The fire lies on its “death-bed.”",
      ],
    ],
    "A",
    "Wood feeds a fire and turns into the ashes that choke it. A life is spent by being lived.",
    "What does a fire eat, and what is left?",
    sonnet,
  ),
]);
