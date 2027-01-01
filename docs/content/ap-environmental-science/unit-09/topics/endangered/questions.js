import { bank as build, question, stimulus, table } from "../../../kit.js";

const three = stimulus(
  table(
    "Three species in one region (made up for practice)",
    ["Species", "Adults in 2000", "Adults in 2020", "Diet", "Range"],
    [
      ["Reed frog", "8,000", "1,000", "12 kinds of insects", "One marsh"],
      ["Gray fox", "3,000", "3,400", "Mice, fruit, birds, scraps", "The whole region"],
      ["Rock wren", "500", "650", "Many insects and seeds", "Two mountain chains"],
    ],
  ),
);

export const bank = build("9.9", [
  question(
    "risk",
    1,
    "easy",
    "Which trait makes a species more likely to become endangered?",
    [
      ["A varied diet", "This helps a species to adapt."],
      ["A need for one specific habitat", null],
      ["A large range over many habitats", "This lowers the risk."],
      ["A high rate of reproduction", "This helps numbers to recover."],
    ],
    "A",
    "If that habitat is lost, the species has nowhere else to live.",
    "Generalist or specialist?",
  ),
  question(
    "protect",
    1,
    "easy",
    "Which is a strategy to protect endangered species?",
    [
      ["Opening a wildlife refuge to mining", "This destroys habitat."],
      ["Allowing trade in ivory", "This encourages poaching."],
      ["Draining a marsh to stop floods", "This destroys habitat as well."],
      ["Making poaching a crime", null],
    ],
    "A",
    "Laws, guards, and fines reduce the number of animals that are killed.",
    "Which one keeps animals alive?",
  ),
  question(
    "pressure",
    1,
    "medium",
    "What is a selective pressure?",
    [
      ["A factor that affects which individuals breed", null],
      ["The choice that a hunter makes in a store", "This is not what it means."],
      ["The weight of an animal on the ground", "The word is not about weight."],
      [
        "The force of the water that is deep in the ocean",
        "Water pressure can be one example, but it is not the definition.",
      ],
    ],
    "B",
    "Predators, drought, disease, and hunting can all be selective pressures.",
    "What does “selective” suggest?",
  ),
  question(
    "risk",
    1,
    "medium",
    "Two species live in a forest that becomes hotter and drier. Why might only one die out?",
    [
      ["The larger one is always the first to go.", "Size alone does not decide this."],
      ["The older species cannot change.", "The age of a species does not decide this."],
      ["One can adapt or move, and the other cannot.", null],
      ["Only one of them feels the heat.", "Both live in the same forest."],
    ],
    "A",
    "Species that can change what they do or where they live are less likely to go extinct.",
    "What could one species do that the other could not?",
  ),
  question(
    "risk",
    5,
    "medium",
    "Which species is most at risk?",
    [
      [
        "The gray fox, because it eats scraps and fruit",
        "A varied diet lowers its risk, and its numbers are growing.",
      ],
      [
        "The rock wren, because it has the fewest adults",
        "Its numbers are growing, and it lives in two places.",
      ],
      ["All three are at equal risk.", "Their trends and ranges are very different."],
      ["The reed frog, because its numbers are falling", null],
    ],
    "A",
    "It fell from 8,000 to 1,000 adults in 20 years. If its marsh is lost, so is the species.",
    "Consider the trend and the range.",
    three,
  ),
  question(
    "risk",
    6,
    "medium",
    "How many times did the number of reed frogs halve in 20 years?",
    [
      ["2 times", "8,000 → 4,000 → 2,000. One more is needed."],
      ["3 times", null],
      ["8 times", "This is 8,000 ÷ 1,000."],
      ["7 times", "This is the loss in thousands."],
    ],
    "C",
    "8,000 → 4,000 → 2,000 → 1,000.",
    "Keep dividing by 2 until you reach 1,000.",
    three,
  ),
  question(
    "protect",
    1,
    "medium",
    "What does CITES do?",
    [
      ["It sets limits on carbon dioxide.", "Climate agreements do this."],
      ["It phases out CFCs.", "The Montreal Protocol does this."],
      ["It controls trade in endangered species.", null],
      ["It pays zoos to build new cages.", "This is not its purpose."],
    ],
    "B",
    "It is a treaty among countries. It limits the buying and selling of listed plants and animals.",
    "Consider ivory and parrots that cross borders.",
  ),
  question(
    "protect",
    7,
    "hard",
    "A zoo has raised 200 young parrots of an endangered species. Their forest has been cleared for farms. What must happen for the plan to succeed?",
    [
      ["The forest must be restored.", null],
      ["The parrots must learn to eat bread.", "This does not make a wild population."],
      [
        "Visitors must pay more to see them.",
        "Money helps the zoo but does not solve the problem.",
      ],
      ["The zoo must raise 200 more.", "Numbers alone do not help without a home."],
    ],
    "D",
    "Breeding in a zoo adds animals, but it does not remove the reason that they were lost.",
    "Why did the species become endangered?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "pressure",
    1,
    "medium",
    "Heavy fishing removes the largest fish of a species each year. After many generations, adults are smaller. What best explains this?",
    [
      [
        "Fishing caused mutations that make fish small.",
        "Nets do not cause mutations. They affect which fish survive.",
      ],
      [
        "Large fish moved to another ocean.",
        "The fish were caught. The question describes survival, not migration.",
      ],
      [
        "Each fish chose to grow less to avoid the nets.",
        "An individual does not choose its traits. The mix of traits in the population changes.",
      ],
      ["Smaller fish survived and bred more often.", null],
    ],
    "C",
    "Fishing is a selective pressure: it changes which individuals live long enough to breed.",
    "Ask who was left to breed.",
    { bookOnly: true },
  ),
]);
