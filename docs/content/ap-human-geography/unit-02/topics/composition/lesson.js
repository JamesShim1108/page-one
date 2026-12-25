import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "Read a population pyramid, and you can guess what a country will need in 20 years.",
  minutes: 7,
  learningGoals: [
    "2.3 (PSO-2.E) Describe elements of population composition used by geographers.",
    "2.3 (PSO-2.F) Explain ways that geographers depict and analyze population composition.",
  ],
  bigIdea:
    "The children in this year’s pyramid are the workers, parents, and voters of a later one.",
  context:
    "Pyramids appear on almost every exam. You will use them again for the demographic transition and for aging.",
  sections: [
    section(
      "how-to-read",
      "How to read a pyramid.",
      [
        "A population pyramid is two bar graphs, back to back. Age goes up the middle. Males are on one side, and females are on the other. The length of each bar shows how many people, or what percent, are in that age group.",
        image(
          "pyramids",
          "Three population pyramids. Expansive: a wide base that narrows quickly to a point. Stationary: straight sides until the oldest ages. Constrictive: a base that is narrower than the middle.",
          "The base tells you about births.",
          [
            "Which country will need more schools soon, and which will need more care for older people?",
            "The first will need schools, because it has the most children. The third will need care for older people, because its largest groups are moving up.",
          ],
        ),
        table(
          "Three shapes",
          ["Shape", "Base", "What it suggests"],
          [
            ["Expansive", "Wide", "High birth rate and fast growth"],
            ["Stationary", "About as wide as the middle", "Slow growth or none"],
            ["Constrictive", "Narrow", "Low birth rate, and decline without migration"],
          ],
        ),
        [
          "Width is not size",
          "A wide pyramid does not mean a large country. Many pyramids show percents. The shape tells you about growth, and the numbers on the axis tell you about size.",
        ],
      ],
      "Start at the base, and compare it with the bars above it.",
    ),
    section(
      "sex-ratio",
      "Bulges, gaps, and sex ratios.",
      [
        "The sex ratio is the number of males for every 100 females. At birth it is about 105 in most places. In old age there are more women, because women tend to live longer.",
        "A sudden bump or gap has a cause. A war can remove young men. A baby boom leaves a bulge that moves up a little each year. A city that hires construction workers from abroad may have many more men than women aged 20 to 50.",
        sort(
          "What made this shape?",
          "Match each feature to its most likely cause.",
          ["Baby boom", "War", "Migrant workers"],
          [
            [
              "A bulge at ages 55 to 70 for both sexes",
              0,
              "Many children were born in the same years, and they have aged together.",
            ],
            [
              "Far more men than women at ages 20 to 45, and few children",
              2,
              "Working-age men have come without families.",
            ],
            ["A gap in men who were about 20 in 1943", 1, "Many of them died."],
            [
              "A city where nearly all of the foreign-born people are aged 20 to 40",
              2,
              "People usually move for work when they are young adults.",
            ],
          ],
        ),
      ],
      "A bump or gap is a clue about the past.",
    ),
    section(
      "use-it",
      "What the shape predicts.",
      [
        "Governments and businesses use composition to plan. A country with a wide base will soon need schools, then jobs and homes. A country with a narrow base will need nurses and pensions.",
        "Composition also varies by scale. A country may be young while one of its towns is old, because the young adults have left.",
        [
          "One pyramid is a snapshot",
          "To say that a population is changing, compare two pyramids from different years. With one, say what the shape suggests.",
        ],
      ],
      "Composition today shapes demand tomorrow.",
    ),
  ],
  terms: {
    "Population composition": "The makeup of a population by traits such as age and sex.",
    "Population pyramid": "A graph that shows a population by age and sex.",
    "Sex ratio": "The number of males for every 100 females in a population.",
    Cohort: "A group of people who were born in the same period.",
    "Baby boom": "A period with an unusually high birth rate.",
  },
  connections: [
    {
      type: "Try it",
      title: "What should we build?",
      body: "A town’s pyramid has a narrow base, few people aged 20 to 40, and wide bars from 60 up. The mayor wants to spend money on a new elementary school.",
      transferQuestion: "What would you tell the mayor?",
      feedback:
        "The town has few children and few adults of the age to have more, so a school might stand half empty. A clinic or transport for older residents would fit the people who live there. You could also ask why the young adults left.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
