import { bank as build, question, stimulus, table } from "../../../kit.js";

const memory = stimulus(
  table(
    "Mean memory scores, out of 50 (data made up for practice)",
    ["Design", "Age 30", "Age 50", "Age 70"],
    [
      ["Cross-sectional", "42", "36", "28"],
      ["Longitudinal", "41", "40", "36"],
    ],
  ),
);

export const bank = build("3.1", [
  question(
    "two-designs",
    2,
    "easy",
    "A researcher tests groups of 20-year-olds, 40-year-olds, and 60-year-olds in the same month and compares their scores. Which design is this?",
    [
      [
        "Longitudinal study",
        "A longitudinal study tests the same people as they become older.",
      ],
      ["Case study", "A case study looks closely at one person or a small group."],
      ["Cross-sectional study", null],
      ["Experiment", "No one was assigned to a condition, and age cannot be assigned."],
    ],
    "A",
    "People of different ages are compared at one time.",
    "Determine whether the same people are tested again. Here each age group is composed of different people.",
  ),
  question(
    "three-themes",
    1,
    "easy",
    "Which question is about the theme of stability and change?",
    [
      ["Is a talkative child still talkative as an adult?", null],
      [
        "Do twins raised apart have similar interests?",
        "This concerns nature and nurture.",
      ],
      [
        "Does thinking develop in separate stages?",
        "This concerns continuous and discontinuous development.",
      ],
      [
        "How does poor nutrition affect growth?",
        "This concerns the influence of the environment.",
      ],
    ],
    "B",
    "It asks whether a trait lasts from childhood into adulthood.",
    "Stability and change follows one trait over time and does not ask where the trait came from.",
  ),
  question(
    "two-designs",
    2,
    "easy",
    "What is one advantage of a longitudinal study over a cross-sectional study?",
    [
      [
        "It can be finished more quickly.",
        "Following people for years takes much longer.",
      ],
      ["It shows how the same individuals change.", null],
      [
        "It proves that age causes the changes.",
        "Age is not assigned, so neither design proves a cause.",
      ],
      [
        "It keeps participants from dropping out.",
        "Dropping out is a common problem in longitudinal studies.",
      ],
    ],
    "C",
    "Because the same people are tested each time, their earlier and later scores can be compared directly.",
    "Following people over time is strong evidence of change, but it is still not an experiment.",
  ),
  question(
    "three-themes",
    1,
    "medium",
    "A theorist says that children move through four distinct ways of thinking, always in the same order. Which view of development is this?",
    [
      ["Continuous", "Continuous development is gradual, with no separate steps."],
      ["Stable", "Stability means that a trait does not change."],
      ["Cross-sectional", "This is a research design rather than a view of development."],
      ["Discontinuous", null],
    ],
    "A",
    "Distinct stages in a fixed order are like the steps of a staircase, which is discontinuous development.",
    "“Distinct” and “stages” point to steps. A continuous view would describe a smooth ramp.",
  ),
  question(
    "two-designs",
    2,
    "medium",
    "In one year, a study finds that 75-year-olds are slower than 25-year-olds at sending text messages. Which alternative explanation is a cohort effect?",
    [
      ["Fingers become less flexible with age.", "This is an effect of aging itself."],
      ["The older group grew up without cell phones.", null],
      [
        "Some participants dropped out of the study.",
        "Dropping out is a problem in longitudinal studies.",
      ],
      [
        "The 25-year-olds practiced the test beforehand.",
        "This is not related to when the groups were born.",
      ],
    ],
    "A",
    "A cohort effect comes from growing up in a different time rather than from being older.",
    "Determine whether the explanation would still hold for people who turn 75 in the future.",
  ),
  question(
    "two-designs",
    3,
    "medium",
    "The table shows results from two studies of memory. What do the results suggest?",
    [
      [
        "Memory improves between the ages of 30 and 70.",
        "Both designs show lower scores at age 70.",
      ],
      [
        "Memory does not change at all with age.",
        "The longitudinal scores fall from 41 to 36.",
      ],
      ["The first study may overstate the effect of aging.", null],
      [
        "The longitudinal study tested a different group at each age.",
        "It tests the same people each time.",
      ],
    ],
    "D",
    "The drop is 14 points in the cross-sectional study and 5 points in the longitudinal one. Cohort differences may add to the first.",
    "Compare the size of the drop in each row, and ask what else differs between the age groups.",
    memory,
  ),
  question(
    "three-themes",
    1,
    "medium",
    "Researchers compare the reading skills of identical twins who were raised in different homes. Which theme are they studying?",
    [
      ["Nature and nurture", null],
      ["Stability and change", "They do not follow the twins over time."],
      [
        "Continuous and discontinuous stages",
        "They do not ask whether reading develops in steps.",
      ],
      [
        "Cohort effects",
        "Twins are born at the same time, so they belong to the same cohort.",
      ],
    ],
    "B",
    "The twins share their genes but not their homes, so the study helps separate heredity from environment.",
    "Same genes and different homes is the sign of a nature and nurture question.",
  ),
  question(
    "two-designs",
    2,
    "hard",
    "A longitudinal study of health begins with 1,000 people at age 50. At age 80, only 300 are still taking part, and most of them are very healthy. Why is this a problem?",
    [
      [
        "The sample was too small when the study began.",
        "A sample of 1,000 is large. The problem is who stayed.",
      ],
      ["The people who remained may be different.", null],
      [
        "The study should have included people of several ages.",
        "That would make it a cross-sectional study.",
      ],
      [
        "Participants cannot be tested more than once.",
        "Repeated testing is what makes the study longitudinal.",
      ],
    ],
    "A",
    "If less healthy people were more likely to leave, the results at age 80 will look better than they should.",
    "The number who left matters less than whether they were different from those who stayed.",
  ),
  question(
    "two-designs",
    4,
    "hard",
    "A news story about a cross-sectional study says, “Getting older makes people less trusting of banks.” Which response best identifies the flaw?",
    [
      [
        "Trust cannot be measured with a survey.",
        "Surveys are a common way to measure attitudes.",
      ],
      [
        "The study should have followed only older people.",
        "Without a younger group there would be nothing to compare.",
      ],
      [
        "The study is incorrect because older people trust banks much more.",
        "Nothing in the story supports this claim.",
      ],
      ["Older people may have lived through bank failures.", null],
    ],
    "B",
    "The age groups were born at different times. Their experiences, not their age, may explain the difference.",
    "A cross-sectional study cannot tell an effect of age from an effect of the time when people grew up.",
  ),
  question(
    "three-themes",
    1,
    "hard",
    "A child’s height increases a little each month for years. The same child suddenly understands that a tall, thin glass and a short, wide glass can hold the same amount. How would a stage theorist describe these two changes?",
    [
      ["Both are continuous.", "The new way of thinking appears as a jump."],
      ["The first is continuous, and the second is discontinuous.", null],
      ["Both are discontinuous.", "Height grows gradually, month by month."],
      [
        "The first is discontinuous, and the second is continuous.",
        "This reverses the two.",
      ],
    ],
    "D",
    "Height rises like a ramp. In a stage theory, the new understanding is a step up to a different type of thinking.",
    "Match “a little each month” with a ramp, and “suddenly understands” with a step.",
  ),
]);
