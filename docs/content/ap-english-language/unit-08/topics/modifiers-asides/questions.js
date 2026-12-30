import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const t = stimulus(excerpts.twainGerman);
const d = stimulus(excerpts.draftFerry);

export const bank = build("8.3", [
  question(
    "place",
    7,
    "easy",
    "Where should a modifier usually be placed in a sentence?",
    [
      [
        "at the very end, no matter what it describes",
        "This often puts it far from what it describes.",
      ],
      ["as close as possible to the word that it describes", null],
      ["before the verb in every sentence", "Not all modifiers belong to the verb."],
      [
        "in a sentence of its own, so that nobody can miss it",
        "This would break the writing into pieces.",
      ],
    ],
    "A",
    "A reader attaches a modifier to the nearest thing that could own it. Put it next to its owner.",
    "If you found a coat on a chair, whose would you think it was?",
  ),
  question(
    "place",
    8,
    "easy",
    "What is the main error in sentence 2 of the draft?",
    [
      ["It is in the wrong order in the paragraph.", "It follows sentence 1 well."],
      ["It uses the word “trusted” about a boat.", "This is an ordinary use."],
      ["It does not tell us the name of the captain.", "We do not need it."],
      ["It says that the captain was covered in rust.", null],
    ],
    "A",
    "“Covered in rust” stands next to “the captain,” so it seems to describe him.",
    "Who or what is rusty?",
    d,
  ),
  question(
    "aside",
    7,
    "easy",
    "What is a parenthetical element?",
    [
      ["Extra information that interrupts a sentence and could be taken out", null],
      ["A mistake in punctuation that has to be corrected", "It is used on purpose."],
      ["A sentence that contains only one clause", "That is a simple sentence."],
      [
        "The most important word in a sentence, without which it makes no sense",
        "It can always be removed.",
      ],
    ],
    "D",
    "It may stand between commas, dashes, or parentheses. The sentence would survive without it, and it may still be the best part.",
    "Take it out. Does the sentence still stand?",
  ),
  question(
    "place",
    8,
    "medium",
    "Which revision of sentence 2 is clearest?",
    [
      [
        "Covered in rust, it was said by the captain that the ferry could no longer be trusted.",
        "Now “it” seems to be covered in rust.",
      ],
      [
        "The captain said, covered in rust, that the ferry could no longer be trusted.",
        "The captain is still the rusty one.",
      ],
      [
        "The captain said that the ferry, which was covered in rust, could no longer be trusted.",
        null,
      ],
      [
        "The captain said that it could no longer be trusted covered in rust.",
        "This suggests that it could be trusted if it were clean.",
      ],
    ],
    "A",
    "The clause now stands right beside the thing it describes.",
    "Put your finger on “rust” and then on the nearest noun.",
    d,
  ),
  question(
    "place",
    8,
    "medium",
    "In sentence 3, the writer means that there is just one bus. Where should “only” go?",
    [
      [
        "“Only the city runs one bus across the bridge.”",
        "This means that nobody else runs one.",
      ],
      [
        "“The only city runs one bus across the bridge.”",
        "This means that there is just one city.",
      ],
      [
        "“The city runs one bus only just across the bridge.”",
        "This changes the meaning of “across.”",
      ],
      ["“The city runs only one bus across the bridge.”", null],
    ],
    "A",
    "“Only” limits the word that comes after it. Move it, and the meaning moves as well.",
    "Which word do you want to limit?",
    d,
  ),
  question(
    "comic",
    7,
    "medium",
    "What does Twain say the reader of a German newspaper has to wait for?",
    [
      [
        "the name of the writer, which is printed at the bottom",
        "He does not mention this.",
      ],
      ["the verb, which tells you at last what the sentence is about", null],
      [
        "the next day’s paper, in which the story is finished",
        "He says that they may never finish it.",
      ],
      [
        "the translation, which is given in very small letters",
        "He does not mention one.",
      ],
    ],
    "A",
    "He puts the arrival of the verb in capital letters, as if a long-lost relative had come up the road.",
    "Consider the words in capital letters.",
    t,
  ),
  question(
    "comic",
    7,
    "medium",
    "Twain’s own sentence about the German sentence is very long and is full of interruptions. Why?",
    [
      [
        "He had been living in Germany and had forgotten how to write in English.",
        "The sentence is under perfect control.",
      ],
      [
        "He wanted to prove that long sentences are always better than short ones.",
        "He is making fun of them.",
      ],
      ["He makes us feel the problem while he describes it.", null],
      [
        "He did not have time to divide it into several shorter sentences.",
        "The length is part of the joke.",
      ],
    ],
    "A",
    "The form acts out the meaning. When the verb arrives in his sentence, we are as relieved as he was.",
    "How did you feel while you were reading it?",
    t,
  ),
  question(
    "aside",
    7,
    "medium",
    "“and after the verb—merely by way of ornament, as far as I can make out—the writer shovels in” several more words. What does the phrase between the dashes add?",
    [
      ["the voice of a puzzled man who is trying to be fair", null],
      [
        "the opinion of a German friend who was helping him to read the newspaper",
        "It is Twain’s own guess.",
      ],
      [
        "a fact that the reader must know in order to understand the rest",
        "The sentence would stand without it.",
      ],
      [
        "a rule of German grammar that explains where the extra words belong",
        "He says that he cannot find a rule.",
      ],
    ],
    "D",
    "“As far as I can make out” is the mumble of someone who has looked for a reason and found none. The joke lives in the interruption.",
    "Read the sentence without it. What have you lost?",
    t,
  ),
  question(
    "aside",
    8,
    "hard",
    "What does the aside in sentence 5, “(it cost a quarter in 1975),” contribute to the paragraph?",
    [
      [
        "It proves that the ferry was on time every day in 1975.",
        "It speaks only of the price.",
      ],
      ["It lets a small fact suggest that the ferry belonged to everyone.", null],
      [
        "It shows that the writer has carefully studied the history of money.",
        "One price does not show this.",
      ],
      [
        "It interrupts the sentence for no reason and should be cut.",
        "It helps the reader see what has been lost.",
      ],
    ],
    "A",
    "The writer does not stop to argue that the ferry was cheap. A quarter, in passing, is enough.",
    "Who could afford a quarter?",
    d,
  ),
  question(
    "comic",
    7,
    "hard",
    "Twain calls the outer parentheses “king-parentheses” and says that the sentence contains “pens within pens.” How do these comparisons serve his purpose?",
    [
      [
        "They show that he respected the kings and the farmers of Germany.",
        "He is speaking of grammar.",
      ],
      [
        "They help the reader to learn the correct names of German punctuation marks.",
        "He has made the names up.",
      ],
      [
        "They show that he was more interested in animals than in language.",
        "The pens are only a picture.",
      ],
      [
        "They turn a grammar book into a kingdom and a farmyard, so that confusion becomes fun.",
        null,
      ],
    ],
    "C",
    "A pen here is a small yard for animals. Each picture is concrete, and each one is a little absurd. The reader can see a sentence that would only have given him a headache.",
    "What can you picture that you could not picture before?",
    t,
  ),
]);
