import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.12", {
  summary:
    "You can live on the interest from a bank account forever. If you spend the savings, you cannot.",
  minutes: 5,
  learningGoals: ["STB-1.A Explain the concept of sustainability."],
  bigIdea:
    "To be sustainable, use renewable resources no faster than they are replaced, and leave enough for the people who come later.",
  context:
    "The first half of the unit was about damage. From here on, it is about repair.",
  sections: [
    section(
      "idea",
      "Live on the interest",
      [
        "Sustainability means living on Earth and using its resources without depleting them for future generations. The word is on many labels, so ask what it means in numbers.",
        "Sustainable yield is the amount of a renewable resource that can be taken without reducing the supply. If a forest adds 400 m³ of wood a year, the sustainable yield is 400 m³. Cut 500, and the forest shrinks by 100 in the first year.",
        [
          "Nonrenewable means no sustainable yield",
          "Oil and copper ore are not replaced on a human time scale. We can use them slowly, recycle them, or find something else, but no rate of mining can go on forever.",
        ],
      ],
      "Take the growth, and keep the stock.",
    ),
    section(
      "indicators",
      "How are we doing?",
      [
        table(
          "Five indicators",
          ["Indicator", "A warning sign"],
          [
            ["Biological diversity", "species disappear faster"],
            ["Food production", "food for each person falls"],
            ["Average surface temperature and CO₂", "both keep rising"],
            ["Human population", "it grows faster than resources can support"],
            ["Resource depletion", "water tables fall, and soils thin"],
          ],
        ),
        sort(
          "Sustainable or not?",
          "Sort each practice.",
          ["Sustainable", "Not sustainable"],
          [
            [
              "A village cuts 50 trees a year from a forest where 60 grow up.",
              0,
              "The forest gains ten trees a year.",
            ],
            [
              "A city pumps groundwater twice as fast as rain refills it.",
              1,
              "The aquifer will run dry.",
            ],
            [
              "A farm restores its soil with manure and rotates its crops.",
              0,
              "The soil can produce next year as well.",
            ],
            [
              "A fleet catches 900 tons a year from a stock that adds 700.",
              1,
              "The stock loses 200 tons in a year.",
            ],
          ],
        ),
      ],
      "Watch the trend and not one year.",
    ),
  ],
  terms: {
    Sustainability:
      "Living and using resources without depleting them for future generations.",
    "Sustainable yield":
      "The amount of a renewable resource that can be taken without reducing the supply.",
    "Environmental indicator":
      "A measure, such as biodiversity or CO₂ concentration, that shows the health of the environment.",
  },
  connections: [
    {
      type: "Course link",
      title: "The aquifer sum",
      body: "An aquifer holds 900 million m³. Rain adds 20 million m³ a year, and farms take 65 million.",
      transferQuestion:
        "How long will it last at this rate, and what rate would be sustainable?",
      feedback:
        "It loses 65 − 20 = 45 million m³ a year. 900 ÷ 45 = 20 years. To be sustainable, the farms could take no more than 20 million m³ a year.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
