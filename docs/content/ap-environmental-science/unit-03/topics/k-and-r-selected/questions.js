import { bank as build, question, stimulus, table } from "../../../kit.js";

const species = stimulus(
  table(
    "Traits of three species (data made up for practice)",
    ["Species", "Offspring per year", "Age at first reproduction", "Life span"],
    [
      ["X", "0.3", "12 years", "60 years"],
      ["Y", "400", "2 months", "1 year"],
      ["Z", "6", "1 year", "9 years"],
    ],
  ),
);

export const bank = build("3.2", [
  question(
    "two-strategies",
    1,
    "easy",
    "Which trait is typical of an r-selected species?",
    [
      ["Many offspring at one time", null],
      ["A long life span", "A long life corresponds to K-selected species."],
      ["A great deal of care for the young", "This is typical of K-selected species."],
      ["Reproducing late in life", "r-selected species reproduce early."],
    ],
    "D",
    "r-selected species put their energy into numbers rather than into care.",
    "Remember that r reproduces rapidly.",
  ),
  question(
    "two-strategies",
    5,
    "easy",
    "Based on the table, which species is the most strongly K-selected?",
    [
      ["Y", "It has 400 offspring a year and lives for one year."],
      ["Z", "It is between the other two."],
      ["Y and Z equally", "They are very different from each other."],
      ["X", null],
    ],
    "B",
    "Species X has very few offspring, first reproduces at 12, and lives for 60 years.",
    "Identify the fewest offspring together with the longest life.",
    species,
  ),
  question(
    "two-strategies",
    1,
    "easy",
    "Which animal is the best example of a K-selected species?",
    [
      ["A mosquito", "It lays many eggs and gives no care."],
      ["A mouse", "It has many young and a short life."],
      ["A blue whale", null],
      ["A cod", "It releases millions of eggs."],
    ],
    "B",
    "A blue whale has one calf every few years, nurses it, and lives for many decades.",
    "Identify one offspring at a time and a long life.",
  ),
  question(
    "why-it-matters",
    5,
    "medium",
    "A disease kills 80 percent of each population in the table. Which is likely to return to its earlier size first, and why?",
    [
      [
        "X, because its members live the longest",
        "A long life does not replace the lost animals quickly.",
      ],
      ["Y, because it reproduces early and in large numbers", null],
      [
        "X, because its young receive the most care",
        "Few young are born, so the population grows slowly.",
      ],
      [
        "Z, because its traits are in the middle",
        "Y has far more offspring and reproduces sooner.",
      ],
    ],
    "D",
    "Species Y has 400 offspring a year and can reproduce at 2 months, so its numbers rise quickly.",
    "Recovery depends on how fast new individuals are born and begin to reproduce.",
    species,
  ),
  question(
    "why-it-matters",
    1,
    "medium",
    "Why are many invasive species r-selected?",
    [
      [
        "They give a great deal of care to each offspring.",
        "This is typical of K-selected species.",
      ],
      [
        "They need a stable habitat with little change.",
        "r-selected species do well in places that change.",
      ],
      [
        "They reproduce late, after they learn about the new habitat.",
        "r-selected species reproduce early.",
      ],
      ["A few individuals can produce a large population quickly.", null],
    ],
    "C",
    "Early reproduction and many offspring let a small group spread before other species can respond.",
    "Consider how few individuals arrive at first.",
  ),
  question(
    "two-strategies",
    1,
    "medium",
    "Why do r-selected populations often rise and fall sharply?",
    [
      ["They grow so fast that they use up their resources.", null],
      [
        "They always remain close to the carrying capacity.",
        "This is typical of K-selected populations.",
      ],
      [
        "Their adults protect the young from every danger.",
        "r-selected species give little or no care.",
      ],
      [
        "Their members live through many changes in conditions.",
        "Most of them have short lives.",
      ],
    ],
    "B",
    "Rapid growth can carry the population past what the habitat supports, and then many die.",
    "Link two facts: fast growth, and limited resources.",
  ),
  question(
    "why-it-matters",
    7,
    "hard",
    "A government wants to limit fishing for a shark that has two pups every two years and first reproduces at age 15. Which rule would best protect the population?",
    [
      [
        "Allow only young sharks to be caught.",
        "Few young sharks would then live to reproduce.",
      ],
      [
        "Allow any number to be caught for one year, and then none for one year.",
        "One year is far too short for this species to recover.",
      ],
      ["Set a very low limit on the number caught each year.", null],
      [
        "Allow as many to be caught as are born each year in other fish species.",
        "Other fish may have millions of young. This shark has very few.",
      ],
    ],
    "B",
    "The shark is K-selected. It replaces lost members so slowly that only a small catch can be sustained.",
    "Compare the catch with how many young are born and how long they take to mature.",
  ),
  question(
    "two-strategies",
    1,
    "hard",
    "Sea turtles live for many decades and first reproduce at about 20 to 30 years. They lay about 100 eggs in a nest and give them no care. Which of the following statements is most accurate?",
    [
      [
        "They are clearly r-selected, because they lay many eggs.",
        "Their long life and late reproduction are K-selected traits.",
      ],
      ["They have traits of both strategies.", null],
      [
        "They are clearly K-selected, because they live a long time.",
        "Many eggs and no care are r-selected traits.",
      ],
      [
        "They cannot be described with these terms at all.",
        "The terms help to describe each trait.",
      ],
    ],
    "C",
    "A long life and late reproduction are K-selected traits, and many eggs with no care are r-selected ones.",
    "Check each trait by itself. A species may not fit one column completely.",
  ),
]);
