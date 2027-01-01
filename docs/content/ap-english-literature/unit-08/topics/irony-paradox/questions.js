import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const a = stimulus(excerpts.mckayAmerica);
const f = stimulus(excerpts.fireIce);

export const bank = build("8.2", [
  question(
    "names",
    3,
    "easy",
    "What is a paradox?",
    [
      ["two things that are exactly alike", "A paradox is made of things that clash."],
      ["a statement that seems to contradict itself and may still be true", null],
      [
        "a mistake in reasoning that a careful reader ought to correct at once",
        "A paradox may be quite reasonable.",
      ],
      ["a joke that is made at someone else’s expense", "This is ridicule."],
    ],
    "A",
    "“I have never been so lonely as I was in that crowd.” It sounds impossible, and most people have felt it.",
    "Can both halves be true at once?",
  ),
  question(
    "names",
    3,
    "easy",
    "Which phrase from “America” is a paradox?",
    [
      ["“tides into my blood”", "This is a comparison."],
      ["“the days ahead”", "This is a plain phrase."],
      ["“Time’s unerring hand”", "This is personification."],
      ["“this cultured hell”", null],
    ],
    "A",
    "Hell is the last place where we expect culture. The two words do not belong together, and he puts them side by side because he has found both in the same country.",
    "Which phrase has two words that pull against each other?",
    a,
  ),
  question(
    "small",
    3,
    "easy",
    "What does the speaker of “Fire and Ice” compare fire and ice with?",
    [
      ["desire and hate", null],
      ["summer and winter", "He does not speak of the seasons."],
      ["the sun and the moon", "Neither one is mentioned."],
      ["love and marriage", "He does not mention marriage."],
    ],
    "B",
    "“From what I’ve tasted of desire / I hold with those who favor fire.” Later he says that he knows “enough of hate” to speak for ice.",
    "What has he “tasted”? What does he “know enough of”?",
    f,
  ),
  question(
    "both",
    3,
    "medium",
    "In the first three lines, America is like something that feeds the speaker and like something that attacks him. What does putting these images together do?",
    [
      [
        "It shows that he has mixed up two different countries.",
        "He is speaking of one.",
      ],
      [
        "It shows that he has changed his mind by the third line.",
        "Both are true from the start.",
      ],
      [
        "It makes the mother and the tiger into one animal, and he is living on what she gives him.",
        null,
      ],
      [
        "It proves that he does not mean what he says about love.",
        "The love is as real as the hurt.",
      ],
    ],
    "D",
    "“She feeds me bread of bitterness, / And sinks into my throat her tiger’s tooth.” Food and wound come to the same mouth.",
    "Who feeds him? Who bites him?",
    a,
  ),
  question(
    "both",
    3,
    "medium",
    "“Her vigor flows like tides into my blood, / Giving me strength erect against her hate.” What is ironic about this?",
    [
      [
        "He is afraid of the sea, and so he cannot swim in the tides.",
        "The tides are a comparison.",
      ],
      ["He has asked the country for help and has not received it.", "He does not ask."],
      [
        "He is not really strong, although he says that he is.",
        "Nothing in the poem contradicts his strength.",
      ],
      ["The country that hates him also gives him the strength to stand up to it.", null],
    ],
    "A",
    "She arms her own opponent. This is why he can call himself “a rebel” and still stand “within her walls.”",
    "Where does his strength come from?",
    a,
  ),
  question(
    "both",
    3,
    "medium",
    "The speaker stands “as a rebel fronts a king in state,” but “with not a shred / Of terror, malice, not a word of jeer.” How does this contradict what we expect of a rebel?",
    [
      [
        "We expect a rebel to be a king himself, and he is not.",
        "This is not what the word suggests.",
      ],
      ["We expect a rebel to be full of hatred or mockery, and he has neither.", null],
      ["We expect a rebel to be afraid of a king, and he is.", "He has no “terror.”"],
      [
        "We expect a rebel to run away from the king whom he hates, and he has already gone.",
        "He stands “within her walls.”",
      ],
    ],
    "A",
    "He faces her calmly. There is something almost courteous in it, and it is more unsettling than shouting.",
    "What feelings does he say that he does not have?",
    a,
  ),
  question(
    "small",
    3,
    "medium",
    "“Is also great / And would suffice.” These are the last words of a poem about the end of the world. What is the effect of the word “suffice”?",
    [
      [
        "It shows that the speaker does not know what the word means.",
        "He uses it exactly.",
      ],
      [
        "It shows that the world will probably not come to an end after all, by fire or by ice.",
        "He is sure that it would end.",
      ],
      ["It is a small, polite word for a very large thing, and so it chills us.", null],
      [
        "It makes the poem sound like a passage from a book of science.",
        "“Suffice” is not a scientific word.",
      ],
    ],
    "A",
    "“Suffice” is what we might say about a sandwich. The calm tone is the ice.",
    "When would you usually say that something “would suffice”?",
    f,
  ),
  question(
    "small",
    3,
    "medium",
    "On the coldest day of the year, a character looks at the frozen pipes and says, “Lovely weather.” What type of irony is this?",
    [
      ["verbal irony, because the words say the opposite of what is meant", null],
      [
        "no irony at all, because there are some people who really like the cold",
        "The frozen pipes indicate how to take it.",
      ],
      [
        "a paradox, because it cannot be cold and lovely at once",
        "It can, but this is not what the speaker means.",
      ],
      [
        "situational irony, because the pipes were expected to freeze",
        "Then nothing would go against our expectations.",
      ],
    ],
    "D",
    "In verbal irony, the speaker says one thing and means another. In situational irony, it is events that go against what we expect.",
    "Does the gap lie in the words or in the events?",
  ),
  question(
    "both",
    3,
    "hard",
    "The poem ends with the country’s “might and granite wonders” sinking “like priceless treasures” in the sand. What makes this ending complex?",
    [
      [
        "He is glad to see it, because the country has treated him badly and deserves to fall.",
        "“Priceless” is not a word of revenge.",
      ],
      [
        "He foresees the fall of what hurts him, and he grieves for it as something precious.",
        null,
      ],
      [
        "He has forgotten the love that he spoke of at the beginning.",
        "He calls the wonders “treasures.”",
      ],
      [
        "He is sure that he himself will be the one who will destroy the country.",
        "It is “Time’s unerring hand” that does it.",
      ],
    ],
    "C",
    "He does not threaten and he does not gloat. He sees the end of the thing he loves, which is also the thing that bites him.",
    "Would an enemy call these things “priceless”?",
    a,
  ),
  question(
    "both",
    7,
    "hard",
    "Which thesis has the most room for the contradictions in “America”?",
    [
      [
        "McKay loves America, although it has some problems that he would like to see fixed.",
        "This makes both the love and the hurt too small.",
      ],
      [
        "McKay hates America, and he uses irony when he says that he loves it.",
        "The poem does not support this.",
      ],
      [
        "McKay uses paradox, similes, and personification to describe America.",
        "This is a list of devices.",
      ],
      [
        "McKay’s love for America is not in spite of the struggle with her but in it: she is the only opponent large enough to test him.",
        null,
      ],
    ],
    "B",
    "It explains how the love and the hate need each other, and points to the word “tests.”",
    "Which one uses both halves of the poem’s fourth line?",
    a,
  ),
]);
