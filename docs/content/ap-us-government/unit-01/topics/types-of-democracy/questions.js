import { bank as build, question, stimulus, table } from "../../../kit.js";

const contact = stimulus(
  table(
    "How 1,000 adults took part in politics in one year (data made up for practice)",
    ["Activity", "Percent"],
    [
      ["Voted in a national election", "61"],
      ["Joined or gave money to an interest group", "22"],
      ["Contacted an official", "18"],
      ["Went to a public meeting", "9"],
    ],
  ),
);

export const bank = build("1.2", [
  question(
    "three-models",
    1,
    "easy",
    "Which model of democracy stresses competition among organized groups?",
    [
      ["Participatory", "This model stresses individuals who take part directly."],
      ["Pluralist", null],
      ["Elite", "This model stresses a small number of people."],
      ["Direct", "In a direct democracy, the people vote on laws themselves."],
    ],
    "A",
    "Pluralist means many groups, and no single one always wins.",
    "Individuals point to participatory. Groups point to pluralist.",
  ),
  question(
    "three-models",
    1,
    "easy",
    "Residents of a town gather to debate and vote on the budget themselves. Which model does this illustrate?",
    [
      ["Elite", "Many people decide here, not a few."],
      ["Pluralist", "No organized groups are mentioned."],
      ["Participatory", null],
      [
        "Federalist",
        "This is a side in the ratification debate rather than a model of democracy.",
      ],
    ],
    "B",
    "Many individuals take part directly in the decision.",
    "Determine who decides. Here, it is the residents themselves.",
  ),
  question(
    "in-the-constitution",
    1,
    "easy",
    "Which part of the Constitution fits the elite model best?",
    [
      [
        "The election of members of the House by voters",
        "This leans toward participatory democracy.",
      ],
      [
        "The right to petition the government",
        "This makes room for individuals and groups.",
      ],
      ["The right to assemble peaceably", "This protects participation."],
      ["The appointment of federal judges for life", null],
    ],
    "B",
    "Voters do not choose federal judges, so participation is limited.",
    "Identify the feature that puts distance between voters and a decision.",
  ),
  question(
    "in-the-constitution",
    1,
    "medium",
    "The Seventeenth Amendment let voters, instead of state legislatures, choose senators. How did it change the balance among the models?",
    [
      ["It moved the Senate toward participatory democracy.", null],
      [
        "It moved the Senate toward elite democracy.",
        "It widened participation instead of limiting it.",
      ],
      [
        "It replaced pluralist democracy with direct democracy.",
        "Voters choose senators, and senators still make the laws.",
      ],
      [
        "It had no effect on how much people take part.",
        "Voters gained a choice that they did not have before.",
      ],
    ],
    "B",
    "More people now have a direct say in who becomes a senator.",
    "Compare the number of people who choose before and after.",
  ),
  question(
    "the-debate",
    4,
    "medium",
    "Which of the following statements best describes the difference between Federalist No. 10 and Brutus No. 1?",
    [
      [
        "Madison wanted a monarchy, and Brutus wanted a republic.",
        "Both writers wanted a republic.",
      ],
      [
        "Madison favored a group of small republics, and Brutus favored a single large one.",
        "This reverses the two.",
      ],
      ["Madison favored a large republic, and Brutus wanted government close by.", null],
      [
        "Madison opposed representation, and Brutus supported lifetime terms.",
        "Madison relied on representation, and Brutus distrusted distant officials.",
      ],
    ],
    "B",
    "Madison thought that size and representation would protect liberty. Brutus thought that size would endanger it.",
    "Tie each writer to a size: Madison to large, and Brutus to small.",
  ),
  question(
    "three-models",
    3,
    "medium",
    "Which of the following conclusions about pluralist democracy does the table best support?",
    [
      [
        "Most of the adults were members of an interest group.",
        "The table shows 22 percent.",
      ],
      ["More of the adults worked through groups than went to public meetings.", null],
      [
        "Interest groups decided the result of the election.",
        "The table shows how many took part rather than what effect they had.",
      ],
      [
        "Adults who voted in the national election did not join any interest groups.",
        "One person can be counted in several rows.",
      ],
    ],
    "C",
    "22 percent joined or gave to a group, and 9 percent went to a public meeting.",
    "Say only what the numbers show. Taking part is not the same as deciding.",
    contact,
  ),
  question(
    "three-models",
    1,
    "hard",
    "Teachers, taxpayers, and textbook companies all lobby the legislature, and the final bill is a compromise that gives each group some of what it wanted. A critic says, “In fact, the companies had the most money and gained the most.” Which models do the event and the critic describe?",
    [
      [
        "The event is elite, and the critic describes participatory democracy.",
        "The critic says that a few had the most power.",
      ],
      [
        "The event is participatory, and the critic describes pluralist democracy.",
        "The event concerns groups that compete.",
      ],
      [
        "Both the event and the critic describe direct democracy.",
        "The legislature made the decision.",
      ],
      ["The event is pluralist, and the critic describes elite democracy.", null],
    ],
    "B",
    "Groups that compete and compromise fit the pluralist model. A few with resources who win fit the elite model.",
    "The same event can be explained by two models. Read each claim on its own.",
  ),
  question(
    "the-debate",
    5,
    "hard",
    "Which evidence would best support the claim that the framers wanted to limit direct participation?",
    [
      ["The Constitution first had state legislatures choose senators.", null],
      [
        "The Constitution had voters choose members of the House.",
        "This is participation, so it works against the claim.",
      ],
      [
        "The First Amendment protects the right to assemble.",
        "This protects participation, and it was added later.",
      ],
      [
        "Brutus No. 1 warned that Congress would grow too strong.",
        "Brutus opposed the Constitution, so this does not show what the framers wanted.",
      ],
    ],
    "D",
    "Having legislatures choose senators put a step between the voters and the Senate.",
    "The evidence must come from the framers’ own plan and show a limit.",
  ),
]);
