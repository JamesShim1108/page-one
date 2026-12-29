import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "In 1798, one man warned that we would run out of food. Why was he wrong, and could he still be right?",
  minutes: 6,
  learningGoals: ["2.6 (IMP-2.B) Explain theories of population growth and decline."],
  bigIdea:
    "Is the number of people the problem, or is it how we use and share what we have? The answer decides what you do next.",
  context:
    "This topic and Topic 2.1 are the ones that Fiveable students miss most in Unit 2. Learn who said what, and what each would do.",
  sections: [
    section(
      "malthus",
      "What Malthus said.",
      [
        "Thomas Malthus, an English thinker, wrote in 1798. He argued that food grows by adding, as in 1, 2, 3, 4. Population grows by multiplying, as in 1, 2, 4, 8. Sooner or later, there would be too many people for the food.",
        table(
          "Two kinds of growth",
          ["Generation", "Food", "People"],
          [
            ["1", "1", "1"],
            ["2", "2", "2"],
            ["3", "3", "4"],
            ["4", "4", "8"],
            ["5", "5", "16"],
          ],
        ),
        "Then, he said, famine, disease, and war would bring the numbers down. He called these positive checks, because they raise the death rate. People could avoid them with preventive checks, such as marrying later and having fewer children.",
      ],
      "People multiply, and food only adds.",
    ),
    section(
      "critics",
      "What happened instead.",
      [
        "The world had about 1 billion people when Malthus wrote. It now has more than 8 billion, and it grows more food for each person than it did then. He did not foresee two things: farming would improve greatly, and families would choose to be small.",
        "Ester Boserup turned his idea around in 1965. She argued that when more people need food, they find new ways to grow it. Need drives invention.",
        table(
          "Four voices",
          ["View", "Main idea", "Would probably say"],
          [
            ["Malthus", "Population outgrows food", "“Have fewer children.”"],
            [
              "Neo-Malthusians",
              "Population outgrows water, energy, and forests too",
              "“The Earth has limits.”",
            ],
            [
              "Boserup",
              "Population pressure leads to better farming",
              "“People will find a way.”",
            ],
            [
              "Critics on poverty",
              "There is enough food, but it is not shared",
              "“People are hungry because they are poor.”",
            ],
          ],
        ),
        sort(
          "Who would say it?",
          "Match each statement to a view.",
          ["Malthus", "Neo-Malthusian", "Boserup"],
          [
            ["“More mouths will lead to better plows.”", 2, "Need leads to invention."],
            [
              "“If people do not limit births, famine will limit them.”",
              0,
              "He expected checks on population.",
            ],
            [
              "“We are using up fresh water faster than it returns.”",
              1,
              "The limit is now a wider set of resources.",
            ],
            [
              "“Farmers will change their methods when land is short.”",
              2,
              "Pressure changes farming.",
            ],
          ],
        ),
      ],
      "Technology and choice proved Malthus wrong, at least so far.",
    ),
    section(
      "today",
      "Is he still useful?",
      [
        "Neo-Malthusians say that the danger was only delayed. New farming depends on oil, fertilizer, and groundwater, and these have limits. Others reply that hunger today comes mostly from poverty, war, and waste.",
        "Scale matters. The world as a whole has enough food. A single region in a drought may not.",
        [
          "On the exam",
          "Do not only say that Malthus was wrong. Say what he did not expect, such as the Green Revolution or birth control. Then you can add why some people still take him seriously.",
        ],
      ],
      "Say what he predicted, why it did not happen, and who still worries.",
    ),
  ],
  terms: {
    "Malthusian theory":
      "The idea that population grows faster than the food supply, so famine and disease will limit it.",
    "Neo-Malthusian":
      "A person who believes that population growth threatens many resources, and not only food.",
    "Positive check":
      "In Malthus’s theory, something that raises the death rate, such as famine.",
    "Preventive check":
      "In Malthus’s theory, something that lowers the birth rate, such as later marriage.",
    "Boserup’s theory":
      "The idea that a growing population leads people to improve their farming.",
  },
  connections: [
    {
      type: "History",
      title: "The Green Revolution",
      body: "In the 1960s, many experts expected famine in India. Then new kinds of wheat and rice, with fertilizer and irrigation, more than doubled harvests in some areas. The famine did not come. But the new farming used a great deal of water and often helped rich farmers more than poor ones.",
      transferQuestion:
        "Which parts of this story fit Boserup, and which might a neo-Malthusian point to?",
      feedback:
        "The new crops fit Boserup, because need led to better farming. A neo-Malthusian would point to the falling water table and say that the limit has moved and not disappeared.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
