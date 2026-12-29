import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "Every map leaves something out and bends something else. Learn to ask what, and why.",
  minutes: 9,
  learningGoals: [
    "1.1 (IMP-1.A) Identify types of maps, the types of information presented in maps, and different kinds of spatial patterns and relationships portrayed in maps.",
  ],
  bigIdea:
    "A map is an argument about what matters. Someone chose what to show, how to flatten the globe, and what to leave out.",
  context:
    "Geographers ask where things are, why they are there, and why it matters. Maps are how they begin.",
  sections: [
    section(
      "two-types",
      "Reference maps and thematic maps.",
      [
        "A reference map shows where things are: borders, cities, roads, and rivers. A thematic map tells one story, such as where people are poor or where wheat is grown.",
        table(
          "Kinds of thematic maps",
          ["Map", "How it shows the data", "Good for"],
          [
            ["Choropleth", "Areas shaded by value", "Rates and percents"],
            ["Dot distribution", "One dot for a fixed number", "Clusters"],
            [
              "Graduated symbol",
              "Larger symbols for larger values",
              "Totals, such as city size",
            ],
            [
              "Isoline",
              "Lines that join equal values",
              "Things that change gradually, such as temperature",
            ],
            [
              "Cartogram",
              "Areas resized by a value",
              "Comparing places by population or income",
            ],
          ],
        ),
        sort(
          "Which map is it?",
          "Match each description to a type.",
          ["Reference", "Choropleth", "Dot distribution", "Isoline", "Cartogram"],
          [
            [
              "Countries are drawn large or small by their population.",
              4,
              "The size of each area shows a value and not its land.",
            ],
            ["Highways and cities of Texas", 0, "It shows where things are."],
            [
              "Counties are shaded darker where income is higher.",
              1,
              "Areas are shaded by value.",
            ],
            [
              "Lines join places with the same height above sea level.",
              3,
              "Each line has one value.",
            ],
            ["Each dot stands for 500 cattle.", 2, "Dots show how many and where."],
          ],
        ),
        [
          "Shading hides differences",
          "A choropleth gives a whole county one color, though one end may be rich and the other poor. It also makes large, empty places look important.",
        ],
      ],
      "Reference: where is it? Thematic: what is the pattern?",
    ),
    section(
      "projections",
      "You cannot flatten a globe.",
      [
        "A projection is a way to draw the round Earth on a flat map. Every projection distorts at least one of four things: shape, area, distance, or direction. You choose the one that keeps what you need.",
        image(
          "projections",
          "Two world grids with circles of equal size on the globe. On the Mercator grid, the circles stay round but become very large near the poles. On the equal-area (Gall–Peters) grid, the circles keep their area but are squashed near the poles and stretched near the equator.",
          "Every circle is the same size on the globe. Watch what each projection does to it.",
          [
            "Which projection should you use to compare the size of forests in Canada and Brazil?",
            "The equal-area one. On the Mercator projection, Canada looks far larger than it is, because it is close to the pole.",
          ],
        ),
        table(
          "Two projections to know",
          ["Projection", "Keeps", "Distorts"],
          [
            [
              "Mercator",
              "Shape and direction, so it helps with navigation",
              "Area, especially near the poles",
            ],
            ["Gall–Peters (equal-area)", "Area, so sizes can be compared", "Shape"],
          ],
        ),
      ],
      "There is no perfect map, only a good choice for a purpose.",
    ),
    section(
      "patterns-and-scale",
      "Patterns, distance, and map scale.",
      [
        "Describe what you see before you explain it. Things can be clustered (close together), dispersed (spread out), or linear (in a line, as along a river).",
        "Absolute distance is measured in units, such as 12 miles. Relative distance is measured in time, cost, or effort, such as 40 minutes in traffic. Direction works the same way: “due north” is absolute, and “up the coast” is relative.",
        [
          "The term that everyone flips",
          "Map scale compares distance on the map with distance on the ground. A large-scale map shows a small area with much detail, such as a neighborhood. A small-scale map shows a large area with little detail, such as the world. Think of fractions: 1/10,000 is larger than 1/10,000,000.",
        ],
      ],
      "Large scale: zoomed in. Small scale: zoomed out.",
    ),
  ],
  terms: {
    "Reference map": "A map that shows the locations of places and features.",
    "Thematic map":
      "A map that shows the pattern of one topic, such as income or rainfall.",
    "Choropleth map": "A thematic map that shades areas by their values.",
    "Dot distribution map":
      "A thematic map in which each dot stands for a fixed number of something.",
    "Isoline map": "A thematic map with lines that join points of equal value.",
    Cartogram: "A map that changes the size of areas to show a value.",
    "Map projection": "A method of drawing the round Earth on a flat surface.",
    "Map scale": "The relationship between distance on a map and distance on the ground.",
    Clustered: "Grouped close together in space.",
    Dispersed: "Spread out over an area.",
  },
  connections: [
    {
      type: "Everyday",
      title: "The election map",
      body: "On a map of counties, large and empty places take up most of the space. A map can look almost all one color, though the vote was close. A cartogram that sizes each county by its people tells a different story with the same data.",
      transferQuestion:
        "What does the usual county map show well, and what does it hide?",
      feedback:
        "It shows which side won in each place. It hides how many people live there and how close each result was.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
