import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const james = stimulus(excerpts.jamesArt);
const hat = stimulus(excerpts.chestertonHat);

export const bank = build("2.3", [
  question(
    "find-it",
    3,
    "easy",
    "What is the thesis of an argument?",
    [
      ["The first sentence of the text", "It may come first, but it does not have to."],
      ["The most surprising piece of evidence", "Evidence supports a thesis."],
      ["The main claim that the rest supports", null],
      [
        "The question that the writer asks",
        "A question may lead to a thesis, but it is not one.",
      ],
    ],
    "A",
    "Every other claim and piece of evidence is there to defend it.",
    "Identify its function, not its position.",
  ),
  question(
    "write-it",
    4,
    "easy",
    "Which would earn the thesis point on an essay about whether zoos should exist?",
    [
      ["Zoos should exist only if they protect species that are in danger.", null],
      ["Zoos can be found in nearly every large city.", "This is a fact."],
      [
        "In this essay, I will write about zoos, animals, and the people who visit them.",
        "This announces a topic.",
      ],
      ["People have strong feelings about zoos.", "This takes no position."],
    ],
    "D",
    "It takes a clear position with a condition, and someone could argue against it.",
    "Ask if a sensible person could say no.",
  ),
  question(
    "find-it",
    3,
    "easy",
    "What is an implied thesis?",
    [
      ["A thesis that comes at the end of a text", "It is still stated, only later."],
      ["A thesis that the writer does not state directly", null],
      ["A thesis that is supported by no evidence", "This would be a weak argument."],
      [
        "A thesis that has been copied from the essay prompt",
        "This is a mistake in an essay.",
      ],
    ],
    "A",
    "The reader must put the main claim into words.",
    "“Imply” means to suggest without saying.",
  ),
  question(
    "find-it",
    3,
    "medium",
    "Which sentence best states James’s thesis in the passage?",
    [
      [
        "Logic and ethics are less useful to a working teacher than psychology is.",
        "He uses them as examples of the same limit.",
      ],
      [
        "Teachers do not need to know anything about the mind.",
        "He does not go this far.",
      ],
      [
        "Good teachers are born with a talent that cannot be learned.",
        "He speaks of an “inventive mind” but does not say this.",
      ],
      ["Psychology cannot give teachers ready-made methods for the classroom.", null],
    ],
    "B",
    "The first sentence calls it a “very great mistake” to expect this, and the rest explains why.",
    "Test each choice: do all of the other sentences support it?",
    james,
  ),
  question(
    "find-it",
    5,
    "medium",
    "How is the passage organized?",
    [
      ["It tells a story and then draws a lesson from it.", "There is no story."],
      ["It states a claim, gives a reason, and adds examples.", null],
      [
        "It presents two opposite views and then refuses to choose.",
        "He takes a firm position.",
      ],
      ["It asks a question and then answers it.", "No question is asked."],
    ],
    "A",
    "The claim comes first, then “psychology is a science, and teaching is an art,” and then logic and ethics.",
    "Label each sentence with its function.",
    james,
  ),
  question(
    "find-it",
    3,
    "medium",
    "Which is the main claim of the passage?",
    [
      [
        "Running after a hat is good exercise.",
        "He mentions running only to answer an objection.",
      ],
      ["People should take better care of their hats.", "He gives no such advice."],
      [
        "Eating is one of the most comic things that people do each day.",
        "This is a passing example.",
      ],
      ["Whether something annoys us depends on how we look at it.", null],
    ],
    "C",
    "The hat is a test of the idea that “everything depends upon the emotional point of view.”",
    "Separate the example from the point that it proves.",
    hat,
  ),
  question(
    "preview",
    3,
    "medium",
    "“Though it is costly, a night school would help the town, since it would train workers and bring empty buildings back to life.” What structure does this thesis preview?",
    [
      ["A concession about cost, and then two benefits", null],
      [
        "Two costs, and then one benefit",
        "There is one cost and there are two benefits.",
      ],
      ["The history of night schools, and then their future", "No history is mentioned."],
      [
        "A comparison of day schools with night schools",
        "Day schools are not mentioned.",
      ],
    ],
    "B",
    "“Though it is costly” admits a point, and the two reasons follow “since.”",
    "Count the parts in the order in which they appear.",
  ),
  question(
    "write-it",
    4,
    "medium",
    "A student’s thesis is “Social media has both advantages and disadvantages.” Which revision improves it the most?",
    [
      [
        "Social media has many advantages and also a great many disadvantages.",
        "This is longer and still takes no position.",
      ],
      [
        "Social media, such as sites and apps, has advantages and disadvantages.",
        "This adds a definition and no position.",
      ],
      ["Social media connects us to people far away at the cost of those nearby.", null],
      [
        "Social media is something that has been used by billions of people.",
        "This is a fact.",
      ],
    ],
    "A",
    "It says what the advantage and the disadvantage are, and how one leads to the other.",
    "Identify a claim that someone could dispute.",
  ),
  question(
    "preview",
    6,
    "hard",
    "A thesis says that school gardens improve diets and teach patience. The essay’s paragraphs are about diets, patience, and the price of seeds. What is the best advice?",
    [
      [
        "Remove the thesis, since the paragraphs can stand alone.",
        "The exam requires a clear thesis.",
      ],
      ["Fit the price of seeds into the argument, or cut that paragraph.", null],
      [
        "Move the paragraph about seeds to the beginning.",
        "It would still be off the map.",
      ],
      [
        "Add several more paragraphs about water, tools, and other costs.",
        "This would take the essay farther from the thesis.",
      ],
    ],
    "C",
    "The thesis is a promise about what is to come. The paragraph must serve it, or the thesis must change.",
    "Compare the parts of the thesis with the parts of the essay.",
  ),
  question(
    "write-it",
    4,
    "hard",
    "Prompt: “Analyze the rhetorical choices James makes to convince teachers that psychology has limits.” Which thesis is best?",
    [
      [
        "James uses examples, contrast, and diction to convince his audience.",
        "This lists tools and does not address how they work.",
      ],
      [
        "James makes rhetorical choices to convince teachers that psychology has limits.",
        "This repeats the prompt.",
      ],
      [
        "James is right that psychology cannot tell a teacher what to do in class.",
        "This agrees with him and does not analyze his choices.",
      ],
      [
        "By comparing psychology to logic, James lowers teachers’ hopes without insulting them.",
        null,
      ],
    ],
    "A",
    "It names a choice and says what the choice does for this audience.",
    "Identify a choice, an audience, and an effect.",
    james,
  ),
]);
