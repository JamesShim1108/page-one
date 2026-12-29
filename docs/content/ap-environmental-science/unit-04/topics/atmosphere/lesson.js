import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary: "What air is made of, and how temperature divides the atmosphere into layers.",
  minutes: 8,
  learningGoals: [
    "ERT-4.D Describe the structure and composition of the Earth’s atmosphere.",
  ],
  bigIdea:
    "The atmosphere has layers because the temperature changes direction as you go up. Each turn marks the start of a new layer.",
  context:
    "Units 7 and 9 are about air pollution, ozone, and climate change. To follow them, you need to know which layer you are in.",
  sections: [
    section(
      "composition",
      "Mostly nitrogen.",
      [
        table(
          "Gases in dry air",
          ["Gas", "Share of dry air", "Why it matters"],
          [
            ["Nitrogen, N₂", "About 78%", "Plants cannot use it until bacteria fix it"],
            ["Oxygen, O₂", "About 21%", "Needed for cellular respiration"],
            ["Argon, Ar", "About 0.9%", "Does not react"],
            [
              "Carbon dioxide, CO₂",
              "About 0.04%",
              "Used in photosynthesis, and a greenhouse gas",
            ],
          ],
        ),
        "Air also holds water vapor, from almost none over a desert to about 4% over a warm sea.",
        [
          "A small share can have a large effect",
          "CO₂ is only about 0.04% of the air, but it absorbs heat that nitrogen and oxygen let through. The share of a gas does not tell you how important it is.",
        ],
      ],
      "78% nitrogen, 21% oxygen, and 1% everything else.",
    ),
    section(
      "layers",
      "Colder, warmer, colder, warmer.",
      [
        graph(
          "Temperature at each height in the atmosphere (standard values, simplified)",
          "A line that zigzags as height increases. The temperature falls from 15°C at the ground to −57°C at 12 km, rises to about −3°C at 50 km, falls to about −86°C at 85 km, and then rises again.",
          [-100, 60],
          [0, 120],
          {
            axisLabels: { x: "temperature (°C)", y: "height (km)" },
            ticks: { x: 20, y: 20 },
            height: 420,
            segments: [
              {
                from: [15, 0],
                to: [-57, 12],
                label: "troposphere",
                labelAt: -30,
                labelPosition: "ne",
              },
              { from: [-57, 12], to: [-57, 20] },
              {
                from: [-57, 20],
                to: [-3, 48],
                label: "stratosphere",
                labelAt: -40,
                labelPosition: "nw",
              },
              { from: [-3, 48], to: [-3, 51] },
              {
                from: [-3, 51],
                to: [-86, 85],
                label: "mesosphere",
                labelAt: -55,
                labelPosition: "sw",
              },
              { from: [-86, 85], to: [-86, 92] },
              {
                from: [-86, 92],
                to: [50, 116],
                label: "thermosphere",
                labelAt: -5,
                labelPosition: "nw",
              },
            ],
          },
        ),
        table(
          "The layers from the ground up",
          ["Layer", "Temperature as you go up", "What to remember"],
          [
            ["Troposphere", "Falls", "Weather happens here, and it has most of the air"],
            ["Stratosphere", "Rises", "The ozone layer is here, and it absorbs UV"],
            ["Mesosphere", "Falls", "The coldest layer. Meteors burn up here"],
            ["Thermosphere", "Rises", "Absorbs X-rays and strong UV. Auroras form here"],
            ["Exosphere", "Hardly any air", "Fades into space"],
          ],
        ),
        order(
          "Travel upward",
          "Put the layers in order, starting from the ground.",
          ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere", "Exosphere"],
          "One way to remember them: The Strong Man’s Thumb Extends.",
        ),
        "Why does the temperature change direction? The ground is heated by the sun and warms the air above it, so the troposphere is warmest at the bottom. In the stratosphere, ozone absorbs ultraviolet light and turns it into heat, so it is warmer near the top.",
      ],
      "Temperature falls, rises, falls, rises. Ozone is the reason for the first rise.",
    ),
  ],
  terms: {
    Troposphere: "The lowest layer of the atmosphere, where weather happens.",
    Stratosphere:
      "The second layer, which holds the ozone layer and gets warmer with height.",
    Mesosphere: "The third and coldest layer.",
    Thermosphere: "The fourth layer, where strong radiation from the sun is absorbed.",
    Exosphere: "The outermost layer, which fades into space.",
    "Ozone layer":
      "A region of the stratosphere with ozone that absorbs ultraviolet light.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Good up high, bad nearby",
      body: "Ozone in the stratosphere protects living things from UV. Ozone in the troposphere is a pollutant that harms lungs and crops. The gas is the same. Only the place is different.",
      transferQuestion:
        "A weather balloon rises, and the temperature falls until 12 km. Then it begins to rise. Which layer has the balloon entered, and why is it warmer?",
      feedback:
        "The stratosphere. Ozone there absorbs ultraviolet light, which warms the air.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
