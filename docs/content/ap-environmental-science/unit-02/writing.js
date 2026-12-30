// Free-response practice in the AP Environmental Science format (Question 3: analyze a
// problem and propose a solution, with calculations). Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "A forest cut into pieces",
    headline:
      "Use island biogeography, perform the calculations, and propose a solution.",
    kind: "Analyze a problem, with calculations",
    prompt:
      "A 1,200-hectare forest supplies timber and is home to many types of birds. Farms and roads are replacing the forest. Each year, 36 hectares are cleared. Ecologists compare the forest that remains with a group of islands that they have studied.",
    blocks: [
      table(
        "Bird species on three islands (hypothetical data)",
        ["Island", "Area (km²)", "Distance from mainland (km)", "Bird species"],
        [
          ["A", "10", "5", "22"],
          ["B", "100", "5", "41"],
          ["C", "100", "200", "17"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the category of ecosystem service that timber represents.",
        points: [["Category", "Earn the point for a provisioning service."]],
        answer:
          "Timber is a provisioning service, because it is a product that people take from the ecosystem.",
        review: ["2.2", "four-categories", "Four categories of services"],
      },
      {
        id: "a2",
        ask: "Describe one cultural service that a forest can provide.",
        points: [
          [
            "Cultural service",
            "Earn the point for a specific benefit that is not a product, such as a place to hike, to camp, or to learn about nature.",
          ],
        ],
        answer:
          "People can hike and watch birds in the forest, which gives them recreation and enjoyment.",
        review: ["2.2", "four-categories", "Four categories of services"],
      },
      {
        id: "b1",
        ask: "Use the data for two islands to describe the effect of island area on the number of species.",
        points: [
          [
            "Effect of area",
            "Earn the point for comparing A and B, which are at the same distance: the larger island has more species (41 and 22).",
          ],
        ],
        answer:
          "Islands A and B are both 5 km from the mainland. Island B is ten times as large and has 41 species, and island A has 22. A larger area supports more species.",
        review: ["2.3", "size-and-distance", "Size and distance"],
      },
      {
        id: "b2",
        ask: "Explain why island C has fewer species than island B.",
        points: [
          [
            "Effect of distance",
            "Earn the point for stating that C is much farther from the mainland, so fewer species reach it.",
          ],
        ],
        answer:
          "The two islands have the same area, but island C is 200 km from the mainland. Few birds can cross that distance, so new species arrive less often.",
        review: ["2.3", "size-and-distance", "Size and distance"],
      },
      {
        id: "c1",
        ask: "Calculate the area of forest that will remain after 10 years if clearing goes on at the same rate. Show your work.",
        points: [
          ["Setup", "Earn the point for 1,200 − (36 × 10), with units."],
          ["Answer", "Earn the point for 840 hectares."],
        ],
        answer:
          "Area cleared: 36 hectares per year × 10 years = 360 hectares. Area left: 1,200 − 360 = 840 hectares.",
        review: ["2.1", "habitat-loss", "Habitat loss"],
      },
      {
        id: "c2",
        ask: "One pair of a certain bird needs 3.5 hectares of forest to raise its young. Calculate the greatest number of pairs that the forest can support after 10 years. Show your work.",
        points: [["Answer with work", "Earn the point for 840 ÷ 3.5 = 240 pairs."]],
        answer: "840 hectares ÷ 3.5 hectares per pair = 240 pairs.",
        review: ["2.1", "habitat-loss", "Habitat loss"],
      },
      {
        id: "c3",
        ask: "Calculate the percent decrease in the area of the forest over the 10 years. Show your work.",
        points: [["Answer with work", "Earn the point for (360 ÷ 1,200) × 100% = 30%."]],
        answer: "Percent decrease = (360 ÷ 1,200) × 100% = 30%.",
        review: ["2.1", "habitat-loss", "Habitat loss"],
      },
      {
        id: "d",
        ask: "Propose a realistic solution that would reduce the harm that clearing does to the birds, and explain how your solution would help.",
        points: [
          [
            "Solution",
            "Earn the point for a specific, realistic action, such as leaving strips of forest that connect the pieces, or protecting one large area from clearing.",
          ],
          [
            "How it helps",
            "Earn the point for linking the action to the birds, such as letting them move between pieces to find food and mates.",
          ],
        ],
        answer:
          "Leave strips of forest that connect the remaining pieces. Birds could then move between the pieces to find food, nest sites, and mates, so small groups would not be isolated from each other.",
        review: ["2.1", "habitat-loss", "Habitat loss"],
      },
    ],
    alternate:
      "In (d), another good answer is to keep one large block of forest whole. A large block works like a large island: it supports more species than several small ones.",
    errors: [
      "Comparing islands A and C in part (b), which differ in both area and distance.",
      "Omitting the setup in part (c). An answer without work may not earn the point.",
      "Proposing to “stop all clearing” or “pass a law” without stating what would be done.",
      "Describing a solution in part (d) without explaining how it helps the birds.",
    ],
  }),
];
