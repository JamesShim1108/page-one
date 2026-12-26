import { bank as build, question, stimulus, table } from "../../../kit.js";

const ponds = stimulus(
  table(
    "Four shrimp ponds of equal size (made up for practice)",
    ["Pond", "Shrimp per m²", "Shrimp with disease", "Harvest (kg)"],
    [
      ["1", "10", "2%", "900"],
      ["2", "30", "5%", "2,500"],
      ["3", "60", "18%", "4,100"],
      ["4", "120", "55%", "3,300"],
    ],
  ),
);

export const bank = build("5.16", [
  question(
    "good",
    1,
    "easy",
    "What is aquaculture?",
    [
      ["Watering crops with seawater", "This would kill most crops."],
      ["The farming of fish, shellfish, or plants in water", null],
      ["The catching of wild fish with large ships", "This is commercial fishing."],
      ["The cleaning of water before people drink it", "This is water treatment."],
    ],
    "C",
    "“Aqua” means water, and “culture” here means raising living things.",
    "Think about the word “agriculture.”",
  ),
  question(
    "good",
    1,
    "easy",
    "Why has aquaculture grown so quickly?",
    [
      ["It needs large areas of ocean.", "It needs only small areas of water."],
      ["It uses more fuel than fishing.", "It uses little."],
      [
        "It has no effect on the environment.",
        "It can pollute water and spread disease.",
      ],
      ["It is efficient and uses little space and fuel.", null],
    ],
    "A",
    "Many fish can be raised in a small area, and boats do not have to search for them.",
    "Think about space, fuel, and food.",
  ),
  question(
    "bad",
    1,
    "medium",
    "How can farmed fish that escape harm wild fish?",
    [
      ["They can compete or breed with wild fish.", null],
      [
        "They stop eating and sink to the bottom of the sea.",
        "This would not harm wild fish much.",
      ],
      ["They turn the water into salt water.", "Fish do not change the salt in the sea."],
      ["They clean the water too well.", "This is not a harm."],
    ],
    "B",
    "They may take food and space, and breeding with them may weaken traits that help wild fish to survive.",
    "What do wild fish have to share with the ones that escape?",
  ),
  question(
    "bad",
    1,
    "medium",
    "Why does disease spread easily in fish farms?",
    [
      ["The water is too clean.", "It is often dirty."],
      [
        "The fish never touch each other or share water.",
        "They are packed close together.",
      ],
      ["The fish are kept close together.", null],
      [
        "Farmed fish have no predators.",
        "This is true but does not explain the disease.",
      ],
    ],
    "A",
    "High density helps parasites and bacteria to pass from fish to fish.",
    "How is a crowded pen like a crowded room in flu season?",
  ),
  question(
    "bad",
    5,
    "medium",
    "What trend do the ponds show?",
    [
      ["Disease falls as density rises.", "It rises from 2% to 55%."],
      [
        "Disease appears only in the largest pond.",
        "The ponds are the same size, and all had some disease.",
      ],
      ["Disease does not depend on density.", "The two rise together in all four ponds."],
      ["Disease rises as density rises.", null],
    ],
    "A",
    "From 10 to 120 shrimp per m², the share with disease went from 2% to 55%.",
    "Read down the second and third columns.",
    ponds,
  ),
  question(
    "bad",
    7,
    "medium",
    "A farmer wants the largest harvest. Which density do the data support?",
    [
      ["10 per m²", "This pond had the least disease, but the smallest harvest."],
      ["60 per m²", null],
      ["30 per m²", "This harvest was 2,500 kg, which is not the largest."],
      [
        "120 per m²",
        "More than half of the shrimp had disease, and the harvest fell to 3,300 kg.",
      ],
    ],
    "A",
    "The harvest was largest, 4,100 kg, at 60 per m². Beyond that, disease took away the gain.",
    "Find the largest number in the last column.",
    ponds,
  ),
  question(
    "bad",
    7,
    "hard",
    "“We should farm salmon, because then we will not need to catch wild fish.” What does this argument overlook?",
    [
      ["Salmon live in water.", "This is true and does not weaken the argument."],
      ["People like to eat salmon.", "This supports the argument."],
      ["Farmed salmon are often fed with wild fish.", null],
      [
        "Salmon farms use less space than cattle ranches do.",
        "This is a point in favor of the farms.",
      ],
    ],
    "B",
    "Salmon eat other fish. If their feed comes from the sea, the farm still takes wild fish.",
    "What do salmon eat?",
  ),
  question(
    "bad",
    7,
    "medium",
    "Which change would do the most to reduce pollution from a net-pen salmon farm?",
    [
      ["Raising the fish in tanks on land that clean and reuse the water", null],
      [
        "Giving the fish more food so that they reach full size sooner",
        "Uneaten food pollutes the water.",
      ],
      [
        "Adding more salmon to each pen so that fewer pens are needed",
        "This would add waste.",
      ],
      ["Moving the pens closer to a coral reef", "The waste could harm the reef."],
    ],
    "C",
    "Closed tanks keep waste, disease, and fish from reaching wild waters. They do cost more to run.",
    "Which choice separates the farm from the sea?",
  ),
]);
