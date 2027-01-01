import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How geographers collect data through geospatial technologies and field research.",
  minutes: 6,
  learningGoals: [
    "1.2 (IMP-1.B) Identify different methods of geographic data collection.",
  ],
  bigIdea:
    "Some facts can be seen from space, and others can only be heard from a neighbor. Good geography uses both.",
  context:
    "Topic 1.1 was about reading maps. This topic asks where the information in them came from.",
  sections: [
    section(
      "two-kinds",
      "Numbers and descriptions.",
      [
        "Quantitative data are numbers, such as a town’s population or its average rent. Qualitative data are descriptions, such as what people say about their neighborhood. Numbers tell you how much. Descriptions help you to understand why.",
        sort(
          "Which kind of data?",
          "Choose the best label.",
          ["Quantitative", "Qualitative"],
          [
            ["The number of people on each block", 0, "It is a count."],
            ["An interview about why a family moved", 1, "It is a description in words."],
            ["Photographs of storefront signs", 1, "They have to be interpreted."],
            ["The yearly rainfall of a region, in inches", 0, "It is a measurement."],
            ["A traveler’s journal about a market", 1, "It is a written description."],
          ],
        ),
      ],
      "Quantitative: how much. Qualitative: what it is like, and why.",
    ),
    section(
      "in-the-field",
      "Go and look.",
      [
        "Fieldwork means collecting data in the place itself. A geographer may count cars, take photographs, ask people questions, or walk the streets and note what is there.",
        "Written sources help too: news stories, travel accounts, government reports, and old letters. So does landscape analysis, which means reading a place for clues about the people who shaped it.",
        [
          "The largest survey of all",
          "A census tries to count everyone in a country. The United States has held one every 10 years since 1790. Even so, some groups are harder to count, such as people without a fixed home.",
        ],
      ],
      "Observe, ask, count, and read.",
    ),
    section(
      "technology",
      "Three tools that are easy to confuse.",
      [
        table(
          "Geospatial technologies",
          ["Tool", "What it does", "Example"],
          [
            [
              "GPS (satellite navigation)",
              "Finds an exact location",
              "Your phone shows where you are",
            ],
            [
              "Remote sensing",
              "Collects images or data from far away",
              "A satellite photographs a forest each year",
            ],
            [
              "GIS",
              "Stacks layers of data and analyzes them",
              "Flood zones laid over a map of homes",
            ],
          ],
        ),
        sort(
          "Which tool?",
          "Match the job to the tool.",
          ["GPS", "Remote sensing", "GIS"],
          [
            [
              "Measure how much a glacier has shrunk, from satellite images",
              1,
              "The data are collected from a distance.",
            ],
            [
              "Find schools that are near busy roads and far from a hospital",
              2,
              "Several layers have to be combined.",
            ],
            ["Mark the exact spot of a broken water pipe", 0, "You need one location."],
            [
              "See which crops are dry, using images from a drone",
              1,
              "A drone collects the images from above.",
            ],
          ],
        ),
      ],
      "GPS: where. Remote sensing: images from afar. GIS: layers together.",
    ),
  ],
  terms: {
    "Quantitative data": "Information in the form of numbers.",
    "Qualitative data":
      "Information in the form of descriptions, such as interviews and photographs.",
    Fieldwork: "Collecting data in the place that is being studied.",
    Census: "An official count of a population.",
    GPS: "A satellite system that finds exact locations on Earth.",
    "Remote sensing":
      "Collecting information about Earth from a distance, as by satellite or aircraft.",
    GIS: "A geographic information system: software that stores, layers, and analyzes data about places.",
  },
  connections: [
    {
      type: "Think it through",
      title: "What the satellite cannot see",
      body: "A satellite image can show that a village has fewer lights than it did ten years ago. It cannot tell you if people left for jobs, or if a storm destroyed the power lines. For that, you have to ask someone.",
      transferQuestion:
        "Which two sources would you combine to learn why the center of a town is emptying?",
      feedback:
        "One good pair is census data, which show how many people left and from where, and interviews, which can explain why.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
