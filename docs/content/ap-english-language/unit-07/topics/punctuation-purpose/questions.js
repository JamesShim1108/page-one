import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const r = stimulus(excerpts.rooseveltArena);
const d = stimulus(excerpts.draftMarket);

export const bank = build("7.3", [
  question(
    "marks",
    7,
    "easy",
    "Which mark most strongly signals “Here it comes: an explanation, a list, or an example”?",
    [
      [
        "a comma, which usually marks a short pause between parts",
        "A comma does not announce anything.",
      ],
      ["a colon, which makes the reader look forward", null],
      ["a question mark, which asks the reader for an answer", "This ends a question."],
      [
        "a semicolon, which joins two sentences of equal weight",
        "This balances and does not announce.",
      ],
    ],
    "A",
    "A colon is like an open hand. It promises that what follows will fill out what came before.",
    "Which one points?",
  ),
  question(
    "marks",
    7,
    "easy",
    "What do parentheses usually tell a reader about the words inside them?",
    [
      [
        "That these words are the most important ones in the sentence",
        "They do the opposite.",
      ],
      ["That the words were spoken aloud by somebody else", "Quotation marks do this."],
      [
        "That the writer made a mistake and wishes to correct it",
        "They are not used for corrections.",
      ],
      ["That they are extra, as if said in a lower voice", null],
    ],
    "C",
    "A dash raises the voice, and parentheses lower it. Both interrupt.",
    "How would you read the words aloud?",
  ),
  question(
    "build",
    7,
    "easy",
    "Which mark does Roosevelt use to separate the long clauses that begin with “who”?",
    [
      ["the semicolon", null],
      ["the dash", "He does not use one here."],
      ["the colon", "He does not use one in the long sentence."],
      ["parentheses", "There are none here."],
    ],
    "B",
    "Each clause is long, and some have commas inside them. Semicolons keep the large parts clearly apart.",
    "Consider the mark just before each “who.”",
    r,
  ),
  question(
    "build",
    7,
    "medium",
    "What is the effect of putting so many “who” clauses into one sentence, divided by semicolons?",
    [
      [
        "It shows that Roosevelt could not find the end of his thought.",
        "The sentence is carefully built.",
      ],
      [
        "It gives a separate definition of each kind of critic.",
        "The clauses describe the man in the arena.",
      ],
      ["The struggle seems to go on and on, as it does for the man in the arena.", null],
      [
        "It makes the critic seem more important than the man who acts.",
        "The critic gets very little space.",
      ],
    ],
    "A",
    "The reader must keep going, clause after clause, just as the man “comes short again and again.” The form copies the meaning.",
    "How do you feel by the time you reach the end of the sentence?",
    r,
  ),
  question(
    "fix",
    8,
    "medium",
    "Sentence 5 joins two complete sentences with only a comma. Which revision repairs it?",
    [
      [
        "The city wants to close it, and, it says that the street is needed for parking.",
        "The second comma does not belong there.",
      ],
      [
        "The city wants to close it it says that the street is needed for parking.",
        "Now nothing separates the two sentences.",
      ],
      [
        "The city, wants to close it, it says that the street is needed for parking.",
        "This adds a mistake and leaves the first one.",
      ],
      [
        "The city wants to close it; it says that the street is needed for parking.",
        null,
      ],
    ],
    "A",
    "A semicolon can join two complete sentences that belong together. A comma alone cannot.",
    "Find the place where the first full sentence ends.",
    d,
  ),
  question(
    "fix",
    8,
    "medium",
    "Where does sentence 3 need commas?",
    [
      ["after “aunt” and after “there”", "The second comma would cut the clause in two."],
      ["after “aunt” and after “1998”", null],
      [
        "after “who” and after “everybody’s”",
        "These would split words that belong together.",
      ],
      [
        "after “knows,” and nowhere else in the sentence",
        "This would separate the verb from its object.",
      ],
    ],
    "C",
    "“Who has sold dumplings there since 1998” is extra information about one particular aunt. A pair of commas lifts it out.",
    "Which group of words could you take out and still have a sentence?",
    d,
  ),
  question(
    "marks",
    8,
    "medium",
    "The writer wants the dog in sentence 2 to come as a small surprise. Which revision does this best?",
    [
      [
        "There are noodles, knives, paint (and one very old dog).",
        "Parentheses lower the voice and hide the dog.",
      ],
      [
        "There are: noodles, knives, paint, and one very old dog.",
        "The colon is wrong here, and the dog is one of four.",
      ],
      ["There are noodles, knives, paint—and one very old dog.", null],
      [
        "There is one very old dog, and there are noodles, knives, and paint.",
        "The surprise comes first and is wasted.",
      ],
    ],
    "B",
    "A dash makes the reader stop for a moment, and then the dog walks in.",
    "Which mark makes you hold your breath?",
    d,
  ),
  question(
    "build",
    7,
    "medium",
    "“It is not the critic who counts; not the man who points out how the strong man stumbles.” What is the function of the semicolon here?",
    [
      ["It adds a second blow while the first is still in the air.", null],
      [
        "It marks the end of a quotation from someone else.",
        "He is speaking for himself.",
      ],
      [
        "It shows that the two parts disagree with each other.",
        "The second part continues the first.",
      ],
      [
        "It tells the reader that the second part is not important.",
        "It carries the same weight.",
      ],
    ],
    "C",
    "A period would let the critic rest. The semicolon keeps the sentence open, and the second “not” falls at once.",
    "Test this with a period. Which is more forceful?",
    r,
  ),
  question(
    "marks",
    8,
    "hard",
    "Which sentence uses punctuation to suggest that the writer doubts what the company says?",
    [
      [
        "The company says that its new schedule is flexible.",
        "This is a neutral report.",
      ],
      ["The company calls its new schedule “flexible.”", null],
      [
        "The company (which is new) says that its schedule is flexible.",
        "This only adds a fact.",
      ],
      ["The company says that its new schedule is flexible!", "This sounds excited."],
    ],
    "A",
    "Quotation marks around a single word can hold it at a distance, as if with tongs. Use this rarely, because it can sound like a sneer.",
    "Which word expresses doubt?",
  ),
  question(
    "fix",
    8,
    "hard",
    "The writer wants to join sentences 3 and 4 so that the second fact sounds like a dry joke. Which is best?",
    [
      [
        "My aunt knows everybody’s order, she also knows who has not paid.",
        "This is a comma splice.",
      ],
      [
        "Because my aunt knows everybody’s order, she also knows who has not paid.",
        "One does not cause the other.",
      ],
      [
        "My aunt knows everybody’s order and who has not paid and has sold dumplings there since 1998.",
        "The joke is lost in the middle.",
      ],
      ["My aunt knows everybody’s order; she also knows who has not paid.", null],
    ],
    "B",
    "The semicolon sets the two facts side by side with a straight face, and the short second half lands.",
    "In a joke, where should the last word fall?",
    d,
  ),
]);
