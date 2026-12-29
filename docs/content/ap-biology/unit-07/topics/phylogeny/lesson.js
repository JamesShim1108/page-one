import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.9", {
  summary:
    "A family tree for species, and the one mistake that nearly everyone makes when reading it.",
  minutes: 9,
  learningGoals: [
    "7.9.A Describe the types of evidence that can be used to infer an evolutionary relationship.",
    "7.9.B Explain how phylogenetic trees and cladograms can be used to infer evolutionary relatedness.",
  ],
  bigIdea:
    "To see how close two species are, do not look at the tips. Go back to where their branches meet.",
  context: "You have collected the evidence. This is how biologists draw what it says.",
  sections: [
    section(
      "read",
      "How to read one",
      [
        image(
          "cladogram-vertebrates",
          "A cladogram with five animals at the tips. The lamprey branches off first. Then a mark for jaws, and the salmon branches off. Then a mark for four limbs, and the frog branches off. Then a mark for an amniotic egg, and the line splits into the lizard and the mouse. A mark for hair is on the mouse’s own branch.",
          "A cladogram of five animals. A mark shows where a trait first appeared. Original drawing by Page One.",
          [
            "Is the frog more closely related to the salmon or to the mouse?",
            "To the mouse. The node that the frog shares with the mouse is more recent than the one that it shares with the salmon.",
          ],
        ),
        "Each node is a common ancestor. The more recent the node that two species share, the more closely they are related. To list the traits of an animal, start at the root and walk to its tip, collecting every mark that you pass. The frog has jaws and four limbs. It has no amniotic egg.",
        [
          "The mistake",
          "The frog and the lizard are side by side, and so are the frog and the salmon. This means nothing. You can turn the branches at any node, like a mobile that hangs from the ceiling, and the relationships stay the same.",
        ],
      ],
      "Follow the branches back until they meet.",
    ),
    section(
      "build",
      "How to build one",
      [
        table(
          "Derived traits (+ means present)",
          ["Species", "A", "B", "C"],
          [
            ["Outgroup", "−", "−", "−"],
            ["1", "+", "−", "−"],
            ["2", "+", "+", "−"],
            ["3", "+", "+", "+"],
          ],
        ),
        "The outgroup is the lineage least closely related to the rest. It shows you what the others were like before the new traits appeared. A trait that is new and shared, a shared derived character, marks a group. Species 1, 2, and 3 share A. Species 2 and 3 share B, so they had a common ancestor that species 1 did not.",
        order(
          "From a table to a tree",
          "Put the steps in order.",
          [
            "Find the outgroup, which has none of the derived traits.",
            "Find the trait that all of the others share, and mark it first.",
            "Split off the species that has only that trait.",
            "Go on with the next trait until every species has a branch.",
          ],
          "Fewest derived traits branch off first.",
        ),
        "DNA works in the same way, with thousands of characters. It is usually more reliable than looks.",
      ],
      "Shared new traits make a group.",
    ),
    section(
      "kinds",
      "Trees and cladograms",
      [
        sort(
          "Which one is it?",
          "Sort each statement.",
          ["Phylogenetic tree only", "Both"],
          [
            [
              "The lengths of its branches show time or the amount of change.",
              0,
              "A cladogram shows only the order of branching.",
            ],
            ["Its nodes stand for common ancestors.", 1, "This is true of both."],
            [
              "It can be set to a time scale with fossils or a molecular clock.",
              0,
              "A cladogram has no scale.",
            ],
            [
              "It is a hypothesis and can be revised.",
              1,
              "New evidence can change either one.",
            ],
          ],
        ),
        "A molecular clock uses the rate at which differences build up. If a gene gains 2 differences for every million years since two species separated, then 24 differences mean about 12 million years.",
      ],
      "Trees have a scale. Both are hypotheses.",
    ),
  ],
  terms: {
    "Phylogenetic tree":
      "A diagram of evolutionary relationships whose branches show time or the amount of change.",
    Cladogram:
      "A diagram of evolutionary relationships that shows only the order of branching.",
    Node: "A branching point that stands for a common ancestor.",
    Outgroup: "The lineage least closely related to the others in a diagram.",
    "Shared derived character":
      "A new trait that a group inherited from its common ancestor.",
    "Molecular clock":
      "The use of a steady rate of change in DNA or protein to estimate when lineages separated.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Defend a branch",
      body: "A new study finds that a fossil has traits A and B but not C.",
      transferQuestion:
        "Using the table in this lesson, where would you place it, and why?",
      feedback:
        "On the same part of the tree as species 2. It shares A and B with species 2 and 3, so it belongs with them. Since it lacks C, it branched off before C appeared. Say which shared traits put it there. “It looks like species 2” is not enough.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
