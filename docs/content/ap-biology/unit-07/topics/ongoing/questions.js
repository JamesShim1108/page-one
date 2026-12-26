import { bank as build, question, stimulus, table } from "../../../kit.js";

const clinic = stimulus(
  table(
    "Use of one antibiotic at a clinic, and the share of infections that it could not cure (data made up for practice)",
    ["Year", "Prescriptions per 100 patients", "Resistant infections (%)"],
    [
      ["2000", "10", "2"],
      ["2005", "19", "8"],
      ["2010", "31", "20"],
      ["2020", "40", "31"],
    ],
  ),
);

export const bank = build("7.8", [
  question(
    "resistance",
    1,
    "easy",
    "How do antibiotics lead to populations of resistant bacteria?",
    [
      [
        "They cause each bacterium to become resistant.",
        "A single cell does not adapt in this way.",
      ],
      ["They kill the others, and resistant ones multiply.", null],
      [
        "They make the DNA of bacteria stronger.",
        "DNA does not become stronger or weaker.",
      ],
      ["They teach bacteria how to survive.", "Bacteria do not learn this."],
    ],
    "A",
    "Resistant cells were already there, in small numbers. The antibiotic removes their competitors.",
    "Which bacteria are left after the medicine?",
  ),
  question(
    "watch",
    1,
    "easy",
    "Which statement about evolution is correct?",
    [
      ["It ended when humans appeared.", "Humans are still evolving too."],
      ["It takes place only in simple organisms.", "All living things evolve."],
      ["It can be seen only in fossils.", "It can be watched in bacteria within weeks."],
      ["It goes on in all living things.", null],
    ],
    "B",
    "Mutation, drift, and selection never stop.",
    "Is there any population in which mutation never takes place?",
  ),
  question(
    "resistance",
    1,
    "easy",
    "Why is a new flu vaccine often needed each year?",
    [
      ["The virus keeps evolving.", null],
      ["Vaccines turn into the virus.", "They do not."],
      ["The virus stops changing in winter.", "It goes on changing."],
      [
        "The body forgets every vaccine within a few weeks.",
        "Protection lasts longer than this.",
      ],
    ],
    "C",
    "Mutations change the proteins on the surface of the virus, so immune cells may no longer recognize it.",
    "What changes about the virus?",
  ),
  question(
    "watch",
    1,
    "medium",
    "Why can evolution be seen in bacteria much faster than in elephants?",
    [
      [
        "Bacteria want to evolve more than elephants do.",
        "Evolution has nothing to do with wanting.",
      ],
      ["Elephants have stopped evolving.", "All species continue to evolve."],
      ["Bacteria have a new generation in minutes.", null],
      ["Bacteria have more genes than elephants.", "They have far fewer."],
    ],
    "A",
    "Evolution is counted in generations. Some bacteria divide every 20 minutes, and an elephant has a calf after about 22 months.",
    "How many generations fit into one week?",
  ),
  question(
    "resistance",
    5,
    "medium",
    "Describe the trend in the table.",
    [
      ["The use of the drug rose, and resistance fell.", "Both rose."],
      ["Both the use of the drug and resistance fell.", "Both rose."],
      ["Resistance rose only in 2010.", "It rose in every period."],
      ["The use of the drug and resistance both rose.", null],
    ],
    "B",
    "Use went from 10 to 40, and resistance from 2% to 31%.",
    "Read down each column, one at a time.",
    clinic,
  ),
  question(
    "resistance",
    3,
    "medium",
    "A doctor says that the drug caused the rise in resistance. What would be the best next study?",
    [
      [
        "Ask patients whether they liked the drug",
        "This has nothing to do with resistance.",
      ],
      ["Compare it with clinics that did not use the drug", null],
      [
        "Give the drug to more patients in the same clinic",
        "There would still be nothing to compare it with.",
      ],
      ["Measure the use of the drug again in 2020", "This has been done."],
    ],
    "C",
    "The table shows that the two rose together. A control group is needed to see whether resistance would have risen in any case.",
    "What is missing from this design?",
    clinic,
  ),
  question(
    "respond",
    6,
    "medium",
    "Why do doctors often treat some infections with two different drugs at once?",
    [
      ["Two drugs cancel each other’s effects.", "This would be of no use."],
      ["Bacteria cannot mutate when two drugs are present.", "They can still mutate."],
      ["Few bacteria are resistant to both.", null],
      [
        "Two drugs make bacteria want to leave the body.",
        "Bacteria do not act from wanting.",
      ],
    ],
    "A",
    "A cell that resists one drug is probably killed by the other. The chance of having both mutations is very small.",
    "If 1 in a million resists drug A and 1 in a million resists drug B, how many resist both?",
  ),
  question(
    "respond",
    6,
    "hard",
    "A farmer sprays most of a field with a weed killer but leaves one strip without it. How could the strip slow the evolution of resistance?",
    [
      ["Weeds there keep alleles that are not resistant in the population.", null],
      ["The weeds there never reproduce.", "They do, and this is the point."],
      [
        "The strip lets the weed killer become stronger.",
        "It does not affect the chemical.",
      ],
      ["The weeds there will turn into crops.", "Weeds do not turn into crops."],
    ],
    "B",
    "Plants from the strip can breed with the few resistant ones, so the resistant allele does not take over as quickly.",
    "What happens to the gene pool if every weed that is not resistant is killed?",
  ),
  question(
    "watch",
    6,
    "hard",
    "Cancer cells in a tumor vary. At first, a drug shrinks the tumor. Later, it grows back, and the drug has no effect. What is the best explanation?",
    [
      ["The drug turned into food for the tumor.", "Nothing suggests this."],
      ["A few resistant cells survived and multiplied.", null],
      ["The tumor cells decided to resist.", "Cells do not decide."],
      [
        "The body of the patient became used to the drug.",
        "The tumor cells and not the body are what changed.",
      ],
    ],
    "C",
    "This is natural selection within one body. The drug removed the cells that it could kill.",
    "Think of the tumor as a population.",
  ),
  question(
    "resistance",
    6,
    "hard",
    "A patient stops taking an antibiotic as soon as he feels better, though his doctor told him to go on. Why might this be a problem?",
    [
      [
        "The antibiotic will turn into a virus and infect him again.",
        "An antibiotic is a chemical and cannot do this.",
      ],
      ["The bacteria will learn the shape of the drug.", "Bacteria do not learn."],
      ["His cells will become resistant to bacteria.", "This would not be a problem."],
      ["The bacteria that are left may be the harder ones to kill.", null],
    ],
    "A",
    "The easiest ones to kill die first. The ones still alive may be partly resistant, and they can multiply again. Patients should follow the instructions that come with a prescription.",
    "Which bacteria would still be alive when he begins to feel better?",
  ),
]);
