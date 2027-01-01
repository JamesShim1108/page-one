import { bank as build, question } from "../../../kit.js";

export const bank = build("1.10", [
  question(
    "watch-or-assign",
    2,
    "easy",
    "Which study is an experiment?",
    [
      ["Counting the birds that visit two parks", "Nothing is assigned."],
      ["Randomly giving 40 students one of two study guides", null],
      ["Asking 300 drivers how old their cars are", "This is a survey."],
      [
        "Comparing the grades of students who chose to take music with the grades of others",
        "The students chose for themselves.",
      ],
    ],
    "D",
    "The researcher decides which study guide each student gets.",
    "Identify who makes the choice: the researcher, or the people.",
  ),
  question(
    "words",
    2,
    "easy",
    "Researchers bake 30 loaves of bread at three temperatures and measure how high each loaf rises. What is the response variable?",
    [
      ["The temperature of the oven", "This is the explanatory variable."],
      ["The 30 loaves of bread", "These are the experimental units."],
      ["The three temperatures", "These are the treatments."],
      ["The height of each loaf", null],
    ],
    "A",
    "The response is what is measured after the treatment.",
    "Determine what the researchers wrote down at the end.",
  ),
  question(
    "watch-or-assign",
    2,
    "easy",
    "A small town asks every one of its 412 adults the same question. What is this called?",
    [
      ["A census", null],
      ["An experiment", "No treatments are assigned."],
      ["A random sample", "No one was excluded, so this is not a sample."],
      ["A retrospective study", "This looks back at past data for chosen units."],
    ],
    "C",
    "A census collects data from the entire population.",
    "The word “every” is the clue.",
  ),
  question(
    "confounding",
    2,
    "medium",
    "Students who own a dog have lower stress scores than students who do not. Which is the best explanation of how family income could be a confounding variable?",
    [
      [
        "Family income is difficult to measure, so it was left out.",
        "Being hard to measure does not make a variable confounding.",
      ],
      [
        "Family income may affect stress, but it has nothing at all to do with owning a dog.",
        "It would need to be related to both.",
      ],
      ["Higher income may make owning a dog more likely, and it may lower stress.", null],
      [
        "Dog owners were assigned to families with more income.",
        "Nothing was assigned in this study.",
      ],
    ],
    "B",
    "It gives both links: income to dog ownership, and income to stress.",
    "Check for two links and not only one.",
  ),
  question(
    "scope",
    4,
    "medium",
    "A random sample of 500 adults in a state were asked about gardening and health. Those who gardened reported better health. What can be concluded?",
    [
      [
        "Gardening causes better health for adults in the state.",
        "No one was assigned to garden.",
      ],
      ["Gardening is linked to better reported health among adults in the state.", null],
      [
        "Gardening is linked to better health only for these 500 adults.",
        "The sample was random, so the result applies to the state’s adults.",
      ],
      [
        "Nothing can be concluded, because the study was not an experiment.",
        "An observational study can show a link.",
      ],
    ],
    "A",
    "Random selection allows a claim about the state. Without random assignment, the claim is about a link rather than a cause.",
    "Answer two questions: about whom, and may I say “caused”?",
  ),
  question(
    "scope",
    4,
    "medium",
    "Sixty volunteers were randomly assigned to one of two sleep apps. Those with app A fell asleep faster. What can be concluded?",
    [
      [
        "App A causes all adults to fall asleep faster.",
        "Volunteers are not a random sample of all adults.",
      ],
      [
        "App A is linked to falling asleep faster, but no claim about cause can be made.",
        "The apps were randomly assigned, so a cause can be claimed.",
      ],
      [
        "Nothing can be concluded, because all of the subjects were volunteers.",
        "The comparison between the two groups is still fair.",
      ],
      ["App A likely caused people like these volunteers to fall asleep faster.", null],
    ],
    "A",
    "Random assignment supports a cause. Using volunteers limits the claim to people like them.",
    "Selection and assignment are two different questions.",
  ),
  question(
    "words",
    2,
    "hard",
    "An experiment tests 4 amounts of salt and 3 cooking times. Each combination is used on 5 batches of soup. How many treatments are there?",
    [
      ["12", null],
      ["7", "Each treatment is a combination, so multiply 4 and 3."],
      ["60", "This is the number of batches, which are the experimental units."],
      ["2", "This is the number of factors."],
    ],
    "C",
    "4 × 3 = 12 combinations, with 5 batches for each.",
    "Factors, treatments, and units are three different counts.",
  ),
  question(
    "scope",
    1,
    "hard",
    "Which question names the variables, the comparison, and the population?",
    [
      [
        "Do plants grow better with music?",
        "“Better” is not defined, and no population is named.",
      ],
      [
        "What is the mean height of 30 bean plants?",
        "This has no comparison, and it asks only about the sample.",
      ],
      [
        "For this type of bean plant, is mean height greater with daily music than without it?",
        null,
      ],
      [
        "Why does music make the bean plants in a classroom grow taller than other plants do?",
        "This assumes the answer before any data are collected.",
      ],
    ],
    "A",
    "It names the variables (music and height), the comparison (greater or not), and the population (bean plants of this type).",
    "Check for three parts: what, compared how, and for whom.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "confounding",
    2,
    "medium",
    "On days when more ice cream is sold, more people drown. Which choice explains a confounding variable?",
    [
      [
        "Ice cream itself, which makes swimmers tired",
        "This claims that ice cream is the cause. It is not a third variable.",
      ],
      [
        "The number of lifeguards, which changes how many people drown",
        "This is linked to drowning, but no link to ice cream sales is given.",
      ],
      [
        "Hot weather, which raises ice cream sales and brings more people to the water",
        null,
      ],
      [
        "The price of ice cream, which changes how much is sold",
        "This is linked to sales, but no link to drowning is given.",
      ],
    ],
    "B",
    "A confounding variable is related to both the explanatory variable and the response.",
    "Check for two links, not one.",
    { bookOnly: true },
  ),
]);
