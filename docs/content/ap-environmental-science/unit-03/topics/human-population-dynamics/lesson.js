import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.8", {
  summary:
    "How to calculate growth, how long a population takes to double, and what limits it.",
  minutes: 9,
  learningGoals: ["EIN-1.C Explain how human populations experience growth and decline."],
  bigIdea:
    "A growth rate that sounds small adds up quickly. At 2 percent a year, a population doubles in 35 years.",
  context:
    "This topic uses the most common calculations in Unit 3. You may use a calculator on the exam, but you must show the setup.",
  sections: [
    section(
      "growth-rate",
      "Find the growth rate.",
      [
        "Crude birth rate (CBR) and crude death rate (CDR) are given per 1,000 people per year. The natural growth rate, in percent, is (CBR − CDR) ÷ 10.",
        order(
          "A country has a CBR of 32 and a CDR of 12. How long will its population take to double?",
          "Put the steps in order.",
          [
            "Subtract: 32 − 12 = 20 more people per 1,000",
            "Change to a percent: 20 ÷ 10 = 2.0% per year",
            "Use the rule of 70: 70 ÷ 2.0",
            "Write the answer with units: 35 years",
          ],
          "Dividing by 10 works because 20 per 1,000 is the same as 2 per 100.",
        ),
        "To include people who move, add the immigration rate to births and the emigration rate to deaths.",
      ],
      "Growth rate (%) = (births − deaths per 1,000) ÷ 10.",
    ),
    section(
      "rule-of-70",
      "The rule of 70.",
      [
        "Doubling time in years ≈ 70 ÷ growth rate in percent.",
        table(
          "Doubling times",
          ["Growth rate", "Doubling time"],
          [
            ["0.5%", "140 years"],
            ["1%", "70 years"],
            ["2%", "35 years"],
            ["3.5%", "20 years"],
          ],
        ),
        graph(
          "Change the growth rate of a population of 10 million",
          "A curve that rises faster and faster. A slider changes the growth rate. At 2 percent the curve reaches 20 million after about 35 years.",
          [0, 100],
          [0, 80],
          {
            axisLabels: { x: "years", y: "millions" },
            ticks: { x: 20, y: 20 },
            sliders: [
              {
                name: "r",
                label: "Growth rate (%)",
                min: 0.5,
                max: 4,
                step: 0.5,
                value: 2,
              },
            ],
            functions: [{ expr: "10*exp(ln(1 + r/100)*x)" }],
            points: [
              { at: ["ln(2)/ln(1 + r/100)", 20], label: "doubled", position: "e" },
            ],
          },
        ),
        [
          "Use the percent as it is",
          "For 2%, divide by 2 and not by 0.02. An answer of 3,500 years is a sign that you used the decimal.",
        ],
      ],
      "70 divided by the percent, and the answer is in years.",
    ),
    section(
      "limits-on-people",
      "What limits human populations?",
      [
        "Birth rates, infant mortality, access to family planning, nutrition, education, and the age of marriage all affect how fast a population grows.",
        "In 1798, Thomas Malthus argued that population grows exponentially while food production grows more slowly, so shortages must follow. So far, better farming has raised food production faster than he expected. People still debate how long this can go on.",
        sort(
          "Does crowding matter?",
          "Decide which kind of limit each one is for a human population.",
          ["Density-dependent", "Density-independent"],
          [
            [
              "Not enough clean water for a growing city",
              0,
              "The shortage gets worse as more people arrive.",
            ],
            ["A major storm", 1, "It comes however many people there are."],
            [
              "A disease that spreads in crowded housing",
              0,
              "It passes more easily between people who are close together.",
            ],
            ["A heat wave", 1, "The weather does not depend on the number of people."],
          ],
        ),
      ],
      "Water, food, space, and disease depend on density. Storms, fires, heat waves, and droughts do not.",
    ),
  ],
  terms: {
    "Crude birth rate": "Births per 1,000 people per year.",
    "Crude death rate": "Deaths per 1,000 people per year.",
    "Rule of 70": "Doubling time in years ≈ 70 ÷ growth rate in percent.",
    "Doubling time": "The time that a population takes to become twice as large.",
    "Malthusian theory":
      "The idea that population grows faster than food production, so shortages follow.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Work backward",
      body: "The rule of 70 works in both directions. Growth rate = 70 ÷ doubling time. If a city doubled from 1 million to 2 million in 28 years, it grew at about 70 ÷ 28 = 2.5% per year.",
      transferQuestion:
        "A population is expected to go from 5 million to 20 million at 3.5% per year. About how long will this take?",
      feedback:
        "One doubling takes 70 ÷ 3.5 = 20 years. Going from 5 to 20 million is two doublings, so it takes about 40 years.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3", "albert-population"],
});
