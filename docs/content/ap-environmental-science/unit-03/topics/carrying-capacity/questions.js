import { bank as build, question, stimulus, table } from "../../../kit.js";

const herd = stimulus(
  table(
    "Deer on an island (data made up for practice)",
    ["Year", "2010", "2012", "2014", "2016", "2018", "2020"],
    [["Deer", "40", "130", "390", "720", "310", "330"]],
  ),
);

export const bank = build("3.4", [
  question(
    "the-limit",
    1,
    "easy",
    "What does the carrying capacity of a habitat describe?",
    [
      [
        "The size of the population right now",
        "The population may be above or below the carrying capacity.",
      ],
      ["The largest population it can support over time", null],
      ["The number of species that live there", "This is species richness."],
      ["The fastest rate at which a population can grow", "This is biotic potential."],
    ],
    "A",
    "Carrying capacity depends on the resources that a habitat provides year after year.",
    "K is a property of the environment. The population moves around it.",
  ),
  question(
    "overshoot",
    1,
    "easy",
    "A population is larger than its carrying capacity. What is this called?",
    [
      ["Overshoot", null],
      ["Dieback", "This is the fall that comes after."],
      ["Logistic growth", "This describes growth that slows as it nears K."],
      ["Succession", "This is a change in the species of a community over time."],
    ],
    "B",
    "The population has gone past the number that its resources can support.",
    "First comes the overshoot, and then comes the dieback.",
  ),
  question(
    "the-limit",
    1,
    "easy",
    "Which change would raise the carrying capacity for rabbits in a meadow?",
    [
      [
        "More foxes move into the meadow.",
        "Predators make the population smaller, but they do not add resources.",
      ],
      ["A road is built through the meadow.", "This removes habitat."],
      ["A drought lasts all summer.", "This reduces the plants that rabbits eat."],
      ["More of the grasses that rabbits eat grow there.", null],
    ],
    "A",
    "More food can support more rabbits over time.",
    "Identify a change in resources rather than in the number of rabbits.",
  ),
  question(
    "overshoot",
    5,
    "medium",
    "Based on the table, what most likely happened between 2016 and 2018?",
    [
      ["The carrying capacity rose above 720.", "Then the herd would not have crashed."],
      [
        "The deer began to reproduce more quickly.",
        "Faster reproduction would not cause a fall in numbers.",
      ],
      ["Many deer died because the herd had passed its carrying capacity.", null],
      ["The herd grew at a steady rate.", "It fell from 720 to 310."],
    ],
    "A",
    "The herd grew quickly to 720 and then lost more than half of its members, which is overshoot and dieback.",
    "Name the event that comes just before a crash. It is overshoot.",
    herd,
  ),
  question(
    "overshoot",
    6,
    "medium",
    "Based on the table, what was the percent decrease in the number of deer from 2016 to 2018?",
    [
      ["43%", "This is the percent that was left. The question asks for the decrease."],
      ["57%", null],
      ["132%", "This divides by the new value. Divide by the original, 720."],
      ["410%", "This is the number of deer that were lost rather than a percent."],
    ],
    "A",
    "(720 − 310)/720 × 100% = 410/720 × 100% = 57%.",
    "Divide the change by the starting value.",
    herd,
  ),
  question(
    "the-limit",
    5,
    "medium",
    "Based on the table, which is the best estimate of the carrying capacity of the island after 2018?",
    [
      ["About 720 deer", "The herd could not remain at this size."],
      [
        "About 40 deer",
        "This is the size of the herd at the start, when resources were plentiful.",
      ],
      ["About 1,900 deer", "This is close to the sum of all of the counts."],
      ["About 320 deer", null],
    ],
    "A",
    "The herd is steady at 310 to 330, which suggests that the island can support about that many.",
    "Carrying capacity is where a population levels off, not where it peaks.",
    herd,
  ),
  question(
    "overshoot",
    1,
    "hard",
    "After a dieback, a habitat’s carrying capacity is often lower than it was before the overshoot. Why?",
    [
      ["The animals damaged the resources that they depend on.", null],
      [
        "Fewer animals are left, so K must be smaller.",
        "K depends on resources rather than on the number of animals.",
      ],
      [
        "The surviving animals eat more than before.",
        "The number that can be supported depends on how much food grows.",
      ],
      [
        "Carrying capacity falls every year in all habitats.",
        "It rises and falls with resources.",
      ],
    ],
    "B",
    "Overgrazed plants grow back slowly, so there is less food each year for some time.",
    "Keep the two ideas apart: how many animals there are, and how many can be supported.",
  ),
  question(
    "the-limit",
    7,
    "hard",
    "A park has 900 elk and a carrying capacity of 600. Which plan would bring the population close to K while protecting the habitat?",
    [
      [
        "Bring in food each winter so that all 900 survive.",
        "More elk would go on overgrazing the plants.",
      ],
      [
        "Move 300 elk into a fenced corner of the park.",
        "They would still depend on the resources of the park.",
      ],
      ["Allow a limited hunt until about 600 remain.", null],
      [
        "Remove the wolves so that more calves survive.",
        "This would make the population even larger.",
      ],
    ],
    "A",
    "With about 600 elk, the plants can grow back as fast as they are eaten.",
    "Find the choice that lowers the number of elk and does not add pressure on the plants.",
  ),
]);
