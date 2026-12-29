import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "How can 1,000 people speak for more than 260 million adults? Only if they are chosen in the right way.",
  minutes: 9,
  learningGoals: ["4.5.A Describe the elements of a scientific poll."],
  bigIdea:
    "A good poll depends on who is asked and how they are asked. It depends much less on how many people live in the country.",
  context:
    "Expect a table or graph of poll results on the exam, with a note about the sample and the margin of error. Read the note first.",
  sections: [
    section(
      "four-polls",
      "Four kinds of polls.",
      [
        "Public opinion is what people think about leaders and issues. A scientific poll measures it by asking a small group and drawing a conclusion about a large one.",
        table(
          "Which poll, and when?",
          ["Poll", "When", "What it tells"],
          [
            ["Opinion poll", "At any time", "What the public thinks about an issue"],
            [
              "Benchmark poll",
              "As a campaign begins",
              "Where a candidate stands now, for comparison later",
            ],
            ["Tracking poll", "Again and again", "How support changes over time"],
            [
              "Exit poll",
              "On Election Day, as voters leave",
              "Who voted for whom, and why",
            ],
          ],
        ),
        sort(
          "Name the poll",
          "Use the timing as your clue.",
          ["Opinion", "Benchmark", "Tracking", "Exit"],
          [
            [
              "A senator who may run for governor asks how many people know her name.",
              1,
              "It comes at the start and sets a point for comparison.",
            ],
            [
              "A news group stands outside a polling place and asks people how they voted.",
              3,
              "These people have just voted.",
            ],
            [
              "A campaign asks 300 people the same question each night in October.",
              2,
              "Repeating the question shows change.",
            ],
            [
              "A university asks adults what they think about a new dam.",
              0,
              "It is about an issue and not about a campaign.",
            ],
          ],
        ),
      ],
      "Benchmark at the start, tracking along the way, exit at the end.",
    ),
    section(
      "sampling",
      "Who gets asked?",
      [
        "The population is everyone whom you want to know about. The sample is the group that you ask. In a random sample, every person in the population has an equal chance to be chosen.",
        table(
          "Good samples and bad ones",
          ["Sample", "Trouble"],
          [
            [
              "1,000 adults chosen at random from the whole country",
              "None. This is a scientific sample.",
            ],
            [
              "50,000 people who clicked a poll on a website",
              "They chose themselves. People with strong views click more.",
            ],
            [
              "2,000 people at a gun show, or at a climate march",
              "They are there because of what they already think.",
            ],
            [
              "Adults who answer a home phone at noon",
              "Most people at work or with only a cell phone are left out.",
            ],
          ],
        ),
        [
          "Bigger does not fix biased",
          "A small random sample beats a huge sample of volunteers. If the way of choosing is unfair, more people only repeat the same mistake.",
        ],
        "Pollsters often use a stratified sample. They split the population into groups, such as regions, and choose at random within each one. They may also weight the results. If young people are 20% of adults but only 10% of the sample, each young person’s answer counts double.",
      ],
      "Random beats large.",
    ),
    section(
      "margin",
      "Margin of error.",
      [
        "A sample will almost never match the whole population exactly. The margin of error tells how far off it is likely to be by chance. For about 1,000 people, it is about 3 points.",
        [
          "Do the arithmetic",
          "A poll finds that Rivera has 48% and Cole has 45%, with a margin of error of 3 points. Rivera’s true support is probably between 45% and 51%, and Cole’s is probably between 42% and 48%. The ranges overlap, so no one can say who is ahead.",
        ],
        table(
          "Sample size and margin of error (about)",
          ["Random sample", "Margin of error"],
          [
            ["100", "10 points"],
            ["400", "5 points"],
            ["1,000", "3 points"],
            ["2,500", "2 points"],
          ],
        ),
        "A larger random sample gives a smaller margin, but the gain slows down. To cut the margin in half, you need four times as many people. The margin covers chance only. It does not cover bad questions or a bad sample.",
      ],
      "Add and subtract the margin. If the ranges overlap, call it too close to say.",
    ),
    section(
      "wording",
      "How the question is asked.",
      [
        table(
          "Loaded and neutral",
          ["Loaded", "Neutral"],
          [
            [
              "Do you support the wasteful plan to raise taxes on hard-working families?",
              "Do you support or oppose the plan to raise the state income tax by 1%?",
            ],
            [
              "Do you agree that we must protect our children by banning this app?",
              "Should the state ban this app, or should it not?",
            ],
          ],
        ),
        "Order matters too. If a poll asks about crime first and the mayor second, the mayor’s rating may fall. A good report gives the exact question, the dates, the sample, the margin of error, and the name of whoever paid.",
      ],
      "Neutral words, fair order, and an open report.",
    ),
  ],
  terms: {
    "Scientific poll":
      "A poll with a random sample, neutral questions, and a stated margin of error.",
    "Random sample":
      "A sample in which every person in the population has an equal chance to be chosen.",
    "Margin of error":
      "How far a poll’s result is likely to be from the truth by chance.",
    "Benchmark poll": "A poll taken as a campaign begins, for comparison later.",
    "Tracking poll": "A poll repeated over time to show change.",
    "Exit poll": "A poll of voters as they leave the polling place.",
    Weighting:
      "Counting some answers more than others so that the sample matches the population.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Fix this poll",
      body: "A radio host asks, “Should we stop the mayor’s reckless bike lane scheme? Call in now!” Of 6,000 callers, 91% say yes. The host says, “The city has spoken.”",
      transferQuestion: "Name two problems, and say how to fix each one.",
      feedback:
        "First, the callers chose themselves, and only the host’s listeners heard the question. Use a random sample of the city’s adults. Second, “reckless” and “scheme” push people toward yes. Ask, “Do you support or oppose the plan for new bike lanes?” The large number of callers fixes neither problem.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
