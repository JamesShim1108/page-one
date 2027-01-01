import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.10", {
  summary:
    "How reducing, reusing, recycling, and composting decrease the amount of solid waste.",
  minutes: 6,
  learningGoals: [
    "STB-3.M Describe changes to current practices that could reduce the amount of generated waste and their associated benefits and drawbacks.",
  ],
  bigIdea:
    "The best way to handle waste is not to make it. Recycling and composting help, but each has a cost.",
  context: "Expect to give both a benefit and a drawback. Recycling has drawbacks too.",
  sections: [
    section(
      "order",
      "Why the order matters",
      [
        order(
          "From best to last",
          "Put the choices in order, from the one that saves the most to the one that saves the least.",
          [
            "Do not buy a bottle at all.",
            "Fill the same bottle many times.",
            "Recycle the bottle into something new.",
            "Burn it for energy.",
            "Bury it in a landfill.",
          ],
          "Each step down uses more energy or loses more of the material.",
        ),
        "To reduce is to use less. To reuse is to use the same thing again with little change. To recycle is to turn waste into a new product, which takes energy, water, and transport.",
      ],
      "Reduce, then reuse, then recycle.",
    ),
    section(
      "recycle",
      "Recycle and compost",
      [
        table(
          "Both sides",
          ["Method", "Benefit", "Drawback"],
          [
            ["Recycling", "less mining and less trash", "takes energy and can be costly"],
            [
              "Composting",
              "food scraps and leaves become fertilizer",
              "smells, and can attract rats",
            ],
            [
              "Recycling e-waste",
              "keeps lead and mercury out of groundwater",
              "must be done with care, because the parts are toxic",
            ],
          ],
        ),
        "Making a can from recycled aluminum takes about 5 percent of the energy that it takes to make one from ore. For other materials, such as glass and some plastics, the saving is smaller.",
        sort(
          "Reduce, reuse, or recycle?",
          "Sort each action.",
          ["Reduce", "Reuse", "Recycle"],
          [
            ["Printing on both sides of the paper", 0, "Fewer sheets are used."],
            ["Selling an old bicycle to a neighbor", 1, "It is used again as it is."],
            [
              "Melting old bottles to make new ones",
              2,
              "The material becomes a new product.",
            ],
            ["Carrying lunch in the same box each day", 1, "The box is used many times."],
          ],
        ),
      ],
      "Less waste in, but some energy and effort.",
    ),
    section(
      "landfill",
      "Make use of the landfill",
      [
        "Methane from rotting trash can be burned to turn a turbine and make electricity. This also keeps a strong greenhouse gas out of the air. A landfill that is full can be covered with soil and planted, and some have become parks.",
      ],
      "Old trash can still give power, and then a park.",
    ),
  ],
  terms: {
    Recycling: "The processing of waste materials into new products.",
    Composting:
      "The controlled decomposition of organic matter into material that improves soil.",
    Reuse: "The use of an object again without processing it into something new.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do the math",
      body: "A school throws away 1,200 kg of waste a month. 45% is food that could be composted. The school pays $0.30 for each kilogram that is taken to the landfill.",
      transferQuestion:
        "How much would the school save in a year of 10 months if it composted all of the food?",
      feedback:
        "1,200 × 0.45 = 540 kg a month. 540 × $0.30 = $162 a month. $162 × 10 = $1,620 a year.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
