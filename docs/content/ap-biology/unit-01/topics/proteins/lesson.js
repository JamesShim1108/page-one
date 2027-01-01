import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.7", {
  summary:
    "How amino acid sequence determines protein folding, and what conditions cause denaturation.",
  minutes: 10,
  learningGoals: ["1.7.A Describe the structure and function of proteins."],
  bigIdea:
    "The order of the amino acids decides how the chain folds, and the fold decides what the protein can do.",
  context:
    "Proteins are the last group and the most varied. Enzymes, channels, and antibodies are all proteins, so you will use this topic in every unit after this one.",
  sections: [
    section(
      "amino-acids",
      "Twenty side chains, one backbone.",
      [
        "Every amino acid has a central carbon with four things attached: a hydrogen, an amine group, a carboxyl group, and an R group. The first three are always the same. The R group, or side chain, is what makes one amino acid different from another.",
        table(
          "Three kinds of R groups",
          ["Kind", "Behavior", "Usual place in a protein in water"],
          [
            ["Nonpolar", "Hydrophobic", "Tucked inside"],
            ["Polar", "Hydrophilic", "On the surface"],
            [
              "Ionic (charged)",
              "Hydrophilic, and attracts opposite charges",
              "On the surface, or paired with an opposite charge",
            ],
          ],
        ),
        "A peptide bond joins the carboxyl group of one amino acid to the amine group of the next. It is a covalent bond, made by dehydration synthesis.",
      ],
      "The backbone is always the same. The R groups give a protein its character.",
    ),
    section(
      "four-levels",
      "Four levels of structure.",
      [
        image(
          "protein-levels",
          "Four panels. Primary: a chain of beads. Secondary: a coil and a folded sheet. Tertiary: one chain folded into a compact shape. Quaternary: four folded chains fitted together.",
          "Each level is built from the one before it.",
        ),
        table(
          "What holds each level together",
          ["Level", "What it is", "Held by"],
          [
            ["Primary", "The order of amino acids", "Peptide bonds"],
            ["Secondary", "Helices and pleated sheets", "Hydrogen bonds in the backbone"],
            [
              "Tertiary",
              "The full 3D shape of one chain",
              "Interactions between R groups",
            ],
            ["Quaternary", "Two or more chains together", "Interactions between chains"],
          ],
        ),
        "R groups interact in several ways: hydrogen bonds, ionic bonds, and hydrophobic groups that crowd together away from water. Two sulfur-containing R groups can also form a covalent disulfide bridge.",
        sort(
          "Which level?",
          "Look for the clue in each description.",
          ["Primary", "Secondary", "Tertiary", "Quaternary"],
          [
            [
              "Four chains join to make hemoglobin.",
              3,
              "More than one chain means quaternary.",
            ],
            [
              "Hydrogen bonds between backbone atoms make a helix.",
              1,
              "The backbone, not the R groups, is involved.",
            ],
            ["A mutation swaps the sixth amino acid.", 0, "The order has changed."],
            [
              "Nonpolar R groups gather in the center of the chain.",
              2,
              "R groups fold one chain into its shape.",
            ],
            [
              "A disulfide bridge links two parts of one chain.",
              2,
              "This is an R-group interaction.",
            ],
          ],
        ),
      ],
      "Sequence, then local folds, then the full shape, then chains together.",
    ),
    section(
      "changing-shape",
      "Change the shape, lose the job.",
      [
        "One changed amino acid can change the fold. If a nonpolar R group takes the place of a charged one on the surface, that spot now avoids water, and the protein may bend or clump.",
        order(
          "From a changed amino acid to a lost function",
          "Put the chain of reasoning in order.",
          [
            "One amino acid is replaced by another",
            "The new R group interacts with its neighbors in a different way",
            "The chain folds into a different shape",
            "The protein no longer fits the molecule it works on",
          ],
          "On the exam, a full explanation goes through every link: sequence, interactions, shape, function.",
        ),
        [
          "Denaturation does not cut the chain",
          "Heat, or a change in pH, breaks the weak bonds that hold the folds. The protein unfolds and stops working. But the peptide bonds stay whole, so the primary structure is the same.",
        ],
      ],
      "Sequence decides shape, and shape decides function.",
    ),
  ],
  terms: {
    "Amino acid":
      "The monomer of proteins. It has an amine group, a carboxyl group, and an R group.",
    "R group": "The side chain of an amino acid. It can be nonpolar, polar, or ionic.",
    "Peptide bond": "The covalent bond between two amino acids.",
    "Primary structure": "The order of the amino acids in a chain.",
    "Secondary structure":
      "Helices and pleated sheets held by hydrogen bonds in the backbone.",
    "Tertiary structure":
      "The overall 3D shape of one chain, held by interactions between R groups.",
    "Quaternary structure": "Two or more chains that work together as one protein.",
    Denaturation:
      "The loss of a protein’s shape, caused by heat or a change in pH, for example.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Cooking an egg",
      body: "Egg white is water and protein. Heat unfolds the proteins, and they tangle into a solid white mass. Cooling the egg does not make it clear again, because the tangled chains cannot find their way back.",
      transferQuestion:
        "Lemon juice also turns raw fish white and firm, without heat. What is happening to the proteins?",
      feedback:
        "The acid changes the charges on some R groups. The ionic and hydrogen bonds that held the folds break, so the proteins denature.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
