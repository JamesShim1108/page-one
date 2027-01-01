import { bank as build, question, stimulus, table } from "../../../kit.js";

const race = stimulus(
  table(
    "Race for governor: random samples of 1,000 likely voters, margin of error 3 points (made up for practice)",
    ["Month", "Ortiz", "Hale", "Not sure"],
    [
      ["June", "41%", "49%", "10%"],
      ["August", "44%", "47%", "9%"],
      ["October", "48%", "46%", "6%"],
    ],
  ),
);

export const bank = build("4.5", [
  question(
    "four-polls",
    1,
    "easy",
    "A candidate is about to enter a race. Which type of poll would she conduct first to determine her initial level of support?",
    [
      ["An exit poll", "This is taken after people vote."],
      ["A tracking poll", "This follows change once a campaign is under way."],
      ["A benchmark poll", null],
      ["A poll of her own volunteers", "They support her already."],
    ],
    "B",
    "Later polls can be compared with this first one.",
    "A benchmark is a point to measure from.",
  ),
  question(
    "sampling",
    1,
    "easy",
    "What makes a sample random?",
    [
      ["Everyone in the population has an equal chance to be chosen.", null],
      [
        "The people in it have no strong opinions on the issue.",
        "A random sample may include people with any view.",
      ],
      ["The people in it choose to take part.", "This makes a sample of volunteers."],
      [
        "It includes at least 10% of the population.",
        "National polls work with a very small share.",
      ],
    ],
    "C",
    "Random choice keeps the pollster and the public from tilting the sample.",
    "The word is about how people are chosen.",
  ),
  question(
    "margin",
    3,
    "medium",
    "What can be concluded from the October poll?",
    [
      [
        "Ortiz will win the election by 2 points.",
        "A poll measures one moment, and the lead is within the margin.",
      ],
      [
        "Hale has lost the support of most of his voters since June.",
        "He fell by only 3 points.",
      ],
      [
        "The poll is useless, because 6% are not sure.",
        "Some people are always undecided.",
      ],
      ["The race is too close to say who is ahead.", null],
    ],
    "A",
    "Ortiz may have from 45% to 51%, and Hale may have from 43% to 49%. The ranges overlap.",
    "Add and subtract 3 for each candidate.",
    race,
  ),
  question(
    "four-polls",
    3,
    "medium",
    "Taken together, the three polls in the table are best described as",
    [
      [
        "exit polls, because they come before an election.",
        "Exit polls are taken as people leave after voting.",
      ],
      ["tracking polls, because they show how support changes.", null],
      [
        "benchmark polls, because each one stands alone.",
        "A benchmark is the first poll in a campaign.",
      ],
      ["straw polls, because anyone could choose to answer.", "The samples are random."],
    ],
    "C",
    "The same question is asked again over time.",
    "Notice that there are three dates and one question.",
    race,
  ),
  question(
    "sampling",
    1,
    "medium",
    "A website asks visitors whether taxes are too high, and 80,000 people answer. A pollster asks 1,000 adults chosen at random. Why is the second result more reliable?",
    [
      [
        "People tell the truth to a pollster and lie to a website.",
        "Nothing in the case shows this.",
      ],
      ["A sample of 80,000 is too large to count correctly.", "Size is not the problem."],
      ["The visitors chose themselves, so they may not be like the public.", null],
      [
        "Websites are not allowed to ask questions about taxes or about other issues.",
        "They are.",
      ],
    ],
    "B",
    "A large sample cannot fix a biased way of choosing people.",
    "Determine how each person came to be in the sample.",
  ),
  question(
    "wording",
    1,
    "medium",
    "Which question would a scientific poll most likely use?",
    [
      [
        "Do you agree that the city’s unfair parking fees must end?",
        "“Unfair” and “must” lead people to agree.",
      ],
      [
        "Why do you think that the new parking fees are a failure?",
        "It assumes that they are.",
      ],
      [
        "Like most of your neighbors, do you oppose the parking fees?",
        "It presses people to join the majority.",
      ],
      ["Do you support or oppose the city’s new parking fees?", null],
    ],
    "A",
    "It offers both sides and uses no loaded words.",
    "Cover the topic and ask whether you can tell what the pollster wants.",
  ),
  question(
    "margin",
    3,
    "hard",
    "A pollster has a random sample of 1,000 people. What is the most likely result of adding 1,500 more people chosen in the same way?",
    [
      ["A smaller margin of error", null],
      ["A margin of error of zero", "Only asking everyone would remove it."],
      [
        "A larger margin of error, because more people can be wrong",
        "More data reduce chance error.",
      ],
      [
        "Fairer wording in each of the questions",
        "Sample size does not change the questions.",
      ],
    ],
    "B",
    "It falls from about 3 points to about 2.",
    "Larger random samples are more precise, but never perfect.",
  ),
  question(
    "sampling",
    1,
    "hard",
    "In a state, 30% of adults are under 35. In a random sample, only 15% are, since fewer young people answered. What should the pollster do?",
    [
      [
        "Report the results with no change, because the sample was random",
        "Uneven response has made it unlike the state.",
      ],
      ["Remove all the answers from people under 35", "This makes the problem worse."],
      ["Weight the answers of people under 35 so that they count more", null],
      [
        "Ask the older people how the young people would have answered the question",
        "This would only collect speculation.",
      ],
    ],
    "A",
    "Weighting makes the sample match the population. Here each young person’s answer would count about twice.",
    "Compare 15% with 30%, and ask how to offset the difference.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "wording",
    1,
    "medium",
    "A poll asks five questions about rising crime and then asks people to rate the mayor. What is the main problem?",
    [
      [
        "The mayor’s name should not appear in a poll.",
        "Polls often ask about officials by name.",
      ],
      [
        "Questions about crime always have loaded words.",
        "A question about crime can be neutral. The order is the problem here.",
      ],
      ["The order of the questions may lower the mayor’s rating.", null],
      [
        "The sample is too small to give a result.",
        "Nothing is said about the size of the sample.",
      ],
    ],
    "D",
    "Earlier questions put crime in people’s minds, which can change how they answer the next one.",
    "Look at what people were thinking about just before the question.",
    { bookOnly: true },
  ),
]);
