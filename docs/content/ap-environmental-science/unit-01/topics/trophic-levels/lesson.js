import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.9", {
  summary:
    "How feeding levels organize an ecosystem, and why energy flows through while matter goes around.",
  minutes: 7,
  learningGoals: [
    "ENG-1.B Explain how energy flows and matter cycles through trophic levels.",
  ],
  bigIdea:
    "Matter is recycled, but energy is not. An ecosystem can run on the same atoms forever, but it needs new sunlight every day.",
  context:
    "You have followed four cycles of matter and measured the energy that producers store. This topic puts the two together.",
  sections: [
    section(
      "levels",
      "Each step is a trophic level.",
      [
        "A trophic level is an organism’s position in the flow of energy, counted by how many steps it is from the source.",
        table(
          "Trophic levels in a grassland",
          ["Level", "Role", "Example"],
          [
            ["1st", "Producer: makes its own food", "Grass"],
            ["2nd", "Primary consumer: eats producers", "Grasshopper"],
            ["3rd", "Secondary consumer: eats primary consumers", "Mouse"],
            ["4th", "Tertiary consumer: eats secondary consumers", "Hawk"],
          ],
        ),
        "Watch the numbers. A primary consumer is at the second trophic level, because producers are the first.",
        "Many animals feed at more than one level. A bear that eats berries is a primary consumer, and when it eats a salmon it is a higher-level one.",
        "Decomposers, such as fungi and bacteria, break down dead matter from every level and return nutrients to the soil.",
        sort(
          "Which role?",
          "Use only what the sentence tells you.",
          ["Producer", "Primary consumer", "Secondary consumer", "Decomposer"],
          [
            ["A caterpillar eats oak leaves.", 1, "It eats a producer."],
            ["Algae grow in a sunny pond.", 0, "They make their own food."],
            ["A warbler eats the caterpillar.", 2, "It eats a primary consumer."],
            ["Fungi break down a fallen oak.", 3, "They return nutrients to the soil."],
            ["Zooplankton eat algae.", 1, "They eat a producer."],
          ],
        ),
      ],
      "Producers are level 1, primary consumers level 2, secondary consumers level 3.",
    ),
    section(
      "energy-and-matter",
      "Energy flows, and matter cycles.",
      [
        "Energy enters most ecosystems as sunlight. Producers store some of it in chemical bonds. At each level, organisms use energy to live, and it leaves as heat. Heat cannot be turned back into food, so an ecosystem needs a steady supply of new energy.",
        "Matter is different. The carbon in a hawk came from a mouse, a grasshopper, grass, and the air. When the hawk dies, decomposers return its atoms to the soil and air, and grass can use them again. Atoms are conserved.",
        order(
          "The path of energy in a pond",
          "Put the steps in order.",
          [
            "Sunlight reaches the water",
            "Algae store some of the energy in sugars",
            "Water fleas eat the algae",
            "A small fish eats the water fleas",
            "A heron eats the fish",
          ],
          "At every step, much of the energy leaves as heat. No arrow goes from the heron back to the sun.",
        ),
      ],
      "Energy: one way, from sun to heat. Matter: round and round, with help from decomposers.",
    ),
  ],
  terms: {
    "Trophic level": "An organism’s position in a food chain.",
    "Primary consumer": "An animal that eats producers.",
    "Secondary consumer": "An animal that eats primary consumers.",
    "Tertiary consumer": "An animal that eats secondary consumers.",
    Decomposer:
      "An organism that breaks down dead matter and returns nutrients to the environment.",
    "Conservation of matter":
      "The rule that matter is not created or destroyed, only rearranged.",
  },
  connections: [
    {
      type: "Link",
      title: "Not every ecosystem runs on sunlight",
      body: "Near deep-sea vents, bacteria make food with energy from chemicals. The CED’s focus is on land and on the ocean near the surface, where the sun is the source.",
      transferQuestion:
        "Could an ecosystem last for years in a sealed glass jar on a windowsill?",
      feedback:
        "Yes, if it has producers and decomposers. Matter cycles inside the jar, and light keeps coming in through the glass. In a dark closet it would run out of energy.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
