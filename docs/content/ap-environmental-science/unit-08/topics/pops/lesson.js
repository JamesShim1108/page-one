import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.7", {
  summary:
    "How persistent organic pollutants travel long distances and accumulate in fatty tissue.",
  minutes: 5,
  learningGoals: [
    "STB-3.H Describe the effect of persistent organic pollutants (POPs) on ecosystems.",
  ],
  bigIdea: "POPs last for years, dissolve in fat, and travel around the world.",
  context:
    "Learn the three properties. The next topic, biomagnification, depends on all of them.",
  sections: [
    section(
      "three",
      "Three dangerous properties",
      [
        table(
          "Why POPs are a problem",
          ["Property", "What follows"],
          [
            [
              "Persistent: they do not break down easily",
              "they stay in soil and water for years or decades",
            ],
            [
              "Soluble in fat",
              "animals cannot wash them out, so they build up in body fat",
            ],
            [
              "Able to travel",
              "wind and water carry them to places where they were never used",
            ],
          ],
        ),
        "“Organic” here means that the molecule is built on carbon. POPs are synthetic, which means that people made them. Nature has few organisms that can break them down.",
        [
          "Organic does not mean safe",
          "In a store, “organic” describes food that is grown without most synthetic pesticides. In chemistry, it means carbon-based. DDT is organic in the second sense only.",
        ],
      ],
      "They last, they stick to fat, and they travel.",
    ),
    section(
      "examples",
      "Examples",
      [
        sort(
          "Persistent or not?",
          "Sort each substance.",
          ["A POP", "Not a POP"],
          [
            ["DDT, an insecticide", 0, "It can last for decades in soil."],
            [
              "PCBs, once used in electrical equipment",
              0,
              "They were banned in the United States in the 1970s and are still found in fish.",
            ],
            [
              "Nitrate from fertilizer",
              1,
              "It dissolves in water, not in fat, and plants take it up.",
            ],
            ["Carbon monoxide", 1, "It is a simple gas and does not build up in fat."],
          ],
        ),
        "DDT saved many lives by killing the mosquitoes that carry malaria. A few countries still use small amounts indoors for this reason. A fair answer about DDT can give both sides.",
        "In 2001, many countries signed the Stockholm Convention, a treaty to end or limit the use of the worst POPs.",
      ],
      "DDT and PCBs are the two to know.",
    ),
  ],
  terms: {
    "Persistent organic pollutant (POP)":
      "A synthetic, carbon-based chemical that lasts for years, dissolves in fat, and is toxic.",
    DDT: "A persistent insecticide that harmed birds of prey.",
    PCBs: "Persistent chemicals once used in electrical equipment.",
    Synthetic: "Made by people.",
  },
  connections: [
    {
      type: "Course link",
      title: "How it got to the Arctic",
      body: "No one farms in the high Arctic, but seals there carry POPs in their fat.",
      transferQuestion: "Use two properties of POPs to explain why.",
      feedback:
        "POPs travel far on wind and ocean currents, and they do not break down on the way. They then dissolve in the fat of the animals and stay there.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
