import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "Follow one protein from its first bond to the outside of the cell, and you will meet most of the organelles.",
  minutes: 8,
  learningGoals: [
    "2.1.A Explain how the structure and function of subcellular components and organelles contribute to the function of cells.",
  ],
  bigIdea:
    "An organelle’s shape is a clue to its job. Folds mean work on a surface. Sacs mean storage or shipping.",
  context: "Unit 1 gave you the molecules. This unit puts them to work in a cell.",
  sections: [
    section(
      "shipping",
      "The shipping line.",
      [
        image(
          "secretory-path",
          "A cell with the path of a protein marked from 1 to 5: made by a ribosome on the rough ER, carried in a vesicle, changed and packed in the Golgi complex, carried in a second vesicle, and released at the plasma membrane.",
          "The path of a protein that will leave the cell.",
          [
            "What would happen to a protein like this if the Golgi complex stopped working?",
            "It would be made and carried away from the ER, but it would not be modified, packed, and sent out. It would build up inside the cell.",
          ],
        ),
        order(
          "Send it out",
          "Put the steps in order for a protein that a cell releases.",
          [
            "A ribosome on the rough ER builds the protein",
            "A vesicle carries it away from the ER",
            "The Golgi complex folds, modifies, and packs it",
            "A second vesicle carries it to the plasma membrane",
            "The vesicle joins the membrane, and the protein is released",
          ],
          "The ER, the Golgi, vesicles, lysosomes, and the plasma membrane work together. They are called the endomembrane system.",
        ),
        [
          "Who is not in the system",
          "Mitochondria and chloroplasts are not part of the endomembrane system. They do not trade vesicles with it.",
        ],
      ],
      "Ribosome, rough ER, vesicle, Golgi, vesicle, membrane.",
    ),
    section(
      "parts",
      "Each part and its job.",
      [
        table(
          "Structure and function",
          ["Part", "Structure", "Job"],
          [
            ["Ribosome", "rRNA and protein, no membrane", "Builds proteins from mRNA"],
            [
              "Rough ER",
              "Membrane with ribosomes",
              "Makes and folds proteins to be shipped",
            ],
            [
              "Smooth ER",
              "Membrane with no ribosomes",
              "Makes lipids and breaks down poisons",
            ],
            ["Golgi complex", "Stack of flat sacs", "Modifies, sorts, and packs"],
            [
              "Lysosome",
              "Sac of digestive enzymes",
              "Breaks down worn-out parts, and helps in cell death",
            ],
            [
              "Vacuole",
              "Sac",
              "Stores. In plants, one large vacuole keeps the cell firm",
            ],
            [
              "Mitochondrion",
              "Two membranes, the inner one folded",
              "Makes ATP in aerobic respiration",
            ],
            [
              "Chloroplast",
              "Two membranes, in plants and algae",
              "Makes sugar with energy from light",
            ],
          ],
        ),
        sort(
          "Which organelle?",
          "Match each clue to a part.",
          ["Ribosome", "Lysosome", "Mitochondrion", "Smooth ER"],
          [
            [
              "It is found in bacteria as well as in your cells.",
              0,
              "Every living cell has ribosomes.",
            ],
            [
              "Liver cells that break down alcohol have a great deal of it.",
              3,
              "It breaks down poisons.",
            ],
            [
              "Muscle cells that work all day have thousands of these.",
              2,
              "They need a lot of ATP.",
            ],
            [
              "If its membrane broke, its enzymes would digest the cell.",
              1,
              "It holds digestive enzymes.",
            ],
          ],
        ),
      ],
      "Name the part, its structure, and its job.",
    ),
    section(
      "predict",
      "If it broke, what would happen?",
      [
        "Exam questions often take away one part and ask for the result. Use three steps: name the job, say what no longer happens, and say what that does to the whole cell.",
        "“If lysosome enzymes do not work, large molecules are not broken down. They pile up in the cell, and in time the cell cannot function.” This is what happens in Tay–Sachs disease, which harms nerve cells.",
        [
          "Plants have mitochondria",
          "Plant cells have both chloroplasts and mitochondria. Chloroplasts make sugar. Mitochondria use it to make ATP, in the light and in the dark.",
        ],
      ],
      "Job, what stops, and what it does to the cell.",
    ),
  ],
  terms: {
    Ribosome: "A structure of rRNA and protein that builds proteins. It has no membrane.",
    "Endomembrane system":
      "The connected membranes that make, change, and ship molecules, such as the ER, the Golgi complex, and vesicles.",
    "Endoplasmic reticulum (ER)":
      "A network of membranes. The rough ER has ribosomes, and the smooth ER makes lipids and breaks down poisons.",
    "Golgi complex":
      "A stack of flat membrane sacs that modifies, sorts, and packs molecules.",
    Lysosome: "A sac of enzymes that break down molecules and worn-out parts.",
    Vacuole:
      "A sac for storage. A plant cell’s central vacuole helps to keep the cell firm.",
    Mitochondrion: "The organelle in which most ATP is made during aerobic respiration.",
    Chloroplast: "The organelle in which photosynthesis takes place.",
    Vesicle: "A small sac that carries material inside a cell.",
  },
  connections: [
    {
      type: "Evidence",
      title: "A clue in every cell",
      body: "A bacterium, a mushroom, an oak, and you all use ribosomes to build proteins, and the ribosomes are much alike. Few other structures are shared by every form of life.",
      transferQuestion: "What does this suggest about the history of life?",
      feedback:
        "It suggests that all living things share a common ancestor that already had ribosomes. It would be very unlikely for such similar machines to have arisen separately many times.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
