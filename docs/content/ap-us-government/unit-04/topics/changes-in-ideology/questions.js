import { bank as build, question, stimulus, table } from "../../../kit.js";

const cohort = stimulus(
  table(
    "Percent who say that voting is a duty (made up for practice)",
    ["Born in", "At age 25", "At age 45", "At age 65"],
    [
      ["1930–1945", "71%", "72%", "73%"],
      ["1946–1964", "54%", "55%", "56%"],
      ["1965–1980", "41%", "42%", "—"],
    ],
  ),
);

export const bank = build("4.3", [
  question(
    "two-effects",
    1,
    "easy",
    "Which is a life-cycle effect?",
    [
      [
        "People who grew up in the Great Depression saved money all their lives.",
        "This stayed with one group for life.",
      ],
      [
        "People who came of age in the Vietnam War remained wary of using troops.",
        "This marked one generation.",
      ],
      [
        "People who were young in the 1980s kept a warm view of President Reagan.",
        "This marked one generation.",
      ],
      ["People begin to care more about property taxes when they buy a home.", null],
    ],
    "A",
    "Buying a home is a stage that people of any generation may reach.",
    "Determine whether it depends on the year or on the stage of life.",
  ),
  question(
    "two-effects",
    1,
    "easy",
    "What causes a generational effect?",
    [
      ["A shared experience when a group is young", null],
      ["Reaching the age of retirement", "This is a stage of life."],
      ["Having children and paying for school", "This is a stage of life."],
      ["Moving from one state to another", "This applies to single people at any age."],
    ],
    "B",
    "Large events mark the people who are forming their views at the time.",
    "The word “shared” is the key.",
  ),
  question(
    "two-effects",
    3,
    "medium",
    "What pattern does the table show?",
    [
      [
        "A life-cycle effect, because support rises sharply as each group ages",
        "Within each row, it rises by only a point or two.",
      ],
      [
        "No effect of any kind, because the rows are the same",
        "The rows differ by more than ten points.",
      ],
      [
        "A generational effect, because the groups differ and each remains nearly the same",
        null,
      ],
      [
        "A generational effect, because support is highest at age 65",
        "The gain with age is very small. The large gaps are between the rows.",
      ],
    ],
    "A",
    "Reading across a row, little changes. Reading down a column, much does.",
    "Compare change within a row to change between rows.",
    cohort,
  ),
  question(
    "two-effects",
    3,
    "medium",
    "If the pattern in the table continues, about what percent of those born from 1965 to 1980 will say at age 65 that voting is a duty?",
    [
      ["56%", "This is the figure for the group born before them."],
      ["43%", null],
      ["73%", "This is the figure for the oldest group."],
      ["65%", "This is the age rather than a prediction."],
    ],
    "A",
    "Each group gains about one point in 20 years, and this group was at 42% at age 45.",
    "Follow the group’s own row.",
    cohort,
  ),
  question(
    "sort-them",
    1,
    "medium",
    "A poll finds that people over 65 are more likely than people under 30 to say that Medicare is a top issue. This has been true in every poll since 1970. What best explains it?",
    [
      [
        "A generational effect, because those over 65 were all born in the same years",
        "The people over 65 in 1970 and today are different generations.",
      ],
      [
        "Random sampling error in each of the polls",
        "Error would not point the same way for decades.",
      ],
      ["A life-cycle effect, because each generation cares more when it is old", null],
      [
        "Globalization, because other countries also have health programs",
        "This does not explain a gap by age.",
      ],
    ],
    "A",
    "Different generations have shown the same view at the same age.",
    "Determine who was over 65 in 1970.",
  ),
  question(
    "sort-them",
    1,
    "medium",
    "Young adults who lost jobs in a deep recession still favor strong unemployment benefits 30 years later. Which term fits?",
    [
      ["Life-cycle effect", "They have passed that stage of life and kept the view."],
      ["Margin of error", "This concerns the precision of a poll."],
      ["Free enterprise", "This is a core value, not a cause of change."],
      ["Generational effect", null],
    ],
    "A",
    "The group shared an experience when young and carried its mark for decades.",
    "They are no longer young, and the view has stayed.",
  ),
  question(
    "sort-them",
    3,
    "hard",
    "One poll, taken this year, shows that older people are more conservative than younger people on a tax question. Why can’t this poll alone show that people grow more conservative with age?",
    [
      ["Polls about taxes are never accurate.", "Nothing shows this."],
      ["The older people may have held these views since they were young.", null],
      [
        "Older people are not included in most scientific polls of adults today.",
        "Good polls include all adults.",
      ],
      [
        "People’s views on taxes cannot change after they reach the age of 30.",
        "They can.",
      ],
    ],
    "D",
    "The gap could be generational. Only polls over time can follow the same people as they age.",
    "One poll compares different people, not the same people at two ages.",
  ),
  question(
    "two-effects",
    5,
    "hard",
    "A party leader says, “Young voters are against us now, but they will join us when they have families and homes.” What would most weaken this claim?",
    [
      ["Polls that show each generation keeping its views as it ages", null],
      [
        "Polls that show homeowners voting more often than renters do",
        "This concerns turnout, not which party.",
      ],
      [
        "Polls that show each generation moving toward the party after age 40",
        "This would support the claim.",
      ],
      [
        "Polls that show that young voters care about the cost of housing",
        "This does not say how they will change.",
      ],
    ],
    "C",
    "The leader counts on a life-cycle effect. Lasting views would point to a generational effect.",
    "Find what the leader is assuming, and then find its opposite.",
  ),
]);
