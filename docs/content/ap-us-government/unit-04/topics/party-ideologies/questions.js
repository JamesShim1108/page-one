import { bank as build, question, stimulus, table } from "../../../kit.js";

const views = stimulus(
  table(
    "Percent who say that the national government should do more (made up for practice)",
    ["Issue", "Liberals", "Conservatives", "Libertarians"],
    [
      ["Health insurance", "81%", "29%", "11%"],
      ["Border security", "38%", "84%", "24%"],
      ["Rules for businesses", "72%", "26%", "7%"],
    ],
  ),
);

export const bank = build("4.7", [
  question(
    "ideologies",
    1,
    "easy",
    "Which position is most typical of a libertarian?",
    [
      [
        "The government should tax wealth more and offer free child care.",
        "This is more typical of a liberal.",
      ],
      ["The government should leave both markets and private lives alone.", null],
      [
        "The government should support traditional values by law.",
        "This is more typical of a conservative.",
      ],
      [
        "The government should own the largest companies.",
        "This is a socialist position.",
      ],
    ],
    "C",
    "Libertarians want very little government of any kind.",
    "Identify less government on both scales.",
  ),
  question(
    "platforms",
    1,
    "easy",
    "What is a party platform?",
    [
      [
        "The stage on which a candidate gives a speech",
        "This is the everyday meaning of the word.",
      ],
      ["A list of the donors to a party’s campaigns", "These are reported elsewhere."],
      [
        "A law that sets out the rules for party elections",
        "Parties write platforms, and legislatures write laws.",
      ],
      ["A party’s official statement of its positions", null],
    ],
    "A",
    "Voters can read it to learn what a party says that it will do.",
    "Consider the ideas that a party stands on.",
  ),
  question(
    "ideologies",
    3,
    "medium",
    "Which of the following statements is supported by the table?",
    [
      [
        "Conservatives want the government to do less about every issue.",
        "84% want it to do more on border security.",
      ],
      [
        "Liberals want the government to do more about every issue.",
        "Only 38% say so about border security.",
      ],
      ["Which group wants more action depends on the issue.", null],
      [
        "Libertarians and conservatives have the same view of border security.",
        "The figures are 24% and 84%.",
      ],
    ],
    "A",
    "Liberals lead on two issues, and conservatives lead on one.",
    "Check each claim against all three rows.",
    views,
  ),
  question(
    "ideologies",
    3,
    "medium",
    "Which belief best explains the libertarian column?",
    [
      ["Government power should be small in nearly every area.", null],
      [
        "Security matters more than freedom does.",
        "Few of them want more action on the border.",
      ],
      [
        "States should regulate business in place of the nation.",
        "Libertarians want little regulation at either level.",
      ],
      [
        "People have a right to equal results.",
        "This would call for more government action.",
      ],
    ],
    "C",
    "All three figures are low.",
    "Find the belief that fits all three rows.",
    views,
  ),
  question(
    "platforms",
    1,
    "medium",
    "Which plank would most likely appear in a recent Republican platform?",
    [
      [
        "“We will expand national health insurance to every person.”",
        "Democrats are more likely to support this.",
      ],
      [
        "“We will give new powers to unions in every state.”",
        "This is closer to a Democratic platform.",
      ],
      ["“We will cut regulations that hold back business.”", null],
      [
        "“We will raise taxes on the highest incomes to pay for new programs.”",
        "This is closer to a Democratic platform.",
      ],
    ],
    "D",
    "Republican platforms generally match conservative positions, which favor less regulation.",
    "Three of the planks ask the national government to do more.",
  ),
  question(
    "platforms",
    1,
    "medium",
    "Why should a student write that Democratic platforms “generally” match liberal positions?",
    [
      [
        "Because the Democratic Party has no official positions",
        "It publishes a platform.",
      ],
      ["Because party members do not all agree, and parties change over time", null],
      [
        "Because liberals always vote for the Republican Party",
        "Most vote for Democrats.",
      ],
      ["Because ideology has no link with party", "There is a strong link."],
    ],
    "D",
    "A party is a broad group. Its members share many views and not all of them.",
    "“Generally” means most of the time, not never.",
  ),
  question(
    "debates",
    1,
    "hard",
    "A senator argues, “Washington should not write one rule for every farm. Let each state decide, and let farmers compete.” Which belief is behind this argument?",
    [
      [
        "A liberal belief that national rules protect people equally",
        "She opposes national rules.",
      ],
      [
        "A libertarian belief that no government should make any rule",
        "She would allow states to decide.",
      ],
      [
        "A liberal belief that the government should set farm prices",
        "She wants farmers to compete.",
      ],
      ["A conservative belief in state control and free markets", null],
    ],
    "B",
    "She prefers states to the national government and competition to regulation.",
    "The senator still accepts rules, as long as states make them.",
  ),
  question(
    "debates",
    5,
    "hard",
    "Which sentence best explains how ideology shapes a debate about student loans?",
    [
      [
        "Liberals often see debt as a barrier to a fair chance, so they favor forgiveness, while conservatives often see it as a personal choice, so they do not.",
        null,
      ],
      [
        "Many students in both parties have loans, and the total amount of debt has grown for years.",
        "This gives facts and says nothing of beliefs.",
      ],
      [
        "Liberals favor forgiving loans, and conservatives oppose it.",
        "This states the positions and does not explain them.",
      ],
      [
        "Conservatives do not care whether students can pay for college, and liberals do not care what it costs the public, so they can never agree.",
        "This insults both sides and explains neither.",
      ],
    ],
    "C",
    "It gives each position and the belief that leads to it.",
    "“Explain” needs a “because.”",
  ),
]);
