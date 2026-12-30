import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const cost = stimulus(excerpts.thoreauCost);
const lake = stimulus(excerpts.thoreauLake);
const chalk = stimulus(excerpts.chestertonChalk);

export const bank = build("4.4", [
  question(
    "redefine",
    5,
    "easy",
    "How does Thoreau define the cost of a thing?",
    [
      [
        "As the money that a seller asks for it",
        "This is the usual meaning, and he replaces it.",
      ],
      ["As the amount of life that you give for it", null],
      ["As the use that you get out of it", "This is closer to its value."],
      [
        "As the amount of work that it took to build it",
        "He counts the buyer’s life rather than the builder’s.",
      ],
    ],
    "A",
    "It is “the amount of what I will call life which is required to be exchanged for it.”",
    "Find the words immediately after “the cost of a thing is.”",
    cost,
  ),
  question(
    "describe",
    5,
    "easy",
    "In the passage, what are the trees along the shore compared to?",
    [
      ["Eyebrows", "Those are the hills and cliffs."],
      ["Mirrors", "The passage does not mention a mirror."],
      ["Fingers", "The comparison is with a face rather than a hand."],
      ["Eyelashes", null],
    ],
    "A",
    "They are “the slender eyelashes which fringe it.”",
    "Two parts of the eye are named. Match each one to its feature.",
    lake,
  ),
  question(
    "use-it",
    6,
    "easy",
    "When is it most useful to define a word in an essay?",
    [
      ["When the argument depends on what the word means", null],
      [
        "When the essay needs a first sentence",
        "A definition from a dictionary is a weak way to begin.",
      ],
      ["When the word is long and hard to spell", "Length is not a reason."],
      [
        "When every reader already agrees on what it means",
        "Then there is nothing to explain.",
      ],
    ],
    "B",
    "If two people mean different things by “fair,” they cannot settle whether a rule is fair.",
    "Determine whether the argument would change if the word meant something else.",
  ),
  question(
    "redefine",
    5,
    "medium",
    "What does the figure of “ten to fifteen years” add to Thoreau’s definition?",
    [
      [
        "It shows how long a well-built house will last.",
        "It concerns paying for the house.",
      ],
      [
        "It proves that most laborers of the time were paid unfairly.",
        "He uses their pay in his arithmetic, and he does not judge it here.",
      ],
      ["It turns an idea about cost into a price that can be felt.", null],
      [
        "It explains why he needed so long to write the book.",
        "The passage concerns houses.",
      ],
    ],
    "D",
    "The definition is general. The arithmetic shows what it means for one laborer: a large part of a lifetime for a house.",
    "First he says what cost is. Determine what he does with it next.",
    cost,
  ),
  question(
    "describe",
    5,
    "medium",
    "What idea does the comparison of the lake to an eye allow Thoreau to express?",
    [
      [
        "That a lake can be dangerous to a swimmer",
        "Nothing in the passage concerns danger.",
      ],
      ["That a person who looks into nature also sees himself", null],
      ["That lakes are all the same shape and size", "Their shape is not his subject."],
      [
        "That people have watched over the lake for many centuries",
        "The lake is the one that looks back.",
      ],
    ],
    "A",
    "Someone who looks into earth’s eye “measures the depth of his own nature.”",
    "Identify the words about the beholder, the person who is looking.",
    lake,
  ),
  question(
    "redefine",
    5,
    "medium",
    "Chesterton says that white “is not a mere absence of colour; it is a shining and affirmative thing.” What method does he use here?",
    [
      [
        "Cause and effect, to show why the chalk in the hills is white",
        "He does not explain where the color comes from.",
      ],
      ["Narration, to tell how he lost his chalk", "The story comes later."],
      ["Definition, by saying what white is not and then what it is", null],
      [
        "Comparison, to show that white is better than red",
        "He says that white is as fierce as red, and he does not rank them.",
      ],
    ],
    "D",
    "He takes away the usual idea, that white is nothing, and puts a new one in its place.",
    "Consider the shape of the sentence: “It is not … ; it is …”",
    chalk,
  ),
  question(
    "redefine",
    5,
    "medium",
    "Why does Chesterton move from the color white to virtue and mercy?",
    [
      ["He uses the color to argue that goodness is something positive.", null],
      ["He wants to change the subject from art to law.", "Law is not mentioned."],
      [
        "He has decided that drawing is a waste of a good day and wants to stop.",
        "He enjoys it to the end.",
      ],
      [
        "He believes that good people should wear white.",
        "He does not speak of clothes in this passage.",
      ],
    ],
    "D",
    "White is not an absence, and in the same way virtue “is not the absence of vices.” The color prepares the reader for the larger claim.",
    "Set the sentence about white beside the sentence about virtue. They have the same shape.",
    chalk,
  ),
  question(
    "use-it",
    6,
    "medium",
    "A student argues that video games are a sport. Which sentence would best begin the key paragraph?",
    [
      [
        "The dictionary says that a sport is “an athletic activity.”",
        "This works against the claim, and it settles nothing.",
      ],
      [
        "Video games are played by millions of people of all ages.",
        "Being popular does not make something a sport.",
      ],
      [
        "Some people think that video games are a sport, and other people do not agree with them at all.",
        "This takes no side.",
      ],
      [
        "If a sport is a contest of skill that takes years to master, then the word has room for games.",
        null,
      ],
    ],
    "A",
    "It offers a definition and shows at once what follows from it.",
    "Identify a sentence that both defines the word and uses the definition.",
  ),
  question(
    "redefine",
    5,
    "hard",
    "A critic says, “Thoreau’s arithmetic is correct, but his argument fails.” What would the critic most likely reject?",
    [
      [
        "The average price of a house in the neighborhood",
        "This is part of the arithmetic.",
      ],
      [
        "The wage of one dollar a day for a laborer",
        "This is part of the arithmetic as well.",
      ],
      [
        "The number of years that it takes a laborer to save the money",
        "This follows from the price and the wage.",
      ],
      ["The idea that time spent working is life given away", null],
    ],
    "C",
    "The argument stands on the definition. Someone who finds meaning in work would say that those years were lived rather than spent.",
    "Three of the choices are numbers. The definition is not.",
    cost,
  ),
  question(
    "describe",
    7,
    "hard",
    "What is the effect of ending the passage with “It is a piece of chalk”?",
    [
      [
        "It shows that he has lost interest in the hills.",
        "He is in “a trance of pleasure.”",
      ],
      ["It uses the plainest words for the thing that he admires most.", null],
      [
        "It admits that his drawings were a failure.",
        "The rock “gave the effect” that he wanted.",
      ],
      [
        "It tells the reader where to buy the best chalk.",
        "He says that shop chalk marks better, and this is not his point.",
      ],
    ],
    "C",
    "The sentence before builds up through “peninsula,” “tradition,” and “civilisation.” Then come six short words, and the small thing turns out to be the largest.",
    "Compare the length of the last sentence with the one before it.",
    chalk,
  ),
]);
