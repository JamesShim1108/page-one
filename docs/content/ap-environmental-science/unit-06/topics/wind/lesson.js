import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.12", {
  summary:
    "How wind turbines generate electricity, and the benefits and drawbacks of wind power.",
  minutes: 4,
  learningGoals: [
    "ENG-3.R Describe the use of wind energy in power generation.",
    "ENG-3.S Describe the effects of the use of wind energy in power generation on the environment.",
  ],
  bigIdea:
    "A wind turbine turns the energy of moving air into electricity with no fuel and no emissions. It works only when the wind blows.",
  context:
    "This is the simplest of the turbine topics. Know the chain, two benefits, and two drawbacks.",
  sections: [
    section(
      "how",
      "From breeze to battery",
      [
        order(
          "Inside a wind turbine",
          "Put the steps in order.",
          [
            "The sun heats the Earth unevenly.",
            "Air moves from high pressure to low pressure.",
            "The moving air pushes the blades.",
            "The blades turn a shaft that spins a generator.",
            "The generator makes electricity.",
          ],
          "The first two steps are from Unit 4. Wind power is solar power, one step removed.",
        ),
        "Good sites have strong, steady wind: open plains, ridges, and shallow seas. Wind over the sea is steadier, but it costs more to build and repair turbines there.",
      ],
      "Moving air has kinetic energy, and blades catch it.",
    ),
    section(
      "judge",
      "Good and bad",
      [
        sort(
          "Benefit or drawback?",
          "Sort each fact.",
          ["Benefit", "Drawback"],
          [
            [
              "Bats and birds are killed when they fly into the blades.",
              1,
              "This is the drawback that the course description names.",
            ],
            [
              "Farmers can grow crops between the towers.",
              0,
              "The towers themselves cover little land.",
            ],
            ["Turbines make no electricity on a still day.", 1, "Wind is intermittent."],
            [
              "Turbines release no carbon dioxide while they run.",
              0,
              "They burn no fuel.",
            ],
          ],
        ),
        table(
          "Reduce the harm",
          ["Problem", "Step that helps"],
          [
            [
              "Birds and bats",
              "place turbines away from migration routes, and slow them on nights when bats fly",
            ],
            [
              "Still days",
              "join wind farms in different places, or store energy in batteries",
            ],
          ],
        ),
        [
          "“It looks ugly” rarely earns a point",
          "If a question asks for an environmental drawback, name the harm to birds and bats or to habitat. Noise and looks are social concerns.",
        ],
      ],
      "Clean and renewable, but not constant, and risky for birds and bats.",
    ),
  ],
  terms: {
    "Wind turbine": "A machine that uses moving air to spin a generator.",
    "Wind farm": "A group of wind turbines in one place.",
    "Kinetic energy": "The energy of motion.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Capacity and reality",
      body: "A turbine can make 3 MW at most. Over a year, it makes 35% of what it would make if it ran at full power all the time.",
      transferQuestion: "How many megawatt-hours does it make in a year of 8,760 hours?",
      feedback: "3 MW × 8,760 h × 0.35 = 9,198 MWh, or about 9,200 MWh.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
