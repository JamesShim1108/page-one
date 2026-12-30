import { bank as build, question, stimulus, table } from "../../../kit.js";

const protein = stimulus(
  table(
    "Resources used to produce 100 g of protein (rounded, and made up for practice)",
    ["Food", "Land (m²)", "Water (L)", "Greenhouse gases (kg CO₂e)"],
    [
      ["Beef", "160", "730", "50"],
      ["Chicken", "7", "380", "6"],
      ["Beans", "7", "200", "1"],
    ],
  ),
);

export const bank = build("5.7", [
  question(
    "systems",
    1,
    "easy",
    "What is a CAFO?",
    [
      [
        "A pasture where cattle move to a new field every few days",
        "This is rotational grazing.",
      ],
      ["A crowded operation where animals are fed grain or soy", null],
      ["A forest that is managed for wood", "No animals are raised for meat there."],
      ["A tank where fish are raised", "This is aquaculture."],
    ],
    "C",
    "CAFO stands for concentrated animal feeding operation. “Concentrated” means that many animals are kept in a small space.",
    "What does the word “concentrated” tell you?",
  ),
  question(
    "systems",
    1,
    "easy",
    "Why does meat from a CAFO usually cost less than meat from a pasture?",
    [
      [
        "The animals are never given food.",
        "They are fed a great deal of grain and soy.",
      ],
      ["The animals live much longer.", "They are usually ready for market sooner."],
      ["The animals produce no waste.", "They produce a great deal of it."],
      ["The animals grow quickly in a small space.", null],
    ],
    "A",
    "Less land for the animals and faster growth lower the cost of each kilogram.",
    "Consider land and time.",
  ),
  question(
    "systems",
    1,
    "medium",
    "What is a major environmental risk of a CAFO?",
    [
      ["Manure can wash into nearby streams.", null],
      ["The animals eat too much wild grass.", "They eat grain and soy."],
      ["The soil gains too many earthworms.", "This is not a known problem."],
      ["Manure is spread too thinly to be noticed.", "It is highly concentrated."],
    ],
    "D",
    "Large amounts of waste in one place can add nutrients and bacteria to water if it is not managed well.",
    "What happens to the waste of 5,000 animals?",
  ),
  question(
    "energy",
    1,
    "medium",
    "Why does it take more land to feed people with beef than with grain?",
    [
      [
        "Cattle need no water for most of the year.",
        "They need a great deal, and this would not explain the use of land.",
      ],
      [
        "Grain has no energy that people can use.",
        "Grain has energy, and it is what the cattle eat.",
      ],
      ["Most of the energy in feed is lost.", null],
      [
        "Cattle carry out photosynthesis slowly.",
        "Animals do not carry out photosynthesis.",
      ],
    ],
    "A",
    "Only about 10% of the energy moves to the next level. Eating lower on the food chain avoids this loss.",
    "Remember the 10% rule.",
  ),
  question(
    "energy",
    5,
    "medium",
    "Which of the following statements do the data support?",
    [
      ["Chicken uses more land than beef does.", "It uses 7 m², and beef uses 160."],
      ["Beans use no water.", "They use 200 L."],
      [
        "Beef and chicken release the same amount of greenhouse gases.",
        "Beef releases about eight times as much.",
      ],
      ["Beans release the least greenhouse gas of the three foods.", null],
    ],
    "A",
    "Beans release 1 kg CO₂e, chicken 6, and beef 50 for the same amount of protein.",
    "Read down the last column.",
    protein,
  ),
  question(
    "energy",
    6,
    "medium",
    "A town replaces 2,000 g of protein from beef with protein from beans. How many liters of water are saved?",
    [
      ["530 L", "This is the saving for 100 g."],
      ["10,600 L", null],
      [
        "14,600 L",
        "This is the water that the beef uses. Subtract the water for the beans.",
      ],
      [
        "1,060,000 L",
        "Check the units. The table is for each 100 g rather than for each gram.",
      ],
    ],
    "C",
    "For each 100 g, the saving is 730 − 200 = 530 L. 2,000 g is 20 × 100 g, so 20 × 530 = 10,600 L.",
    "How many groups of 100 g are there in 2,000 g?",
    protein,
  ),
  question(
    "overgrazing",
    1,
    "medium",
    "Which sequence shows how overgrazing can lead to desertification?",
    [
      ["More plants → more roots → less erosion → desert", "Overgrazing removes plants."],
      [
        "More rain → deeper soil → more plants → desert",
        "This describes land that is improving.",
      ],
      ["Fewer plants → bare soil → erosion → land that cannot support plants", null],
      [
        "Fewer animals → taller grass → more shade → desert",
        "Fewer animals would give the grass time to recover.",
      ],
    ],
    "B",
    "Plants hold the soil. When animals eat them too fast, the soil blows or washes away, and new plants cannot grow.",
    "What happens to soil when its plants are gone?",
  ),
  question(
    "overgrazing",
    7,
    "medium",
    "A rancher wants to keep the same number of cattle but reduce damage to the grass. Which method would help most?",
    [
      ["Moving the herd between pastures", null],
      ["Removing the grass and planting nothing", "Bare soil would erode."],
      ["Giving the entire herd antibiotics", "This affects disease rather than grass."],
      [
        "Letting the herd graze on one field all year",
        "The grass would have no time to recover.",
      ],
    ],
    "D",
    "This is rotational grazing. Each pasture has time to grow back.",
    "What does grass need after it has been eaten?",
  ),
]);
