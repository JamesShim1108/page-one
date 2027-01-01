import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const bird = stimulus(excerpts.muirOuzel);
const d = stimulus(excerpts.draftStorm);

export const bank = build("5.4", [
  question(
    "connotation",
    7,
    "easy",
    "“Thrifty” and “stingy” can describe the same person. How do they differ?",
    [
      [
        "“Thrifty” and “stingy” have opposite dictionary meanings.",
        "Both mean that the person does not spend much.",
      ],
      ["“Thrifty” praises the person, and “stingy” blames.", null],
      ["“Stingy” is a noun, and “thrifty” is a verb.", "Both are adjectives."],
      ["Only “thrifty” may be used in an essay.", "Either may be used."],
    ],
    "A",
    "The facts are the same. The connotation, the feeling that the word carries, is different.",
    "Determine which one you would like to be called.",
  ),
  question(
    "describe",
    7,
    "easy",
    "Which words in the first two sentences show how Muir feels about the bird?",
    [
      ["“bluish gray” and “chocolate”", "These name colors."],
      ["“feet” and “bill”", "These are parts of its body."],
      ["“robin” and “pebble”", "These help us to see its size and shape."],
      ["“joyous” and “lovable”", null],
    ],
    "A",
    "Adjectives can do more than describe. These two indicate that he is fond of the bird before we know what color it is.",
    "Which words could not be checked with a ruler or a camera?",
    bird,
  ),
  question(
    "exact",
    8,
    "easy",
    "Which sentence is the most precise?",
    [
      ["The storm tore the roofs from eleven houses.", null],
      [
        "The storm was very terrible and awful for people.",
        "Strong feeling is not the same as precision.",
      ],
      [
        "A lot of things got really badly damaged by the weather.",
        "“Things” could be anything.",
      ],
      [
        "The storm did a lot of bad things to many homes.",
        "“A lot,” “bad,” and “many” are vague.",
      ],
    ],
    "D",
    "The verb “tore” and the number give the reader something to see.",
    "Which one could an artist draw?",
  ),
  question(
    "describe",
    7,
    "medium",
    "Muir writes that the bird is “clad in a plain waterproof suit.” What does this comparison suggest?",
    [
      [
        "That somebody has caught the bird and dressed it in clothes",
        "This takes the words literally.",
      ],
      ["That the bird is too proud of its looks", "The suit is “plain.”"],
      ["That the bird is a sensible little person, dressed for its work", null],
      ["That Muir dislikes the color gray", "He shows no dislike."],
    ],
    "D",
    "A suit belongs to a human being. “Plain” and “waterproof” make it a working suit, just right for a life in waterfalls.",
    "Determine who wears a suit, and why this one is waterproof.",
    bird,
  ),
  question(
    "connotation",
    7,
    "medium",
    "Which change would most weaken the affection in the passage?",
    [
      ["“canyon” in place of “cañon”", "This is only a spelling."],
      ["“stream” in place of “river”", "This changes the size of the water."],
      [
        "“deep and quiet” in place of “foaming”",
        "This changes the water rather than the bird.",
      ],
      ["“specimen” in place of “little fellow”", null],
    ],
    "C",
    "“Specimen” is a word for a thing in a jar. “Little fellow” is a word for a friend.",
    "Which of Muir’s words names the bird as a person?",
    bird,
  ),
  question(
    "describe",
    7,
    "medium",
    "“Flitting,” “diving,” and “whirling” are all used of the bird. What impression do they give together?",
    [
      [
        "That the bird is afraid and is trying to escape",
        "He calls it “self-contained.”",
      ],
      ["That the bird is always in motion and at home in rough water", null],
      [
        "That the bird has been hurt and is losing its strength",
        "Muir calls it “ever vigorous.”",
      ],
      [
        "That the bird is hard to tell apart from other birds",
        "He says that it is the only one there.",
      ],
    ],
    "A",
    "Each verb is quick and light, and each one takes place in water that would knock another bird down.",
    "Say the three verbs aloud. How fast are they?",
    bird,
  ),
  question(
    "exact",
    8,
    "medium",
    "Which revision of sentence 2 would best help the reader to share the writer’s view of the crew?",
    [
      [
        "The crew did a very good and very important job.",
        "“Good” and “important” show nothing.",
      ],
      [
        "The crew was there and did what it was supposed to do.",
        "This sounds like faint praise.",
      ],
      ["The crew worked by headlamp until four in the morning.", null],
      [
        "The crew consisted of six employees of the electric company.",
        "This is precise but gives no view.",
      ],
    ],
    "A",
    "The detail lets the reader decide that the crew was admirable, and so the reader believes it.",
    "Do not look for the sentence that praises the crew. Identify the one that makes you want to.",
    d,
  ),
  question(
    "exact",
    8,
    "medium",
    "In sentence 4, the writer calls the mayor’s plan “a scheme.” A classmate suggests “a proposal.” What would change?",
    [
      ["The reader would no longer be told to distrust the plan.", null],
      ["The sentence would become harder to read.", "“Proposal” is a common word."],
      [
        "The sentence would no longer be about the mayor.",
        "The subject remains the same.",
      ],
      [
        "Nothing would change, since the two words mean exactly the same thing.",
        "Their connotations differ.",
      ],
    ],
    "C",
    "“Scheme” suggests a trick. If the writer has not yet shown that there is one, “proposal” is fairer.",
    "Determine what each word makes you think about the mayor.",
    d,
  ),
  question(
    "connotation",
    7,
    "hard",
    "Muir ends by saying that the bird is “neither seeking nor shunning your company.” How does this phrase complete the portrait?",
    [
      ["It warns the reader that the bird is dangerous.", "Nothing suggests this."],
      [
        "It gives the bird a calm independence, so that the reader respects it as well as likes it.",
        null,
      ],
      [
        "It shows that Muir has never seen the bird up close.",
        "He describes it in detail.",
      ],
      [
        "It takes back what he said earlier, since a bird that does not seek company cannot be lovable.",
        "It adds to this and does not remove it.",
      ],
    ],
    "A",
    "A pet would seek company, and a wild thing would shun it. This bird does neither. It has its own life, and we are guests.",
    "Compare this phrase with “joyous and lovable.” What does it add that they omit?",
    bird,
  ),
  question(
    "exact",
    8,
    "hard",
    "Which advice about word choice would help the writer of this draft most?",
    [
      [
        "Use the longest word that you know in each sentence.",
        "Long words can hide the meaning.",
      ],
      [
        "Replace every adjective in the draft with a stronger one, such as “horrific.”",
        "This would add noise rather than sense.",
      ],
      [
        "Take out all words that carry any feeling at all.",
        "Feeling is part of an argument.",
      ],
      ["Choose words that show what happened, and check whether each one is fair.", null],
    ],
    "B",
    "The draft is weak in two places: “very bad” shows nothing, and “scheme” judges without evidence.",
    "Consider the two weakest words in the draft. What is wrong with each?",
    d,
  ),
]);
