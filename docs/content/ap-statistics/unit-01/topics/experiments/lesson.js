import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.13", {
  summary:
    "Build an experiment that can say “caused,” and choose the right design for it.",
  minutes: 10,
  learningGoals: [
    "1.13.A Identify the elements of a well-designed experiment.",
    "1.13.B Identify the type of experimental design.",
    "1.13.C Justify the appropriateness of an experimental design.",
    "1.13.D Justify the conclusions of an experiment.",
  ],
  bigIdea:
    "Make the groups alike in every way but one. Then, if they end up different, that one thing is the likely reason.",
  context:
    "This topic finishes the unit. Unit 3 and Unit 4 will test if a difference is too large to be chance, but only a good design lets you say what caused it.",
  sections: [
    section(
      "four-principles",
      "Four things that a good experiment has.",
      [
        table(
          "The principles of experimental design",
          ["Principle", "What it means", "What it does"],
          [
            [
              "Comparison",
              "Two or more treatment groups",
              "Shows what would have happened without the treatment",
            ],
            [
              "Random assignment",
              "Chance decides who gets what",
              "Balances other variables, even ones that you did not think of",
            ],
            [
              "Replication",
              "Many units in each group",
              "Makes chance differences smaller",
            ],
            [
              "Direct control",
              "Keep other conditions the same",
              "Removes other reasons for a difference",
            ],
          ],
        ),
        order(
          "Randomly assign 40 subjects to two groups",
          "Put the steps in order.",
          [
            "Give each subject a different number from 1 to 40",
            "Use a random number generator to get 20 different numbers",
            "Those 20 subjects get treatment A",
            "The other 20 subjects get treatment B",
            "Compare the response in the two groups",
          ],
          "A full answer says how the numbers are chosen, that repeats are skipped, and which group gets which treatment.",
        ),
      ],
      "Compare, randomize, replicate, and control.",
    ),
    section(
      "blinding",
      "Placebos and blinding.",
      [
        "People often feel better just because they are being treated. This is the placebo effect. A placebo is a fake treatment, such as a pill with no medicine in it, that looks the same as the real one. Giving it to the control group makes the comparison fair.",
        "In a single-blind experiment, either the subjects or the people who measure the response do not know who got which treatment, but not both. In a double-blind experiment, neither knows.",
        [
          "Not every control group gets a placebo",
          "A control group gets a treatment to compare with. It can be a placebo, the usual treatment, or no treatment at all.",
        ],
      ],
      "Blinding keeps expectations from changing the results.",
    ),
    section(
      "designs",
      "Three designs.",
      [
        image(
          "designs",
          "Three panels. Completely randomized: all units are split by chance into treatments A and B. Randomized block: units are first put in two blocks, and each block is split by chance into A and B. Matched pairs: units are in pairs, and in each pair chance gives one A and the other B.",
          "Chance always decides. The designs differ in what happens first.",
        ),
        "In a completely randomized design, all of the units are assigned at random. In a randomized block design, you first group units that are alike in a way that should affect the response. Then you assign treatments at random within each block.",
        "A matched pairs design is a block design with two treatments and blocks of two. The pair can be two similar units, or one unit that gets both treatments in a random order.",
        sort(
          "Which design?",
          "Look at what happens before chance is used.",
          ["Completely randomized", "Randomized block", "Matched pairs"],
          [
            [
              "Each of 30 runners tries both shoes, in an order decided by a coin.",
              2,
              "Each runner gets both treatments.",
            ],
            [
              "60 patients are assigned at random to one of three drugs.",
              0,
              "There is no grouping first.",
            ],
            [
              "Plants are grouped by sunny or shady spots. In each group, fertilizer is assigned at random.",
              1,
              "Sun and shade are the blocks.",
            ],
            [
              "Twins: in each pair, a coin decides who gets which diet.",
              2,
              "Each pair of twins is a block of two.",
            ],
          ],
        ),
      ],
      "Block first on what you know. Randomize for what you do not.",
    ),
    section(
      "why-block",
      "Why block?",
      [
        "Suppose that a new study method is tested on 20 freshmen and 20 seniors. Seniors will score higher whatever method they use. If you ignore this, the difference between grades makes the scores vary a lot and hides the effect of the method.",
        "If you block by grade, you compare freshmen with freshmen and seniors with seniors. The variation from grade is set aside, and the effect of the method is easier to see.",
        [
          "Block on something that matters",
          "The blocking variable should be related to the response. Blocking by eye color would add work and tell you nothing. Also, blocking does not replace random assignment. It happens first.",
        ],
        "At the end, remember the two permissions from Topic 1.10. Random assignment lets you say “caused.” If the units were volunteers, the claim is about people like them.",
      ],
      "Blocking removes a known source of variation, so the comparison is more precise.",
    ),
  ],
  terms: {
    "Control group":
      "A group that gives a baseline to compare with, such as a placebo or the usual treatment.",
    Placebo: "A fake treatment that looks like the real one.",
    "Placebo effect": "A response to being treated, even when the treatment is fake.",
    "Single-blind":
      "A design in which either the subjects or the people who measure the response do not know the treatments, but not both.",
    "Double-blind":
      "A design in which neither the subjects nor the people who measure the response know the treatments.",
    Replication: "Using many experimental units in each treatment group.",
    "Extraneous variable":
      "A variable that is not being studied but can affect the response.",
    Block:
      "A group of units that are alike in a way that is expected to affect the response.",
    "Matched pairs":
      "A block design with two treatments, in which each pair, or each unit, gets both.",
  },
  connections: [
    {
      type: "Compare",
      title: "Strata and blocks",
      body: "Both put similar units together first. The difference is the job. Strata are used to choose a sample. Blocks are used to assign treatments. If a question is about selecting, say strata. If it is about an experiment, say blocks.",
      transferQuestion:
        "An experiment tests two brands of tires on 12 cars. Why might each car get one tire of each brand?",
      feedback:
        "Cars and drivers differ. If each car has both brands, the brands are compared under the same conditions. This is matched pairs. Chance should decide which side each brand goes on.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
