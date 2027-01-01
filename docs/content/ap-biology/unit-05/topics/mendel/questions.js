import { bank as build, question, stimulus, table, image } from "../../../kit.js";

const family = stimulus(
  image(
    "pedigree-recessive",
    "A pedigree with three generations. In the first generation, a man and a woman are both unshaded. They have three children: an unshaded son, an unshaded daughter, and a shaded daughter. The shaded daughter and an unshaded man have two children, a son and a daughter, both unshaded.",
    "Squares are males, and circles are females. A shaded shape is a person who has the trait. Original drawing by Page One.",
  ),
);
const peas = stimulus(
  table(
    "Seeds from a cross of two plants that are both Rr (data made up for practice)",
    ["Seeds", "Observed"],
    [
      ["Round", "140"],
      ["Wrinkled", "60"],
      ["Total", "200"],
    ],
  ),
);

export const bank = build("5.3", [
  question(
    "pea",
    1,
    "easy",
    "In pea plants, purple flowers (P) are dominant to white (p). What color are the flowers of a plant with the genotype Pp?",
    [
      ["White", "One dominant allele is enough to give the dominant trait."],
      ["Purple", null],
      [
        "Half of its flowers are purple and half are white",
        "Every cell of the plant has the same genotype.",
      ],
      ["Pale purple", "A blend would mean incomplete dominance."],
    ],
    "A",
    "The dominant allele hides the recessive one in a heterozygote.",
    "Which allele shows when both are present?",
  ),
  question(
    "pea",
    5,
    "easy",
    "Two Pp plants are crossed. What share of the offspring should have white flowers?",
    [
      ["1/2", "This is the share that are Pp."],
      ["None of them", "Each parent carries one p."],
      ["3/4", "This is the share with purple flowers."],
      ["1/4", null],
    ],
    "A",
    "Each parent gives p half of the time. 1/2 × 1/2 = 1/4 of the offspring are pp.",
    "What is the chance that both parents give p?",
  ),
  question(
    "odds",
    5,
    "easy",
    "Parents with the genotypes AaBb and AaBb have a child. The two genes are on different chromosomes. What is the chance that the child is aabb?",
    [
      ["1/16", null],
      ["1/8", "Multiply 1/4 by 1/4."],
      ["9/16", "This is the chance of showing both dominant traits."],
      ["1/4", "This is the chance of aa alone."],
    ],
    "C",
    "The chance of aa is 1/4, and the chance of bb is 1/4. “And” means multiply: 1/16.",
    "Work out each gene by itself, and then multiply.",
  ),
  question(
    "pea",
    3,
    "medium",
    "A gardener has a pea plant with purple flowers and wants to know whether it is PP or Pp. Which cross would provide the clearest answer?",
    [
      [
        "Cross it with a PP plant.",
        "All of the offspring would be purple, whatever the plant is.",
      ],
      [
        "Cross it with a plant of unknown genotype.",
        "You could not tell which parent had caused the result.",
      ],
      ["Cross it with a pp plant.", null],
      [
        "Let two pp plants pollinate each other.",
        "The plant in question would not take part.",
      ],
    ],
    "A",
    "This is a test cross. If the plant is PP, all of the offspring are purple. If it is Pp, about half are white.",
    "Choose a partner that cannot hide anything.",
  ),
  question(
    "tree",
    2,
    "medium",
    "Look at the pedigree. How is the trait most likely inherited?",
    [
      ["Autosomal dominant", "Two parents without the trait have a child who has it."],
      ["Y-linked", "A daughter has the trait, and daughters have no Y chromosome."],
      [
        "X-linked recessive",
        "The daughter who has it would need a father who has it as well.",
      ],
      ["Autosomal recessive", null],
    ],
    "B",
    "Neither parent has the trait, so both must carry a hidden allele. A daughter has it and her father does not, so it is not X-linked.",
    "First ask whether it can be hidden. Then ask whether the father’s X could hide it.",
    family,
  ),
  question(
    "tree",
    5,
    "medium",
    "The son in the second generation does not have the trait. What is the chance that he carries the allele?",
    [
      [
        "1/4",
        "This is the chance of having the trait, before you know that he does not.",
      ],
      ["2/3", null],
      ["1/2", "You know that he is not aa, so leave that outcome out."],
      ["1", "He may be AA."],
    ],
    "A",
    "The parents are Aa and Aa. Of the outcomes AA, Aa, and Aa, two are carriers. The outcome aa is ruled out.",
    "Cross out the box that you know is not his.",
    family,
  ),
  question(
    "chi",
    5,
    "medium",
    "What are the expected numbers for this cross if the ratio is 3 to 1?",
    [
      [
        "75 round and 25 wrinkled",
        "These are percentages. Use the total number of seeds.",
      ],
      ["100 round and 100 wrinkled", "This is a ratio of 1 to 1."],
      ["150 round and 50 wrinkled", null],
      ["140 round and 60 wrinkled", "These are the observed numbers."],
    ],
    "A",
    "There are 200 seeds. 3/4 of 200 is 150, and 1/4 of 200 is 50.",
    "Start with the total, and split it into four parts.",
    peas,
  ),
  question(
    "chi",
    5,
    "hard",
    "Calculate chi-square for these data, with an expected ratio of 3 to 1.",
    [
      ["2.67", null],
      ["20", "Square each difference, and divide by the expected number."],
      ["0.67", "This is only the first term. Add the second."],
      ["4.29", "Divide by the expected numbers rather than the observed ones."],
    ],
    "B",
    "(140 − 150)² ÷ 150 = 0.67, and (60 − 50)² ÷ 50 = 2.00. Together, they make 2.67.",
    "For each group, square the difference and divide by what you expected.",
    peas,
  ),
  question(
    "chi",
    5,
    "hard",
    "Chi-square for these data is 2.67. With 1 degree of freedom, the critical value at p = 0.05 is 3.84. What should be concluded?",
    [
      [
        "Reject the hypothesis, because 2.67 is not 0",
        "Some difference is expected by chance.",
      ],
      ["Do not reject the hypothesis of a 3 to 1 ratio.", null],
      [
        "Reject the hypothesis, because 2.67 is less than 3.84",
        "You reject when the value is greater than the critical value.",
      ],
      [
        "The 3 to 1 ratio has been proved.",
        "A test cannot prove a hypothesis. It can only fail to reject one.",
      ],
    ],
    "A",
    "2.67 is less than 3.84, so a difference of this size could easily happen by chance.",
    "Is the number larger or smaller than the critical value?",
    peas,
  ),
  question(
    "odds",
    6,
    "hard",
    "Two plants, both RrYy, are crossed. Of 160 offspring, about 120 show both dominant traits and about 40 show both recessive traits. What is the best explanation?",
    [
      [
        "The genes assort independently.",
        "You would then expect 9:3:3:1, with four groups.",
      ],
      ["Both genes are on the Y chromosome.", "Nothing here ties the traits to sex."],
      [
        "The dominant alleles are often lost during meiosis in these plants.",
        "Three-quarters of the offspring show them.",
      ],
      ["The two genes are very close together on one chromosome.", null],
    ],
    "A",
    "The two traits always go together, in a ratio of 3 to 1, as one gene would. The alleles are passed on as a unit.",
    "You expected four types of offspring. What would make two of them disappear?",
  ),
]);
