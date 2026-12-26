import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const a = stimulus(excerpts.arabyEnd);

export const bank = build("7.1", [
  question(
    "what",
    1,
    "easy",
    "What is an epiphany?",
    [
      [
        "a surprising event that comes from outside the character",
        "An epiphany happens inside a character.",
      ],
      ["a moment when a character suddenly sees something in a new way", null],
      [
        "a speech in which a character explains the meaning of the story",
        "An epiphany may not be put into words at all.",
      ],
      [
        "the last sentence of a short story, whatever it may say",
        "It often comes near the end, but this does not define it.",
      ],
    ],
    "A",
    "The word comes from Greek and means a showing or an appearing. Something that was there all along is suddenly seen.",
    "Think of the moment when you understood a joke a day late.",
  ),
  question(
    "what",
    1,
    "easy",
    "What does the narrator do when the young lady asks whether he wants to buy something?",
    [
      ["He buys a small vase and puts it in his pocket.", "He buys nothing."],
      ["He asks her how much the flowered tea-sets cost.", "He does not ask."],
      ["He tells her that he has come to meet a friend.", "He gives no reason."],
      ["He says no and pretends to go on looking.", null],
    ],
    "A",
    "He says, “No, thank you,” and lingers “to make my interest in her wares seem the more real.”",
    "What does he do after he has refused?",
    a,
  ),
  question(
    "lead",
    1,
    "easy",
    "What is happening to the building as the passage goes on?",
    [
      ["The lights are being put out.", null],
      ["The stalls are being painted.", "Nothing of the kind is mentioned."],
      ["More and more people are coming in.", "It is nearly empty."],
      ["It is beginning to rain through the roof.", "The passage does not say so."],
    ],
    "D",
    "A voice calls that “the light was out,” and the upper part of the hall is “completely dark.” The boy is left looking up into it.",
    "What does the voice from the gallery say?",
    a,
  ),
  question(
    "lead",
    1,
    "medium",
    "The young lady’s voice “was not encouraging; she seemed to have spoken to me out of a sense of duty.” How does this detail prepare for the ending?",
    [
      [
        "It shows that she has recognized the boy and is angry with him.",
        "She does not know him.",
      ],
      [
        "It shows that the bazaar will be open again on the next day, when he can return.",
        "This has nothing to do with it.",
      ],
      ["It lets a small coldness begin to break the picture he had in his mind.", null],
      [
        "It proves that the boy has come to the wrong bazaar.",
        "He is in the right place.",
      ],
    ],
    "A",
    "He has thought of this place as something out of the East, full of wonder. It turns out to be a shop at closing time, with a bored girl in it.",
    "What had he hoped that this place would be like?",
    a,
  ),
  question(
    "lead",
    1,
    "medium",
    "Why does Joyce let us overhear the young lady’s conversation with the two men?",
    [
      [
        "So that we will know who told the lie",
        "We never find out, and it does not matter.",
      ],
      ["So that we will admire her for being so clever", "The conversation is empty."],
      ["So that the boy will have someone to talk to", "He is not part of it."],
      [
        "So that we hear how ordinary the talk is in the place that he had dreamed about",
        null,
      ],
    ],
    "C",
    "“O, I never said such a thing!” “O, but you did!” It is the sound of nothing much. He has crossed the city in the dark for this.",
    "Is anything important being said?",
    a,
  ),
  question(
    "shift",
    1,
    "medium",
    "“I saw myself as a creature driven and derided by vanity.” What has the narrator suddenly understood?",
    [
      [
        "that the girl whom he likes has been laughing at him with her friends",
        "Nobody here has laughed at him.",
      ],
      ["that his great adventure was mostly made of his own vanity", null],
      [
        "that he ought to have come earlier in the evening",
        "He may think so, but this is not what he sees.",
      ],
      [
        "that he has been robbed of the money that he brought with him",
        "He still has it in his pocket.",
      ],
    ],
    "A",
    "He had thought of himself as a hero on a quest. In the dark, he sees a boy with eightpence who has been fooling himself.",
    "What does the word “vanity” mean, and whose is it?",
    a,
  ),
  question(
    "shift",
    1,
    "medium",
    "The last sentence begins, “Gazing up into the darkness I saw myself.” What is unusual about this?",
    [
      [
        "People cannot gaze upward when they are inside a building.",
        "Of course they can.",
      ],
      [
        "The narrator has been blind since he was a child.",
        "Nothing in the passage says this.",
      ],
      ["He sees most clearly just when there is nothing to see.", null],
      [
        "The narrator is looking into a mirror that hangs from the ceiling.",
        "There is no mirror.",
      ],
    ],
    "A",
    "When the lights and the pretty things have gone, there is nothing left to look at but himself.",
    "What usually happens to our sight in the dark?",
    a,
  ),
  question(
    "shift",
    1,
    "medium",
    "A story ends with a woman who realizes that she has never liked the house she has cleaned for thirty years. She then goes back to cleaning. Is this an epiphany?",
    [
      ["Yes, because she has seen something new, whether or not she acts on it.", null],
      [
        "No, because she has not told anyone what she has realized.",
        "An epiphany may be silent.",
      ],
      [
        "No, because an epiphany always makes a character leave home or change her work.",
        "It may lead to action or not.",
      ],
      [
        "Yes, because every ending of a story is an epiphany.",
        "Many stories end without one.",
      ],
    ],
    "B",
    "The seeing is the event. That she goes back to work afterward may be the saddest part of the story.",
    "What has changed, if nothing that we can see has changed?",
  ),
  question(
    "shift",
    1,
    "hard",
    "The words “anguish,” “derided,” and “vanity” are strong words for a boy who has failed to buy a present. What is the best explanation?",
    [
      [
        "The author has chosen them badly, since the event is too small for them.",
        "This does not give the passage a chance.",
      ],
      [
        "They show both how much it hurt and that he has not quite lost his taste for drama.",
        null,
      ],
      [
        "They prove that something else, which he does not tell us, happened at the bazaar.",
        "Nothing points to a hidden event.",
      ],
      [
        "They show that the narrator is still a child when he tells the story.",
        "The language is that of an older person.",
      ],
    ],
    "A",
    "Even in the moment when he sees through himself, he makes a rather grand picture of it. An epiphany can be true and still not be the whole truth.",
    "Does he sound like a hero even now?",
    a,
  ),
  question(
    "what",
    7,
    "hard",
    "Which sentence would make the best use of the ending in an essay?",
    [
      [
        "At the end of the story, the narrator has an epiphany, which is a sudden realization.",
        "This only applies a label.",
      ],
      [
        "At the end of the story, the narrator does not buy anything, and so he is very sad.",
        "This tells what happens.",
      ],
      [
        "The ending of the story is powerful, because the reader can feel the narrator’s emotions.",
        "This could be said of a great many endings.",
      ],
      [
        "The boy came to the bazaar to find something for someone else, and the one thing he brings home is a picture of himself.",
        null,
      ],
    ],
    "C",
    "It joins the beginning of the quest with its end, and it says what has been exchanged.",
    "Which one says what he lost and what he found?",
    a,
  ),
]);
