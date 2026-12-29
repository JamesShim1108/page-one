import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.11", {
  summary:
    "The only thing that comes out of the exhaust pipe is water. So why isn’t every car a hydrogen car?",
  minutes: 5,
  learningGoals: [
    "ENG-3.P Describe the use of hydrogen fuel cells in power generation.",
    "ENG-3.Q Describe the effects of the use of hydrogen fuel cells in power generation on the environment.",
  ],
  bigIdea:
    "A fuel cell joins hydrogen and oxygen to make electricity and water. It is only as clean as the energy that made the hydrogen.",
  context:
    "Students miss this topic more than any other in the unit. The trouble is one idea: hydrogen carries energy, but it is not a source of it.",
  sections: [
    section(
      "cell",
      "How a fuel cell works",
      [
        image(
          "fuel-cell",
          "A box with two outer plates and a middle layer. Hydrogen enters from the left and oxygen from the right. Hydrogen ions cross the middle layer. Electrons travel through a wire above, past a lamp. Water leaves on the right.",
          "A hydrogen fuel cell. Original drawing by Page One.",
          [
            "What goes in, and what comes out?",
            "Hydrogen and oxygen go in. Electricity and water come out. Nothing is burned.",
          ],
        ),
        "Hydrogen gives up its electrons at one side of the cell. The electrons go around through a wire, and that flow is the electricity. The hydrogen then joins with oxygen from the air and becomes water.",
      ],
      "Hydrogen and oxygen in, water and electricity out.",
    ),
    section(
      "source",
      "Where the hydrogen comes from",
      [
        "There are no hydrogen wells to speak of. Hydrogen on Earth is nearly all locked up in water and in fuels such as methane, and it takes energy to get it out.",
        table(
          "Two ways to make hydrogen",
          ["Method", "Clean?"],
          [
            [
              "From natural gas",
              "no, it releases carbon dioxide. Most hydrogen is made this way",
            ],
            [
              "By splitting water with electricity",
              "only if the electricity comes from a clean source",
            ],
          ],
        ),
        sort(
          "Clean from start to finish?",
          "Follow the energy back to its source.",
          ["Yes, or nearly so", "No"],
          [
            [
              "Hydrogen made from water with wind power",
              0,
              "Neither step releases carbon dioxide.",
            ],
            ["Hydrogen made from natural gas", 1, "Making it releases carbon dioxide."],
            [
              "Hydrogen made from water with power from a coal plant",
              1,
              "The coal plant releases carbon dioxide.",
            ],
            [
              "Hydrogen made from water with power from a dam",
              0,
              "Falling water makes electricity with no fuel.",
            ],
          ],
        ),
        [
          "Look upstream",
          "“Hydrogen cars produce no pollution” is true at the exhaust pipe. For full credit, ask how the hydrogen was made.",
        ],
      ],
      "Check how the hydrogen was made.",
    ),
    section(
      "judge",
      "Why it is not everywhere",
      [
        "Fuel cells are expensive. Hydrogen is a light gas, so it has to be pressed or cooled to fit in a tank, and few stations sell it. And energy is lost at each step: making the hydrogen, storing it, and turning it back into electricity.",
      ],
      "Clean at the pipe, costly before it.",
    ),
  ],
  terms: {
    "Hydrogen fuel cell":
      "A device that joins hydrogen and oxygen to make electricity, with water as the only product.",
    Electrolysis: "The use of electricity to split water into hydrogen and oxygen.",
    "Energy carrier":
      "Something, such as hydrogen or electricity, that moves energy from a source to a user.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Follow the losses",
      body: "A wind farm makes 100 kWh. Turning it into hydrogen keeps 70% of the energy, and a fuel cell keeps 50% of that. (These figures are for practice.)",
      transferQuestion:
        "How much energy reaches the motor? Why might someone still choose hydrogen?",
      feedback:
        "100 × 0.70 × 0.50 = 35 kWh. Charging a battery would waste less. But hydrogen can be stored for months and refills a truck in minutes, so it may suit some uses better.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
