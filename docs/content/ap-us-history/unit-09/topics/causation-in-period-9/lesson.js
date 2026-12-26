// Original Page One lesson for CED Topic 9.7.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("9.7", {
  summary:
    "“What caused this?” is the hardest easy question in history. Learn to sort causes, rank them, and say why.",
  minutes: 7,
  goals: [
    "Build a causation chain.",
    "Weigh causes against each other.",
    "Write a causation thesis for Period 9.",
  ],
  bigIdea:
    "Events have several causes. A good argument separates long-term causes from short-term ones, shows how they worked together, and says which mattered most.",
  context:
    "Causation is the most common reasoning process on the exam. The same steps work for any period.",
  sections: [
    section(
      "chains",
      "Long-term and short-term",
      ["PCE", "WXT"],
      [
        table(
          "Why did Reagan win in 1980?",
          ["Kind of cause", "Example"],
          [
            [
              "Long-term",
              "The conservative movement that had grown since 1964, and the rise of the Sun Belt",
            ],
            ["Medium-term", "Vietnam, Watergate, and the loss of trust"],
            ["Short-term", "Inflation above 10 percent, and the hostage crisis"],
          ],
        ),
        sort(
          "How far back?",
          "The event is the end of the Cold War, 1989 to 1991. Sort its causes.",
          ["Long-term", "Short-term"],
          [
            [
              "The Soviet economy falls behind for twenty years.",
              0,
              "It could not pay for both weapons and food.",
            ],
            [
              "An East German official says by mistake that the border is open at once.",
              1,
              "Crowds went to the wall that night, in November 1989.",
            ],
            [
              "People in eastern Europe resent Soviet control from 1945 on.",
              0,
              "They had risen up in 1953, 1956, and 1968.",
            ],
            [
              "Hungary opens its border with Austria in the summer of 1989.",
              1,
              "Thousands of East Germans left that way.",
            ],
          ],
        ),
      ],
      "Long-term causes explain why, and short-term causes explain when.",
    ),
    section(
      "weighing",
      "Which cause mattered most?",
      ["WOR", "WXT"],
      [
        "Try a test. Take one cause away, and ask whether the event would still have happened. If Gorbachev had sent in tanks, would the wall have opened in 1989? Probably not. This suggests that his choice mattered a great deal.",
        [
          "Do not mix up order and cause",
          "One thing may come before another without causing it. Factory jobs were falling before NAFTA, so the agreement cannot be the only reason for their loss. Look for evidence of a link, and not just for a date.",
        ],
      ],
      "Test each cause by taking it away.",
    ),
    section(
      "thesis",
      "The causation thesis",
      ["PCE", "WOR"],
      [
        order(
          "Build it",
          "Put the steps in a useful order.",
          [
            "List every cause that you can think of.",
            "Group them, such as economic, political, and military.",
            "Choose the one that matters most, and say why.",
            "Write a sentence that names it and one other cause.",
            "Give each paragraph one cause, with evidence and a link to the result.",
          ],
          "If a paragraph never says “this led to” or “because of this,” it is probably a list.",
        ),
        table(
          "Two tries",
          ["Thesis", "Would it earn the point?"],
          [
            [
              "“There were many causes of change in the American economy after 1980.”",
              "No. It names none of them.",
            ],
            [
              "“Although trade agreements sent some jobs abroad, technology was the main cause of the loss of factory work, because output kept rising while the number of workers fell.”",
              "Yes. It ranks two causes and gives evidence for the ranking.",
            ],
          ],
        ),
      ],
      "Rank the causes, and give a reason.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "You have finished the course",
      body: "You have now practiced all three reasoning processes: comparison in Periods 5 and 7, continuity and change in Periods 6 and 8, and causation here.",
      transferQuestion:
        "Choose one large theme, such as the role of government or migration. Can you name one piece of evidence for it from at least five periods?",
      feedback:
        "For the role of government, you could use the national bank, the Homestead Act, the Interstate Commerce Act, the New Deal, the Great Society, and the tax cuts of 1981. If you can do this for two or three themes, you have the evidence that you need for almost any long essay question.",
      links: [
        {
          topicId: "apush-7-15",
          sectionId: "thesis",
          label: "Review the comparison thesis",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-9"],
});
