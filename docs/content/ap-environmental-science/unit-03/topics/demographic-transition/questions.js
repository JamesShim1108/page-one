import { bank as build, question, stimulus, table } from "../../../kit.js";

const history = stimulus(
  table(
    "One country over time, per 1,000 people (data made up for practice)",
    ["Year", "1850", "1900", "1950", "2000"],
    [
      ["Births", "42", "41", "24", "11"],
      ["Deaths", "39", "19", "10", "10"],
    ],
  ),
);

export const bank = build("3.9", [
  question(
    "four-stages",
    1,
    "easy",
    "In which stage of the demographic transition are birth and death rates both high?",
    [
      ["Stage 2", "In stage 2, the death rate falls."],
      ["Stage 3", "In stage 3, the birth rate falls."],
      ["Stage 1", null],
      ["Stage 4", "In stage 4, both rates are low."],
    ],
    "A",
    "In a preindustrial society, many children are born, and many people die young.",
    "The story starts with both high and ends with both low.",
  ),
  question(
    "four-stages",
    1,
    "easy",
    "Why does the population grow so quickly in stage 2?",
    [
      ["The death rate falls while the birth rate stays high.", null],
      [
        "The birth rate rises to a new high.",
        "The birth rate stays about the same as in stage 1.",
      ],
      ["Both rates fall at the same time.", "Then the gap between them would not grow."],
      [
        "Families decide to have fewer children.",
        "This happens in stage 3, and it slows growth.",
      ],
    ],
    "B",
    "Growth depends on the gap between births and deaths, and the gap widens when deaths fall.",
    "It is a change in deaths, and not in births, that starts the rapid growth.",
  ),
  question(
    "four-stages",
    1,
    "easy",
    "Which change usually causes the death rate to fall in stage 2?",
    [
      [
        "Women have careers and marry later.",
        "This helps to lower the birth rate in stage 3.",
      ],
      [
        "Many people move out of the country.",
        "Moving away does not lower the death rate.",
      ],
      [
        "Most of the population is elderly.",
        "This is more typical of stage 4, and it raises the death rate.",
      ],
      ["Clean water, food, and medicine improve.", null],
    ],
    "A",
    "Fewer people die of infections and hunger, especially children.",
    "Ask what keeps people alive. Later marriage affects births.",
  ),
  question(
    "using-the-model",
    5,
    "medium",
    "Based on the table, in which year was the country growing the fastest?",
    [
      ["1850", "The gap between births and deaths was 3."],
      ["1900", null],
      ["1950", "The gap was 14."],
      ["2000", "The gap was 1."],
    ],
    "A",
    "In 1900 the gap was 41 − 19 = 22 per 1,000, or 2.2% per year.",
    "Subtract deaths from births for each year. The highest birth rate was in 1850, but so was the highest death rate.",
    history,
  ),
  question(
    "using-the-model",
    5,
    "medium",
    "Based on the table, which stage was the country in during 2000?",
    [
      ["Stage 1", "Both rates would be high."],
      ["Stage 2", "The birth rate would be high."],
      ["Stage 3", "The birth rate would still be well above the death rate."],
      ["Stage 4", null],
    ],
    "C",
    "Both rates were low and nearly equal, so the population was almost stable.",
    "In stage 3 there is still a clear gap between births and deaths.",
    history,
  ),
  question(
    "four-stages",
    2,
    "medium",
    "Which age structure diagram would you expect for a country in stage 2?",
    [
      [
        "A narrow base and a wide top",
        "This fits a country in stage 4 with a shrinking population.",
      ],
      ["Sides that are nearly straight", "This fits a country with little growth."],
      ["A wide base that narrows toward the top", null],
      [
        "A wide middle with few children",
        "This fits a country where births have fallen.",
      ],
    ],
    "B",
    "Many children are born, and more of them survive, so the youngest groups are the largest.",
    "Fast growth goes with a wide base.",
  ),
  question(
    "using-the-model",
    7,
    "hard",
    "A stage 2 country wants to reach stage 3 sooner. Which action addresses the rate that must change?",
    [
      ["Expanding education and careers for women", null],
      [
        "Building more hospitals for older people",
        "This lowers the death rate, which has already fallen.",
      ],
      ["Encouraging people to marry earlier", "This would keep the birth rate high."],
      [
        "Lowering the number of deaths from disease",
        "Fewer deaths would widen the gap even more.",
      ],
    ],
    "D",
    "Stage 3 begins when the birth rate falls, and education for women is one of the strongest reasons that it does.",
    "Decide which rate has to fall, and then choose the action.",
  ),
  question(
    "using-the-model",
    5,
    "hard",
    "A student claims, “In stage 4, birth rates always stay above death rates.” Which evidence would show that this claim is wrong?",
    [
      ["A stage 4 country with 12 births and 9 deaths per 1,000", "This fits the claim."],
      [
        "A stage 2 country with 39 births and 14 deaths per 1,000",
        "The claim is about stage 4.",
      ],
      ["A stage 4 country with 7 births and 12 deaths per 1,000", null],
      [
        "A stage 1 country with 40 births and 41 deaths per 1,000",
        "The claim is about stage 4.",
      ],
    ],
    "A",
    "Here deaths are greater than births in a stage 4 country, so the population shrinks without immigration.",
    "One example that breaks the rule is enough, but it must be from stage 4.",
  ),
]);
