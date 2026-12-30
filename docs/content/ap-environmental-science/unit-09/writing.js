// Free-response practice in the AP Environmental Science format (10 points for each question).
// Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(9, 1, {
    title: "White coral, thin shells",
    headline: "Interpret a tank experiment, and distinguish between two ocean problems.",
    kind: "Design an investigation",
    prompt:
      "Scientists kept pieces of the same type of coral in tanks for eight weeks. They changed the temperature or the pH and measured the growth of the skeletons and the share of coral that bleached.",
    blocks: [
      table(
        "Results after eight weeks (hypothetical data)",
        ["Tank", "Temperature (°C)", "pH", "Growth of skeleton (mg)", "Bleached"],
        [
          ["1", "27", "8.1", "50", "2%"],
          ["2", "27", "7.8", "31", "3%"],
          ["3", "31", "8.1", "42", "68%"],
          ["4", "31", "7.8", "18", "74%"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the tank that serves as the control.",
        points: [["Control", "Earn the point for tank 1."]],
        answer: "Tank 1, which has the normal temperature and pH of today’s ocean.",
        review: ["8.3", "effects", "What goes wrong"],
      },
      {
        id: "a2",
        ask: "Identify TWO dependent variables in the experiment.",
        points: [
          [
            "Dependent variables",
            "Earn the point for the growth of the skeleton and the share of coral that bleached.",
          ],
        ],
        answer: "The growth of the skeletons and the percent of the coral that bleached.",
        review: ["8.6", "oxygen", "Less oxygen when they need it most"],
      },
      {
        id: "a3",
        ask: "Describe one change that would make the results more reliable.",
        points: [
          [
            "Change",
            "Earn the point for using several tanks for each set of conditions, or more pieces of coral.",
          ],
        ],
        answer:
          "The scientists could use five tanks for each set of conditions, so that a problem in one tank would not change the conclusion.",
        review: ["7.4", "measure", "Design a measurement"],
      },
      {
        id: "b1",
        ask: "Using tanks 1 and 2, describe the effect of a lower pH on coral.",
        points: [
          [
            "Effect",
            "Earn the point for stating that growth fell from 50 to 31 mg while bleaching hardly changed.",
          ],
        ],
        answer:
          "With a lower pH, the skeletons grew less, 31 mg and not 50, but almost no more coral bleached (3% and 2%).",
        review: ["9.7", "effects", "Who is harmed"],
      },
      {
        id: "b2",
        ask: "Explain the chemistry behind this effect.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that hydrogen ions join with carbonate, so that less is left to build calcium carbonate skeletons.",
          ],
        ],
        answer:
          "More CO₂ in the water makes carbonic acid, which releases hydrogen ions. They join with carbonate ions, so corals have less carbonate to build skeletons of calcium carbonate.",
        review: ["9.7", "chemistry", "The chemistry, step by step"],
      },
      {
        id: "b3",
        ask: "Using tanks 1 and 3, identify the cause of bleaching, and explain what happens to the coral.",
        points: [
          [
            "Cause",
            "Earn the point for higher temperature, with values such as 2% and 68%.",
          ],
          [
            "Explanation",
            "Earn the point for stating that the stressed coral loses the algae that live in it and supply its food.",
          ],
        ],
        answer:
          "The cause is warm water: at 31°C, 68% bleached, compared with 2% at 27°C. The stressed coral pushes out its algae, so it turns white and loses its main source of food.",
        review: ["9.6", "bleach", "Coral bleaching"],
      },
      {
        id: "c1",
        ask: "Calculate the percent decrease in growth from tank 1 to tank 4. Show your work.",
        points: [["Setup and answer", "Earn the point for (50 − 18) ÷ 50 × 100 = 64%."]],
        answer: "(50 − 18) ÷ 50 × 100 = 64%.",
        review: ["9.6", "others", "Other species"],
      },
      {
        id: "d1",
        ask: "Describe one human activity that leads to both of the changes that were tested.",
        points: [
          [
            "Activity",
            "Earn the point for burning fossil fuels or clearing forests, with a link to CO₂.",
          ],
        ],
        answer:
          "Burning coal, oil, and gas releases carbon dioxide, which warms the ocean and also makes it more acidic.",
        review: ["9.7", "human", "Causes and cures"],
      },
      {
        id: "d2",
        ask: "Propose one local action that could help a reef to survive while emissions are being cut.",
        points: [
          [
            "Action",
            "Earn the point for an action such as limits on fishing, better sewage treatment, or less sediment from the coast.",
          ],
        ],
        answer:
          "The local government could build a better sewage plant, so that fewer nutrients reach the reef and seaweed does not smother the coral.",
        review: ["9.6", "bleach", "Coral bleaching"],
      },
    ],
    alternate:
      "In (b3), you could compare tanks 2 and 4 to make the same point: 3% bleached at 27°C and 74% at 31°C.",
    errors: [
      "Stating in (b1) that acid causes bleaching. Tanks 1 and 2 show that it hardly does.",
      "Naming temperature or pH as a dependent variable in (a2).",
      "Writing “it is bad for coral” in (b2) with no chemistry.",
      "Proposing to cool the ocean in (d2).",
    ],
  }),
  frq(9, 2, {
    title: "A highway through the forest",
    headline: "Explain threats to a species, calculate emissions, and evaluate a plan.",
    kind: "Analyze a problem and propose a solution",
    prompt:
      "A state plans a highway through 20,000 hectares of forest, where 90 lynx live. Lynx eat almost only hares, and each one needs a large area. Along the first section of the road, a fast-growing grass from another continent has begun to replace the plants that hares eat. The highway would cut the daily drive of 30,000 commuters by 12 km each.",
    parts: [
      {
        id: "a1",
        ask: "Identify the term for the breaking of a large habitat into smaller pieces.",
        points: [["Term", "Earn the point for habitat fragmentation."]],
        answer: "Habitat fragmentation.",
        review: ["9.10", "fragments", "Same area, less forest"],
      },
      {
        id: "a2",
        ask: "Describe one effect that this could have on the lynx.",
        points: [
          [
            "Effect",
            "Earn the point for smaller, isolated groups with less genetic diversity, less room to hunt, or deaths on the road.",
          ],
        ],
        answer:
          "The highway would split the 90 lynx into two groups. Each would breed only within itself, so genetic diversity would fall.",
        review: ["9.10", "fragments", "Same area, less forest"],
      },
      {
        id: "a3",
        ask: "Identify one trait of the lynx, given in the prompt, that raises its risk of extinction, and explain why.",
        points: [
          ["Trait", "Earn the point for its narrow diet, or its need for a large area."],
          [
            "Explanation",
            "Earn the point for stating that it cannot switch to other food, or cannot live in the small patches that are left.",
          ],
        ],
        answer:
          "It eats almost only hares. If hares become scarce, the lynx has no other food, and its numbers fall as well.",
        review: ["9.9", "risk", "Who is most at risk"],
      },
      {
        id: "b1",
        ask: "Identify the type of species that the grass is, and describe one trait that helps it to spread.",
        points: [
          [
            "Kind and trait",
            "Earn the point for an invasive species, with a trait such as fast growth, many seeds, or no natural enemies.",
          ],
        ],
        answer:
          "It is an invasive species. It grows quickly, and nothing in this forest eats it.",
        review: ["9.8", "why", "Why they win"],
      },
      {
        id: "b2",
        ask: "Propose one way to control the grass, and explain how it would work.",
        points: [
          [
            "Method",
            "Earn the point for a specific method, such as pulling or mowing before it makes seeds, a targeted herbicide, or cleaning machines.",
          ],
          [
            "Explanation",
            "Earn the point for stating how the method stops growth or spread.",
          ],
        ],
        answer:
          "Workers could mow the grass each year before it makes seeds. Without new seeds, it could not spread farther, and native plants could return.",
        review: ["9.8", "control", "How to control them"],
      },
      {
        id: "c1",
        ask: "Cars on this road release 0.20 kg of CO₂ for each kilometer. Calculate the mass of CO₂, in metric tons, that the shorter drive would save in a year of 250 working days. Show your work.",
        points: [
          [
            "Setup",
            "Earn the point for 30,000 × 12 km × 0.20 kg/km × 250 days, divided by 1,000.",
          ],
          ["Answer", "Earn the point for 18,000 metric tons."],
        ],
        answer:
          "30,000 × 12 km × 0.20 kg/km = 72,000 kg a day. 72,000 × 250 = 18,000,000 kg a year. ÷ 1,000 = 18,000 metric tons.",
        review: ["9.3", "gases", "Which gases, and how strong?"],
      },
      {
        id: "d1",
        ask: "Describe one change to the plan that would reduce the harm to the lynx if the highway is built.",
        points: [
          [
            "Change",
            "Earn the point for wildlife bridges or tunnels, a route around the forest, or a protected corridor.",
          ],
        ],
        answer:
          "The state could build wide bridges covered with soil and trees, so that lynx could cross and the two groups could mix.",
        review: ["9.10", "fixes", "What helps"],
      },
    ],
    alternate:
      "In (d1), moving the highway to the edge of the forest also earns the point, because the forest would remain in one piece.",
    errors: [
      "Writing “deforestation” in (a1). The question asks about breaking a habitat into pieces.",
      "Naming a trait in (a3) without explaining why it matters.",
      "Writing “remove it” in (b2) with no method.",
      "Leaving the answer to (c1) in kilograms.",
    ],
  }),
];
