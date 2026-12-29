import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary: "Why sand drains, clay holds, and loam grows the best crops.",
  minutes: 10,
  learningGoals: [
    "ERT-4.C Describe similarities and differences between properties of different soil types.",
  ],
  bigIdea:
    "The size of the particles decides how fast water moves through soil and how much of it stays.",
  context:
    "A farmer cannot change the climate, but can test the soil. The results decide what to plant, how much to water, and whether to add fertilizer.",
  sections: [
    section(
      "particle-size",
      "Sand, silt, and clay.",
      [
        table(
          "Three sizes of particles",
          ["Property", "Sand", "Silt", "Clay"],
          [
            ["Particle size", "Largest", "Middle", "Smallest"],
            ["How it feels", "Gritty", "Like flour", "Sticky when wet"],
            ["Permeability (how fast water passes)", "High", "Medium", "Low"],
            ["Water-holding capacity", "Low", "Medium", "High"],
            ["Ability to hold nutrients", "Low", "Medium", "High"],
          ],
        ),
        "Porosity is the share of the soil that is open space. Permeability is how easily water flows through it. They are not the same. Clay has a lot of open space in total, but each pore is tiny, so water moves through it very slowly.",
        graph(
          "Water left in two soils after a heavy rain (invented data for practice)",
          "Two falling curves over 48 hours. The sand curve drops quickly from 40 to about 8 percent. The clay curve falls slowly from 48 to about 38 percent.",
          [0, 48],
          [0, 55],
          {
            axisLabels: { x: "hours", y: "% water" },
            ticks: { x: 12, y: 10 },
            functions: [
              {
                expr: "8 + 32exp(-x/7)",
                label: "sand",
                labelAt: 14,
                labelPosition: "ne",
                color: 2,
                dashed: true,
              },
              {
                expr: "37 + 11exp(-x/20)",
                label: "clay",
                labelAt: 24,
                labelPosition: "ne",
              },
            ],
          },
        ),
        "In sand, water and dissolved nutrients drain away before plants can use them. In clay, water stays, but roots may drown because there is little air.",
      ],
      "Big particles: fast drainage. Small particles: water stays.",
    ),
    section(
      "texture",
      "Loam, and the texture triangle.",
      [
        "Loam is a mixture of about 40% sand, 40% silt, and 20% clay. It drains well enough for roots to get air, and it holds enough water and nutrients. That is why loam is best for most crops.",
        "A soil texture triangle names a soil from its percentages of clay, silt, and sand. Each side of the triangle is a scale for one of them. Find two of the percentages, follow their lines until they cross, and read the name of the area. The third percentage is a check, since the three add up to 100%.",
        sort(
          "Which soil fits best?",
          "Choose the soil for each job.",
          ["Mostly sand", "Mostly clay", "Loam"],
          [
            [
              "A layer under a landfill that should not let liquid through",
              1,
              "Clay has the lowest permeability.",
            ],
            [
              "A field for growing vegetables",
              2,
              "Loam balances water, air, and nutrients.",
            ],
            [
              "A path that should dry quickly after rain",
              0,
              "Water drains through sand quickly.",
            ],
            [
              "The bottom of a pond that should not leak",
              1,
              "Tiny pores slow the water down.",
            ],
          ],
        ),
      ],
      "Loam is a balance of all three. Clay, silt, and sand add up to 100%.",
    ),
    section(
      "soil-tests",
      "Test before you treat.",
      [
        table(
          "What soil tests can tell you",
          ["Kind of test", "Example", "Decision it helps with"],
          [
            ["Physical", "Texture, or how fast water drains", "How often to water"],
            [
              "Chemical",
              "pH, or the amount of nitrogen",
              "Whether to add lime or fertilizer",
            ],
            [
              "Biological",
              "Number of earthworms, or amount of humus",
              "Whether to add compost",
            ],
          ],
        ),
        "Testing saves money, and it protects water. Fertilizer that plants do not need washes into streams.",
      ],
      "Physical, chemical, and biological tests answer different questions.",
    ),
  ],
  terms: {
    Porosity: "The share of soil that is open space between particles.",
    Permeability: "How easily water moves through soil.",
    "Water-holding capacity":
      "How much water a soil can keep against the pull of gravity.",
    Loam: "Soil with a balance of sand, silt, and clay that is good for many crops.",
    "Soil texture triangle":
      "A diagram that names a soil from its percentages of clay, silt, and sand.",
  },
  connections: [
    {
      type: "Lab",
      title: "Shake a jar",
      body: "Put soil and water in a tall jar, shake it, and let it stand. Sand settles in about a minute, silt in a few hours, and clay in a day or more. Measure the layers to find the percentages.",
      transferQuestion:
        "The layers in a jar are 4.0 cm of sand, 5.0 cm of silt, and 1.0 cm of clay. What percent of the soil is silt?",
      feedback: "5.0 ÷ 10.0 = 50%.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
