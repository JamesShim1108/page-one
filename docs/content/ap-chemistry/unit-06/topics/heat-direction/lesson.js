import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "A hand warmer gets hot. A cold pack gets cold. In both, energy moves, and the direction is what matters.",
  minutes: 6,
  learningGoals: [
    "6.1.A Explain the relationship between experimental observations and energy changes associated with a chemical or physical transformation.",
  ],
  bigIdea:
    "Exothermic: the system gives energy to its surroundings. Endothermic: the system takes energy in.",
  context:
    "In Unit 5, energy decided how fast a reaction goes. In this unit, you will count how much energy goes in or comes out.",
  sections: [
    section(
      "system",
      "Draw a line around the system",
      [
        "The system is what you are studying, usually the particles that react. Everything else is the surroundings: the water, the cup, the thermometer, and your hand.",
        "If the thermometer goes up, the surroundings have gained energy. That energy came from the system, so the process is exothermic. If the thermometer goes down, the system has taken energy in, and the process is endothermic.",
        sort(
          "Which way does energy go?",
          "Think about the surroundings.",
          ["Exothermic", "Endothermic"],
          [
            ["A candle burns.", 0, "It heats the air around it."],
            [
              "Ice melts in your hand.",
              1,
              "The ice takes energy from your hand, which feels cold.",
            ],
            [
              "Steam condenses on a window.",
              0,
              "The particles give up energy as they come together.",
            ],
            [
              "A cold pack is squeezed, and its salt dissolves.",
              1,
              "The water gets colder.",
            ],
          ],
        ),
        [
          "The thermometer is not in the system",
          "It measures the surroundings. A reaction that feels cold is one that is taking energy in.",
        ],
      ],
      "Surroundings warm up: exothermic.",
    ),
    section(
      "where",
      "Where does the energy come from?",
      [
        "It takes energy to pull particles apart, and energy is released when they come together. This is true of bonds between atoms and of forces between molecules.",
        "If the new attractions release more than the old ones cost, the extra energy leaves the system. If they release less, the system has to take energy in.",
      ],
      "Breaking costs. Forming pays.",
    ),
    section(
      "dissolving",
      "Dissolving can go either way",
      [
        "To dissolve a salt, you have to pull its ions apart and push water molecules aside. Both cost energy. Then water molecules gather around the ions, and this releases energy.",
        order(
          "Why does dissolving NH₄NO₃ cool the water?",
          "Put the ideas in order.",
          [
            "Ions are pulled apart. This costs energy.",
            "Water molecules surround the ions. This releases energy.",
            "The second amount is smaller than the first.",
            "The system takes the rest from the water.",
            "The water gets colder.",
          ],
          "For CaCl₂, the second amount is larger, and the water gets hot.",
        ),
      ],
      "Compare the cost with the payment.",
    ),
  ],
  terms: {
    System: "The part of the world that you study, such as the reacting particles.",
    Surroundings: "Everything outside the system.",
    Exothermic: "Releasing energy to the surroundings.",
    Endothermic: "Absorbing energy from the surroundings.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say who gains and who loses",
      body: "“The reaction got hot” is not clear. Name the system and the surroundings.",
      transferQuestion:
        "Two solutions are mixed in a cup, and the temperature rises from 22 to 28°C. Describe the energy transfer.",
      feedback:
        "The reaction (the system) released energy to the solution (the surroundings). The temperature of the solution rose, so the reaction is exothermic.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
