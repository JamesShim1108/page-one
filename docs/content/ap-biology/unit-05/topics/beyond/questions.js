import { bank as build, question, stimulus, table } from "../../../kit.js";

const flies = stimulus(
  table(
    "Offspring of a fly that is heterozygous for both genes and a black fly with short wings (data made up for practice)",
    ["Offspring", "Number"],
    [
      ["Gray, long wings", "410"],
      ["Black, short wings", "410"],
      ["Gray, short wings", "90"],
      ["Black, long wings", "90"],
      ["Total", "1,000"],
    ],
  ),
);

export const bank = build("5.4", [
  question(
    "blend",
    1,
    "easy",
    "A red snapdragon is crossed with a white one, and all of the offspring are pink. What is this pattern called?",
    [
      ["Codominance", "Both colors would show fully, for example in patches."],
      ["Incomplete dominance", null],
      ["Sex linkage", "Nothing here depends on sex."],
      ["Complete dominance", "The offspring would all be red or all be white."],
    ],
    "A",
    "Neither allele hides the other, and the heterozygote falls between the two.",
    "Is it a blend, or do both show at once?",
  ),
  question(
    "blend",
    1,
    "easy",
    "A person with blood type AB has both A and B markers on their red blood cells. What does this demonstrate?",
    [
      ["Incomplete dominance", "The markers are not blended into something in between."],
      ["Pleiotropy", "This is one gene with many different effects."],
      ["Linkage", "This is about two genes on one chromosome."],
      ["Codominance", null],
    ],
    "B",
    "Both alleles are expressed fully in the same person.",
    "Can you find each allele’s product by itself?",
  ),
  question(
    "mother",
    1,
    "easy",
    "A trait is coded by a gene in mitochondrial DNA. A father has the trait, and the mother does not. Which of their children will have it?",
    [
      ["None of them", null],
      ["Half of them", "These genes do not follow Mendel’s rules."],
      ["Only the sons", "Mitochondria do not come with the Y chromosome."],
      ["All of them", "This would be true if the mother had it."],
    ],
    "C",
    "Nearly all of a child’s mitochondria come from the egg. The father’s are not passed on.",
    "Which gamete brings the mitochondria?",
  ),
  question(
    "xlinked",
    5,
    "medium",
    "Red-green color blindness is X-linked and recessive. A woman who is a carrier has children with a man who has normal color vision. What is the chance that a son is color-blind?",
    [
      [
        "1/4",
        "This is the chance that any child is a color-blind son. The question concerns sons only.",
      ],
      ["0", "He receives his X from his mother, who is a carrier."],
      ["1/2", null],
      ["1", "She has one normal allele as well."],
    ],
    "A",
    "A son receives his only X from his mother. Half of her eggs carry the allele.",
    "Where does a son’s X chromosome come from?",
  ),
  question(
    "xlinked",
    6,
    "medium",
    "Why are X-linked recessive traits more common in males (XY) than in females (XX)?",
    [
      [
        "Males receive the allele from both parents.",
        "A male receives an X only from his mother.",
      ],
      [
        "The allele becomes dominant in males.",
        "The allele has not changed. There is only one of it.",
      ],
      [
        "The Y chromosome carries an extra copy of the allele.",
        "The Y does not carry most of the genes that are on the X.",
      ],
      ["Males have no second X to hide the allele.", null],
    ],
    "A",
    "With only one X, a single recessive allele is enough to show. A female needs two.",
    "What would have to be on the other X to hide it?",
  ),
  question(
    "linked",
    5,
    "medium",
    "What is the map distance between the two genes?",
    [
      ["82 map units", "This is the share of parental types."],
      ["18 map units", null],
      ["9 map units", "Add both recombinant groups."],
      ["41 map units", "This is only one of the parental groups."],
    ],
    "A",
    "The recombinants are the two small groups: 90 + 90 = 180 of 1,000, or 18%. One percent is one map unit.",
    "Find the two rare groups, add them, and divide by the total.",
    flies,
  ),
  question(
    "linked",
    4,
    "medium",
    "Which result would be expected if the two genes were on different chromosomes?",
    [
      ["Two groups of about 500", "This would mean complete linkage."],
      [
        "A ratio of 9:3:3:1",
        "This comes from crossing two heterozygotes. Here, one parent is a homozygous recessive.",
      ],
      ["Four groups of about 250", null],
      [
        "All 1,000 gray, with long wings",
        "The recessive parent could not give this if the other is heterozygous.",
      ],
    ],
    "A",
    "With independent assortment, the heterozygous parent makes four types of gametes in equal numbers.",
    "This is a test cross of two genes. What are the four gametes, and how often would each be made?",
    flies,
  ),
  question(
    "mother",
    6,
    "hard",
    "Mice with one mutant allele of a gene have pale fur, small bodies, and a weak immune system. The three traits always appear together. What is the best explanation?",
    [
      ["One gene affects several traits.", null],
      [
        "The traits are inherited through mitochondria.",
        "The information provided does not indicate that only mothers pass them on.",
      ],
      ["The environment causes all three traits.", "They follow the allele."],
      [
        "Three linked genes are close together.",
        "This is possible, but the question says that one gene has changed.",
      ],
    ],
    "B",
    "This is pleiotropy. Since all three effects come from one gene, they cannot be separated by crossing over.",
    "How many genes have changed?",
  ),
  question(
    "linked",
    5,
    "hard",
    "Genes A and B are 5 map units apart, B and C are 12 apart, and A and C are 17 apart. In what order are the genes?",
    [
      ["B, A, C", "A and C would then be 7 apart."],
      ["A, B, C", null],
      ["A, C, B", "A and B would then be farther apart than A and C."],
      [
        "They are on three different chromosomes.",
        "They would then assort independently, not at 5, 12, and 17.",
      ],
    ],
    "A",
    "The largest distance is between the genes on the outside. 5 + 12 = 17, so B is in the middle.",
    "Which two are farthest apart? The other one is between them.",
  ),
  question(
    "xlinked",
    6,
    "hard",
    "In fruit flies, red eyes are dominant to white. A white-eyed female is crossed with a red-eyed male. All of the daughters have red eyes, and all of the sons have white eyes. Which of the following conclusions is best supported?",
    [
      [
        "The gene is on an autosome.",
        "Sons and daughters would then have the same results.",
      ],
      [
        "The gene is on the Y chromosome.",
        "Daughters show the trait too, and they have no Y.",
      ],
      [
        "The gene is in the mitochondria.",
        "All of the young would then be like the mother.",
      ],
      ["The gene is on the X chromosome.", null],
    ],
    "A",
    "A son receives his only X from his white-eyed mother. A daughter also receives an X with the red allele from her father.",
    "Follow the X chromosomes from each parent to each child.",
  ),
]);
