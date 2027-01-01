import { bank as build, question, stimulus, table } from "../../../kit.js";

const mercury = stimulus(
  table(
    "Mercury in the organisms of one lake (data made up for practice)",
    ["Organism", "Mercury (parts per million)"],
    [
      ["Algae", "0.01"],
      ["Small animals", "0.07"],
      ["Small fish", "0.4"],
      ["Large fish", "1.5"],
      ["Eagle", "4.2"],
    ],
  ),
);
const mussels = stimulus(
  table(
    "Native mussels in lakes with and without zebra mussels, an introduced species (data made up for practice)",
    ["Lakes", "Native mussels per square meter ±2 SE"],
    [
      ["With zebra mussels", "6 ±2"],
      ["Without zebra mussels", "41 ±7"],
    ],
  ),
);

export const bank = build("8.7", [
  question(
    "invaders",
    1,
    "easy",
    "Why do some introduced species spread so quickly?",
    [
      ["They always have more DNA.", "This does not decide how fast they spread."],
      ["Their usual enemies are not there.", null],
      ["They change their genes to suit the new place.", "Individuals cannot do this."],
      ["The native species invite them in.", "Native species do not do this."],
    ],
    "A",
    "In a new place, there may be no predators, parasites, or diseases that keep them in check.",
    "What did they leave behind?",
  ),
  question(
    "people",
    1,
    "easy",
    "Fertilizer washes into a lake, and algae grow thickly. Later, fish die. What is this called?",
    [
      ["Biomagnification", "This concerns a poison that accumulates along a food chain."],
      ["Nitrogen fixation", "This is done by bacteria and does not kill fish."],
      ["Speciation", "No new species has formed."],
      ["Eutrophication", null],
    ],
    "B",
    "The algae die, and bacteria use up the oxygen as they break them down. The fish cannot breathe.",
    "The lake has been fed too well.",
  ),
  question(
    "chance",
    1,
    "easy",
    "Which of the following statements about mutations is correct?",
    [
      ["They happen at random.", null],
      ["They always make an organism stronger.", "Many are harmful or have no effect."],
      ["They happen only in polluted places.", "They happen everywhere."],
      ["They appear when an organism needs them.", "Need has no effect on mutation."],
    ],
    "C",
    "The environment can affect how many mutations occur, but it does not choose the helpful ones.",
    "Does DNA know what is coming?",
  ),
  question(
    "people",
    5,
    "medium",
    "Describe the pattern in the table.",
    [
      ["Mercury falls at each step up the food chain.", "It rises."],
      ["Mercury is the same in all of the organisms.", "It goes from 0.01 to 4.2."],
      ["Mercury rises at each step up the food chain.", null],
      ["Only the fish and the eagles contain mercury.", "All of them do."],
    ],
    "A",
    "It goes from 0.01 in the algae to 4.2 in the eagles. This is biomagnification.",
    "Read down the column.",
    mercury,
  ),
  question(
    "people",
    6,
    "medium",
    "Why does the eagle have the most mercury?",
    [
      [
        "Eagles make mercury in their bodies.",
        "Mercury is an element and cannot be made by the body.",
      ],
      [
        "Eagles drink more water than fish.",
        "The food rather than the water is the primary source.",
      ],
      [
        "Eagles live nearer to the factory than the fish in the lake do.",
        "The table concerns feeding levels.",
      ],
      ["It eats many fish, and mercury remains in the body.", null],
    ],
    "C",
    "Each animal keeps most of the mercury from everything that it eats, so it becomes more concentrated at each level.",
    "How many small meals go into one large animal? What happens to the poison in each?",
    mercury,
  ),
  question(
    "chance",
    6,
    "medium",
    "In a region with malaria, people with one sickle allele survive better than people with two or none. What is this called?",
    [
      ["Directional selection", "This would favor one extreme."],
      ["Heterozygote advantage", null],
      ["A founder effect", "No new population has been started."],
      ["Genetic drift", "The difference in survival is not a matter of chance."],
    ],
    "D",
    "The heterozygote has the highest fitness, so both alleles remain in the population.",
    "Which of the three genotypes does best?",
  ),
  question(
    "earth",
    1,
    "medium",
    "Fossils of one type of land reptile are found in both South America and Africa. What is the best explanation?",
    [
      [
        "The reptile swam across the ocean.",
        "It was a land animal, and the ocean is thousands of kilometers wide.",
      ],
      ["The same reptile evolved twice, once on each side.", "This is very unlikely."],
      ["The two continents were once joined.", null],
      [
        "People carried the fossils across.",
        "The fossils are in the rock on both sides.",
      ],
    ],
    "A",
    "Continental drift separated them. Biogeography, the study of where species live, gives evidence for this.",
    "Consider the shapes of the two coasts.",
  ),
  question(
    "invaders",
    3,
    "hard",
    "What is a reasonable null hypothesis for this study?",
    [
      ["Zebra mussels have no effect on the number of native mussels.", null],
      ["Zebra mussels are larger than native ones.", "Size was not studied."],
      ["Native mussels will move to other lakes.", "This was not measured."],
      [
        "Zebra mussels lower the number of native mussels.",
        "This is the alternative hypothesis.",
      ],
    ],
    "C",
    "A null hypothesis says that there is no effect. The data are then used to try to reject it.",
    "Which one says that nothing is happening?",
    mussels,
  ),
  question(
    "invaders",
    5,
    "hard",
    "Based on the error bars, what should the researchers conclude about native mussels?",
    [
      ["They cannot conclude anything from means.", "Error bars let them compare means."],
      ["There are fewer of them where zebra mussels live.", null],
      [
        "There is no difference between the two groups of lakes.",
        "The ranges are far apart.",
      ],
      [
        "The null hypothesis has been proved.",
        "A null hypothesis cannot be proved, and here it should be rejected.",
      ],
    ],
    "D",
    "6 ± 2 is 4 to 8, and 41 ± 7 is 34 to 48. The ranges do not overlap, so the null hypothesis can be rejected.",
    "Work out the two ranges. Do they touch?",
    mussels,
  ),
  question(
    "earth",
    6,
    "hard",
    "As the climate warms, butterflies that live near the top of a mountain are found higher and higher. Why might they be at greater risk than butterflies that live near the bottom?",
    [
      ["They cannot fly.", "The question says that they are moving up."],
      ["They are used to warm weather.", "They live where it is cool."],
      ["They have more DNA than other butterflies.", "This is unrelated to it."],
      ["They will run out of mountain.", null],
    ],
    "A",
    "A species near the bottom can move up. One at the top has nowhere cooler to go.",
    "If you are on the top step, where do you go next?",
  ),
]);
