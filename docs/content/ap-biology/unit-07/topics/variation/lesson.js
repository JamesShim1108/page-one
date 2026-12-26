import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.11", {
  summary:
    "A population’s variety is its savings account. You find out how much is in it when something goes wrong.",
  minutes: 6,
  learningGoals: [
    "7.11.A Explain how the genetic diversity of a species or population affects its ability to withstand environmental pressures.",
  ],
  bigIdea:
    "A varied population is more likely to contain someone who can live through what comes next.",
  context:
    "You know what removes variation: drift, bottlenecks, and careful breeding. This lesson is about what it costs.",
  sections: [
    section(
      "bank",
      "Insurance",
      [
        "In the 1840s, most of the potatoes in Ireland were of one variety, grown from pieces of other potatoes. A plant grown from a piece is a copy. When a disease arrived that could kill one, it could kill nearly all. About a million people died.",
        table(
          "Grain lost to a fungus (made up for practice)",
          ["Field", "Planted with", "Loss ±2 SE"],
          [
            ["1", "one variety", "81% ±6"],
            ["2", "a mixture of eight", "22% ±5"],
          ],
        ),
        "In a mixed field, some of the plants can resist. They live, and they also stand between the ones that cannot.",
      ],
      "Variety does not stop the disease. It means that someone survives it.",
    ),
    section(
      "small",
      "Small and alike",
      [
        "Small populations have two problems. They have few alleles, and they are easily wiped out by bad luck. In the 1980s, there were fewer than 30 California condors in the world. All of the ones alive today come from these. Keepers plan each pair with care, so that no family’s alleles are lost.",
        "Sometimes the answer is to bring in new alleles. In 1995, eight female panthers from Texas were set free in Florida, where the last panthers were inbred and had weak hearts. The population grew, and more of the kittens lived.",
        order(
          "A downward spiral",
          "Put the events in order.",
          [
            "A population becomes small.",
            "Relatives breed with each other, and alleles are lost by drift.",
            "More of the young get two copies of harmful alleles.",
            "Fewer young survive, and the population becomes smaller still.",
          ],
          "New alleles from outside can break the circle.",
        ),
      ],
      "Few individuals, few alleles, and little room for bad luck.",
    ),
    section(
      "tradeoff",
      "No allele is best everywhere",
      [
        "An allele that helps in one place can harm in another. Resistance to an antibiotic is a great advantage in a hospital. Where there is no antibiotic, resistant bacteria often grow a little more slowly than the others, and they lose the race.",
        sort(
          "Help or harm?",
          "What does the trait probably do in this setting?",
          ["Helps", "Harms"],
          [
            ["Thick fur, as the climate becomes colder", 0, "It keeps heat in."],
            [
              "Thick fur, as the climate becomes warmer",
              1,
              "The animal cannot cool down easily.",
            ],
            [
              "One sickle allele, where malaria is common",
              0,
              "It protects against malaria.",
            ],
            [
              "Bright flowers, on an island with no animals to pollinate them",
              1,
              "They cost energy and bring no benefit.",
            ],
          ],
        ),
      ],
      "Always add: in this environment.",
    ),
  ],
  terms: {
    "Genetic diversity": "The variety of alleles in a population or species.",
    Resilience: "The ability of a population to recover from a disturbance.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Connect evidence to a theory",
      body: "Two populations of 200 birds face a new virus. One has been through a bottleneck.",
      transferQuestion: "Which is more likely to die out? Give your reasoning.",
      feedback:
        "The one that went through the bottleneck. It has fewer alleles, so it is less likely to include birds that can resist the virus. If no bird can resist, natural selection has nothing to act on. The last sentence is the link to the theory, and it is the one that students leave out.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
