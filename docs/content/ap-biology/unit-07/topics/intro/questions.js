import { bank as build, question, stimulus, table } from "../../../kit.js";

const lizards = stimulus(
  table(
    "Three colors of lizard in one forest (data made up for practice)",
    [
      "Color",
      "Survived the first year (%)",
      "Mean length of life (years)",
      "Mean number of young",
    ],
    [
      ["Green", "40", "3", "9"],
      ["Brown", "55", "4", "5"],
      ["Gray", "50", "6", "2"],
    ],
  ),
);

export const bank = build("7.1", [
  question(
    "recipe",
    1,
    "easy",
    "Which of the following must be present in a population before natural selection can act?",
    [
      ["A need for the population to change", "Needing a trait does not produce it."],
      ["Differences that can be inherited", null],
      ["A new species nearby", "Selection can act within one population by itself."],
      ["A steady climate", "Selection acts in steady and in changing conditions."],
    ],
    "A",
    "If all of the individuals were alike, or if their differences could not be passed on, survival would change nothing in the next generation.",
    "Selection chooses among things. What does it need to choose from?",
  ),
  question(
    "fitness",
    1,
    "easy",
    "How is evolutionary fitness measured?",
    [
      [
        "By how strong an individual is",
        "A strong animal that leaves no offspring has a fitness of zero.",
      ],
      [
        "By how long an individual lives in the wild",
        "A long life matters only if it leads to more offspring.",
      ],
      ["By how large an individual grows", "Being large may help or may hurt."],
      ["By how many fertile offspring it leaves", null],
    ],
    "B",
    "Fitness is reproductive success. It is about genes in the next generation.",
    "What counts is what reaches the next generation.",
  ),
  question(
    "recipe",
    1,
    "easy",
    "Why does competition matter in Darwin’s theory?",
    [
      ["Not all of the young can survive.", null],
      ["It makes every individual stronger.", "Many individuals lose."],
      ["It stops populations from changing.", "It is part of what makes them change."],
      ["It causes helpful mutations.", "Mutations are random."],
    ],
    "C",
    "More young are born than resources can support. Those with helpful traits are more likely to live and reproduce.",
    "Consider food and space. Is there enough for everyone?",
  ),
  question(
    "change",
    6,
    "medium",
    "A student writes, “The giraffes stretched their necks to reach leaves, so their young were born with longer necks.” Which correction is best?",
    [
      [
        "The stretching caused a mutation for long necks.",
        "Using a body part does not change the genes in eggs and sperm.",
      ],
      [
        "The giraffes needed long necks, so the gene for them appeared.",
        "Need does not make an allele appear.",
      ],
      ["Giraffes born with longer necks left more young.", null],
      [
        "Each giraffe grew a longer neck over many generations.",
        "One animal does not live for many generations. Populations change.",
      ],
    ],
    "A",
    "Neck length already varied. The ones with longer necks got more food and had more young, who inherited the trait.",
    "Change that is gained in a lifetime is not passed on. What is?",
  ),
  question(
    "fitness",
    5,
    "medium",
    "Which color of lizard has the highest fitness?",
    [
      [
        "Brown, because the most brown lizards survived",
        "Consider how many young each group left.",
      ],
      [
        "Gray, because gray lizards lived the longest",
        "A longer life did not give them more young.",
      ],
      ["They are all equal, because all had some young", "The numbers differ."],
      ["Green, because green lizards left the most young", null],
    ],
    "C",
    "Fitness is measured by offspring. Green lizards averaged 9, more than the other two.",
    "Which column measures reproductive success?",
    lizards,
  ),
  question(
    "change",
    6,
    "medium",
    "If conditions remain the same, what will probably happen over many generations?",
    [
      ["Each brown lizard will slowly turn green.", "Individuals do not evolve."],
      ["A larger share of the population will be green.", null],
      [
        "All of the lizards will live longer than they do now.",
        "Nothing here selects for a long life by itself.",
      ],
      [
        "New colors will appear because they are needed.",
        "New alleles come from random mutation.",
      ],
    ],
    "A",
    "Green lizards leave the most young. If color is inherited, the alleles for green will become more common.",
    "Which alleles are going into the next generation most often?",
    lizards,
  ),
  question(
    "change",
    1,
    "medium",
    "In a wet year, birds with small beaks survive best. In a dry year, birds with large beaks do. What does this demonstrate?",
    [
      ["The birds choose which beak to grow.", "Beaks do not change by choice."],
      [
        "Natural selection has stopped.",
        "It is acting in both years, in different directions.",
      ],
      ["The direction of selection can change.", null],
      [
        "Beak size is not inherited.",
        "If it were not, selection would have no lasting effect, but the question does not say this.",
      ],
    ],
    "A",
    "The environment sets which trait is helpful. When it changes, so does the direction of selection.",
    "What changed from one year to the next, the birds or the conditions?",
  ),
  question(
    "recipe",
    3,
    "hard",
    "A scientist wants to know whether natural selection could change the size of a beetle’s horns. What should she determine first?",
    [
      ["Whether parents with large horns have young with large horns", null],
      [
        "Whether all of the beetles have horns of the same size",
        "She can see this at once. If they were all alike, there would be nothing to select.",
      ],
      [
        "Whether beetles without horns belong to another species",
        "This would not tell her about selection within this one.",
      ],
      [
        "Whether large horns look threatening to people",
        "This does not matter to the beetles.",
      ],
    ],
    "C",
    "Selection leads to evolution only if the trait can be inherited.",
    "There must be variation, and it must be what?",
  ),
  question(
    "fitness",
    6,
    "hard",
    "A male peacock’s long tail makes it easier for a tiger to catch him. Why might long tails still be common?",
    [
      [
        "Tigers prefer to eat other birds.",
        "The question says that the tail makes him easier to catch.",
      ],
      ["Males with long tails attract more mates.", null],
      ["The males need long tails in order to fly.", "Long tails make it harder to fly."],
      ["Natural selection does not act on birds.", "It acts on all living things."],
    ],
    "A",
    "If long tails lead to more offspring, they can be favored even though they shorten some lives.",
    "Fitness is not the same thing as survival.",
  ),
  question(
    "change",
    6,
    "hard",
    "In one population, all of the plants have the same alleles for the height of the stem, and the taller plants grow in richer soil. If all of the short plants are removed, how tall will the next generation be, on average, in the same soils?",
    [
      [
        "Taller, because only tall plants had seeds",
        "The tall and the short plants had the same alleles for height.",
      ],
      [
        "Shorter, because tall plants use up the soil",
        "The question says that the soils are the same.",
      ],
      ["Twice as tall", "Nothing here would double the height."],
      ["About the same", null],
    ],
    "B",
    "The differences came from the soil rather than from genes, so choosing the tall plants does not change what is passed on.",
    "Was the difference between tall and short in the genes?",
  ),
]);
