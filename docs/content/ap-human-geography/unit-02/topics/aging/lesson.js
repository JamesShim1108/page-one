import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.9", {
  summary: "More birthdays, fewer babies. What happens when a country grows old?",
  minutes: 6,
  learningGoals: [
    "2.9 (SPS-2.C) Explain the causes and consequences of an aging population.",
  ],
  bigIdea:
    "Aging is a success story with a bill attached. People live longer, and someone has to pay for the extra years.",
  context:
    "This is what comes after stage 4 of the demographic transition. Many exam questions pair it with a pyramid.",
  sections: [
    section(
      "why",
      "Two causes, and one matters more.",
      [
        "A population ages when birth rates fall and when people live longer. Most students think first of longer lives. The fall in births usually does more, because it removes the young from the bottom of the pyramid.",
        "In Japan, almost 3 in 10 people are 65 or older. It has one of the longest life expectancies in the world, and women there have about 1.2 children on average.",
        [
          "Not only rich countries",
          "China and Thailand are aging quickly too, and they are doing so before they have become as rich as Japan or Italy were.",
        ],
      ],
      "Fewer births and longer lives make a population older.",
    ),
    section(
      "dependency",
      "The dependency ratio.",
      [
        "The dependency ratio compares people who are usually too young or too old to work with people of working age. Those are ages 0 to 14 and 65 and over, compared with ages 15 to 64.",
        table(
          "Find the ratio",
          ["Step", "Work"],
          [
            ["Ages 0–14", "12 million"],
            ["Ages 65 and over", "18 million"],
            ["Ages 15–64", "60 million"],
            ["Ratio", "(12 + 18) ÷ 60 = 0.50, or 50 for every 100"],
          ],
        ),
        "A ratio of 50 means that every 100 people of working age support 50 others. A country can have a high ratio because it has many children or because it has many older people. The number is the same, and the needs are different.",
        [
          "What it assumes",
          "Not everyone aged 15 to 64 has a job, and many people over 65 do. The ratio is a rough guide.",
        ],
      ],
      "Young plus old, divided by those of working age.",
    ),
    section(
      "effects",
      "What changes.",
      [
        table(
          "Effects of an aging population",
          ["Kind", "Effect"],
          [
            ["Economic", "Fewer workers, and higher costs for pensions and health care"],
            ["Political", "Older people vote in large numbers, and leaders listen"],
            ["Social", "Schools close, and more families care for parents"],
          ],
        ),
        sort(
          "Economic, political, or social?",
          "Sort each effect.",
          ["Economic", "Political", "Social"],
          [
            [
              "A town turns an empty school into a senior center.",
              2,
              "It changes services and daily life.",
            ],
            [
              "A party wins by promising to protect pensions.",
              1,
              "It is about votes and power.",
            ],
            [
              "Factories use robots because they cannot find workers.",
              0,
              "It is about labor and production.",
            ],
            [
              "Taxes on workers go up to pay for hospitals.",
              0,
              "It is about money and who pays.",
            ],
          ],
        ),
        "Countries respond by raising the retirement age, by bringing in workers from abroad, or by paying people to have children. Each choice has a cost, and voters may not like it.",
      ],
      "Fewer workers support more retired people.",
    ),
  ],
  terms: {
    "Life expectancy": "The number of years that an average newborn can expect to live.",
    "Dependency ratio":
      "The number of people under 15 or over 64 compared with the number of working age.",
    "Working-age population": "People aged 15 to 64.",
    Pension: "Regular payments to a person who has retired.",
  },
  connections: [
    {
      type: "Think it through",
      title: "The same ratio, two worlds",
      body: "Niger and Japan both have high dependency ratios. In Niger, about half of the people are under 15. In Japan, more than a quarter are over 64.",
      transferQuestion: "Why would the same number call for different plans?",
      feedback:
        "Niger has to build schools and will soon need a great many jobs. Its dependents will grow into workers. Japan has to pay for pensions and care, and its dependents will not return to work.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
