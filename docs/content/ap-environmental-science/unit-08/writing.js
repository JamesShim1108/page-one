// Free-response practice in the AP Environmental Science format (10 points for each question).
// Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(8, 1, {
    title: "Upstream and downstream of a town",
    headline: "Interpret data on a river, explain them, and design a better study.",
    kind: "Design an investigation",
    prompt:
      "Students tested a river above and below the outlet of a town’s sewage plant on one day in July. The plant uses primary and secondary treatment and then disinfects the water. Farther downstream, a lake has a bloom of algae each summer.",
    blocks: [
      table(
        "One day in July (hypothetical data)",
        [
          "Place",
          "Phosphorus (mg/L)",
          "Dissolved oxygen (mg/L)",
          "Bacteria (per 100 mL)",
        ],
        [
          ["1 km above the outlet", "0.05", "8.9", "30"],
          ["1 km below the outlet", "0.95", "6.8", "35"],
          ["In the lake, near the bottom", "0.60", "1.4", "40"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the type of source, point or nonpoint, that the sewage plant is.",
        points: [["Source", "Earn the point for a point source."]],
        answer: "It is a point source.",
        review: ["8.1", "pair", "One place or many"],
      },
      {
        id: "a2",
        ask: "Identify the place in the table that serves as the control.",
        points: [["Control", "Earn the point for the place 1 km above the outlet."]],
        answer:
          "The place 1 km above the outlet, because the water there has not been affected by the plant.",
        review: ["8.3", "effects", "What goes wrong"],
      },
      {
        id: "a3",
        ask: "Describe one change to the study that would make the results more reliable.",
        points: [
          [
            "Change",
            "Earn the point for testing on several days or in several months, or taking several samples at each place.",
          ],
        ],
        answer:
          "The students could take three samples at each place every week from May to September and use the means.",
        review: ["7.4", "measure", "Design a measurement"],
      },
      {
        id: "b1",
        ask: "Identify the step of sewage treatment that is missing at this plant, and use data from the table to support your answer.",
        points: [
          ["Step", "Earn the point for tertiary treatment."],
          [
            "Evidence",
            "Earn the point for stating that phosphorus rises from 0.05 to 0.95 mg/L below the outlet.",
          ],
        ],
        answer:
          "Tertiary treatment is missing. Phosphorus rises from 0.05 mg/L above the outlet to 0.95 mg/L below it, and tertiary treatment would have removed it.",
        review: ["8.11", "match", "What each step removes"],
      },
      {
        id: "b2",
        ask: "Explain how the data show that the plant’s disinfection works.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that bacteria hardly change, from 30 to 35 per 100 mL.",
          ],
        ],
        answer:
          "The number of bacteria is almost the same above and below the outlet, 30 and 35 per 100 mL, so few living bacteria leave the plant.",
        review: ["8.11", "match", "What each step removes"],
      },
      {
        id: "c1",
        ask: "Explain how the phosphorus leads to the low level of oxygen near the bottom of the lake.",
        points: [
          [
            "Bloom",
            "Earn the point for stating that phosphorus causes algae to grow and that they die and sink.",
          ],
          [
            "Decay",
            "Earn the point for stating that bacteria or decomposers use up oxygen as they break down the algae.",
          ],
        ],
        answer:
          "Phosphorus makes algae grow quickly. When they die, they sink, and bacteria break them down. The bacteria use up the dissolved oxygen near the bottom.",
        review: ["8.5", "chain", "The full chain"],
      },
      {
        id: "c2",
        ask: "Describe one effect of this level of oxygen on animals in the lake.",
        points: [
          [
            "Effect",
            "Earn the point for stating that fish or other animals suffocate or have to leave.",
          ],
        ],
        answer:
          "Fish cannot obtain enough oxygen at 1.4 mg/L, so they die or move away from the deep water.",
        review: ["8.2", "tolerance", "The edge of the range"],
      },
      {
        id: "d1",
        ask: "Propose one step, other than a change at the sewage plant, that would reduce the bloom.",
        points: [
          [
            "Step",
            "Earn the point for a step that keeps nutrients out, such as trees along the banks, less fertilizer on farms and lawns, or a ban on phosphates in detergents.",
          ],
        ],
        answer:
          "Farmers could plant strips of trees and grass beside the river to take up nutrients from their fields.",
        review: ["8.5", "fix", "Sources and fixes"],
      },
    ],
    alternate:
      "In (d1), a new wetland where the river enters the lake would also earn the point, because its plants take up phosphorus.",
    errors: [
      "Choosing the lake as the control in (a2).",
      "Writing that algae “use up the oxygen” in (c1) without mentioning decay.",
      "Naming primary or secondary treatment in (b1). The prompt says that the plant has both.",
      "Giving a step in (d1) that adds oxygen but leaves the nutrients.",
    ],
  }),
  frq(8, 2, {
    title: "What to do with 40,000 tons",
    headline: "Calculate a town’s waste, and compare ways to handle it.",
    kind: "Analyze a problem and do the calculations",
    prompt:
      "A town makes 40,000 metric tons of solid waste a year. Of this, 35% is food and yard waste, and 25% is paper. All of it now goes to a landfill that has room for 480,000 metric tons more.",
    parts: [
      {
        id: "a1",
        ask: "Calculate the number of years until the landfill is full. Show your work.",
        points: [["Answer", "Earn the point for 480,000 ÷ 40,000 = 12 years."]],
        answer: "480,000 t ÷ 40,000 t/yr = 12 years.",
        review: ["8.9", "landfill", "Inside a sanitary landfill"],
      },
      {
        id: "a2",
        ask: "The town begins to compost all of its food and yard waste and to recycle half of its paper. Calculate the mass of waste that would go to the landfill each year. Show your work.",
        points: [
          [
            "Setup",
            "Earn the point for finding that 35% + 12.5% = 47.5% is kept out, or subtracting 14,000 and 5,000 tons.",
          ],
          ["Answer", "Earn the point for 21,000 metric tons."],
        ],
        answer:
          "Compost: 40,000 × 0.35 = 14,000 t. Paper: 40,000 × 0.25 × 0.5 = 5,000 t. 40,000 − 14,000 − 5,000 = 21,000 t.",
        review: ["8.10", "recycle", "Recycle and compost"],
      },
      {
        id: "a3",
        ask: "Calculate how many years the landfill would now last. Show your work.",
        points: [["Answer", "Earn the point for 480,000 ÷ 21,000 ≈ 23 years."]],
        answer: "480,000 ÷ 21,000 ≈ 22.9, or about 23 years.",
        review: ["8.9", "landfill", "Inside a sanitary landfill"],
      },
      {
        id: "b1",
        ask: "Identify the part of a sanitary landfill that keeps leachate from reaching groundwater.",
        points: [
          [
            "Part",
            "Earn the point for the liner of clay or plastic, or the system that collects leachate.",
          ],
        ],
        answer: "The liner at the bottom.",
        review: ["8.9", "landfill", "Inside a sanitary landfill"],
      },
      {
        id: "b2",
        ask: "Describe how a landfill can be a source of energy.",
        points: [
          [
            "Description",
            "Earn the point for stating that methane from decomposition is collected and burned to turn a turbine or generator.",
          ],
        ],
        answer:
          "Bacteria break down the trash and make methane. Pipes collect the gas, and it is burned to turn a turbine that makes electricity.",
        review: ["8.10", "landfill", "Make use of the landfill"],
      },
      {
        id: "c1",
        ask: "The town considers burning its waste. Describe one advantage and one disadvantage of incineration.",
        points: [
          [
            "Advantage",
            "Earn the point for a much smaller volume of waste, or electricity from the heat.",
          ],
          ["Disadvantage", "Earn the point for air pollutants or toxic ash."],
        ],
        answer:
          "Incineration cuts the volume of the waste by up to 90%, so less land is needed. But it releases pollutants, such as particulates, into the air.",
        review: ["8.9", "burn", "Burn it, or lose it"],
      },
      {
        id: "d1",
        ask: "Describe one drawback of the town’s plan to compost.",
        points: [
          [
            "Drawback",
            "Earn the point for bad smells, rodents, or the cost of separate collection.",
          ],
        ],
        answer:
          "Food scraps can smell and attract rats if the piles are not managed well.",
        review: ["8.10", "recycle", "Recycle and compost"],
      },
      {
        id: "d2",
        ask: "Explain why it would be better for the town to buy fewer throwaway products than to recycle more of them.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that reducing uses no energy or raw material, while recycling needs energy for transport and processing.",
          ],
        ],
        answer:
          "If a product is never made, no ore, oil, or energy is used for it. Recycling still takes energy to collect, clean, and melt the material.",
        review: ["8.10", "order", "Why the order matters"],
      },
    ],
    alternate:
      "In (a2), you can also find the share that is left: 100% − 35% − 12.5% = 52.5%, and 40,000 × 0.525 = 21,000 t.",
    errors: [
      "Recycling all of the paper in (a2) and not half.",
      "Omitting units.",
      "Naming the cap in (b1). The cap keeps rain out at the top.",
      "Writing “it is better for the environment” in (d2) without a reason.",
    ],
  }),
];
