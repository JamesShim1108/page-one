import { bank as build, question, stimulus, table } from "../../../kit.js";

const mice = stimulus(
  table(
    "Percent of mice that survived three months, by the color of their fur (data made up for practice)",
    ["Ground", "Dark mice", "Light mice"],
    [
      ["Dark rock", "62", "31"],
      ["Light sand", "28", "65"],
    ],
  ),
);
const codons = stimulus(
  table(
    "One codon near the start of a gene, in a normal cell and in three mutants",
    ["Cell", "mRNA codon", "Codes for"],
    [
      ["Normal", "GAA", "glutamic acid (negative charge)"],
      ["Mutant 1", "GAG", "glutamic acid (negative charge)"],
      ["Mutant 2", "GUA", "valine (hydrophobic)"],
      ["Mutant 3", "UAA", "stop"],
    ],
  ),
);

export const bank = build("6.7", [
  question(
    "types",
    1,
    "easy",
    "One base in a gene is replaced by another, but the amino acid remains the same. What type of mutation is it?",
    [
      ["Frameshift", "This comes from adding or losing bases."],
      ["Silent", null],
      ["Nondisjunction", "This is an error in separating chromosomes."],
      ["Nonsense", "This makes an early stop codon."],
    ],
    "D",
    "More than one codon can stand for an amino acid, so some changes have no effect on the protein.",
    "The protein does not “hear” about it.",
  ),
  question(
    "types",
    1,
    "easy",
    "What is a nonsense mutation?",
    [
      ["A change that adds one amino acid", "This would take three new bases."],
      [
        "A change in the number of chromosomes",
        "This affects whole chromosomes and not one codon.",
      ],
      ["A change that has no effect on the protein", "This is a silent mutation."],
      ["A change that makes an early stop codon", null],
    ],
    "A",
    "The ribosome stops too soon, and the protein is cut short. Such a protein usually does not work.",
    "The word that no longer makes sense tells the ribosome to stop.",
  ),
  question(
    "share",
    1,
    "easy",
    "In which process do bacteria pass DNA directly from one cell to another?",
    [
      ["Conjugation", null],
      ["Transduction", "A virus carries the DNA."],
      ["Translation", "This makes protein."],
      ["Transformation", "The cell takes up loose DNA from its surroundings."],
    ],
    "C",
    "Two cells are joined, and DNA, often a plasmid, passes from one to the other.",
    "“Con-” means together, and “-jug-” is a yoke. The two cells are joined.",
  ),
  question(
    "types",
    6,
    "medium",
    "Why does the loss of one base near the start of a gene usually do more harm than the change of one base?",
    [
      [
        "It makes the gene too short to be transcribed.",
        "One base makes almost no difference to the length.",
      ],
      ["It always creates a start codon.", "It might or might not."],
      ["Every codon after it is read differently.", null],
      [
        "It changes the genetic code of the cell.",
        "The code remains the same. The message has changed.",
      ],
    ],
    "A",
    "The bases are read in threes. Losing one shifts the frame, so nearly all of the amino acids after it change.",
    "Take one letter out of THE CAT ATE, and read it again in threes.",
  ),
  question(
    "effects",
    1,
    "medium",
    "Which of the following statements about the dark allele do the data support?",
    [
      [
        "It is harmful wherever the mice live.",
        "On dark rock, more of the dark mice survived.",
      ],
      [
        "It is helpful wherever the mice live.",
        "On light sand, fewer of the dark mice survived.",
      ],
      ["It has no effect on survival.", "The differences are large in both places."],
      ["Whether it helps depends on where the mice live.", null],
    ],
    "C",
    "Dark mice do better on dark rock, and light mice do better on light sand. A mutation is not good or bad by itself.",
    "Compare the two rows in each place.",
    mice,
  ),
  question(
    "number",
    1,
    "medium",
    "A plant with three sets of chromosomes comes from a normal diploid parent. What is the most likely cause?",
    [
      [
        "A point mutation in one gene",
        "This would not change the number of chromosomes.",
      ],
      ["A gamete that was made without halving the chromosomes", null],
      [
        "Methyl groups added to its DNA",
        "This changes expression rather than the number.",
      ],
      [
        "Crossing over in prophase I",
        "This trades pieces and keeps the number the same.",
      ],
    ],
    "D",
    "If a diploid gamete joins a haploid one, the zygote has three sets.",
    "3 = 2 + 1. Where could a gamete with two sets come from?",
  ),
  question(
    "share",
    6,
    "medium",
    "Bacteria that can be killed by an antibiotic are grown with dead bacteria that had been resistant to it. Some of the living ones become resistant. What most likely happened?",
    [
      ["The dead bacteria came back to life.", "Dead cells do not recover."],
      [
        "The antibiotic made the mutation that they needed.",
        "An antibiotic selects for resistance. It does not make the allele on purpose.",
      ],
      ["They took up DNA from the dead cells.", null],
      [
        "A virus carried human genes to them.",
        "Nothing here mentions a virus or human cells.",
      ],
    ],
    "A",
    "This is transformation. The DNA of the dead cells was free in the liquid, and some of the living cells took it in.",
    "What can still be useful after a cell is dead?",
  ),
  question(
    "types",
    2,
    "hard",
    "In the table, which mutant most likely makes a protein that works normally?",
    [
      ["Mutant 1", null],
      ["Mutant 3", "The protein ends early."],
      ["Mutant 2 and mutant 3", "Both change the protein."],
      ["Mutant 2", "The new amino acid is very different from the old one."],
    ],
    "C",
    "GAA and GAG both code for glutamic acid, so the protein is the same.",
    "Which change leaves the amino acid as it was?",
    codons,
  ),
  question(
    "effects",
    6,
    "hard",
    "A mutation occurs in a skin cell of an adult. Why is it not passed on to that person’s children?",
    [
      ["Skin cells repair all of their mutations.", "Some mutations are not repaired."],
      ["The children do not come from skin cells.", null],
      ["Mutations in adults are always silent.", "Age does not decide this."],
      ["Skin cells have no DNA.", "They have a full set."],
    ],
    "C",
    "Only mutations in cells that give rise to eggs or sperm can be inherited.",
    "Which two cells does a child begin from?",
  ),
  question(
    "share",
    6,
    "hard",
    "Two strains of a flu virus infect the same cell of a pig. A new strain with some genes from each appears. Why might it spread quickly among people?",
    [
      ["It has no genetic material of its own.", "It has genes from both strains."],
      ["Viruses do not change once they leave an animal.", "They go on changing."],
      ["It must copy human DNA.", "It uses the cell’s machinery to copy its own genes."],
      ["Few people have immune cells that recognize it.", null],
    ],
    "A",
    "Related viruses can recombine in one host cell. A new combination may have surface proteins that people’s immune systems have not met before.",
    "What would be new about it, from the point of view of the immune system?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "number",
    6,
    "hard",
    "Why do plants with three sets of chromosomes usually produce no seeds?",
    [
      [
        "The third set removes the genes for flowers.",
        "An extra set adds copies of genes. It does not remove any.",
      ],
      [
        "Three sets double the number of gametes, which compete.",
        "Most of the gametes are not viable. Their number is not the cause.",
      ],
      ["Three sets cannot be divided evenly in meiosis.", null],
      [
        "Three sets prevent mitosis, so the plant cannot grow.",
        "The plant grows normally by mitosis. The problem is in making gametes.",
      ],
    ],
    "D",
    "Homologous chromosomes pair in meiosis. With three of each, the gametes get uneven numbers and usually fail.",
    "Ask how chromosomes pair before they separate.",
    { bookOnly: true },
  ),
]);
