import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "The short list of atoms that living things are built from, and where each one goes.",
  minutes: 6,
  learningGoals: [
    "1.2.A Describe the composition of macromolecules required by living organisms.",
  ],
  bigIdea:
    "Living things take in atoms and rebuild them into their own molecules. If you know where an element goes, you can follow it.",
  context:
    "Topic 1.1 was about one small molecule. Now you start to build large ones, and first you need the parts.",
  sections: [
    section(
      "where-atoms-go",
      "Six elements do most of the work.",
      [
        "Carbon, hydrogen, and oxygen are in all four groups of large biological molecules: carbohydrates, lipids, proteins, and nucleic acids. The other three elements are more selective, and that makes them useful clues.",
        table(
          "Where each element is used",
          ["Element", "Found in"],
          [
            ["Carbon, hydrogen, oxygen", "All four groups"],
            ["Nitrogen", "Proteins and nucleic acids"],
            ["Phosphorus", "Nucleic acids and some lipids (phospholipids)"],
            ["Sulfur", "Proteins"],
          ],
        ),
        "Carbon is the frame of these molecules. One carbon atom can form four covalent bonds, so it can make chains, branches, and rings.",
      ],
      "C, H, and O are everywhere. N, P, and S tell you which molecule you have.",
    ),
    section(
      "exchange",
      "Atoms come from outside.",
      [
        "An organism cannot make carbon or nitrogen. It has to take atoms in. A plant takes carbon from carbon dioxide in the air and nitrogen from the soil. An animal gets both from the molecules in its food.",
        "Then it takes those molecules apart and builds its own. The nitrogen in your proteins was in someone else’s proteins before.",
        sort(
          "What could a cell build less of?",
          "One element runs short. Choose the group that is affected first.",
          [
            "Nucleic acids and phospholipids",
            "Proteins only",
            "Proteins and nucleic acids",
          ],
          [
            ["Phosphorus runs short.", 0, "Both of them contain phosphate groups."],
            ["Sulfur runs short.", 1, "Two of the 20 common amino acids contain sulfur."],
            [
              "Nitrogen runs short.",
              2,
              "Amino acids and the bases of nucleotides both contain nitrogen.",
            ],
            [
              "A field has too little phosphate.",
              0,
              "Phosphate is how plants take in phosphorus.",
            ],
          ],
        ),
      ],
      "To grow, an organism needs a supply of the right atoms.",
    ),
    section(
      "tracing",
      "Follow a labeled atom.",
      [
        "Scientists can feed cells a radioactive form of one element and see where it ends up. Choose the element with care, because it has to be in the molecule you want and not in the others.",
        [
          "A famous example",
          "Viruses are mostly protein and DNA. Labeled sulfur marks only the protein, and labeled phosphorus marks only the DNA. In 1952, Alfred Hershey and Martha Chase used both to show that DNA is what enters a cell. You will meet this again in Unit 6.",
        ],
      ],
      "Sulfur marks protein. Phosphorus marks nucleic acid.",
    ),
  ],
  terms: {
    Macromolecule: "A very large molecule, such as a protein or a nucleic acid.",
    "Organic molecule": "A molecule built on a frame of carbon atoms bonded to hydrogen.",
    "Phosphate group":
      "A phosphorus atom bonded to four oxygen atoms. It is found in nucleic acids and phospholipids.",
  },
  connections: [
    {
      type: "Everyday",
      title: "What is in a bag of fertilizer",
      body: "The three numbers on a bag of fertilizer stand for nitrogen, phosphorus, and potassium. Two of the three are on the list above. Plants get carbon from the air, so no bag needs to include it.",
      transferQuestion:
        "Why would leaves turn pale and stop growing if a plant had no source of nitrogen?",
      feedback:
        "Without nitrogen, the plant cannot make new amino acids or nucleotides, so it cannot build the proteins and DNA that new cells need.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
