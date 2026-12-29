import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("9.3", {
  summary:
    "Without greenhouse gases, the Earth would be frozen. The problem is not the effect. The problem is the extra.",
  minutes: 7,
  learningGoals: [
    "STB-4.C Identify the greenhouse gases.",
    "STB-4.D Identify the sources and potency of the greenhouse gases.",
  ],
  bigIdea:
    "Sunlight passes through the air, the ground gives off heat, and greenhouse gases send some of that heat back.",
  context:
    "Know the five gases, how they compare in strength, and why water vapor is a special case.",
  sections: [
    section(
      "how",
      "How it works",
      [
        image(
          "greenhouse",
          "The sun above a green curve of land under a layer of air with gas molecules. 1: a wide arrow from the sun reaches the ground. 2: an arrow bounces off the top of the air. 3: a wide red arrow rises from the ground to a gas molecule. 4: a red arrow goes from the molecule back to the ground. 5: a thin red arrow goes from the ground out to space.",
          "The greenhouse effect. Yellow arrows show sunlight, and red arrows show heat. Original drawing by Page One.",
          [
            "What would change in the picture if there were more greenhouse gas?",
            "Arrow 4 would be larger, and arrow 5 would be smaller. More heat would be sent back, and less would escape.",
          ],
        ),
        order(
          "The path of the energy",
          "Put the steps in order.",
          [
            "Sunlight passes through the atmosphere.",
            "The ground absorbs it and becomes warm.",
            "The ground gives off infrared radiation, which is heat.",
            "Greenhouse gases absorb much of the heat.",
            "They send heat out in all directions, some of it back to the ground.",
          ],
          "Light comes in, and heat goes out. Greenhouse gases let the first through and catch the second.",
        ),
        "This effect is natural. It keeps the average temperature at about 15°C. Without it, the average would be about −18°C.",
      ],
      "Light in, heat out, some heat back.",
    ),
    section(
      "gases",
      "Which gases, and how strong?",
      [
        table(
          "The main greenhouse gases",
          ["Gas", "Human sources", "Strength (GWP)"],
          [
            ["Carbon dioxide (CO₂)", "fossil fuels, deforestation", "1, the standard"],
            [
              "Methane (CH₄)",
              "cattle, landfills, rice fields, gas leaks",
              "about 25 to 30",
            ],
            ["Nitrous oxide (N₂O)", "fertilized soil", "about 270"],
            ["CFCs", "old coolants and sprays", "thousands"],
          ],
        ),
        "Global warming potential (GWP) compares how much heat a ton of a gas traps with a ton of carbon dioxide, usually over 100 years. Carbon dioxide has the lowest value here, but people release so much of it that it does the most warming.",
        "To compare emissions, multiply the mass by the GWP. If a farm releases 40 tons of methane with a GWP of 25, that equals 40 × 25 = 1,000 tons of CO₂.",
        [
          "And water vapor?",
          "Water vapor is a greenhouse gas too, and there is a great deal of it. But it stays in the air for only about ten days before it falls as rain, so it does not build up. It is not what drives the change.",
        ],
      ],
      "CFCs > nitrous oxide > methane > carbon dioxide, ton for ton.",
    ),
  ],
  terms: {
    "Greenhouse effect":
      "The warming of the Earth’s surface as gases in the air absorb and send back heat.",
    "Greenhouse gas": "A gas that absorbs heat given off by the Earth.",
    "Infrared radiation": "Heat energy that warm objects give off.",
    "Global warming potential (GWP)":
      "The heat that a gas traps compared with the same mass of carbon dioxide.",
    "Residence time": "The average time that a substance stays in a place.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Which cut helps more?",
      body: "Plan A cuts 300 tons of carbon dioxide a year. Plan B cuts 15 tons of methane, with a GWP of 25.",
      transferQuestion: "Which plan does more for the climate?",
      feedback:
        "Plan B: 15 × 25 = 375 tons of CO₂ equivalent. That is more than 300 tons, though the mass of the gas is much smaller.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
