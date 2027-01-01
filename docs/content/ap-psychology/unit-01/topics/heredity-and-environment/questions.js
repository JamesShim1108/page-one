import { bank as build, question } from "../../../kit.js";

const twinTable = {
  stimulusBlocks: [
    {
      type: "table",
      caption: "Invented data for practice: how often both twins have the trait",
      columns: ["Trait", "Identical twins", "Fraternal twins"],
      rows: [
        ["Trait A", "78%", "40%"],
        ["Trait B", "31%", "30%"],
      ],
    },
  ],
};

export const bank = build("1.1", [
  question(
    "nature-and-nurture",
    1,
    "easy",
    "Mina has a family history of anxiety. She grows up in a calm, supportive home and never develops an anxiety disorder. Which idea does Mina's case best show?",
    [
      [
        "Genes decide which disorders a person will develop in life",
        "Mina had the family history but not the disorder, so genes did not decide it.",
      ],
      ["A genetic predisposition interacts with the environment", null],
      [
        "Environment has no effect once a trait is inherited",
        "Her supportive home is the most likely reason the tendency never became a disorder.",
      ],
      [
        "Natural selection removed the trait from her family",
        "Natural selection works across many generations, not within one childhood.",
      ],
    ],
    "A",
    "Mina may have inherited a higher risk, but her surroundings influenced whether the disorder appeared.",
    "A predisposition changes the odds of a trait. It does not settle the outcome.",
  ),
  question(
    "twin-family-adoption",
    2,
    "easy",
    "A researcher compares adopted children with both their biological parents and their adoptive parents. Which result would most strongly suggest an environmental influence?",
    [
      [
        "The children resemble their biological parents",
        "Biological parents gave genes, not a home, so this points to heredity.",
      ],
      [
        "The children resemble neither set of parents",
        "This gives no clear support for the influence of the adoptive home.",
      ],
      [
        "The two sets of parents resemble each other",
        "That compares the adults and does not address what shaped the children.",
      ],
      ["The children resemble their adoptive parents", null],
    ],
    "A",
    "Adoptive parents and adopted children share a home but not genes, so similarity between them points to environment.",
    "Determine what each pair shares: genes with biological parents, surroundings with adoptive parents.",
  ),
  question(
    "evolutionary-perspective",
    1,
    "medium",
    "Which explanation of why many people dislike bitter tastes best fits the evolutionary perspective?",
    [
      [
        "Avoiding bitter foods, which are often poisonous, helped ancestors survive",
        null,
      ],
      [
        "Parents teach children to dislike bitter foods by making faces when they eat them",
        "This explains the dislike through learning rather than natural selection.",
      ],
      [
        "People who try bitter foods many times slowly learn to enjoy the taste",
        "This describes change with experience in one lifetime.",
      ],
      [
        "Cultures differ in how often they serve bitter foods at family meals",
        "This is a cultural explanation, not an evolutionary one.",
      ],
    ],
    "B",
    "The evolutionary perspective links a common tendency to survival or reproduction among ancestors.",
    "An evolutionary answer needs an advantage passed on through generations, not a lesson from parents.",
  ),
  question(
    "twin-family-adoption",
    3,
    "medium",
    "Which of the following conclusions do the data in the table best support?",
    [
      [
        "Trait B is caused entirely by the environment",
        "Similar rates suggest little genetic influence, but “entirely” and “caused” go beyond the data.",
      ],
      [
        "Both traits are equally influenced by heredity",
        "The gap between twin types is large for Trait A and very small for Trait B.",
      ],
      ["Heredity seems to influence Trait A more than Trait B", null],
      [
        "Heredity fully determines whether a person has Trait A",
        "Identical twins matched 78 percent of the time, not 100 percent.",
      ],
    ],
    "A",
    "For Trait A, identical twins match far more often than fraternal twins. For Trait B, the two rates are almost the same.",
    "Consider the gap between twin types, and avoid absolute words such as “entirely.”",
    twinTable,
  ),
  question(
    "twin-family-adoption",
    2,
    "medium",
    "Why can a twin study NOT show that genes cause a trait in the way that an experiment could?",
    [
      ["Researchers did not randomly assign people to different sets of genes", null],
      [
        "Twins are too rare for researchers to find enough people to study",
        "Large twin registries exist, and sample size is not what limits causal claims here.",
      ],
      [
        "Fraternal twins do not share any of their genes with each other",
        "Fraternal twins share about half their genes, like other siblings.",
      ],
      [
        "Twin studies rely on case studies of a single pair of twins",
        "Twin studies usually compare many pairs.",
      ],
    ],
    "B",
    "Cause-and-effect claims need random assignment. Nature did the assigning here, so other differences may explain the result.",
    "The problem is the lack of random assignment, not the number of twins.",
  ),
  question(
    "nature-and-nurture",
    1,
    "medium",
    "Two identical twins are separated at birth. One is raised by musicians and becomes a skilled pianist. The other never sees a piano and plays no instrument. The difference in their piano skill is best explained by",
    [
      [
        "heredity, because musical talent runs in families",
        "The twins share nearly the same genes, so heredity cannot explain a difference between them.",
      ],
      [
        "natural selection, because music helped their ancestors",
        "Natural selection explains tendencies in populations, not a difference between two siblings.",
      ],
      [
        "a predisposition that only one twin inherited",
        "Identical twins inherit nearly the same genes, so they share the same predispositions.",
      ],
      ["environment, because their genes are nearly the same", null],
    ],
    "C",
    "When two people have nearly the same genes, a difference between them points to experience.",
    "Similarities between identical twins raised apart point to genes. Differences point to environment.",
  ),
  question(
    "evolutionary-perspective",
    4,
    "medium",
    "Which of the following statements is the strongest criticism of the eugenics movement?",
    [
      [
        "It studied too many families to reach clear conclusions",
        "The size of the sample was not the main problem.",
      ],
      ["It ignored environment and was used to deny people their rights", null],
      [
        "It claimed that environment matters more than heredity",
        "Eugenics claimed the opposite: that heredity explained nearly everything.",
      ],
      [
        "It relied on experiments that used random assignment",
        "Eugenicists did not run controlled experiments of this kind.",
      ],
    ],
    "C",
    "Eugenics misread complex traits as simply inherited and was used to justify forced sterilization and discrimination.",
    "Eugenics overstated heredity. It did not overstate environment.",
  ),
  question(
    "twin-family-adoption",
    2,
    "hard",
    "A family study finds that siblings are more alike in reading habits than cousins are. A student concludes that reading habits are inherited. What is the best objection?",
    [
      [
        "Cousins share more genes with each other than siblings do",
        "Siblings share more genes than cousins do.",
      ],
      [
        "Reading habits cannot be measured well in a scientific study",
        "Researchers could count books, minutes, or library visits.",
      ],
      ["Siblings usually share a home as well as more of their genes", null],
      [
        "Family studies can include only parents and their children",
        "Family studies compare relatives of many kinds.",
      ],
    ],
    "A",
    "Siblings share genes and surroundings, so this design alone cannot tell which one explains the similarity.",
    "The two influences are mixed together, or confounded, in a family study.",
  ),
  question(
    "twin-family-adoption",
    4,
    "hard",
    "A researcher claims that sociability is influenced by heredity. Which finding would best support the claim?",
    [
      [
        "Identical twins raised together are both sociable",
        "They share a home and genes, so either could explain the match.",
      ],
      [
        "Children in large families are more sociable than only children",
        "This points to an environmental factor, family size.",
      ],
      [
        "Sociable parents tend to have sociable children at home",
        "These parents give their children both genes and a home.",
      ],
      [
        "Identical twins raised apart are more alike than fraternal twins raised apart",
        null,
      ],
    ],
    "A",
    "Raising both types of twins apart reduces the effect of a shared home, and the pairs that share more genes are still more alike.",
    "Strong evidence for heredity must hold the shared home out of the comparison.",
  ),
  question(
    "nature-and-nurture",
    4,
    "hard",
    "Identical twins match on a certain disorder about half the time. Which of the following claims about the disorder is best supported?",
    [
      [
        "Genes play no part in it, because the match is not perfect",
        "An imperfect match rules out genes as the only cause, not as one influence.",
      ],
      ["Something besides genes helps determine who develops it", null],
      [
        "The environment is exactly as important as heredity",
        "A 50 percent match rate does not mean that each influence is worth half.",
      ],
      [
        "The twins who matched must have been raised together",
        "Nothing in the finding says where the twins grew up.",
      ],
    ],
    "C",
    "If genes were the full cause, nearly every identical pair would match, so other factors must contribute.",
    "A match rate is not a measure of how much each influence is worth.",
  ),
]);
