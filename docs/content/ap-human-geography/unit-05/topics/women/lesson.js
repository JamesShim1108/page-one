import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.12", {
  summary: "In many villages, the person who feeds the family cannot sign for the land.",
  minutes: 6,
  learningGoals: [
    "IMP-5.C Explain geographic variations in female roles in food production and consumption.",
  ],
  bigIdea:
    "Women’s roles in farming depend on the place and on the type of production, so never write about “women” without saying where.",
  context: "The unit ends where Topic 2.8 began: with women, work, and change.",
  sections: [
    section(
      "roles",
      "It depends where",
      [
        table(
          "Three places, three patterns",
          ["Place", "What women often do"],
          [
            [
              "Rural areas of Africa south of the Sahara",
              "grow much of the food that the family eats, on small plots, and process it by hand",
            ],
            [
              "South and Southeast Asia",
              "transplant and weed rice, and look after animals",
            ],
            [
              "The United States",
              "make up 36 percent of farmers in the 2022 farm census, and take part in running more than half of all farms",
            ],
          ],
        ),
        "The type of farming matters as much as the region. In subsistence farming, women often do a large share of the field work. When a farm becomes commercial and buys machines, men often take over the paid work, and women do more in packing and processing or work without pay.",
      ],
      "Region and type of farming both matter.",
    ),
    section(
      "barriers",
      "The same work, fewer tools",
      [
        "In many countries, women have less access to land, loans, seeds, and training. Law or custom may stop a widow from inheriting her husband’s fields. Without land in her name, she may not get a loan. Without a loan, she cannot buy better seeds.",
        "So when women’s harvests per acre are smaller, look at what they had to work with. Studies find that most of the gap disappears when women have the same inputs as men.",
        order(
          "What a land title can do",
          "Put the chain in order.",
          [
            "A woman receives a legal title to her land.",
            "A bank accepts the land as security for a loan.",
            "She buys better seeds and fertilizer.",
            "Her harvest and income rise.",
            "Her children stay in school longer.",
          ],
          "Each step makes the next one possible. A question that says “explain” wants to see links like these.",
        ),
      ],
      "The gap is in access and not in skill.",
    ),
    section(
      "change",
      "What is changing",
      [
        "Small loans, land titles, and education for girls are common ways to close the gap. Their effects reach beyond the farm. Where girls stay in school, they usually marry later and have fewer children, which takes you back to Unit 2.",
        "Be careful with large claims. Microloans have helped some women to start small businesses. In careful studies, their effect on income is often small.",
      ],
      "Loans, titles, and schools.",
    ),
  ],
  terms: {
    Microloan:
      "A very small loan, often made to a woman to start or improve a farm or business.",
    "Land tenure": "The rules about who may own, use, or inherit land.",
    "Gender gap in agriculture":
      "The difference between women and men in access to land, tools, training, and loans for farming.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Add the place",
      body: "A student writes, “Women do most of the farm work.”",
      transferQuestion: "Why would this lose points, and how would you repair it?",
      feedback:
        "It is not true everywhere, and it names no place or type of farming. “In subsistence farming in parts of Africa south of the Sahara, women do much of the planting, weeding, and harvesting of food for their families.” Now it can be checked.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
