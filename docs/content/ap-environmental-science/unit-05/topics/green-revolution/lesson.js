import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "In the 1960s, experts expected famines across Asia. New seeds, water, and fertilizer changed the story, and sent a bill of their own.",
  minutes: 7,
  learningGoals: ["EIN-2.C Describe changes in agricultural practices."],
  bigIdea:
    "The Green Revolution grew much more food on each hectare. It did so by adding energy, water, and chemicals.",
  context:
    "“Green” here does not mean kind to nature. It means green fields. The exam often asks for one benefit and one cost.",
  sections: [
    section(
      "changes",
      "Five changes on the farm",
      [
        table(
          "What changed, with both sides",
          ["Change", "Benefit", "Cost"],
          [
            [
              "Mechanization",
              "one person can farm far more land",
              "burns fossil fuels, and heavy machines pack down the soil",
            ],
            ["Fertilizers", "crops grow faster", "nutrients wash into streams"],
            [
              "Irrigation",
              "crops grow in dry seasons and dry places",
              "aquifers shrink, and salt builds up",
            ],
            [
              "Pesticides",
              "less of the crop is eaten",
              "other species are harmed, and pests become resistant",
            ],
            [
              "New varieties, including GMOs",
              "higher yield or built-in resistance",
              "less genetic diversity if everyone plants the same seed",
            ],
          ],
        ),
        "The first new wheat was bred in Mexico from the 1940s by a team that included Norman Borlaug. It was short, so it did not fall over when fertilizer made its head heavy. Similar wheat and rice then spread across South and Southeast Asia in the 1960s.",
      ],
      "Machines, fertilizer, water, pesticides, and new seeds.",
    ),
    section(
      "yield",
      "The arithmetic of yield",
      [
        "Yield is the amount of a crop from each unit of land. Suppose that wheat rises from 0.8 to 2.0 metric tons per hectare. The percent change is (2.0 − 0.8) ÷ 0.8 × 100 = 150%.",
        "Higher yield can save wild land. To grow 100 tons at 0.8 tons per hectare takes 125 hectares. At 2.0 tons, it takes 50. This is one of the strongest arguments for the Green Revolution.",
        [
          "Not every farmer gained",
          "The new seeds needed fertilizer and water that poor farmers could not always buy. In some places, large farms grew larger, and small farms failed.",
        ],
      ],
      "More tons per hectare means less land for each ton.",
    ),
    section(
      "both",
      "Judge both sides",
      [
        sort(
          "Benefit or cost?",
          "Sort each result of the Green Revolution.",
          ["Benefit", "Cost"],
          [
            [
              "Millions of people had more to eat.",
              0,
              "Harvests grew faster than the population.",
            ],
            [
              "Farms came to depend on fossil fuels.",
              1,
              "Tractors, pumps, and fertilizer factories all use energy.",
            ],
            [
              "Less forest had to be cleared for each ton of grain.",
              0,
              "Higher yields need less land.",
            ],
            [
              "One variety replaced hundreds of local ones.",
              1,
              "A single disease could then destroy the harvest.",
            ],
          ],
        ),
      ],
      "More food now, more inputs always.",
    ),
  ],
  terms: {
    "Green Revolution":
      "The shift, from the mid-1900s, to machines, fertilizers, irrigation, pesticides, and new crop varieties to increase food production.",
    Mechanization: "The use of machines for work that people or animals once did.",
    "Genetically modified organism (GMO)":
      "An organism whose genes have been changed by genetic engineering.",
    Monoculture: "The planting of a single crop over a large area.",
    Yield: "The amount of a crop that is produced on each unit of land.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Follow the assumption",
      body: "A writer says, “Every country should use more fertilizer, because more fertilizer always means more food.”",
      transferQuestion:
        "What does the writer assume, and why might the assumption be wrong?",
      feedback:
        "The writer assumes that yield keeps rising with each kilogram. It does not. Once a crop has all the nutrients that it can use, extra fertilizer adds nothing to the harvest and washes into rivers.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
