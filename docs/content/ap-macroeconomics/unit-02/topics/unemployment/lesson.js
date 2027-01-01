import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "How to define and calculate unemployment and labor force participation, and how the types of unemployment differ.",
  minutes: 11,
  learningGoals: [
    "MEA-1.C Define and calculate the unemployment rate and the labor force participation rate.",
    "MEA-1.D Define the limitations of the unemployment rate.",
    "MEA-1.E Define the types of unemployment and the natural rate.",
  ],
  bigIdea:
    "Unemployed means without a job and looking for one, and some unemployment remains even in a healthy economy.",
  context:
    "GDP measures what an economy makes. Unemployment measures the people whom it leaves out.",
  sections: [
    section(
      "count",
      "Who is unemployed?",
      [
        "Start with every adult. People who have a job are employed. People who have no job and have looked for one in the past four weeks are unemployed. Together, they are the labor force. Everyone else is not in the labor force.",
        sort(
          "Employed, unemployed, or neither?",
          "Use the official meaning of each word.",
          ["Employed", "Unemployed", "Not in the labor force"],
          [
            ["A student who works 6 hours a week in a café", 0, "Any paid work counts."],
            [
              "An engineer who lost her job and sends out applications",
              1,
              "She has no job, and she is looking.",
            ],
            ["A retired teacher", 2, "He is not looking for work."],
            [
              "A man who gave up looking three months ago",
              2,
              "He is a discouraged worker. Because he is not looking, he is not counted.",
            ],
            [
              "A nurse who wants full-time work and can find only part-time work",
              0,
              "She has a job, so she counts as employed.",
            ],
            [
              "A parent who stays at home with small children",
              2,
              "He is not looking for a job.",
            ],
          ],
        ),
      ],
      "No job and looking.",
    ),
    section(
      "rates",
      "Two rates",
      [
        "Unemployment rate = unemployed ÷ labor force × 100. Labor force participation rate = labor force ÷ adult population × 100.",
        order(
          "Find both rates",
          "A country has 200 million adults. Of these, 114 million have jobs, and 6 million are unemployed.",
          [
            "Add to get the labor force: 114 + 6 = 120 million.",
            "Unemployment rate: 6 ÷ 120.",
            "That is 5%.",
            "Participation rate: 120 ÷ 200.",
            "That is 60%.",
          ],
          "The two rates have different denominators: the labor force for one, and all adults for the other.",
        ),
        "Now suppose that 1 million of the unemployed give up. Unemployment falls to 5 ÷ 119, about 4.2%. The rate looks better, and no one has found a job. This is why critics say that the rate understates the problem.",
      ],
      "Divide by the labor force, not the population.",
    ),
    section(
      "types",
      "Three kinds of unemployment",
      [
        table(
          "Why is this person out of work?",
          ["Type", "Reason", "Example"],
          [
            [
              "Frictional",
              "It takes time to find the right job",
              "A new graduate looks for a first job",
            ],
            [
              "Structural",
              "Skills or places no longer match the jobs",
              "A machine replaces a cashier",
            ],
            [
              "Cyclical",
              "The whole economy is in a slump",
              "A builder is laid off in a recession",
            ],
          ],
        ),
        "Seasonal unemployment, such as that of a ski teacher in July, is usually taken out of the data.",
        "Frictional and structural unemployment never disappear. Together, they make up the natural rate of unemployment. When an economy is at full employment, the natural rate is what is left, and cyclical unemployment is zero.",
        [
          "Full employment is not 0%",
          "If the natural rate is 5% and the actual rate is 8%, cyclical unemployment is 3%. If the actual rate is 4%, the economy is running hotter than it can for long.",
        ],
      ],
      "Natural rate = frictional + structural.",
    ),
    section(
      "data",
      "Nineteen years of one number",
      [
        graph(
          "U.S. unemployment rate, yearly averages, 2007–2025 (Bureau of Labor Statistics)",
          "The rate is 4.6 percent in 2007, climbs to 9.6 in 2010, falls slowly to 3.7 in 2019, jumps to 8.1 in 2020, falls to 3.6 in 2022 and 2023, and is 4.3 in 2025.",
          [2006, 2026],
          [0, 11],
          {
            ticks: { x: 4, y: 2 },
            axisLabels: { x: "Year", y: "%" },
            height: 300,
            segments: [
              { from: [2007, 4.6], to: [2008, 5.8] },
              { from: [2008, 5.8], to: [2009, 9.3] },
              { from: [2009, 9.3], to: [2010, 9.6] },
              { from: [2010, 9.6], to: [2011, 8.9] },
              { from: [2011, 8.9], to: [2012, 8.1] },
              { from: [2012, 8.1], to: [2013, 7.4] },
              { from: [2013, 7.4], to: [2014, 6.2] },
              { from: [2014, 6.2], to: [2015, 5.3] },
              { from: [2015, 5.3], to: [2016, 4.9] },
              { from: [2016, 4.9], to: [2017, 4.4] },
              { from: [2017, 4.4], to: [2018, 3.9] },
              { from: [2018, 3.9], to: [2019, 3.7] },
              { from: [2019, 3.7], to: [2020, 8.1] },
              { from: [2020, 8.1], to: [2021, 5.3] },
              { from: [2021, 5.3], to: [2022, 3.6] },
              { from: [2022, 3.6], to: [2023, 3.6] },
              { from: [2023, 3.6], to: [2024, 4.0] },
              { from: [2024, 4.0], to: [2025, 4.3] },
            ],
            points: [
              { at: [2010, 9.6], label: "9.6%", position: "n" },
              { at: [2020, 8.1], label: "8.1%", position: "n" },
              { at: [2019, 3.7], label: "3.7%", position: "s" },
            ],
            interactive: false,
          },
        ),
        "The first hill is the recession that began at the end of 2007. The rate peaked in 2010 and needed about seven more years to return to its 2007 level. The spike in 2020 is the pandemic. Both are cyclical unemployment, on top of a natural rate that changes slowly.",
      ],
      "Up fast, down slowly.",
    ),
  ],
  terms: {
    "Labor force": "All adults who have a job or are looking for one.",
    "Unemployment rate":
      "The percentage of the labor force that has no job and is looking for one.",
    "Labor force participation rate":
      "The percentage of the adult population that is in the labor force.",
    "Discouraged worker":
      "Someone who wants a job but has stopped looking, and so is not counted as unemployed.",
    "Frictional unemployment":
      "Unemployment while people move between jobs or look for a first one.",
    "Structural unemployment":
      "Unemployment because workers’ skills or places do not match the jobs that exist.",
    "Cyclical unemployment":
      "Unemployment caused by a recession: the actual rate minus the natural rate.",
    "Natural rate of unemployment":
      "The rate when the economy is at full employment: frictional plus structural.",
  },
  connections: [
    {
      type: "Read the news",
      title: "Good news that looks bad",
      body: "In a recovery, a report says that 200,000 more people have jobs and that the unemployment rate went up.",
      transferQuestion: "How can both be true?",
      feedback:
        "People who had given up see that jobs are coming back, and they start to look again. They enter the labor force as unemployed. If they enter faster than others find work, the rate rises for a while.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "bls-cps"],
});
