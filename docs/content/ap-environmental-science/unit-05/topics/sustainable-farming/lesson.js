import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.15", {
  summary:
    "It can take centuries to form a few centimeters of topsoil. These methods keep it on the farm.",
  minutes: 7,
  learningGoals: [
    "STB-1.E Describe sustainable agricultural and food production practices.",
  ],
  bigIdea:
    "Match the method to the problem: some slow water, some block wind, some feed the soil.",
  context:
    "This is another topic that students often miss. The fix is to learn what each method does, and not only its name.",
  sections: [
    section(
      "hold",
      "Keep the soil in place",
      [
        image(
          "soil-practices",
          "Six panels. Contour plowing: rows curve around a hill. Terracing: a slope cut into flat steps. Strip cropping: wavy bands of two crops. Windbreak: tall trees slow arrows of wind before a field. No-till: old stems stand among new plants. Perennial crops: plants with long, deep roots.",
          "Six ways to conserve soil. Original drawing by Page One.",
          [
            "Which of the six would help most on flat, windy land? Which would help on a steep hill?",
            "A windbreak helps on flat, windy land. Terracing and contour plowing help on hills, because they slow water that runs down the slope.",
          ],
        ),
        table(
          "What each one does",
          ["Method", "How it saves soil"],
          [
            ["Contour plowing", "rows run across the slope and act as small dams"],
            ["Terracing", "flat steps stop water from speeding up"],
            ["Strip cropping", "a thick crop catches soil that washes from an open one"],
            ["Windbreaks", "trees slow the wind"],
            ["No-till", "old roots and stems stay and cover the soil"],
            [
              "Perennial crops",
              "roots stay in the ground for years, so no yearly plowing",
            ],
          ],
        ),
      ],
      "Slow the water, slow the wind, or keep it covered.",
    ),
    section(
      "feed",
      "Feed the soil",
      [
        "Crop rotation can put nutrients back. Corn takes a great deal of nitrogen out of the soil. Beans and other legumes have bacteria in their roots that fix nitrogen, so a year of beans prepares the field for corn.",
        "Green manure is a crop, such as clover, that is grown and then plowed into the soil. It adds organic matter and nutrients. Limestone raises the pH of soil that is too acidic, so plants can take up nutrients again.",
        sort(
          "Hold it or feed it?",
          "Does each method mainly prevent erosion or improve fertility?",
          ["Prevents erosion", "Improves fertility"],
          [
            [
              "Adding limestone to acidic soil",
              1,
              "It raises the pH and frees nutrients.",
            ],
            ["Planting a row of trees beside a field", 0, "It is a windbreak."],
            ["Plowing clover into the ground", 1, "This is green manure."],
            ["Cutting steps into a hillside for rice", 0, "This is terracing."],
          ],
        ),
      ],
      "Legumes for nitrogen, clover for organic matter, limestone for acid.",
    ),
    section(
      "graze",
      "Move the herd",
      [
        "In rotational grazing, livestock move between pastures on a schedule. Each pasture has time to grow back, so the roots stay strong and the soil stays covered.",
        [
          "No-till has a cost",
          "Without plowing, weeds can spread, so some farmers use more herbicide. The machines are expensive too. A question that asks for a drawback wants something like this.",
        ],
      ],
      "Graze, then rest.",
    ),
  ],
  terms: {
    "Contour plowing": "Plowing across a slope, along lines of equal height.",
    Terracing: "Cutting a slope into flat steps for farming.",
    "Strip cropping": "Planting different crops in alternating bands.",
    Windbreak: "A row of trees or shrubs that slows the wind.",
    "No-till agriculture": "Planting without turning over the soil.",
    "Perennial crop": "A crop that lives for several years without replanting.",
    "Green manure": "Plants that are grown and then turned into the soil to improve it.",
    "Rotational grazing":
      "The regular movement of livestock between pastures so that plants can recover.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Make a claim and support it",
      body: "A farm on a windy plain loses 20 tons of soil per hectare each year. Its soil has a pH of 5.0.",
      transferQuestion:
        "Propose one method for each problem, and explain how each works.",
      feedback:
        "Plant windbreaks along the edge of the fields. The trees slow the wind, so it lifts less soil. Add limestone, which raises the pH, so that crops can take up more nutrients. Terracing would not help here, because the land is flat.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
