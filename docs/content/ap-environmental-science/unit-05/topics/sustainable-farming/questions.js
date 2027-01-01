import { bank as build, question, stimulus, table } from "../../../kit.js";

const fields = stimulus(
  table(
    "Soil lost from three hillside fields in one year (made up for practice)",
    ["Method", "Soil lost (tons/ha)", "Yield (tons/ha)"],
    [
      ["Plowed up and down the slope", "24", "7.0"],
      ["Contour plowing", "12", "7.1"],
      ["Contour plowing with no-till", "3", "6.8"],
    ],
  ),
);

export const bank = build("5.15", [
  question(
    "hold",
    1,
    "easy",
    "What is contour plowing?",
    [
      [
        "Plowing straight down a slope",
        "Water would run down the rows and carry soil away.",
      ],
      ["Plowing across a slope", null],
      ["Planting trees at the edge of a windy field", "This is a windbreak."],
      ["Planting without plowing at all", "This is no-till agriculture."],
    ],
    "C",
    "Each row acts as a small dam that slows the water.",
    "A contour line on a map joins points of equal height.",
  ),
  question(
    "hold",
    1,
    "easy",
    "Which method is best for growing rice on a steep mountain?",
    [
      ["Windbreaks", "These help most on flat, windy land."],
      ["Spray irrigation", "This is a way to water a crop."],
      ["Adding limestone", "This raises the pH and does not stop erosion."],
      ["Terracing", null],
    ],
    "A",
    "Terraces cut a slope into flat steps, which hold water and stop soil from washing down.",
    "How could you make flat land on a mountain?",
  ),
  question(
    "hold",
    1,
    "medium",
    "How does no-till agriculture reduce erosion?",
    [
      ["It leaves old stems and roots in place.", null],
      [
        "It leaves the soil bare all winter so that it can rest.",
        "Bare soil erodes quickly.",
      ],
      ["It breaks the soil into fine dust.", "Tilling does this."],
      ["It kills earthworms.", "It tends to help them."],
    ],
    "C",
    "The remains of the last crop protect the soil from rain and wind.",
    "What remains in the field if no one plows it under?",
  ),
  question(
    "feed",
    1,
    "medium",
    "Why might a farmer plant beans the year after corn?",
    [
      [
        "Beans take up more nitrogen than corn does.",
        "Corn takes up a great deal. Beans help to replace it.",
      ],
      ["Beans make the soil saltier.", "They have no such effect."],
      ["Beans add nitrogen to the soil.", null],
      ["Beans need to be plowed more often.", "This is not a benefit."],
    ],
    "A",
    "Beans are legumes. The bacteria in their roots fix nitrogen from the air.",
    "Remember nitrogen fixation from Unit 1.",
  ),
  question(
    "feed",
    1,
    "medium",
    "What does limestone do for a field with acidic soil?",
    [
      ["It lowers the pH.", "It raises the pH."],
      ["It adds nitrogen from the air.", "Bacteria do this."],
      ["It blocks the wind.", "Trees do this."],
      ["It makes the soil less acidic.", null],
    ],
    "A",
    "Limestone neutralizes acid. Plants can then take up nutrients more easily.",
    "Limestone is a base.",
  ),
  question(
    "hold",
    6,
    "medium",
    "By what percent does contour plowing with no-till reduce soil loss, compared with plowing up and down the slope?",
    [
      ["12.5%", "This is 3 ÷ 24, the share that is still lost."],
      ["87.5%", null],
      ["21%", "This is the difference in tons rather than a percent."],
      ["75%", "This compares it with contour plowing alone, (12 − 3) ÷ 12."],
    ],
    "A",
    "(24 − 3) ÷ 24 × 100 = 87.5%.",
    "Divide the reduction by the loss from the first field.",
    fields,
  ),
  question(
    "hold",
    7,
    "medium",
    "Which argument for contour plowing with no-till do the data support?",
    [
      [
        "It doubles the yield of the crop.",
        "The yield is slightly lower, 6.8 rather than 7.0 tons.",
      ],
      [
        "It ends erosion on the slope.",
        "The field still loses 3 tons of soil per hectare.",
      ],
      ["It cuts erosion with little loss of yield.", null],
      ["It costs less than the other two methods.", "The table has no data on cost."],
    ],
    "A",
    "Soil loss falls from 24 to 3 tons per hectare. Yield falls only from 7.0 to 6.8.",
    "Consider both columns.",
    fields,
  ),
  question(
    "graze",
    1,
    "medium",
    "How does rotational grazing protect soil?",
    [
      ["Each pasture has time to grow back.", null],
      [
        "Animals are kept indoors for most of the year.",
        "This describes a feedlot rather than a pasture.",
      ],
      ["The grass is replaced with rows of corn.", "The pasture remains a pasture."],
      ["Animals eat only the roots of the grass.", "This would kill the grass."],
    ],
    "D",
    "Healthy grass keeps the soil covered, and its roots hold the soil.",
    "What does “rotation” give to each field?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "graze",
    1,
    "medium",
    "What is a drawback of no-till farming?",
    [
      [
        "Soil erosion increases, because the ground is left bare.",
        "No-till leaves plant remains that cover the soil, so erosion falls.",
      ],
      [
        "The soil loses its organic matter, because plowing removes it.",
        "No-till avoids plowing, which helps the soil keep organic matter.",
      ],
      [
        "Livestock eat the crop, because the fields are not fenced.",
        "This is a matter of fencing and not of tillage.",
      ],
      ["Weeds can spread, so some farmers use more herbicide.", null],
    ],
    "A",
    "Plowing kills weeds. Without it, farmers often need another way to control them.",
    "Ask what job the plow used to do.",
    { bookOnly: true },
  ),
]);
