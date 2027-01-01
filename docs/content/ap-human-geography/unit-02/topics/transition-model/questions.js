import { bank as build, question, stimulus, table } from "../../../kit.js";

const history = stimulus(
  table(
    "One country’s rates for every 1,000 people (made up for practice)",
    ["Year", "Births", "Deaths"],
    [
      ["1850", "41", "38"],
      ["1900", "40", "22"],
      ["1950", "24", "10"],
      ["2000", "11", "9"],
      ["2020", "8", "11"],
    ],
  ),
);

export const bank = build("2.5", [
  question(
    "five-stages",
    1,
    "easy",
    "In which stage of the model does a population grow the fastest?",
    [
      ["Stage 1", "High death rates cancel high birth rates."],
      ["Stage 3", "The birth rate is falling, so growth is slowing down."],
      ["Stage 4", "Both rates are low, so growth is slow."],
      ["Stage 2", null],
    ],
    "B",
    "The death rate has dropped, and the birth rate is still high.",
    "Identify the widest gap between births and deaths.",
  ),
  question(
    "five-stages",
    1,
    "easy",
    "What usually causes the death rate to fall in stage 2?",
    [
      ["Better food, clean water, and medicine", null],
      [
        "Couples who decide to have fewer children",
        "This lowers the birth rate, in stage 3.",
      ],
      ["People who move to other countries", "The model does not include migration."],
      [
        "A population that is growing older",
        "An older population raises the crude death rate.",
      ],
    ],
    "B",
    "Fewer people die of infection and hunger.",
    "Identify something that keeps people alive.",
  ),
  question(
    "epidemiological",
    1,
    "easy",
    "According to the epidemiological transition, what do most people die of in a highly developed country?",
    [
      ["Famine and injuries", "These are typical of the first stage."],
      ["Cholera and other water-borne diseases", "These fall as water becomes clean."],
      ["Heart disease and cancer", null],
      ["Diseases of early childhood", "These fall early in the transition."],
    ],
    "B",
    "People live long enough to develop the diseases of old age.",
    "Determine what is left when infections are under control.",
  ),
  question(
    "which-stage",
    3,
    "medium",
    "In which stage was the country in 1900?",
    [
      ["Stage 1", "The death rate had already fallen from 38 to 22."],
      ["Stage 2", null],
      ["Stage 3", "The birth rate had hardly begun to fall."],
      ["Stage 4", "Neither rate was low."],
    ],
    "C",
    "Births were still at 40, and deaths had dropped far below them.",
    "Compare 1900 with 1850. Which rate changed?",
    history,
  ),
  question(
    "which-stage",
    3,
    "medium",
    "What happened between 1900 and 1950?",
    [
      [
        "The death rate rose above the birth rate.",
        "This happened between 2000 and 2020.",
      ],
      [
        "The country went back from stage 2 to stage 1.",
        "Both rates fell, so it moved forward.",
      ],
      ["The birth rate remained the same.", "It fell from 40 to 24."],
      ["The country moved from stage 2 to stage 3.", null],
    ],
    "B",
    "The birth rate fell from 40 to 24, and the death rate went on falling.",
    "A falling birth rate is the sign of stage 3.",
    history,
  ),
  question(
    "which-stage",
    3,
    "medium",
    "Without migration, what happened to the country’s population in 2020?",
    [
      ["It shrank by about 0.3 percent.", null],
      ["It grew by about 0.3 percent.", "There were more deaths than births."],
      [
        "It shrank by about 3 percent.",
        "The rates are per 1,000. Divide by 10 to obtain a percent.",
      ],
      ["It remained the same.", "The two rates were not equal."],
    ],
    "C",
    "(8 − 11) ÷ 10 = −0.3.",
    "Subtract, and then change “per 1,000” to a percent.",
    history,
  ),
  question(
    "limits",
    1,
    "hard",
    "Which is the best criticism of the demographic transition model?",
    [
      [
        "It claims that people in all countries will die of the same disease.",
        "This is not a claim of the model.",
      ],
      [
        "It cannot be used to describe any country in Europe.",
        "It was built from Europe’s history.",
      ],
      ["It is based on Europe and omits migration.", null],
      [
        "It shows that population growth always speeds up over time.",
        "It shows growth that slows.",
      ],
    ],
    "B",
    "Countries elsewhere have developed at other speeds, and people who move can change a population quickly.",
    "Consider where the model came from and what it does not count.",
  ),
  question(
    "five-stages",
    1,
    "hard",
    "Which explanation best accounts for the falling birth rate in stage 3?",
    [
      [
        "Epidemics make it difficult for couples to raise children.",
        "Epidemics have become rare by stage 3.",
      ],
      ["In cities, children cost more and work less, and women have more choices.", null],
      [
        "Families are poorer than they were in stage 2, so they cannot marry until late in life.",
        "Incomes usually rise by stage 3.",
      ],
      [
        "Most of the population is now too old to have children, so few babies are born each year.",
        "This is closer to stage 5. In stage 3, the population is still young.",
      ],
    ],
    "D",
    "Children were helpers on a farm. In a city they need schooling and earn little, and women often have jobs of their own.",
    "Connect the birth rate to how people live and work.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "epidemiological",
    1,
    "easy",
    "In the epidemiological transition model, in which stage are infectious disease and famine the main causes of death?",
    [
      ["Stage 3", "In this stage, heart disease and cancer become the main causes."],
      ["Stage 1", null],
      ["Stage 4", "In this stage, heart disease and cancer come later in life."],
      [
        "Stage 2",
        "In this stage, epidemics become less common because of clean water and better food.",
      ],
    ],
    "D",
    "In Stage 1, disease and famine strike people of all ages, and many children die.",
    "The model begins with infections and ends with the diseases of old age.",
    { bookOnly: true },
  ),
  question(
    "limits",
    2,
    "medium",
    "In one country, the birth rate equals the death rate, but the population grows quickly. Why can the demographic transition model not explain this?",
    [
      ["The model leaves out migration.", null],
      [
        "The model assumes that every population grows at the same rate.",
        "Growth changes from stage to stage in the model.",
      ],
      [
        "The model leaves out the death rate.",
        "The death rate is one of its two main lines.",
      ],
      [
        "The model applies only to countries in Stage 1.",
        "The model covers every stage.",
      ],
    ],
    "C",
    "If births and deaths are equal, the growth must come from people who move in. The model does not include them.",
    "Besides births, what else can add people?",
    { bookOnly: true },
  ),
]);
