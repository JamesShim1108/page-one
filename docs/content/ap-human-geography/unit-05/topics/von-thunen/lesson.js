import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.8", {
  summary:
    "In 1826, a German farmer drew four circles around an imaginary city. Geographers have been arguing with him ever since.",
  minutes: 8,
  learningGoals: [
    "PSO-5.D Describe how the von Thünen model is used to explain patterns of agricultural production at various scales.",
  ],
  bigIdea:
    "If only distance mattered, farming would form rings around a city, with the goods that spoil or weigh the most in the center.",
  context:
    "This is bid-rent theory with circles. You have already seen why vegetables win the land near a city.",
  sections: [
    section(
      "rings",
      "Four rings",
      [
        image(
          "rings",
          "A city at the center of four rings. Ring 1 is dairy and vegetables, which spoil quickly. Ring 2 is forest, which is heavy and used daily. Ring 3 is grain, which is light and keeps well. Ring 4 is livestock, which can walk to market.",
          "Von Thünen’s model. Original drawing by Page One.",
          [
            "Which ring surprises most students, and why is it there?",
            "Ring 2, the forest. In 1826, wood was the main fuel and building material. It is heavy, and people needed it every day, so it was too costly to bring from far away.",
          ],
        ),
        "Johann Heinrich von Thünen owned a farm and kept careful accounts. He noticed that what he could grow at a profit depended on what it cost to cart it to market.",
        "To test the idea, he imagined a very simple world. There is one city, with no other markets. The land around it is flat, with the same soil and climate everywhere. Farmers move their own goods by cart and want to make as much money as they can.",
        order(
          "From the city outward",
          "Put the rings in order, from the inside out.",
          ["Dairy and vegetables", "Forest", "Grain", "Livestock"],
          "Spoils, heavy, light, walks. The four words give you the reasons too.",
        ),
      ],
      "Spoils, heavy, light, walks.",
    ),
    section(
      "limits",
      "Where the model breaks",
      [
        "Real maps seldom show neat circles. There are good reasons.",
        table(
          "Why real places differ",
          ["In the model", "In the real world"],
          [
            [
              "goods travel by cart",
              "refrigerated trucks and planes bring strawberries from another continent",
            ],
            [
              "the climate is the same everywhere",
              "oranges grow in Florida, not in Maine",
            ],
            [
              "the land is flat",
              "rivers, mountains, and railways stretch and bend the rings",
            ],
            ["there is one market", "there are many cities"],
            [
              "wood is the main fuel",
              "gas and electricity have replaced it, so the forest ring is gone",
            ],
          ],
        ),
        "A model that does not fit is still useful. It tells you what distance alone would do. When the real pattern differs, you know that something else is at work, and you can look for it.",
        [
          "Always have one limitation ready",
          "Questions about this model often ask how well it explains a real place. Refrigeration and climate are the easiest limits to explain.",
        ],
      ],
      "Name the assumption that fails.",
    ),
    section(
      "scales",
      "Zoom out",
      [
        "The model can work at more than one scale. Around a small city in a poor country, you may still find vegetables at the edge of town and grain beyond them. For the United States, some geographers treat the crowded Northeast as the city. Dairy farms are common in New York and Wisconsin, grain in Iowa and Kansas, and ranches in Wyoming.",
        "Specialty crops do not follow the rings at any scale. Wine comes from places with the right climate and soil, however far away the drinkers are.",
      ],
      "A city, a country, or a continent.",
    ),
  ],
  terms: {
    "Von Thünen model":
      "A model that explains rural land use by the cost of moving goods to a central market.",
    "Isolated state":
      "The simple, imaginary world of von Thünen’s model, with one city on a flat plain.",
    Perishable: "Likely to spoil quickly, as milk and lettuce are.",
    "Specialty crop":
      "A crop, such as wine grapes, that needs special conditions and is often grown far from its buyers.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "To what degree?",
      body: "A question asks you to explain the degree to which von Thünen’s model explains land use around a modern city such as Denver.",
      transferQuestion: "What should a good answer have?",
      feedback:
        "A judgment and a reason on each side. “It explains part of the pattern. Land near Denver is expensive, and ranches lie farther out. But milk and vegetables now come from far away in refrigerated trucks, so the inner ring has mostly been replaced by suburbs.” The words “to what degree” ask for how much and not only yes or no.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
