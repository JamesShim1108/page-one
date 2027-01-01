import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("9.10", {
  summary:
    "How habitat loss, invasive species, overexploitation, and other human activities reduce biodiversity.",
  minutes: 7,
  learningGoals: [
    "EIN-4.C Explain how human activities affect biodiversity and strategies to combat the problem.",
  ],
  bigIdea:
    "HIPPCO names the threats. Habitat comes first, and breaking it into pieces can be as harmful as losing it.",
  context:
    "The last topic brings the whole course together. Almost every unit supplies an example for one of the six letters.",
  sections: [
    section(
      "hippco",
      "HIPPCO",
      [
        table(
          "Six threats",
          ["Letter", "Threat", "Example"],
          [
            ["H", "habitat destruction", "forests are cleared for farms"],
            ["I", "invasive species", "zebra mussels"],
            ["P", "population growth", "more people need more land"],
            ["P", "pollution", "oil spills and pesticides"],
            ["C", "climate change", "coral bleaching"],
            ["O", "overexploitation", "cod off Newfoundland"],
          ],
        ),
        sort(
          "Which letter?",
          "Match each case with its main threat.",
          [
            "H: habitat",
            "I: invasive species",
            "C: climate change",
            "O: overexploitation",
          ],
          [
            [
              "Tigers are killed for their skins and bones.",
              3,
              "People take them faster than they can breed.",
            ],
            [
              "Orangutans lose their trees to palm oil farms.",
              0,
              "Their habitat is destroyed.",
            ],
            [
              "Brown tree snakes, brought by accident, eat the birds of Guam.",
              1,
              "The snakes came from elsewhere, and the birds had no defense.",
            ],
            [
              "Pikas on a warming mountain run out of cooler, higher ground.",
              2,
              "They cannot live in the heat, and there is no place left to climb.",
            ],
          ],
        ),
      ],
      "Habitat, Invasive, Population, Pollution, Climate, Overexploitation.",
    ),
    section(
      "fragments",
      "Same area, less forest",
      [
        image(
          "fragments",
          "Two squares with the same area of forest. On the left, one large block has a wide dark center and a pale edge. On the right, roads divide the forest into four small blocks, each with a small dark center and a wide pale edge.",
          "One forest, and the same area in four patches. Original drawing by Page One.",
          [
            "The two pictures have the same area of forest. Which has more room for a species that lives only deep in the forest?",
            "The first. 56% of it is deep forest. In the four patches, only 25% is, because the edges take up more of each small block.",
          ],
        ),
        "Habitat fragmentation is the breaking of a large habitat into small, isolated pieces. Roads, pipelines, farms, and logging cause it. The edges are sunnier, windier, and drier, and predators hunt there.",
        "Species differ. A field mouse may do well in a patch of one hectare. A jaguar may need thousands. Small, separate groups also breed among themselves and lose genetic diversity.",
      ],
      "More edge, less middle, and groups cut off from one another.",
    ),
    section(
      "fixes",
      "What helps",
      [
        table(
          "Four strategies",
          ["Strategy", "How it works"],
          [
            ["Protected areas", "keep a habitat whole"],
            [
              "Habitat corridors",
              "strips of land that join patches, so that animals can move and mate",
            ],
            [
              "Sustainable use of land",
              "takes wood or crops and leaves the ecosystem working",
            ],
            ["Restoration", "brings back a wetland, prairie, or forest"],
          ],
        ),
        "Domestication can lower diversity too. Farmers have bred a few kinds of cattle and honeybees for their value, and older kinds have disappeared. If a disease strikes, there is less variety to fall back on.",
        [
          "Give the drawback as well",
          "A corridor lets jaguars move between forests. It can also let diseases, fires, and invasive species move. Questions on this topic often ask for one advantage and one disadvantage.",
        ],
      ],
      "Protect it, join it, use it with care, restore it.",
    ),
  ],
  terms: {
    HIPPCO:
      "The main threats to biodiversity: habitat destruction, invasive species, population growth, pollution, climate change, and overexploitation.",
    "Habitat fragmentation":
      "The breaking of a large habitat into smaller, isolated pieces.",
    "Habitat corridor": "A strip of habitat that joins separate areas.",
    "Edge effect": "The different conditions at the border of a habitat.",
    Overexploitation: "The use of a species faster than it can reproduce.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One road, one plan",
      body: "A new highway will cross a forest where bears live.",
      transferQuestion:
        "Explain one effect on the bears, and propose a way to reduce it.",
      feedback:
        "The road would divide the bears into two groups. Each would be smaller and would breed only within itself, so genetic diversity would fall, and some bears would be hit by cars. The state could build a wide bridge covered with soil and trees, so that bears could cross and the groups could mix.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
