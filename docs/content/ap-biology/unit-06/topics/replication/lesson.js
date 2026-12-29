import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.2", {
  summary:
    "To copy a zipper, open it and build a new half on each side. The trouble is that you can only build in one direction.",
  minutes: 9,
  learningGoals: [
    "6.2.A Describe the mechanisms by which genetic information is copied for transmission between generations.",
  ],
  bigIdea:
    "Every new DNA molecule keeps one old strand, and every new strand grows 5′ to 3′.",
  context:
    "In Unit 4, you wrote “the DNA is copied in S” and moved on. This is how it is done.",
  sections: [
    section(
      "semi",
      "Half old, half new",
      [
        "The two strands separate. Each one is a template: across from every A goes a T, and across from every G goes a C. The result is two molecules, each with one strand from the original and one that is new. This is called semiconservative replication.",
        order(
          "Follow the heavy strands",
          "In a famous experiment, DNA made with heavy nitrogen was copied in light nitrogen. Put the results in order.",
          [
            "Both strands are heavy.",
            "After one round, every molecule has one heavy strand and one light one.",
            "After two rounds, half of the molecules are half heavy, and half are all light.",
          ],
          "The two heavy strands are never broken up. They simply become a smaller part of the crowd.",
        ),
      ],
      "The old strands are kept, one in each new molecule.",
    ),
    section(
      "fork",
      "The crew at the fork",
      [
        image(
          "replication-fork",
          "A replication fork. At the right, the two old strands are paired. Helicase opens them, and topoisomerase works on the paired part ahead. On the top strand, one long new strand grows toward the fork. On the bottom strand, three short new pieces, each with an RNA primer at the end nearest the fork, grow away from it.",
          "A replication fork. Original drawing by Page One.",
          [
            "Which strand needs more primers, and why?",
            "The lagging strand. It is made in many pieces, and every piece needs a primer. The leading strand needs only one.",
          ],
        ),
        table(
          "Five names to know",
          ["Molecule", "Job"],
          [
            ["Helicase", "opens the double helix"],
            ["Topoisomerase", "eases the twist ahead of the fork"],
            ["RNA primer", "gives polymerase an end to add to"],
            ["DNA polymerase", "adds nucleotides, 5′ to 3′"],
            ["Ligase", "joins the pieces of the lagging strand"],
          ],
        ),
        [
          "You can stop there",
          "The exam does not ask for any other enzymes of replication by name.",
        ],
      ],
      "Open, relax, prime, build, and seal.",
    ),
    section(
      "strands",
      "Why one strand lags",
      [
        "DNA polymerase can add only to the 3′ end. But the two old strands run in opposite directions. On one of them, building 5′ to 3′ means following the fork as it opens. That new strand, the leading strand, is made in one piece.",
        "On the other, building 5′ to 3′ means going away from the fork. Each time that more template is uncovered, polymerase has to come back and start again. The result is a series of short pieces, called Okazaki fragments. Ligase joins them.",
        sort(
          "Leading, lagging, or both?",
          "Sort each statement.",
          ["Leading only", "Lagging only", "Both"],
          [
            ["It is made 5′ to 3′.", 2, "There are no exceptions to this rule."],
            ["It is made in fragments.", 1, "It has to start again and again."],
            ["It grows toward the fork.", 0, "It can follow the fork as it opens."],
            [
              "It needs a primer.",
              2,
              "One needs a single primer, and the other needs many.",
            ],
            ["It depends on ligase to be complete.", 1, "Its pieces have to be joined."],
          ],
        ),
      ],
      "Same enzyme, same direction, different side of the fork.",
    ),
  ],
  terms: {
    "Semiconservative replication":
      "Copying in which each new DNA molecule has one old strand and one new strand.",
    Helicase: "The enzyme that opens the DNA double helix.",
    Topoisomerase: "The enzyme that relieves twisting ahead of the replication fork.",
    Primer: "A short piece of RNA that gives DNA polymerase a place to start.",
    "Leading strand": "The new strand that is made in one piece, toward the fork.",
    "Lagging strand": "The new strand that is made in short pieces, away from the fork.",
    Ligase: "The enzyme that joins fragments of DNA.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "What breaks when this breaks?",
      body: "A cell has a ligase that does not work. Its other enzymes are normal.",
      transferQuestion: "Describe the new DNA that you would find.",
      feedback:
        "The leading strand would be in one long piece. The lagging strand would be a row of short fragments with gaps between them. Say which strand and why, and not only “replication fails.”",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
