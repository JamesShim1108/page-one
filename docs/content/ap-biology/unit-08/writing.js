// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(8, 1, {
    title: "Fewer frogs in the pond",
    headline:
      "Interpret an experiment on crowding, calculate a growth rate, and trace a change through a food web.",
    kind: "Long question",
    prompt:
      "Researchers placed 10, 40, or 80 tadpoles in outdoor tanks of the same size. Each density had eight tanks. Every tadpole was given the same amount of food each day. After six weeks, the researchers measured the mean mass of the tadpoles and the percent that had survived. In a pond nearby, tadpoles eat algae, and herons eat tadpoles and frogs. (The study and the data are made up for practice.)",
    blocks: [
      table(
        "Results after six weeks",
        ["Tadpoles per tank", "Mean mass (g) ±2 SE", "Survival (%) ±2 SE"],
        [
          ["10", "4.1 ±0.3", "88 ±5"],
          ["40", "2.9 ±0.3", "71 ±6"],
          ["80", "1.6 ±0.2", "42 ±7"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe the difference between a density-dependent and a density-independent factor.",
        points: [
          [
            "Difference",
            "Earn the point for stating that the effect of a density-dependent factor changes with how crowded the population is, and that the effect of a density-independent factor does not.",
          ],
        ],
        answer:
          "A density-dependent factor, such as disease, has a greater effect when a population is crowded. A density-independent factor, such as a frost, has the same effect however crowded it is.",
        review: ["8.4", "factors", "What does the limiting?"],
      },
      {
        id: "b1",
        ask: "Identify the independent variable, and explain why each tadpole was given the same amount of food.",
        points: [
          [
            "Variable",
            "Earn the point for the number (density) of tadpoles in each tank.",
          ],
          [
            "Reason",
            "Earn the point for stating that otherwise the crowded tadpoles would also have had less food, so hunger and not crowding might explain the results.",
          ],
        ],
        answer:
          "The independent variable is the number of tadpoles per tank. If every tank had been given the same amount of food, the tadpoles in the crowded tanks would have had less each. Then the researchers could not tell whether crowding or hunger had caused the difference.",
        review: ["8.4", "factors", "What does the limiting?"],
      },
      {
        id: "b2",
        ask: "Describe the effect of density on the mean mass of the tadpoles. Use the error bars.",
        points: [
          [
            "Effect",
            "Earn the point for stating that mean mass falls as density rises, from 4.1 g to 1.6 g, and that none of the ranges overlap.",
          ],
        ],
        answer:
          "As density rose from 10 to 80, the mean mass fell from 4.1 g to 1.6 g. The ranges are 3.8 to 4.4, 2.6 to 3.2, and 1.4 to 1.8. None of them overlap, so the differences are probably real.",
        review: ["8.5", "pairs", "Plus, minus, zero"],
      },
      {
        id: "c1",
        ask: "The frog population in the pond has N = 300, K = 1,200, and rmax = 0.8 per year. Calculate dN/dt with the logistic model. Show your work.",
        points: [
          ["Setup", "Earn the point for 0.8 × 300 × (1,200 − 300) ÷ 1,200."],
          ["Answer", "Earn the point for 180 frogs per year."],
        ],
        answer:
          "dN/dt = 0.8 × 300 × (1,200 − 300) ÷ 1,200 = 240 × 0.75 = 180 frogs per year.",
        review: ["8.4", "logistic", "The S-curve"],
      },
      {
        id: "c2",
        ask: "Predict the value of dN/dt when the population reaches 1,200, and explain your answer.",
        points: [
          [
            "Prediction",
            "Earn the point for zero, because N = K, so (K − N) ÷ K is 0 and births equal deaths.",
          ],
        ],
        answer:
          "It will be zero. At 1,200, the population is at its carrying capacity, so (K − N) ÷ K = 0. Births and deaths are equal.",
        review: ["8.4", "logistic", "The S-curve"],
      },
      {
        id: "d",
        ask: "A disease kills most of the tadpoles in the pond. Predict the effects on the algae and on the herons, and justify each one.",
        points: [
          [
            "Algae",
            "Earn the point for stating that algae will increase, because fewer tadpoles eat them.",
          ],
          [
            "Herons",
            "Earn the point for stating that herons will decrease or leave, because they have less food.",
          ],
        ],
        answer:
          "The algae will increase, because fewer tadpoles are eating them. The herons will decrease, because they have fewer tadpoles and frogs to eat, so they will raise fewer young or go elsewhere.",
        review: ["8.5", "cascade", "Chains and shares"],
      },
    ],
    alternate:
      "In (d), you can argue that the herons will not change much if you say that they eat other animals as well. The question does not say that they do, so you have to state it.",
    errors: [
      "Omitting the units in part (c1). The answer is a rate.",
      "Writing that growth is fastest at K. It is zero there.",
      "Stating that the algae will decrease because the food web is broken. Follow one link at a time.",
      "Repeating the numbers in part (b2) without stating whether the ranges overlap.",
    ],
  }),
  frq(8, 2, {
    title: "Two meadows",
    headline: "Compare the diversity of two meadows, and predict which one will recover.",
    kind: "Short question",
    prompt:
      "Students count the flowering plants in two meadows of the same size. (The data are hypothetical.)",
    blocks: [
      table(
        "Plants counted",
        ["Species", "Meadow 1", "Meadow 2"],
        [
          ["Clover", "20", "80"],
          ["Daisy", "20", "10"],
          ["Vetch", "20", "10"],
          ["Yarrow", "20", "0"],
          ["Knapweed", "20", "0"],
          ["Total", "100", "100"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe the two features of a community that species diversity includes.",
        points: [
          [
            "Features",
            "Earn the point for both the number of species and how evenly the individuals are spread among them.",
          ],
        ],
        answer:
          "Diversity includes the number of species and how evenly the individuals are spread among them.",
        review: ["8.5", "index", "How diverse is it?"],
      },
      {
        id: "b",
        ask: "Calculate Simpson’s diversity index for each meadow.",
        points: [
          ["Index", "Earn the point for 0.80 for meadow 1 and 0.34 for meadow 2."],
        ],
        answer:
          "Meadow 1: each share is 0.2, so the sum of the squares is 5 × 0.04 = 0.20, and 1 − 0.20 = 0.80. Meadow 2: 0.8² + 0.1² + 0.1² = 0.64 + 0.01 + 0.01 = 0.66, and 1 − 0.66 = 0.34.",
        review: ["8.5", "index", "How diverse is it?"],
      },
      {
        id: "c",
        ask: "A fungus that kills clover spreads to both meadows. Predict which meadow will lose a larger share of its plants.",
        points: [["Prediction", "Earn the point for meadow 2."]],
        answer: "Meadow 2.",
        review: ["8.6", "resilience", "Many ways to get by"],
      },
      {
        id: "d",
        ask: "Justify your prediction.",
        points: [
          [
            "Justification",
            "Earn the point for stating that clover constitutes 80% of meadow 2 and only 20% of meadow 1, so meadow 1 keeps most of its plants, and other species can fill the space.",
          ],
        ],
        answer:
          "Clover constitutes 80% of the plants in meadow 2 and only 20% in meadow 1. If the clover dies, meadow 1 still has four species that can fill the space. Meadow 2 has only two species, and few plants of each.",
        review: ["8.6", "resilience", "Many ways to get by"],
      },
    ],
    alternate:
      "In (d), you may use the index as evidence, but you still have to explain what it means for the plants that are left.",
    errors: [
      "Adding the shares before you square them. They always total 1.",
      "Forgetting to subtract from 1. An index of 0.20 for meadow 1 would say that it is the less diverse one.",
      "Writing that diversity protects a meadow from the fungus. The clover dies in both.",
    ],
  }),
];
