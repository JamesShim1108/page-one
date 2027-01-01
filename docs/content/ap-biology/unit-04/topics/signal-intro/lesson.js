import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary:
    "How reception, transduction, and response convert an external signal into a change within the cell.",
  minutes: 9,
  learningGoals: [
    "4.2.A Describe the components of a signal transduction pathway.",
    "4.2.B Describe the role of components of a signal transduction pathway in producing a cellular response.",
  ],
  bigIdea:
    "Reception, transduction, response. A signal is received, passed along, and acted on.",
  context:
    "Think of a doorbell. The finger never enters the house. A button moves, a wire carries the news, and someone comes to the door.",
  sections: [
    section(
      "reception",
      "Reception: the shape changes.",
      [
        "A signaling molecule, or ligand, binds to a receptor. The two fit together, and the receptor changes shape. That change is the message.",
        "Where the receptor is depends on the signal. Most ligands, such as peptides, are hydrophilic and cannot cross the membrane. Their receptors stick out of the cell’s surface. Steroid hormones are hydrophobic. They slip through the membrane, and their receptors are inside the cell.",
        table(
          "Which door?",
          ["Signal", "Can it cross the membrane?", "Its receptor"],
          [
            ["Insulin, a protein", "No", "On the surface"],
            ["Epinephrine, a small hydrophilic molecule", "No", "On the surface"],
            ["Testosterone, a steroid", "Yes", "Inside the cell"],
          ],
        ),
        "One large family is the G protein-coupled receptors. When a ligand binds outside, the receptor switches on a G protein inside, and the G protein passes the news to an enzyme. Another kind is the ligand-gated channel, which opens or closes when a ligand binds and lets ions through.",
      ],
      "Hydrophilic signal → receptor on the surface. Hydrophobic signal → receptor inside.",
    ),
    section(
      "transduction",
      "Transduction: pass it on, and make it louder.",
      [
        "Few receptors do the work themselves. They start a chain. Each protein in the chain switches on the next, often by adding a phosphate to it. This is called a phosphorylation cascade, and the enzymes that add the phosphates are called kinases.",
        "Some pathways use a second messenger, a small molecule that spreads quickly through the cell. The best known is cyclic AMP, or cAMP. The ligand was the first messenger, and it never came in.",
        image(
          "signal-cascade",
          "One ligand binds to a receptor in the membrane. Inside the cell, the receptor switches on an enzyme that makes several molecules of cAMP. Each of them leads to several active kinases, and each kinase to many products. The number of dots grows at each step.",
          "One ligand outside, and thousands of products inside. Original drawing by Page One.",
          [
            "If each step switches on ten of the next, how many products come from one ligand after four steps?",
            "10 × 10 × 10 × 10 = 10,000. This is why a tiny amount of hormone can have a large effect.",
          ],
        ),
      ],
      "Each step can switch on many copies of the next. This is amplification.",
    ),
    section(
      "response",
      "Response: do something.",
      [
        "At the end, the cell acts. It may open a channel, switch on an enzyme, release a product, grow, or turn on a gene.",
        order(
          "From signal to response",
          "Put the steps in order for a hormone that acts through cAMP.",
          [
            "The hormone binds to a receptor on the outside of the cell.",
            "The receptor changes shape and switches on a G protein.",
            "The G protein switches on an enzyme that makes cAMP.",
            "cAMP switches on a kinase.",
            "The kinase adds phosphates to enzymes, and the cell responds.",
          ],
          "Nothing downstream can happen until the step before it has happened.",
        ),
        sort(
          "Which stage?",
          "Match each event to its stage.",
          ["Reception", "Transduction", "Response"],
          [
            [
              "A ligand fits into the binding site of a receptor.",
              0,
              "The signal arrives.",
            ],
            [
              "A kinase adds a phosphate to another kinase.",
              1,
              "The news is passed along.",
            ],
            ["The cell begins to copy a gene into RNA.", 2, "The cell acts."],
            ["The amount of cAMP in the cell rises.", 1, "It is a second messenger."],
          ],
        ),
        [
          "It has to stop",
          "A signal that never ends is as bad as one that never starts. Ligands fall off, cAMP is broken down, and enzymes called phosphatases take the phosphates away.",
        ],
      ],
      "Reception → transduction → response, and then off.",
    ),
  ],
  terms: {
    Receptor: "A protein that binds a certain ligand and changes shape when it does.",
    "Signal transduction pathway":
      "The series of steps that links the reception of a signal to a response.",
    "Phosphorylation cascade":
      "A chain in which each kinase adds a phosphate to the next protein and switches it on.",
    "Second messenger":
      "A small molecule, such as cAMP, that carries a signal inside the cell.",
    Amplification:
      "The growth of a signal as each step switches on many copies of the next.",
    "G protein-coupled receptor":
      "A receptor in the membrane that switches on a G protein inside the cell.",
  },
  connections: [
    {
      type: "Exam",
      title: "The trap in this topic",
      body: "Students often mix up which signals need a receptor on the surface. Do not memorize a list. Ask whether the molecule can cross the inside of a membrane, which is hydrophobic.",
      transferQuestion:
        "Estrogen is a steroid. A cell has no estrogen receptors on its surface. Can it still respond to estrogen?",
      feedback:
        "Yes. A steroid crosses the membrane, so its receptor can be inside. You would have to look in the cytoplasm or the nucleus.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
