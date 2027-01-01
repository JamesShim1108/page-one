import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.6", {
  summary:
    "How checkpoints, cyclins, and kinases regulate the cell cycle, and what occurs when regulation fails.",
  minutes: 9,
  learningGoals: [
    "4.6.A Describe the role of checkpoints in regulating the cell cycle.",
    "4.6.B Describe the effects of disruptions to the cell cycle on the cell or organism.",
  ],
  bigIdea:
    "A cell checks its work before each big step. If something is wrong, it repairs it, waits, or dies. Cancer begins when the guards stop asking.",
  context:
    "You do not need to know the names of the different cyclins, their partners, or growth factors. The CED says that this is beyond the exam. You need to know what the system does.",
  sections: [
    section(
      "checkpoints",
      "Three checkpoints.",
      [
        image(
          "cycle-checkpoints",
          "A ring divided into G1, S, G2, and M, with arrows going around it. Three gates stand on the ring: one near the end of G1, one near the end of G2, and one in the middle of M. A side road marked G0 leaves the ring before the first gate.",
          "The cell cycle and its three checkpoints. Original drawing by Page One.",
          [
            "Why does the side road to G0 leave before the first gate?",
            "The G1 checkpoint is where the cell decides whether to divide at all. A cell that does not get a signal to go on leaves the cycle here.",
          ],
        ),
        table(
          "What each guard asks",
          ["Checkpoint", "The question", "If the answer is no"],
          [
            [
              "G1",
              "Is the cell big enough, healthy, and told to divide?",
              "It waits, or goes into G0",
            ],
            [
              "G2",
              "Was all of the DNA copied without damage?",
              "It stops and repairs the DNA",
            ],
            [
              "M (spindle)",
              "Is every chromosome attached to the spindle?",
              "The chromatids are not allowed to separate",
            ],
          ],
        ),
      ],
      "G1: should we? G2: did we copy it right? M: is everyone attached?",
    ),
    section(
      "cyclins",
      "What pushes the cycle on.",
      [
        "The engine is a pair of proteins. One is a kinase, called a cyclin-dependent kinase, or CDK. It is there all the time, but it cannot work alone. Its partner is a cyclin, and the amount of cyclin rises and falls during the cycle.",
        "When there is enough cyclin, it binds to the CDK and switches it on. The CDK then adds phosphates to other proteins, and the cell moves to the next stage. Then the cyclin is destroyed, and the CDK is off again.",
        [
          "Why bother to destroy it?",
          "If cyclin stayed, the cell would be told to go on and on. Building it slowly and destroying it quickly works like a timer that resets itself.",
        ],
      ],
      "Cyclin levels change. CDK levels do not. Together, they push the cell on.",
    ),
    section(
      "failure",
      "When control is lost.",
      [
        "DNA gets damaged every day, by sunlight, by chemicals, and by chance. A cell that finds damage it cannot repair usually kills itself by apoptosis. The organism loses one cell and is safer for it.",
        "Proteins that slow the cycle or start apoptosis are called tumor suppressors. The best known is p53. If both copies of its gene are broken, a cell with damaged DNA may go on dividing. Its daughters carry the damage and collect more. This is one of the roads to cancer.",
        sort(
          "Which way does it push?",
          "Would each change make a cell divide more, or less?",
          ["More division", "Less division"],
          [
            ["A mutation destroys the working p53 in a cell.", 0, "A brake is gone."],
            [
              "A receptor for a growth signal is stuck on.",
              0,
              "The cell is told to divide all the time.",
            ],
            [
              "A drug blocks the CDK that starts S.",
              1,
              "The cell cannot pass the first gate.",
            ],
            [
              "Cyclin is no longer destroyed after it has done its work.",
              0,
              "The signal to go on does not end.",
            ],
            [
              "A drug keeps spindle fibers from attaching to chromosomes.",
              1,
              "The M checkpoint holds the cell.",
            ],
          ],
        ),
        [
          "A failed checkpoint does not always mean cancer",
          "Fiveable lists this as a common mistake. A disrupted cycle can also end in apoptosis. Several controls usually have to fail in the same cell before a tumor grows.",
        ],
      ],
      "Broken control can lead to cancer, or to the death of the cell.",
    ),
  ],
  terms: {
    Checkpoint:
      "A point at which the cell cycle stops unless certain conditions have been met.",
    Cyclin:
      "A protein whose amount rises and falls during the cell cycle and that switches on a CDK.",
    "Cyclin-dependent kinase (CDK)":
      "A kinase that works only when a cyclin is bound to it and that moves the cell to the next stage.",
    "Tumor suppressor":
      "A protein, such as p53, that slows the cell cycle or starts apoptosis.",
    Cancer: "A disease in which cells divide without normal control.",
  },
  connections: [
    {
      type: "Medicine",
      title: "Why hair falls out",
      body: "Many drugs for cancer attack cells that are dividing. They do not know which cells belong to a tumor. Cells at the roots of the hair and in the lining of the intestine also divide quickly.",
      transferQuestion:
        "Why do nerve and muscle cells suffer less from drugs that stop the copying of DNA?",
      feedback:
        "Most of them are in G0. They are not copying their DNA, so a drug that acts in S has little to act on. This is also why some slow tumors are hard to treat.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
