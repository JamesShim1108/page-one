import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.7", {
  summary:
    "A burger can come from a crowded feedlot or from open grass. Each choice moves the damage to a different place.",
  minutes: 8,
  learningGoals: [
    "EIN-2.H Identify different methods of meat production.",
    "EIN-2.I Describe the benefits and drawbacks of different methods of meat production.",
  ],
  bigIdea:
    "Crowded systems use less land and make more concentrated waste. Grazing uses more land and can wear it out.",
  context:
    "Remember the 10% rule from Unit 1. It explains why meat needs so much more land than plants do.",
  sections: [
    section(
      "energy",
      "Why meat costs more land",
      [
        "Only about 10 percent of the energy at one trophic level reaches the next. So people who eat grain are fed by far less land than people who eat animals that ate the grain. For each gram of protein, meat also takes more water and energy, and it adds more nutrient pollution and greenhouse gases.",
        "Cattle, sheep, and goats are ruminants. Microbes in their stomachs break down grass and make methane, so these animals release more greenhouse gas for each kilogram of meat than chickens or pigs do.",
      ],
      "One step up the food chain, and most of the energy is gone.",
    ),
    section(
      "systems",
      "Feedlot or pasture?",
      [
        table(
          "Two ways to raise cattle",
          ["Compare", "CAFO (feedlot)", "Free range or pasture"],
          [
            ["Food", "grain and soy", "grass"],
            [
              "Land",
              "little for the animals, but more to grow their feed",
              "a great deal",
            ],
            ["Price", "lower", "higher"],
            [
              "Waste",
              "piles of manure that can reach streams",
              "spread over the land, where it feeds the soil",
            ],
            [
              "Antibiotics",
              "often given to whole herds",
              "usually less, but not always none",
            ],
          ],
        ),
        sort(
          "Which system is it?",
          "Sort each description.",
          ["CAFO", "Pasture"],
          [
            [
              "Lagoons hold the liquid waste of 5,000 pigs.",
              0,
              "Large amounts of waste in one place are a mark of a CAFO.",
            ],
            [
              "Cattle move to a fresh field every four days.",
              1,
              "This is rotational grazing.",
            ],
            [
              "Beef costs less at the store.",
              0,
              "Animals grow quickly in a small space, so the cost is lower.",
            ],
            [
              "The animals eat grass for most of their lives.",
              1,
              "In a CAFO, they eat grain and soy.",
            ],
          ],
        ),
        "Routine use of antibiotics in crowded herds selects for bacteria that can survive them. This is the same process as pesticide resistance, and it can make human diseases harder to treat.",
      ],
      "Feedlots concentrate the waste. Pastures spread the use of land.",
    ),
    section(
      "overgrazing",
      "Too many mouths",
      [
        "Overgrazing happens when animals eat plants faster than the plants can grow back. Bare soil erodes, hooves pack it down, and water runs off. In dry regions, land can turn into desert, which is called desertification.",
        "Rotational grazing helps to prevent this. Animals move from field to field, so each one can recover. People can also eat less meat, especially beef and lamb, which lowers emissions and saves water.",
        [
          "Do not pick a hero",
          "A question may ask for the benefits of a CAFO. It has some: it uses less space for the animals, and it makes meat cheaper. Answer what is asked.",
        ],
      ],
      "Let the grass rest, or lose the soil.",
    ),
  ],
  terms: {
    CAFO: "A concentrated animal feeding operation, where many animals are kept in a small space and fed grain or soy.",
    "Free-range grazing":
      "Raising animals on open land, where they eat grass for most of their lives.",
    Overgrazing:
      "The eating of plants by livestock faster than the plants can grow back.",
    Desertification: "The change of dry land into desert as plants and soil are lost.",
    Ruminant:
      "An animal, such as a cow or a sheep, whose stomach microbes break down grass and make methane.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Set up the calculation",
      body: "It takes about 7 kg of grain to add 1 kg to a steer in one feedlot, and 2 kg of grain to add 1 kg to a chicken. (These figures are for practice.)",
      transferQuestion:
        "How much grain would be saved if a town ate 500 kg of chicken in place of 500 kg of beef?",
      feedback:
        "Beef: 500 kg × 7 = 3,500 kg of grain. Chicken: 500 kg × 2 = 1,000 kg. The town would save 2,500 kg of grain. Write the units at each step.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
