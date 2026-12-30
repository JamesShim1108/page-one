import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const wake = stimulus(excerpts.frankWake);
const creature = stimulus(excerpts.frankCreature);
const lark = stimulus(excerpts.noraLark);

export const bank = build("3.1", [
  question(
    "first-look",
    1,
    "easy",
    "In the passage, what has the being done before Victor calls him horrible?",
    [
      ["He has tried to speak to Victor.", "He makes no sound except for breathing."],
      ["He has opened an eye, breathed, and moved his limbs.", null],
      [
        "He has knocked over the instruments.",
        "The instruments are only collected by Victor.",
      ],
      [
        "He has followed Victor out of the room and down the stairs.",
        "The passage ends before anyone leaves.",
      ],
    ],
    "D",
    "The first paragraph lists an eye that opens, hard breathing, and moving limbs.",
    "Identify verbs whose subject is the being rather than Victor.",
    wake,
  ),
  question(
    "whose-eyes",
    1,
    "easy",
    "When one character describes another, what should a reader keep in mind?",
    [
      ["The description may reveal the speaker as well as the person described.", null],
      [
        "The description tells you exactly what the author thinks about the character.",
        "Authors often give a speaker opinions that they do not share.",
      ],
      [
        "The description is false unless another character repeats it.",
        "One person can be right, and a group can be wrong.",
      ],
      [
        "The description matters only if it is about how someone looks.",
        "Words about actions and habits matter as much.",
      ],
    ],
    "B",
    "A speaker chooses what to notice and which words to use, and these choices show how he or she sees the world.",
    "Keep the character who speaks apart from the author who wrote the speech.",
  ),
  question(
    "act-or-not",
    1,
    "easy",
    "What does the stage direction about the macaroons show?",
    [
      ["Nora has bought a gift for Helmer.", "She hides the bag from him."],
      [
        "Nora is worried about the price of food.",
        "Nothing is said about what they cost.",
      ],
      [
        "Nora wants Helmer to come in and eat with her.",
        "She puts them out of sight before she calls him.",
      ],
      ["Nora is hiding something small from Helmer.", null],
    ],
    "C",
    "She puts the bag in her pocket and wipes her mouth just before she asks him to come in.",
    "The order matters. She hides the evidence first and calls him second.",
    lark,
  ),
  question(
    "first-look",
    5,
    "medium",
    "What is the effect of putting “lustrous” and “pearly whiteness” beside “watery eyes” and “shrivelled complexion”?",
    [
      [
        "It shows that Victor has grown used to the being.",
        "He is meeting the living being for the first time.",
      ],
      [
        "It proves that the being is more beautiful than Victor.",
        "Victor never compares himself with the being.",
      ],
      ["The lovely parts make the whole seem worse.", null],
      [
        "It hides the being’s face from the reader.",
        "The details bring the face closer.",
      ],
    ],
    "A",
    "Victor says that the fine features “only formed a more horrid contrast” with the rest.",
    "Find the sentence in which Victor explains the contrast himself.",
    wake,
  ),
  question(
    "whose-eyes",
    5,
    "medium",
    "What does the being mean when he says that he “ought to be thy Adam”?",
    [
      [
        "He wants Victor to give him a new name and a place to live.",
        "The point is how he is treated rather than what he is called.",
      ],
      ["He believes that he should have been loved by his maker.", null],
      [
        "He thinks that he is stronger than any man.",
        "He does not mention strength in this passage.",
      ],
      [
        "He plans to start a new race of people.",
        "Nothing in the passage mentions this.",
      ],
    ],
    "A",
    "Adam was cared for by his creator. The being says that he has been driven away “for no misdeed.”",
    "Compare the two halves of the sentence. Adam is what he should be, and “fallen angel” is what he is.",
    creature,
  ),
  question(
    "whose-eyes",
    1,
    "medium",
    "Which of the following statements best describes the conversation in the passage?",
    [
      [
        "Both speakers want the same thing, but they use different words to ask for it.",
        "One asks for kindness, and the other asks for a fight.",
      ],
      [
        "Victor explains his reasons, and the being refuses to listen.",
        "It is Victor who says, “I will not hear you.”",
      ],
      [
        "The being threatens Victor, and Victor tries to calm him.",
        "In this passage the threat of a fight comes from Victor.",
      ],
      [
        "The being claims a bond between them, and Victor denies that there is one.",
        null,
      ],
    ],
    "B",
    "The being speaks of “ties” and calls himself “thy creature.” Victor answers that there can be “no community” between them.",
    "Check who asks to be heard and who refuses.",
    creature,
  ),
  question(
    "act-or-not",
    1,
    "medium",
    "What do Helmer’s names for Nora suggest about how he sees her?",
    [
      ["As someone charming who does not need to be taken seriously", null],
      [
        "As someone whose good advice he depends on every day of his life",
        "He asks her nothing that would need advice.",
      ],
      [
        "As a stranger whom he does not trust in his house",
        "The names are fond, and he says “my.”",
      ],
      ["As a rival who is better than he is with money", "He calls her a “spendthrift.”"],
    ],
    "C",
    "“Little lark,” “little squirrel,” and “little spendthrift” are affectionate, and they make her small.",
    "Notice two repeated words: “my” and “little.”",
    lark,
  ),
  question(
    "whose-eyes",
    7,
    "hard",
    "Which of the following claims about the being is best supported by “I was benevolent and good; misery made me a fiend”?",
    [
      [
        "He denies that he has ever done anything wrong to anyone.",
        "The word “fiend” admits it.",
      ],
      [
        "He believes that evil was in him from the beginning.",
        "He says that he was good at first.",
      ],
      ["He admits what he has become and blames how he was treated.", null],
      [
        "He is proud of having become a fiend.",
        "He asks for a way to be virtuous again.",
      ],
    ],
    "A",
    "The sentence has two halves. The first claims a good beginning, and the second gives a cause for the change.",
    "A claim must fit both halves of the sentence.",
    creature,
  ),
  question(
    "act-or-not",
    7,
    "hard",
    "A student writes, “Nora is a cheerful person.” Which revision makes the strongest use of the opening scene?",
    [
      [
        "Nora is a cheerful person who hums and has bought many things for Christmas.",
        "This adds details without saying what they mean.",
      ],
      [
        "Nora’s cheerfulness is partly a performance, because she hides the truth before she lets Helmer see her.",
        null,
      ],
      [
        "Nora is a dishonest person who lies to her husband about everything that she does all day.",
        "One bag of cookies does not prove “everything.”",
      ],
      [
        "Nora is cheerful because women at that time had few worries and were looked after by their husbands.",
        "This is a claim about history, and the scene does not support it.",
      ],
    ],
    "A",
    "It uses the humming and the hidden macaroons together, and it says what the two add up to.",
    "Determine whether the sentence explains something or only reports it.",
    lark,
  ),
]);
