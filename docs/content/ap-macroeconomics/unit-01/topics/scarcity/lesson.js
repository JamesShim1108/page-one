import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "You can have almost anything. You cannot have everything. Economics starts there.",
  minutes: 6,
  learningGoals: ["MOD-1.A Define scarcity and economic resources."],
  bigIdea:
    "Resources are limited and wants are not, so every person and every society has to choose.",
  context: "This is the first idea of the course, and every later graph rests on it.",
  sections: [
    section(
      "limits",
      "Limited means, unlimited wants",
      [
        "Scarcity means that there are not enough resources to make everything that people want. It is not the same as being poor. A billionaire has 24 hours in a day, and a rich country has a fixed number of nurses.",
        "Because of scarcity, every society has to answer three questions: what to make, how to make it, and who gets it.",
        [
          "Scarcity or shortage?",
          "A shortage happens when a price is too low, and it goes away when the price rises. Scarcity never goes away.",
        ],
      ],
      "Scarcity is permanent, and it forces choices.",
    ),
    section(
      "resources",
      "Four kinds of resources",
      [
        "Economists sort resources into four groups, which they call the factors of production.",
        table(
          "The factors of production",
          ["Factor", "What it is", "In a bakery"],
          [
            ["Land", "Natural resources", "The wheat, the water, the ground"],
            ["Labor", "The work that people do", "The hours of the bakers"],
            [
              "Capital",
              "Tools, machines, and buildings that people have made, and the skills that they have learned",
              "The oven, the mixer, the shop",
            ],
            [
              "Entrepreneurship",
              "Bringing the others together and taking the risk",
              "The owner’s idea and risk",
            ],
          ],
        ),
        sort(
          "Which factor of production is it?",
          "A company runs fishing boats.",
          ["Land", "Labor", "Capital", "Entrepreneurship"],
          [
            ["The fish in the sea", 0, "They are a natural resource. No one made them."],
            ["The hours that the crew works", 1, "Work done by people is labor."],
            [
              "The boat",
              2,
              "It was made by people, and it is used to produce something else.",
            ],
            [
              "The founder’s decision to risk her savings on the first boat",
              3,
              "She organizes the other resources and takes the risk.",
            ],
            [
              "The freezer on the dock",
              2,
              "A machine that is used in production is capital.",
            ],
          ],
        ),
        [
          "Money is not capital here",
          "Money can buy a machine, but it does not produce anything by itself. When economists list resources, capital means the machine.",
        ],
      ],
      "Land, labor, capital, entrepreneurship.",
    ),
    section(
      "system",
      "Micro and macro",
      [
        "Microeconomics looks at one choice or one market: Why did the price of eggs go up? Macroeconomics looks at the whole economy: Why did nearly all prices go up? This course is about the second kind of question.",
        "It also helps to separate two kinds of statements. A positive statement can be checked: “Unemployment rose last year.” A normative statement says what ought to be: “Unemployment should be lower.” Economists can test the first kind only.",
      ],
      "Macro studies the whole economy.",
    ),
  ],
  terms: {
    Scarcity: "The condition in which limited resources cannot meet unlimited wants.",
    "Factors of production":
      "The resources used to make goods and services: land, labor, capital, and entrepreneurship.",
    Capital:
      "Goods that people have made in order to produce other goods, such as machines and buildings.",
    Macroeconomics:
      "The study of the economy as a whole: its output, its jobs, and its prices.",
  },
  connections: [
    {
      type: "Same idea, new place",
      title: "Free things",
      body: "Some things have no price and are still scarce.",
      transferQuestion: "A city park is free to enter. Is the park scarce?",
      feedback:
        "Yes. The land could have been used for homes or a school, and the workers who care for it could have done something else. A price of zero does not remove scarcity.",
    },
  ],
  sourceIds: ["princeton", "fiveable", "albert"],
});
