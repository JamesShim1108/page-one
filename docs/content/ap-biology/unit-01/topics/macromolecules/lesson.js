import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "How dehydration synthesis and hydrolysis build and break down biological macromolecules.",
  minutes: 7,
  learningGoals: [
    "1.3.A Describe the chemical reactions that build and break biological macromolecules.",
  ],
  bigIdea:
    "Take water out, and two pieces join. Put water in, and they come apart. The whole cell runs on that one idea.",
  context:
    "You know which atoms are used. This topic is about how small pieces become long chains, and how the chains are taken apart again.",
  sections: [
    section(
      "monomers",
      "Small units, long chains.",
      [
        "A monomer is a small molecule that can join others like it. A polymer is a chain of many monomers. Think of beads and a necklace: a few kinds of beads can make a very large number of necklaces.",
        table(
          "Monomers and their polymers",
          ["Group", "Monomer", "Polymer"],
          [
            ["Carbohydrates", "Sugar, such as glucose", "Starch, for example"],
            ["Proteins", "Amino acid", "Polypeptide"],
            ["Nucleic acids", "Nucleotide", "DNA or RNA"],
            ["Lipids", "None", "Not polymers"],
          ],
        ),
        [
          "Lipids are the exception",
          "A fat is a large molecule made from glycerol and fatty acids. But it is not a chain of one repeating unit, so it is not a polymer.",
        ],
      ],
      "Carbohydrates, proteins, and nucleic acids are polymers. Lipids are not.",
    ),
    section(
      "building",
      "Building: water comes out.",
      [
        "In dehydration synthesis, one monomer loses a hydrogen (H) and the other loses a hydroxyl group (OH). The H and the OH join to make water, and a new covalent bond joins the monomers.",
        order(
          "Join two glucose molecules",
          "Put the steps in order.",
          [
            "Two monomers line up side by side",
            "One gives up OH, and the other gives up H",
            "The OH and the H become a molecule of water",
            "A covalent bond joins the two monomers",
          ],
          "The name says it: dehydration takes out water, and synthesis builds.",
        ),
        "Each new bond releases one water molecule. A straight chain of 10 monomers has 9 bonds, so building it releases 9 molecules of water.",
      ],
      "Dehydration synthesis: one bond made, one water released.",
    ),
    section(
      "breaking",
      "Breaking: water goes in.",
      [
        "Hydrolysis is the reverse. A water molecule splits into H and OH. The covalent bond between two monomers breaks, and one monomer takes the H while the other takes the OH.",
        "Digestion is mostly hydrolysis. Your food is made of polymers that are too large to enter your cells, so enzymes use water to cut them into monomers.",
        sort(
          "Which reaction?",
          "Look for water going in or coming out.",
          ["Dehydration synthesis", "Hydrolysis"],
          [
            [
              "Amino acids are linked into a polypeptide.",
              0,
              "A bond forms, and water is released.",
            ],
            [
              "Starch in bread is digested to sugar.",
              1,
              "Water is used to break the bonds.",
            ],
            [
              "Water is a product of the reaction.",
              0,
              "It came from the H and the OH that were removed.",
            ],
            ["Water is a reactant.", 1, "It supplies the H and the OH."],
            [
              "A liver cell stores glucose as glycogen.",
              0,
              "Many monomers become one polymer.",
            ],
          ],
        ),
      ],
      "Hydrolysis: one bond broken, one water used.",
    ),
  ],
  terms: {
    Monomer: "A small molecule that can join others like it to make a chain.",
    Polymer: "A large molecule made of many monomers joined by covalent bonds.",
    "Dehydration synthesis":
      "A reaction that joins two molecules and releases a molecule of water.",
    Hydrolysis: "A reaction that uses a molecule of water to break a covalent bond.",
    Polymerization: "Joining many monomers to make a polymer.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Enzymes do the cutting and joining",
      body: "These reactions are very slow without help. In Unit 3 you will see how enzymes speed them up, and why a different enzyme is needed for each kind of bond.",
      transferQuestion:
        "A straight chain of 50 glucose units is completely broken down. How many water molecules are used?",
      feedback:
        "It has 49 bonds, and each one takes one water molecule to break. The answer is 49.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
