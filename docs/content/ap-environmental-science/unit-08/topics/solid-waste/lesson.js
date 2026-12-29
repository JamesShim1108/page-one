import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.9", {
  summary:
    "A landfill is not a hole with trash in it. It is a machine for keeping trash away from water and air.",
  minutes: 7,
  learningGoals: [
    "STB-3.K Describe solid waste disposal methods.",
    "STB-3.L Describe the effects of solid waste disposal methods.",
  ],
  bigIdea:
    "Trash can be buried, burned, or dumped. Each choice moves the problem to the ground, the air, or the sea.",
  context:
    "Know the parts of a sanitary landfill and what each one prevents. Diagrams of landfills are common on the exam.",
  sections: [
    section(
      "landfill",
      "Inside a sanitary landfill",
      [
        image(
          "landfill",
          "A cross section of a landfill. 1: a green cover over the top. 2: a black layer along the sides and bottom. 3: pipes near the bottom that lead to a tank. 4: a pipe from the middle of the trash to a small power generator. 5: water in the ground below.",
          "A sanitary landfill in cross section. Original drawing by Page One.",
          [
            "Name each part, and say what it protects.",
            "1 is the cap, which keeps rain out. 2 is the liner of clay or plastic, which protects groundwater. 3 collects leachate. 4 collects methane, which can make electricity. 5 is the groundwater that all of this is meant to protect.",
          ],
        ),
        "Leachate is water that has trickled through trash and picked up chemicals. If the liner tears, it can reach the groundwater. Deep in a landfill, there is little oxygen, so trash rots slowly, and bacteria there release methane.",
        "How fast trash breaks down depends on what it is and on the conditions: microbes need water, warmth, and oxygen. Old newspapers have been dug up that could still be read.",
      ],
      "Cap, liner, leachate pipes, gas pipes.",
    ),
    section(
      "burn",
      "Burn it, or lose it",
      [
        table(
          "Compare the methods",
          ["Method", "For", "Against"],
          [
            [
              "Landfill",
              "cheap, and methane can be used",
              "leachate, methane, and it fills up",
            ],
            [
              "Incineration",
              "cuts the volume by up to 90%, and can make electricity",
              "air pollutants, and toxic ash",
            ],
            [
              "Dumping at sea",
              "cheap for the one who dumps",
              "animals eat plastic or are trapped in it",
            ],
          ],
        ),
        sort(
          "Which method causes it?",
          "Match each problem.",
          ["Landfill", "Incineration", "Dumping at sea"],
          [
            [
              "A turtle swallows a plastic bag and starves.",
              2,
              "The bag blocks its stomach.",
            ],
            [
              "Chemicals from trash reach a well.",
              0,
              "Leachate has passed through the liner.",
            ],
            ["Fine particles drift over a neighborhood.", 1, "They come from the smoke."],
            [
              "Plastic collects in slow currents in the middle of the Pacific.",
              2,
              "Floating trash is carried there from many coasts.",
            ],
          ],
        ),
      ],
      "Ground, air, or sea: choose your risk.",
    ),
    section(
      "special",
      "Trash that needs its own plan",
      [
        "Electronic waste, or e-waste, includes old phones, televisions, and computers. They hold lead, mercury, and cadmium, so they should not go into an ordinary landfill.",
        "Many landfills refuse tires. Tires that are dumped in piles hold rainwater, and mosquitoes breed in it. The mosquitoes can then spread disease.",
      ],
      "E-waste holds toxic metals. Tires breed mosquitoes.",
    ),
  ],
  terms: {
    "Solid waste": "Any discarded material that is not a liquid or a gas.",
    "Sanitary landfill":
      "A site where trash is buried with a liner, a cap, and systems to collect leachate and methane.",
    Leachate: "Water that has passed through trash and picked up pollutants.",
    Incineration: "The burning of waste at high temperature.",
    "E-waste": "Discarded electronic devices.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use a number",
      body: "A town makes 20,000 tons of trash a year. Its landfill has room for 260,000 tons more.",
      transferQuestion:
        "How many years are left? How many would there be if the town cut its trash by 35%?",
      feedback:
        "260,000 ÷ 20,000 = 13 years. With 35% less, it makes 20,000 × 0.65 = 13,000 tons a year, and 260,000 ÷ 13,000 = 20 years.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "princeton-9"],
});
