import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.8", {
  summary:
    "How sustainable development policies address environmental problems and economic growth.",
  minutes: 7,
  learningGoals: [
    "IMP-7.A Explain how sustainability principles relate to and impact industrialization and spatial development.",
  ],
  bigIdea:
    "Sustainable development means meeting the needs of today without taking away the means of tomorrow.",
  context:
    "This is the last topic of the course. It asks you to judge, and most good answers begin with “it depends.”",
  sections: [
    section(
      "problems",
      "Four problems",
      [
        "The course description names four problems that sustainable policies try to solve: the using up of natural resources, mass consumption, pollution, and climate change. All four grew with industry.",
        table(
          "Energy used in one country (hypothetical data)",
          ["Year", "Total (units)", "Coal", "Oil and gas", "Wind, sun, and water"],
          [
            ["2000", "100", "60%", "34%", "6%"],
            ["2020", "150", "48%", "30%", "22%"],
          ],
        ),
        "It would be easy to say that this country burns less coal. Do the arithmetic. In 2000, coal supplied 60 units. In 2020, it supplied 48 percent of 150, which is 72. The share fell, but the amount rose. This happens often in growing economies.",
        "There is an argument about fairness too. Britain, Germany, and the United States burned coal for well over a century. Poorer countries ask why they should now be the ones to go without, and many ask for money and technology to grow in a cleaner way.",
      ],
      "Check the share and the amount.",
    ),
    section(
      "idea",
      "Three goals at once",
      [
        "Sustainable development tries to serve the economy, society, and the environment together. A coal plant may help the first and hurt the third. A nature reserve that shuts out the people who live there may help the third and hurt the second.",
        sort(
          "Which goal does it serve most directly?",
          "Sort each project.",
          ["Economic", "Social", "Environmental"],
          [
            ["A clinic opens in a village that had none.", 1, "Health is a social goal."],
            [
              "A factory cleans its water before it returns it to the river.",
              2,
              "It protects the river.",
            ],
            [
              "A small lender helps 200 people to start businesses.",
              0,
              "Small-scale finance creates income.",
            ],
            [
              "A school begins to teach girls as well as boys.",
              1,
              "Education and equality are social goals.",
            ],
            ["Solar panels replace a diesel generator.", 2, "Less fuel is burned."],
          ],
        ),
      ],
      "Economy, society, environment.",
    ),
    section(
      "tourism",
      "Visitors who protect",
      [
        "Ecotourism is travel to natural places in a way that protects them and gives work to local people. In Rwanda, visitors pay large fees to spend an hour with mountain gorillas. The money pays for guards and helps villages nearby, and the number of gorillas has grown.",
        "It can also fail. If the hotels belong to foreign companies, little money stays. If too many people come, they wear down the paths and disturb the animals. The name on the brochure proves nothing.",
      ],
      "Ask where the money goes and how many come.",
    ),
    section(
      "goals",
      "Seventeen goals",
      [
        "In 2015, the members of the United Nations agreed on 17 Sustainable Development Goals for 2030. They include ending poverty and hunger, health, education, gender equality, clean water, clean energy, and climate action. They are not laws. They give countries something to aim at and a way to measure progress.",
        "The course description gives two examples of projects: small-scale finance and public transportation. Notice how much of the course is in the list. You have studied nearly every goal in some unit.",
      ],
      "Aims, not laws.",
    ),
  ],
  terms: {
    "Sustainable development":
      "Development that meets the needs of today without harming the ability of future generations to meet theirs.",
    Ecotourism:
      "Travel to natural places that helps to protect them and gives work to local people.",
    "Sustainable Development Goals":
      "Seventeen goals that UN members set in 2015, with a target date of 2030.",
    "Renewable energy":
      "Energy from sources that do not run out, such as sunlight and wind.",
    "Natural-resource depletion":
      "The using up of resources faster than they can be replaced.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The degree to which",
      body: "A question asks you to explain the degree to which ecotourism can protect a rain forest.",
      transferQuestion: "Write an answer with a judgment, a reason for it, and a limit.",
      feedback:
        "“It can protect a forest fairly well when local people earn more from visitors than from cutting trees, as in parts of Costa Rica. But it depends on a steady flow of tourists. If they stop coming, as in 2020, people may have to return to logging or farming.”",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
