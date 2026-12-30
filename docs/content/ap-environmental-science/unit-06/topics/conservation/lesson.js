import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.13", {
  summary:
    "How conservation measures reduce energy use in homes, transportation, and power generation.",
  minutes: 6,
  learningGoals: ["ENG-3.T Describe methods for conserving energy."],
  bigIdea:
    "To conserve energy, use less of it, or use devices that do the same job with less.",
  context:
    "Expect math. Watts, kilowatt-hours, and dollars appear in free-response questions almost every year.",
  sections: [
    section(
      "ways",
      "At home and across a country",
      [
        table(
          "Two scales",
          ["At home", "On a large scale"],
          [
            [
              "set the heat lower and the air conditioning higher",
              "build cars that go farther on each liter",
            ],
            ["use efficient appliances", "drive hybrids and battery electric cars"],
            [
              "use less water, since pumping and heating it takes energy",
              "run buses and trains",
            ],
            [
              "plant trees that shade the house in summer",
              "design green buildings with insulation and daylight",
            ],
          ],
        ),
        sort(
          "Home or large scale?",
          "Sort each method.",
          ["Around a home", "Large scale"],
          [
            [
              "Turning the thermostat down two degrees in winter",
              0,
              "One family can do this today.",
            ],
            [
              "A law that requires cars to use less fuel",
              1,
              "It changes millions of cars.",
            ],
            [
              "Planting a maple on the sunny side of a house",
              0,
              "This is conservation landscaping. Its leaves shade the house in summer and fall in winter.",
            ],
            ["Building a new subway line", 1, "A city or country has to do this."],
          ],
        ),
        [
          "Shade in summer, sun in winter",
          "Choose a tree that loses its leaves. An evergreen on the sunny side would block the winter sun and raise the cost of heating.",
        ],
      ],
      "Use less, or do the same with less.",
    ),
    section(
      "math",
      "Watts and dollars",
      [
        "Power is measured in watts. Energy is power multiplied by time, and an electric bill counts it in kilowatt-hours. First divide watts by 1,000, and then multiply by hours.",
        order(
          "What does a lamp cost?",
          "A 60 W lamp is on for 5 hours a day for a year, and electricity costs $0.12 per kWh. Put the steps in order.",
          [
            "60 W ÷ 1,000 = 0.060 kW",
            "0.060 kW × 5 h/day = 0.30 kWh/day",
            "0.30 kWh/day × 365 days = 109.5 kWh",
            "109.5 kWh × $0.12 = $13.14",
          ],
          "The step that people forget is the first one.",
        ),
        "A 9 W LED gives about the same light. It would use 16.4 kWh and cost $1.97, so it saves about $11 a year.",
        "Some devices draw power even when they are turned off, such as televisions and chargers. This is called phantom or vampire power.",
      ],
      "Kilowatts × hours × price.",
    ),
  ],
  terms: {
    "Energy conservation": "Using less energy.",
    "Energy efficiency": "The share of energy that does useful work.",
    "Kilowatt-hour (kWh)": "The energy that is used by 1,000 watts in one hour.",
    "Battery electric vehicle (BEV)":
      "A car that runs only on electricity from a battery.",
    "Hybrid vehicle": "A car that uses both a gasoline engine and an electric motor.",
    "Phantom power": "Electricity that a device uses while it is turned off.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "When does it pay off?",
      body: "A new refrigerator costs $600 and uses 400 kWh a year. The old one uses 1,000 kWh a year. Electricity costs $0.20 per kWh.",
      transferQuestion:
        "How many years will it take for the savings to pay for the new one?",
      feedback:
        "It saves 1,000 − 400 = 600 kWh a year. 600 × $0.20 = $120 a year. $600 ÷ $120 = 5 years.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6", "princeton-8"],
});
