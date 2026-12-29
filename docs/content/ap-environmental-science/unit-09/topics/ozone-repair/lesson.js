import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("9.2", {
  summary:
    "Nearly every country on Earth agreed to stop making a useful chemical. The ozone layer is healing.",
  minutes: 4,
  learningGoals: [
    "STB-4.B Describe chemicals used to substitute for chlorofluorocarbons (CFCs).",
  ],
  bigIdea:
    "The world replaced CFCs with chemicals that spare the ozone layer, but some of the substitutes trap a great deal of heat.",
  context:
    "This is a short topic with one idea that the exam likes: a solution can cause another problem.",
  sections: [
    section(
      "treaty",
      "A treaty that worked",
      [
        "In 1987, countries signed the Montreal Protocol and agreed to phase out CFCs. In the end, every member of the United Nations joined. The amount of chlorine in the stratosphere has been falling since the late 1990s. Scientists expect the ozone layer to recover during this century.",
        "It takes this long because CFCs last for many decades. Some that were released in the 1970s are still there.",
      ],
      "Montreal Protocol, 1987: an end to CFCs.",
    ),
    section(
      "substitutes",
      "The trade-off",
      [
        table(
          "Three generations of coolant",
          ["Chemical", "Harms ozone?", "Traps heat?"],
          [
            ["CFCs", "yes, a great deal", "yes, a great deal"],
            ["HCFCs", "a little", "yes"],
            ["HFCs", "no", "yes, and some are thousands of times as strong as CO₂"],
          ],
        ),
        "HFCs contain no chlorine, so they do not harm ozone. That solved one problem and added to another. In 2016, countries agreed in Kigali, Rwanda, to cut the use of HFCs as well.",
        sort(
          "Which problem does it affect?",
          "Sort each action.",
          ["Ozone loss", "Climate change", "Both"],
          [
            [
              "Replacing HFCs with a coolant that traps little heat",
              1,
              "HFCs do not harm ozone, so only the climate gains.",
            ],
            [
              "Taking CFCs out of old refrigerators and destroying them",
              2,
              "CFCs destroy ozone and trap heat.",
            ],
            [
              "Burning less coal",
              1,
              "Carbon dioxide is a greenhouse gas and is not the cause of the ozone hole.",
            ],
            [
              "Banning a chlorine solvent that rises to the stratosphere but traps little heat",
              0,
              "Its chlorine destroys ozone.",
            ],
          ],
        ),
      ],
      "HFCs: good for ozone, bad for climate.",
    ),
  ],
  terms: {
    "Montreal Protocol":
      "The 1987 treaty that phased out CFCs and other chemicals that destroy ozone.",
    "Hydrofluorocarbon (HFC)":
      "A substitute for CFCs that does not harm ozone but is often a strong greenhouse gas.",
    "Phase out": "To stop using something in steps.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "An unintended consequence",
      body: "“Describe one advantage and one disadvantage of replacing CFCs with HFCs.”",
      transferQuestion: "Write an answer in two sentences.",
      feedback:
        "HFCs have no chlorine, so they do not destroy stratospheric ozone, and less UV light reaches the ground. But many HFCs are strong greenhouse gases, so they add to global warming if they leak.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9", "princeton-10"],
});
