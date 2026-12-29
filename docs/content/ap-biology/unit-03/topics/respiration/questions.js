import { bank as build, question, stimulus, table } from "../../../kit.js";

const yeast = stimulus(
  table(
    "Yeast grown on glucose for one hour (relative, made up for practice)",
    ["Condition", "Glucose used", "Ethanol made", "Oxygen used"],
    [
      ["With oxygen", "5", "0", "30"],
      ["Without oxygen", "78", "150", "0"],
    ],
  ),
);

export const bank = build("3.5", [
  question(
    "map",
    1,
    "easy",
    "Where does glycolysis take place?",
    [
      ["In the mitochondrial matrix", "The Krebs cycle takes place there."],
      ["On the inner mitochondrial membrane", "The electron transport chain is there."],
      ["In the cytosol", null],
      ["In the nucleus", "This holds DNA."],
    ],
    "A",
    "Even cells with no mitochondria can carry it out.",
    "Which stage do bacteria share with you?",
  ),
  question(
    "chain",
    1,
    "easy",
    "What is the role of oxygen in aerobic respiration?",
    [
      ["It takes electrons at the end.", null],
      [
        "It is turned into carbon dioxide.",
        "The oxygen becomes water. The CO₂ comes from the food.",
      ],
      ["It splits glucose into pyruvate.", "Enzymes do this without oxygen."],
      ["It carries electrons to the chain.", "NADH and FADH₂ do this."],
    ],
    "B",
    "It becomes water when it takes the electrons and some protons.",
    "What happens at the very end of the chain?",
  ),
  question(
    "fermentation",
    1,
    "easy",
    "What is the main use of fermentation to a cell?",
    [
      ["It makes a large amount of ATP.", "Fermentation itself makes none."],
      [
        "It supplies oxygen to the mitochondria.",
        "It takes place when there is no oxygen.",
      ],
      ["It releases energy as heat to warm the cell.", "This is not its main use."],
      ["It frees NAD⁺ so glycolysis can go on.", null],
    ],
    "A",
    "Glycolysis stops if there is no NAD⁺ to take electrons.",
    "What does glycolysis run out of?",
  ),
  question(
    "map",
    2,
    "medium",
    "Which stage makes most of the ATP in a cell that has oxygen?",
    [
      ["Glycolysis", "It makes a net gain of 2 for each glucose."],
      ["The electron transport chain", null],
      [
        "The Krebs cycle",
        "It makes only a little ATP itself. Its main products are loaded carriers.",
      ],
      ["Fermentation", "It makes none and is used without oxygen."],
    ],
    "C",
    "The electrons from food power a proton gradient, and this drives ATP synthase.",
    "Where do NADH and FADH₂ unload?",
  ),
  question(
    "fermentation",
    5,
    "medium",
    "Why did the yeast use so much more glucose without oxygen?",
    [
      [
        "Fermentation makes glucose enter the cell faster.",
        "The cells need more glucose because each one gives so little ATP.",
      ],
      ["Glucose is needed to make oxygen.", "Yeast do not make oxygen."],
      ["Each glucose gives far less ATP than before.", null],
      ["Ethanol is turned back into glucose.", "The ethanol builds up."],
    ],
    "A",
    "Without the electron transport chain, a cell gets only the 2 ATP from glycolysis for each glucose.",
    "How much ATP does one glucose give in each condition?",
    yeast,
  ),
  question(
    "chain",
    6,
    "medium",
    "Cyanide stops the last protein of the electron transport chain from passing electrons to oxygen. What happens next?",
    [
      ["Protons are no longer pumped, and little ATP is made.", null],
      [
        "Protons are pumped faster, and more ATP is made.",
        "Pumping depends on moving electrons.",
      ],
      [
        "Oxygen is used up more quickly than before.",
        "Oxygen cannot take the electrons, so it is not used.",
      ],
      [
        "The Krebs cycle makes enough ATP to replace what is lost.",
        "It makes little, and it soon stops because NADH cannot unload.",
      ],
    ],
    "B",
    "When the electrons cannot leave, the whole chain backs up, and the gradient fades.",
    "What happens to a line when nobody can get out at the end?",
  ),
  question(
    "chain",
    6,
    "hard",
    "A hibernating animal has a protein that lets protons flow into the matrix without passing through ATP synthase. What is the result?",
    [
      [
        "More ATP is made from each glucose.",
        "Protons that go around ATP synthase make no ATP.",
      ],
      [
        "The electron transport chain stops.",
        "It runs freely, because the protons can return.",
      ],
      ["The animal needs no oxygen.", "The chain still runs, and it needs oxygen."],
      ["Energy from food is released as heat.", null],
    ],
    "A",
    "The energy of the gradient is not used to make ATP, and so it warms the animal.",
    "Where does the energy go if it does not go into ATP?",
  ),
  question(
    "map",
    6,
    "hard",
    "A student says, “Plants do not need mitochondria, because their chloroplasts make ATP.” What is the best response?",
    [
      [
        "The student is right, because plant cells have no mitochondria.",
        "They have both organelles.",
      ],
      ["The student is wrong, because that ATP is spent on sugar.", null],
      [
        "The student is right, except for plants that live in the dark.",
        "All plants carry out respiration all the time.",
      ],
      [
        "The student is wrong, because chloroplasts do not make any ATP.",
        "They do make it, in the light reactions.",
      ],
    ],
    "D",
    "Roots, and leaves at night, have no light. All of the cells break down sugar in mitochondria to get ATP for their other work.",
    "Where is the ATP from the light reactions spent?",
  ),
]);
