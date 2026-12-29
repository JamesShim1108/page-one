import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("9.1", {
  summary:
    "A layer of gas 20 kilometers up keeps sunlight from killing you. In the 1980s, scientists found a hole in it.",
  minutes: 6,
  learningGoals: [
    "STB-4.A Explain the importance of stratospheric ozone to life on Earth.",
  ],
  bigIdea:
    "Ozone in the stratosphere stops most ultraviolet light. Chlorine from CFCs destroys it.",
  context:
    "Ozone loss and climate change are two problems with two causes. Mixing them up is the most common mistake in this unit.",
  sections: [
    section(
      "shield",
      "What the ozone layer does",
      [
        "The stratosphere begins about 10 to 15 kilometers above the ground. Ozone there, O₃, absorbs most of the sun’s ultraviolet (UV) light. Life could not spread onto land until this layer had formed.",
        table(
          "With less ozone, more UV reaches us",
          ["Who", "What happens"],
          [
            ["People", "more skin cancer and cataracts, which cloud the eyes"],
            ["Plants", "less photosynthesis and smaller harvests"],
            ["Plankton", "damage at the base of ocean food webs"],
          ],
        ),
        [
          "Two problems, not one",
          "Less ozone means more ultraviolet light. More greenhouse gas means more trapped heat. The hole in the ozone layer is not what warms the Earth.",
        ],
      ],
      "Ozone blocks UV. It is not a blanket for heat.",
    ),
    section(
      "loss",
      "How it is destroyed",
      [
        image(
          "ozone-hole",
          "A color map of the Southern Hemisphere seen from above the South Pole. A large area of dark blue and purple covers Antarctica, and green and yellow surround it.",
          "Ozone over Antarctica on September 12, 2010. Blue and purple show the least ozone. NASA, public domain.",
          [
            "The hole forms every year in August to October. Which season is that in Antarctica?",
            "The end of winter and the beginning of spring. Sunlight returns then and sets off the reactions that destroy ozone.",
          ],
        ),
        order(
          "How one CFC molecule destroys ozone",
          "Put the steps in order.",
          [
            "CFCs from spray cans and refrigerators drift up to the stratosphere.",
            "Ultraviolet light breaks a chlorine atom off a CFC.",
            "The chlorine atom takes an oxygen atom from an ozone molecule.",
            "The chlorine lets go of the oxygen and is free again.",
            "The same chlorine atom destroys another ozone molecule.",
          ],
          "Because chlorine is not used up, one atom can destroy thousands of ozone molecules.",
        ),
        "The hole is deepest over Antarctica. In the dark winter, ice crystals form in very cold clouds and hold chlorine. When the sun returns in spring, the crystals melt, and the chlorine is set free at once. So natural conditions make the effect of human chemicals worse.",
      ],
      "CFCs, UV, chlorine, and one atom that never stops.",
    ),
  ],
  terms: {
    "Stratospheric ozone": "Ozone high in the atmosphere that absorbs ultraviolet light.",
    "Chlorofluorocarbon (CFC)":
      "A human-made chemical, once used in refrigerators and spray cans, that destroys ozone.",
    "Ultraviolet (UV) light": "High-energy light from the sun that can damage cells.",
    Cataract: "A clouding of the lens of the eye.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Good and bad ozone",
      body: "A student writes, “Ozone from cars will rise and fix the hole in the ozone layer.”",
      transferQuestion: "What are the two mistakes?",
      feedback:
        "Cars do not release ozone. It forms near the ground from NOₓ and VOCs. And it breaks down long before it could reach the stratosphere, so it harms our lungs and does nothing for the ozone layer.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9", "princeton-9", "nasa-ozone"],
});
