import { bank as build, question, stimulus, table, image } from "../../../kit.js";

const modes = stimulus(
  image(
    "selection-modes",
    "Three graphs of the number of individuals against a trait, from small to large. In each, a dashed curve with one central peak shows the population before selection. In panel A, the solid curve has moved to the right. In panel B, the solid curve is narrower and taller, with the same center. In panel C, the solid curve has two peaks, one at each side, and a dip in the middle.",
    "Dashed: before selection. Solid: after selection. Original drawing by Page One.",
  ),
);
const sickle = stimulus(
  table(
    "Percent of people who survive to adulthood, by genotype. S is the sickle allele (data made up for practice)",
    ["Genotype", "Region with malaria", "Region without malaria"],
    [
      ["AA", "84", "96"],
      ["AS", "94", "96"],
      ["SS", "18", "20"],
    ],
  ),
);

export const bank = build("7.2", [
  question(
    "pressure",
    1,
    "easy",
    "What does natural selection act on directly?",
    [
      ["Genes, one at a time", "Selection “sees” genes only through what they do."],
      ["Phenotypes", null],
      ["The needs of the species", "A species has no goal."],
      ["Mutations that will be useful later", "Selection cannot look ahead."],
    ],
    "A",
    "A hawk does not see an allele. It sees a mouse of a certain color.",
    "What does a predator notice?",
  ),
  question(
    "shapes",
    1,
    "easy",
    "Babies of average weight survive better than very small or very large ones. Which pattern of selection is this?",
    [
      ["Directional", "This would favor one extreme."],
      ["Disruptive", "This would favor both extremes."],
      ["Artificial", "This is selection by people."],
      ["Stabilizing", null],
    ],
    "A",
    "The middle is favored, and both extremes are selected against.",
    "Which part of the curve does best?",
  ),
  question(
    "pressure",
    1,
    "easy",
    "Insects in a field are sprayed with the same poison each year, and each year fewer of them die. What is the best explanation?",
    [
      ["Resistant insects survived and had more young.", null],
      [
        "Each insect gets used to the poison.",
        "Insects that die leave no young, and most live for less than a year.",
      ],
      ["The insects have learned to avoid the field.", "They are still there."],
      [
        "The poison has become weaker each year.",
        "The question says that it is the same poison.",
      ],
    ],
    "C",
    "A few insects already had alleles that protected them. The poison removed the others.",
    "Which insects became the parents of the next generation?",
  ),
  question(
    "shapes",
    2,
    "medium",
    "Which panel shows disruptive selection?",
    [
      ["Panel A", "The entire curve has moved one way."],
      ["Panel B", "The curve has become narrower in the middle."],
      ["Panel C", null],
      ["None of the panels", "One of them has two peaks."],
    ],
    "A",
    "In disruptive selection, both extremes do better than the middle, so the curve splits into two peaks.",
    "Identify two peaks where there used to be one.",
    modes,
  ),
  question(
    "shapes",
    2,
    "medium",
    "After a drought, only large, hard seeds remain. Birds with large beaks can open them, but the others cannot. Which panel best represents the next generation?",
    [
      ["Panel C", "This would mean that small beaks were favored as well."],
      ["Panel B", "This would mean that medium beaks were favored."],
      ["None of the panels", "One of them shows a shift."],
      ["Panel A", null],
    ],
    "B",
    "One extreme is favored, so the entire curve shifts toward larger beaks. This is directional selection.",
    "How many types of beaks do well? At which end?",
    modes,
  ),
  question(
    "molecules",
    1,
    "medium",
    "A plant has two types of chlorophyll that absorb slightly different colors of light. How could this raise its fitness?",
    [
      [
        "It lets the plant live without water.",
        "Chlorophyll does not take the place of water.",
      ],
      ["It can use more of the light that it gets.", null],
      [
        "It makes the plant need less light than any other organism.",
        "Nothing here supports this.",
      ],
      [
        "It stops mutations in its DNA.",
        "Pigments that absorb light for photosynthesis do not do this.",
      ],
    ],
    "C",
    "Having more than one type of a molecule can help an organism to live in more conditions.",
    "What can two pigments do that one alone cannot?",
  ),
  question(
    "pressure",
    6,
    "medium",
    "In which region is the sickle cell allele expected to be most common?",
    [
      ["One with very cold winters", "Cold is not the pressure in the table."],
      ["One where malaria has never been found", "Here, the allele brings only a cost."],
      ["One where malaria is common", null],
      [
        "The allele should be equally common everywhere.",
        "Its effect on survival depends on malaria.",
      ],
    ],
    "A",
    "Where malaria is common, people with one copy have the best survival, so the allele is kept.",
    "Where does having one copy of the allele help?",
    sickle,
  ),
  question(
    "pressure",
    5,
    "hard",
    "Why does the sickle allele not disappear in the region with malaria, though it causes a serious disease in people with two copies?",
    [
      ["People with one copy survive best and pass it on.", null],
      [
        "New mutations replace it in every generation.",
        "Mutations in one gene are too rare for this.",
      ],
      [
        "The disease is caused by malaria and not by the allele.",
        "It is caused by having two copies.",
      ],
      [
        "People with two copies survive best there.",
        "They have the lowest survival in the table.",
      ],
    ],
    "B",
    "The heterozygotes have the highest survival, 94%. Half of their eggs or sperm carry the allele.",
    "Which genotype does best? What alleles does it have?",
    sickle,
  ),
  question(
    "molecules",
    6,
    "hard",
    "Some fish in the Antarctic make many slightly different proteins that keep ice from forming in their blood. Fish in warm seas make none. Which of the following claims is best supported?",
    [
      [
        "Cold water caused the fish to make the genes.",
        "Cold can select for genes but does not write them.",
      ],
      ["The proteins raise fitness in icy water.", null],
      [
        "Fish in warm seas will soon grow the proteins.",
        "There is no pressure for this in warm water.",
      ],
      [
        "The proteins would be helpful in any sea.",
        "In warm water, they would cost energy and do nothing.",
      ],
    ],
    "A",
    "In freezing seas, fish with these proteins survive and reproduce. In warm seas, there is no benefit.",
    "In which place would a fish be better off with them?",
  ),
  question(
    "shapes",
    3,
    "hard",
    "A researcher thinks that a new predator causes directional selection for faster fish. Which evidence would support this most strongly?",
    [
      [
        "The fish population becomes smaller.",
        "This could happen with no change in speed.",
      ],
      ["Fast fish are easier for people to see.", "This is not about the predator."],
      ["One fish becomes faster as it grows.", "This is a change in an individual."],
      ["The mean speed rises over generations only where the predator lives.", null],
    ],
    "C",
    "The change is in the population, over generations, and it does not appear where there is no predator. The other place is the control.",
    "You need a change over generations, and something to compare it with.",
  ),
]);
