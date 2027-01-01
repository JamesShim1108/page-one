import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const river = stimulus(excerpts.twainRiver);
const buses = stimulus(excerpts.draftBuses);

export const bank = build("4.3", [
  question(
    "same-questions",
    5,
    "easy",
    "What makes a comparison clear and fair?",
    [
      ["It looks at the same categories on both sides.", null],
      [
        "It says more good things about one side.",
        "This can be persuasive, but it is neither clear nor fair.",
      ],
      ["It gives each side the same number of words.", "Length is not what matters."],
      [
        "It uses two things that have nothing in common.",
        "Then there would be little to compare.",
      ],
    ],
    "C",
    "If both subjects answer the same questions, the reader can set the answers side by side.",
    "Think about the questions that are asked rather than about the space that is given.",
  ),
  question(
    "same-questions",
    5,
    "easy",
    "What does the floating log mean to Twain after he becomes a pilot?",
    [
      ["That the sunset will be beautiful", "This belongs to his first view."],
      ["That the river is rising", null],
      [
        "That another boat has been wrecked",
        "It is the slanting mark that warns of wrecks.",
      ],
      ["That he is close to home", "The log tells him nothing about distance."],
    ],
    "C",
    "“That floating log means that the river is rising, small thanks to it.”",
    "Look in the part that begins “This sun means.”",
    river,
  ),
  question(
    "two-plans",
    5,
    "easy",
    "An essay has one paragraph on the cost of trains and planes, one on their speed, and one on the pollution they cause. How is it arranged?",
    [
      ["In a block plan", "Then all of the facts about trains would come first."],
      ["In order of time", "Nothing here happens in time."],
      ["From cause to effect", "The paragraphs compare, and they do not explain causes."],
      ["Point by point", null],
    ],
    "A",
    "Each paragraph takes one category and covers both subjects in it.",
    "Consider what each paragraph is about: a subject, or a category?",
  ),
  question(
    "same-questions",
    5,
    "medium",
    "Why does Twain return to the sun, the log, and the slanting mark in the second half?",
    [
      [
        "To show that the river itself has changed since he was young",
        "The river is the same, and he has changed.",
      ],
      [
        "To correct mistakes that he made in the first half",
        "The first view was not a mistake.",
      ],
      ["To let the reader see the same things with different eyes", null],
      [
        "To prove that he has a good memory for details",
        "His memory is not the subject.",
      ],
    ],
    "A",
    "Because the details remain the same, the only thing that can explain the difference is the person who looks at them.",
    "Determine what remains the same between the halves and what does not.",
    river,
  ),
  question(
    "same-questions",
    6,
    "medium",
    "What is the main weakness of the draft?",
    [
      ["It gives no opinion about the buses.", "The first sentence states one."],
      ["It compares the buses in different categories.", null],
      ["It has too many facts for one short paragraph.", "It has four short facts."],
      ["It uses numbers that no one can check.", "A cost per mile can be checked."],
    ],
    "D",
    "We learn the fuel cost of one bus and the noise of the other, the smoke of one and the charging of the other. No two facts can be set side by side.",
    "Make a table with two columns. Identify the empty boxes.",
    buses,
  ),
  question(
    "same-questions",
    6,
    "medium",
    "Which sentence should replace sentence 3 of the draft?",
    [
      ["An electric bus costs 30 cents a mile to charge.", null],
      [
        "An electric bus is painted green in most towns.",
        "This has no connection with sentence 2.",
      ],
      ["Diesel buses have been used for many years.", "This adds nothing to compare."],
      [
        "Fuel costs are important to every town.",
        "This comments on the category but gives no figure for the electric bus.",
      ],
    ],
    "D",
    "Sentence 2 gives the cost of one type of bus. The reader now needs the cost of the other.",
    "Fill the empty box next to “90 cents a mile.”",
    buses,
  ),
  question(
    "two-plans",
    5,
    "medium",
    "Why does the block plan suit Twain’s purpose?",
    [
      [
        "It lets him leave out the facts that do not fit.",
        "Leaving things out is possible in any plan.",
      ],
      [
        "It makes the passage much easier for a new pilot to use as a guide to the river.",
        "He is not writing a guide.",
      ],
      ["It gives the reader time to enjoy the sunset before it is taken away.", null],
      [
        "It keeps the reader from knowing which view is his own.",
        "Both views are his, at different times.",
      ],
    ],
    "B",
    "If he had moved back and forth, we would never have been under the spell. The loss is felt because the beauty came first and was whole.",
    "Imagine the passage point by point, and ask what would be gone.",
    river,
  ),
  question(
    "so-what",
    5,
    "medium",
    "What does the contrast in the passage help to prove?",
    [
      [
        "That steamboats were a dangerous way to travel",
        "Danger is mentioned, but it is not his point.",
      ],
      [
        "That beginners make better pilots than experts do",
        "A beginner would miss the reef.",
      ],
      [
        "That sunsets were more beautiful in the past",
        "He says that he would not notice one now.",
      ],
      ["That learning a skill can take something away", null],
    ],
    "B",
    "“I had lost something which could never be restored to me.” Everything after that sentence shows what it was.",
    "Find the claim at the beginning that the details are there to support.",
    river,
  ),
  question(
    "so-what",
    6,
    "hard",
    "Which sentence best turns a comparison into an argument?",
    [
      [
        "Paper books and electronic books are alike in some ways and different in others.",
        "This is true of any two things.",
      ],
      [
        "A paper book weighs more than an electronic one, but an electronic one needs to be charged.",
        "These are two facts in different categories, and they lead nowhere.",
      ],
      [
        "Because readers remember more from paper, a school should think twice before it sells its books.",
        null,
      ],
      [
        "Some people prefer paper books, while other people prefer electronic ones.",
        "This reports a difference and takes no position.",
      ],
    ],
    "B",
    "It uses one difference, how much readers remember, to support a claim about what a school should do.",
    "Identify the word that joins the difference to a decision.",
  ),
  question(
    "so-what",
    7,
    "hard",
    "Which sentence about the passage would be the strongest in an essay?",
    [
      [
        "Twain uses comparison and contrast, imagery, and repetition to describe the river.",
        "This is a list of devices.",
      ],
      [
        "Twain describes a sunset, and then he describes what the same signs mean to a pilot.",
        "This is a summary.",
      ],
      [
        "Twain’s descriptions of the river are beautiful, and they make the reader want to visit it.",
        "The second half does not do this, and the sentence ignores it.",
      ],
      [
        "By turning each lovely detail into a warning, Twain makes the pilot’s knowledge feel like a kind of blindness.",
        null,
      ],
    ],
    "B",
    "It names a choice, says exactly how it works, and explains what it makes the reader feel.",
    "Determine which sentence could be the first line of a whole paragraph.",
    river,
  ),
]);
