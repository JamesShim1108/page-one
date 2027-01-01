import { bank as build, question, stimulus, table } from "../../../kit.js";

const release = stimulus(
  table(
    "Glucose released by the same enzyme from equal masses of two polymers (data made up for practice)",
    ["Time (min)", "Polymer P (mg)", "Polymer Q (mg)"],
    [
      ["0", "0", "0"],
      ["5", "40", "12"],
      ["10", "75", "24"],
      ["15", "95", "35"],
    ],
  ),
);

export const bank = build("1.4", [
  question(
    "sugars",
    1,
    "easy",
    "What are the monomers of polysaccharides?",
    [
      ["Amino acids", "These are the monomers of proteins."],
      ["Fatty acids", "These are part of fats, which are not polymers."],
      ["Nucleotides", "These are the monomers of nucleic acids."],
      ["Monosaccharides", null],
    ],
    "B",
    "The word parts help: mono is one, poly is many, and saccharide means sugar.",
    "Fatty acids are chains, but they are not linked into a repeating polymer.",
  ),
  question(
    "three-polymers",
    1,
    "easy",
    "Which carbohydrate do animals use to store energy?",
    [
      ["Cellulose", "Plants use this to strengthen cell walls."],
      ["Glycogen", null],
      ["Starch", "Plants use this to store energy."],
      ["Cholesterol", "This is a lipid."],
    ],
    "C",
    "Animals store glucose as glycogen, mostly in the liver and the muscles.",
    "Starch and glycogen perform the same function in different organisms.",
  ),
  question(
    "three-polymers",
    2,
    "easy",
    "A model shows long, straight chains of glucose lying side by side with hydrogen bonds between them. What is the most likely function of this molecule?",
    [
      ["To support the cell walls of a plant", null],
      [
        "To store energy in the cells of a muscle",
        "This is glycogen, which has many branches.",
      ],
      ["To carry genetic information", "This is the function of nucleic acids."],
      ["To store energy in a seed", "This is starch, which is coiled."],
    ],
    "D",
    "Straight chains that are bonded side by side make strong fibers. This is cellulose.",
    "Storage forms are curled or branched. This one is straight.",
  ),
  question(
    "shape-and-function",
    6,
    "medium",
    "People can digest starch but not cellulose. Which of the following statements best explains why?",
    [
      [
        "Cellulose is made of amino acids and not of glucose.",
        "Both are made of glucose.",
      ],
      [
        "Cellulose is too small for enzymes to hold.",
        "Cellulose is a very long polymer.",
      ],
      ["Human enzymes fit the links in starch but not those in cellulose.", null],
      [
        "Human enzymes break hydrogen bonds but cannot break covalent bonds.",
        "Digesting starch means breaking covalent bonds.",
      ],
    ],
    "D",
    "The glucose units are the same, but they are linked in different ways, and enzymes fit specific shapes.",
    "The difference is in the link rather than in the monomer.",
  ),
  question(
    "shape-and-function",
    4,
    "medium",
    "Based on the data, about how many times as much glucose had been released from polymer P as from polymer Q at 10 minutes?",
    [
      ["About 2 times", "This would be 48 mg from polymer P."],
      ["About 3 times", null],
      ["About 24 times", "This is the mass from Q rather than a ratio."],
      ["About 51 times", "This is the difference, 75 − 24, not a ratio."],
    ],
    "D",
    "75 ÷ 24 is about 3.1.",
    "“How many times” asks you to divide.",
    release,
  ),
  question(
    "shape-and-function",
    6,
    "medium",
    "The enzyme removes glucose only from the ends of chains. Which of the following claims about the two polymers do the data best support?",
    [
      ["Polymer P has more branches, so it has more ends.", null],
      [
        "Polymer P has fewer branches, so it is easier to reach.",
        "Fewer branches means fewer ends, and glucose would come off more slowly.",
      ],
      [
        "Polymer Q has more ends, so it lasts longer.",
        "With more ends, Q would release glucose faster.",
      ],
      ["Polymer Q contains no glucose at all.", "Q released 35 mg of glucose."],
    ],
    "B",
    "P released glucose faster from the same mass, which fits a polymer with more ends for the enzyme to work on.",
    "Link the two facts: the enzyme works at ends, and branches make ends.",
    release,
  ),
  question(
    "three-polymers",
    1,
    "hard",
    "Which comparison of starch and cellulose is correct?",
    [
      [
        "They have different monomers and the same function.",
        "The monomers are the same, and the functions differ.",
      ],
      [
        "They have the same monomer and are found in animals.",
        "Both are made by plants.",
      ],
      [
        "They have different monomers and different functions.",
        "Both are made of glucose.",
      ],
      ["They have the same monomer but different functions.", null],
    ],
    "C",
    "Both are glucose polymers. The links between the units differ, so their shapes and their jobs differ as well.",
    "Check the monomer first, and then the links, and then the job.",
  ),
  question(
    "shape-and-function",
    3,
    "hard",
    "A scientist finds a microbe that may be able to digest cellulose. Which setup would best test this?",
    [
      [
        "Grow the microbe with glucose and measure how fast it divides.",
        "Glucose is already a monomer, so this does not test for digestion of cellulose.",
      ],
      [
        "Grow it with starch and cellulose together, and compare it with a dish that has no food.",
        "Growth could come from the starch alone.",
      ],
      [
        "Grow it with only cellulose as food, and compare it with a dish that has no food.",
        null,
      ],
      [
        "Look at the microbe under a microscope and measure its cell wall.",
        "This does not show what it can digest.",
      ],
    ],
    "B",
    "If the microbe grows only when cellulose is there, it must be getting its carbon from cellulose.",
    "A good test leaves only one possible source of carbon.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "sugars",
    1,
    "medium",
    "A starch molecule is broken down completely by adding water. What is left?",
    [
      [
        "Many molecules of cellulose",
        "Cellulose is another polysaccharide, not a monomer.",
      ],
      ["Many amino acids", "These come from proteins."],
      ["Many molecules of glucose", null],
      ["One long strand of fructose", "Breaking a polymer down separates its monomers."],
    ],
    "A",
    "Starch is a polymer of glucose. Hydrolysis breaks the covalent bonds between the monomers.",
    "Ask which monomer builds the polymer.",
    { bookOnly: true },
  ),
]);
