import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "The turnip does not look like a revolutionary. But it helped to fill the factories of Manchester.",
  minutes: 6,
  learningGoals: [
    "SPS-5.C Explain the advances and impacts of the second agricultural revolution.",
  ],
  bigIdea:
    "New methods and machines produced more food with fewer workers. The food fed the cities, and the workers moved to them.",
  context:
    "Three revolutions, in order: farming begins, farming improves, and farming gets chemicals and new seeds. This is the second.",
  sections: [
    section(
      "changes",
      "What changed on the farm",
      [
        "It began in Britain in the 1700s, side by side with the Industrial Revolution, and spread through Europe and North America in the 1800s.",
        table(
          "Four changes",
          ["Change", "What it did"],
          [
            [
              "Crop rotation",
              "turnips and clover fed the animals and the soil, so no field had to rest",
            ],
            [
              "Enclosure",
              "landowners fenced off land that villagers had shared, which made larger farms",
            ],
            ["Machines", "the seed drill, the steel plow, and the reaper saved labor"],
            ["Better breeding", "cattle and sheep became larger"],
          ],
        ),
        "Enclosure made farms more efficient. It also took away the common land where poor families had kept a cow or gathered wood. Many of them had nothing left to do but leave.",
      ],
      "Rotation, enclosure, machines, breeding.",
    ),
    section(
      "effects",
      "What changed everywhere else",
      [
        order(
          "From the field to the factory",
          "Put the chain in order.",
          [
            "New methods raise the harvest.",
            "People eat better, and fewer of them die young.",
            "The population grows.",
            "Machines and enclosure leave many farm workers without work.",
            "They move to the cities and take jobs in factories.",
          ],
          "Better diets, longer lives, and more people for the factories. These are the three effects that the course description names.",
        ),
        "Britain was moving from Stage 1 to Stage 2 of the demographic transition. The death rate fell first, and the birth rate stayed high.",
        [
          "Do not mix up the revolutions",
          "If a question mentions a seed drill, enclosure, or factories, it is the second. If it mentions high-yield seeds, fertilizer from factories, or India and Mexico, it is the Green Revolution.",
        ],
      ],
      "Better diet, longer life, more factory workers.",
    ),
  ],
  terms: {
    "Second Agricultural Revolution":
      "The rise in food production through new methods and machines that began in Britain in the 1700s.",
    "Enclosure movement": "The fencing of shared land in Britain into private farms.",
    "Crop rotation":
      "The planting of different crops on the same field in turn, to keep the soil fertile.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Complete the link",
      body: "A student writes, “The Second Agricultural Revolution caused urbanization.”",
      transferQuestion: "What has to be added for this to earn an “explain” point?",
      feedback:
        "The steps between. “New machines and enclosure meant that farms needed fewer workers, so many people moved to cities to find jobs in factories.” Without the reason, you have only named a cause and an effect.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
