import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.6", {
  summary:
    "Clean air costs money at the source. Dirty air costs more, but someone else pays.",
  minutes: 6,
  learningGoals: ["STB-2.G Explain how air pollutants can be reduced at the source."],
  bigIdea:
    "Match the device to the pollutant: know what goes in, what comes out, and where it is used.",
  context:
    "Naming a device is worth little by itself. Say how it works and which pollutant it removes.",
  sections: [
    section(
      "cars",
      "On the road",
      [
        table(
          "Two devices for gasoline",
          ["Device", "Where", "What it does"],
          [
            [
              "Catalytic converter",
              "in the exhaust of a car",
              "changes CO, NOₓ, and hydrocarbons into CO₂, N₂, O₂, and water",
            ],
            [
              "Vapor recovery nozzle",
              "on a gasoline pump",
              "catches fumes (VOCs) before they reach the air",
            ],
          ],
        ),
        [
          "It does not remove carbon dioxide",
          "A catalytic converter makes exhaust less toxic. It still gives off CO₂, so it helps with smog and not with climate change.",
        ],
      ],
      "Converter in the car, nozzle at the pump.",
    ),
    section(
      "plants",
      "At the power plant",
      [
        image(
          "air-cleaners",
          "Two tanks. In A, dirty smoke enters from the side and water sprays down from the top. Sludge collects at the bottom, and clean air leaves at the top. In B, smoke passes between a wire and two charged plates. Particles stick to the plates, and ash falls to the bottom.",
          "Two devices that clean smoke. Original drawing by Page One.",
          [
            "Which one is a wet scrubber? Which is an electrostatic precipitator? Which could remove sulfur dioxide?",
            "A is the wet scrubber, and B is the electrostatic precipitator. The scrubber can remove sulfur dioxide, because a gas can react with the spray. The plates catch only particles.",
          ],
        ),
        table(
          "Devices at a power plant",
          ["Device", "Removes", "How"],
          [
            [
              "Scrubber, wet or dry",
              "SO₂ and particulates",
              "a spray or powder, often with lime, reacts with the gas",
            ],
            [
              "Electrostatic precipitator",
              "particulates",
              "gives them a charge, so that they stick to plates",
            ],
          ],
        ),
        "Both leave waste, sludge or ash, which has to go somewhere safe.",
      ],
      "Scrubbers take gas and dust. Plates take dust.",
    ),
    section(
      "policy",
      "Without a device",
      [
        sort(
          "Which kind of method?",
          "Sort each one.",
          ["Regulation", "Conservation", "Alternative fuel"],
          [
            ["A law limits the sulfur in diesel", 0, "The government sets the limit."],
            [
              "A family insulates its house and uses less heat",
              1,
              "They use less energy.",
            ],
            [
              "A city buys electric buses that charge from wind power",
              2,
              "A cleaner source takes the place of diesel.",
            ],
            [
              "A state tests the exhaust of cars every year",
              0,
              "It is a rule that drivers have to follow.",
            ],
          ],
        ),
        "In 1990, a U.S. law gave each power plant a limited number of permits to release SO₂. Plants that cut their pollution could sell extra permits. This plan, called cap and trade, lowered emissions at a lower cost than expected.",
      ],
      "Rules, saving energy, or a cleaner fuel.",
    ),
  ],
  terms: {
    "Catalytic converter":
      "A device in a car that changes CO, NOₓ, and hydrocarbons into less harmful gases.",
    Scrubber:
      "A device that removes gases or particulates from smoke, often with a spray of water and lime.",
    "Electrostatic precipitator":
      "A device that uses an electric charge to collect particulates.",
    "Vapor recovery nozzle":
      "A nozzle on a gasoline pump that keeps fumes from escaping.",
    "Cap and trade":
      "A plan that limits total pollution and lets companies buy and sell permits.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the data",
      body: "A coal plant released 12,000 tons of SO₂ and 3,000 tons of particulates a year. After it added one device, it released 1,200 tons of SO₂ and 900 tons of particulates.",
      transferQuestion: "Which device did it add? Find the percent decrease in SO₂.",
      feedback:
        "A scrubber, because SO₂ is a gas and an electrostatic precipitator would not remove it. (12,000 − 1,200) ÷ 12,000 × 100 = 90%.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
