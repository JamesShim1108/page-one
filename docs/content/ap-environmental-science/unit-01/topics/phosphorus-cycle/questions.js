import { bank as build, question, stimulus, table } from "../../../kit.js";

const tanks = stimulus(
  table(
    "Invented data for practice: algae in tanks of lake water after two weeks",
    ["Nutrient added", "Algae (mg per liter)"],
    [
      ["None", "4"],
      ["Nitrogen only", "5"],
      ["Phosphorus only", "19"],
      ["Nitrogen and phosphorus", "31"],
    ],
  ),
);

export const bank = build("1.6", [
  question(
    "no-gas",
    1,
    "easy",
    "How does the phosphorus cycle differ from the carbon and nitrogen cycles?",
    [
      ["Living things do not need phosphorus.", "All cells need it for DNA and ATP."],
      ["It has no significant atmospheric component.", null],
      [
        "It occurs only in the ocean and in its sediments.",
        "It also includes rock, soil, and organisms on land.",
      ],
      [
        "It is much faster than the other two.",
        "It is slower, because it depends on weathering.",
      ],
    ],
    "D",
    "Phosphorus moves through rock, soil, water, and organisms, but not as a gas.",
    "With no gas phase, phosphorus moves slowly rather than quickly.",
  ),
  question(
    "from-rock",
    1,
    "easy",
    "What is the main natural source of new phosphorus for ecosystems on land?",
    [
      ["Lightning", "Lightning fixes a little nitrogen."],
      ["Photosynthesis", "Photosynthesis absorbs carbon."],
      ["Nitrogen-fixing bacteria", "These convert N₂ rather than phosphorus."],
      ["Weathering of rock", null],
    ],
    "C",
    "As rock breaks down, it releases phosphate into the soil.",
    "Bacteria supply new nitrogen from the air. New phosphorus must come from rock.",
  ),
  question(
    "too-much",
    5,
    "medium",
    "Based on the table, which nutrient most likely limits the growth of algae in this lake?",
    [
      ["Phosphorus", null],
      ["Nitrogen", "Adding nitrogen alone changed the result by only 1 mg per liter."],
      [
        "Both equally",
        "Phosphorus alone had a large effect, and nitrogen alone had almost none.",
      ],
      ["Neither", "Growth increased a great deal in two of the tanks."],
    ],
    "C",
    "Phosphorus alone raised algae from 4 to 19 mg per liter, so its shortage was what held growth back.",
    "The tank with both grew most, because nitrogen became limiting once there was plenty of phosphorus.",
    tanks,
  ),
  question(
    "too-much",
    4,
    "medium",
    "In the tank experiment, what is the purpose of the tank with no nutrient added?",
    [
      [
        "It shows how much algae the fish would eat.",
        "The experiment does not mention fish.",
      ],
      [
        "It is the independent variable.",
        "The independent variable is the nutrient added.",
      ],
      ["It is a control, for comparison with the other tanks.", null],
      [
        "It makes the results more accurate by adding a fourth measurement.",
        "Its purpose is comparison rather than repetition.",
      ],
    ],
    "B",
    "Without a control, no one could tell how much algae would have grown anyway.",
    "A control is one group in the experiment. A variable is the thing that is changed.",
    tanks,
  ),
  question(
    "no-gas",
    1,
    "medium",
    "A forest is cleared, and heavy rain washes away much of the soil’s phosphorus. Why might recovery take a very long time?",
    [
      [
        "Phosphorus must be fixed by bacteria from the air.",
        "There is no phosphorus gas in the air to fix.",
      ],
      [
        "Plants stop needing phosphorus after a disturbance.",
        "Every new plant needs phosphorus.",
      ],
      [
        "Phosphorus returns only when it falls as rain from the ocean.",
        "Seawater leaves its phosphorus behind when it evaporates.",
      ],
      ["New phosphorus comes mainly from the slow weathering of rock.", null],
    ],
    "A",
    "Without a gas phase, the soil must wait for rock to break down.",
    "Fixation from the air is part of the nitrogen cycle.",
  ),
  question(
    "too-much",
    7,
    "medium",
    "A lake has algal blooms every summer. Which action addresses the cause most directly?",
    [
      [
        "Removing algae with nets each August",
        "This treats the result rather than the cause.",
      ],
      ["Reducing the phosphorus fertilizer used on farms that drain into the lake", null],
      [
        "Pumping air into the lake to add oxygen for fish during the summer months",
        "This may help fish, but the extra nutrients remain.",
      ],
      [
        "Adding nitrogen to balance the phosphorus",
        "More nutrients would feed more algae.",
      ],
    ],
    "C",
    "Phosphorus often limits algae in freshwater, so cutting its supply reduces blooms.",
    "Determine whether the action stops the nutrient or only deals with the effects.",
  ),
  question(
    "from-rock",
    2,
    "hard",
    "A diagram of a cycle shows arrows from rock to soil, soil to plants, plants to animals, and rivers to ocean sediment. It has no arrows to or from the air. Which human activity should be added to this diagram?",
    [
      ["Mining rock to make fertilizer", null],
      [
        "Burning coal to generate electricity",
        "This adds CO₂ to the air, and the diagram has no arrows to the air.",
      ],
      ["Growing legumes to improve soil", "Legumes are part of the nitrogen cycle."],
      [
        "Cutting trees to make paper, which releases stored CO₂",
        "This belongs in a diagram of the carbon cycle.",
      ],
    ],
    "C",
    "A cycle with rock, sediment, and no atmosphere is the phosphorus cycle, and people speed it up by mining phosphate.",
    "First identify the cycle from what is missing.",
  ),
  question(
    "too-much",
    3,
    "hard",
    "A fertilizer company says: “Phosphorus is a natural nutrient found in every living cell, so runoff from our product cannot harm the lake.” What is the main flaw in this reasoning?",
    [
      ["Phosphorus is not found in living cells.", "It is, in DNA and ATP."],
      ["Natural substances are always harmful in water.", "Many are harmless or needed."],
      [
        "A nutrient that is needed in small amounts can cause harm in large amounts.",
        null,
      ],
      [
        "Fertilizer does not contain any phosphorus, so it cannot run off.",
        "The company says that its product contains it, and many fertilizers do.",
      ],
    ],
    "B",
    "Extra phosphorus removes the limit on algae and can lead to blooms and low oxygen.",
    "The amount matters, whether or not the substance is natural.",
  ),
]);
