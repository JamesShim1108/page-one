import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.8", {
  summary:
    "The sun can warm a floor, heat a tank, or push electrons through a wire. These are three different systems.",
  minutes: 6,
  learningGoals: [
    "ENG-3.J Describe the use of solar energy in power generation.",
    "ENG-3.K Describe the effects of the use of solar energy in power generation on the environment.",
  ],
  bigIdea:
    "Passive solar uses design, active solar uses pumps, and photovoltaic cells make electricity.",
  context:
    "Most lost points come from mixing up these three. Use the drawing until you can sort any example.",
  sections: [
    section(
      "three",
      "Three systems",
      [
        image(
          "solar-house",
          "Three houses. Passive: sunlight enters a window and warms the floor. Active: a panel on the roof heats a liquid, and a pump moves it through pipes to a tank. Photovoltaic: a panel on the roof is wired to a lamp.",
          "Three ways to use the sun. Original drawing by Page One.",
          [
            "Which house would still have warm water at midnight? Why?",
            "The active one. It stores heated liquid in a tank. The others need sunlight at that moment, unless a battery is added.",
          ],
        ),
        table(
          "How to tell them apart",
          ["System", "Moving parts?", "What you get"],
          [
            [
              "Passive",
              "none",
              "heat, right away. It cannot be collected or stored for later",
            ],
            ["Active", "pumps or fans", "heat in a liquid, which can be stored"],
            ["Photovoltaic (PV)", "none", "electricity, straight from light"],
          ],
        ),
        sort(
          "Which system is it?",
          "Sort each example.",
          ["Passive", "Active", "Photovoltaic"],
          [
            [
              "Large windows face south and warm a stone floor.",
              0,
              "Only the design of the house does the work.",
            ],
            [
              "A pump sends water through black pipes on a roof and into a tank.",
              1,
              "It uses equipment to collect and store heat.",
            ],
            [
              "A panel on a road sign charges a battery.",
              2,
              "Light becomes electricity.",
            ],
            [
              "A roof hangs over the windows to block the high summer sun.",
              0,
              "This is part of passive design too.",
            ],
          ],
        ),
      ],
      "Design, pump, or electricity.",
    ),
    section(
      "effects",
      "Clean, with limits",
      [
        image(
          "solar-farm",
          "A satellite image of a dark, stepped shape made of thousands of panels on pale desert beside bare mountains.",
          "The Desert Sunlight solar farm in California, 2015. It covers about 16 km². NASA and the ASTER Science Team, public domain.",
          [
            "What was on this land before? What might live there?",
            "It was desert. Tortoises, lizards, and slow-growing plants live in this kind of place, and they lose their habitat when it is cleared and fenced.",
          ],
        ),
        "Solar systems make no air pollution as they run. Their use is limited by sunlight: night, clouds, winter, and distance from the equator. They can be expensive to buy, though the price of panels has fallen a great deal. Large solar farms can harm desert ecosystems.",
        [
          "Panels do not boil water",
          "Some students write that PV panels heat water to spin a turbine. They do not. Another kind of plant uses mirrors to do that. PV cells have no steam and no turbine.",
        ],
      ],
      "No smoke, but it needs sun, money, and space.",
    ),
  ],
  terms: {
    "Photovoltaic cell": "A device that turns light directly into electricity.",
    "Active solar energy system":
      "A system that uses pumps or other equipment to collect and store heat from the sun.",
    "Passive solar energy system":
      "A design that takes in heat from the sun with no mechanical equipment.",
    Intermittent: "Not available all the time.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "How big an array?",
      body: "A family uses 24 kWh a day. One panel makes 0.4 kW in full sun, and their roof gets 5 hours of full sun a day.",
      transferQuestion: "How many panels do they need?",
      feedback: "Each panel makes 0.4 kW × 5 h = 2 kWh a day. 24 ÷ 2 = 12 panels.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6", "princeton-8", "nasa-solar"],
});
