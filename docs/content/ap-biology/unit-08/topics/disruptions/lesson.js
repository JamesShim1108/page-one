import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.7", {
  summary:
    "Continents drift, mussels ride in on ships, and lakes are fed until they choke. Here is how whole ecosystems change.",
  minutes: 9,
  learningGoals: [
    "8.7.A Explain the interaction between the environment and random or preexisting variations in populations.",
    "8.7.B Explain how invasive species affect ecosystem dynamics.",
    "8.7.C Describe human activities that lead to changes in ecosystem structure and dynamics.",
    "8.7.D Explain how geological and meteorological activity leads to changes in ecosystem structure and dynamics.",
  ],
  bigIdea:
    "When the environment changes, only the variation that is already there can help.",
  context:
    "This is the last lesson of the course. It brings natural selection back to meet ecology.",
  sections: [
    section(
      "chance",
      "What was already there",
      [
        "An adaptation begins as a random change that happens to be useful. Mutations are not sent in answer to a need. A cold winter does not cause a mutation for thick fur. It decides what becomes of the ones who already have it.",
        "Sometimes the best genotype is the mixed one. Where there is malaria, people with one sickle allele do better than people with two or with none. This is heterozygote advantage, and it keeps both alleles in the population.",
      ],
      "Mutation is random. Selection is not.",
    ),
    section(
      "invaders",
      "New arrivals",
      [
        "An invasive species is one that spreads in a new place and does harm. It has often left its predators, parasites, and diseases behind. Zebra mussels came to the Great Lakes in the 1980s in the water that ships carry. They cover everything, and they filter out the food that native animals need.",
        table(
          "Lakes with and without zebra mussels (made up for practice)",
          ["Lakes", "Native mussels per square meter ±2 SE"],
          [
            ["With zebra mussels", "6 ±2"],
            ["Without", "41 ±7"],
          ],
        ),
        "The null hypothesis is that zebra mussels have no effect. The ranges are 4 to 8 and 34 to 48. They do not overlap, so you can reject it.",
      ],
      "No enemies here, or a better competitor.",
    ),
    section(
      "people",
      "What people do",
      [
        "Two processes come up again and again. The first is biomagnification. Some poisons stay in the body. Each animal keeps most of what was in everything that it ate, so the amount rises at each level. In one lake, there might be 0.01 parts per million of mercury in the algae and 4.2 in the eagles.",
        "The second is eutrophication. It means that the water has been fed too well.",
        order(
          "How fertilizer kills fish",
          "Put the events in order.",
          [
            "Rain washes fertilizer into a lake.",
            "Algae grow thickly and block the light.",
            "The algae die.",
            "Bacteria break them down and use up the oxygen.",
            "Fish die for lack of oxygen.",
          ],
          "The fertilizer does not poison the fish. The bacteria use up their oxygen.",
        ),
        sort(
          "Which one is it?",
          "Sort each statement.",
          ["Biomagnification", "Eutrophication"],
          [
            [
              "Top predators are hurt the most.",
              0,
              "The poison builds up at each level.",
            ],
            [
              "It starts with too much nitrogen or phosphorus.",
              1,
              "These are what algae need in order to grow.",
            ],
            [
              "The oxygen in the water falls.",
              1,
              "Bacteria use it as they break down the algae.",
            ],
            [
              "The substance is stored in fat or tissue and is not broken down.",
              0,
              "This is why it adds up.",
            ],
          ],
        ),
        "Cutting forests, building cities, planting one crop over huge areas, and warming the climate all change ecosystems faster than many species can evolve.",
      ],
      "Poison that adds up, or food that runs wild.",
    ),
    section(
      "earth",
      "What the planet does",
      [
        "Not every change is ours. About 66 million years ago, a huge object from space hit what is now Mexico. The dust shut out the sunlight. The large dinosaurs died out, and small mammals that lived through it spread into the space that was left.",
        "Continents move too. Fossils of one land reptile are found in South America and in Africa, because the two were once joined. Where species live, and where their fossils lie, tells the history of the ground under them. This is biogeography.",
        [
          "The top of the mountain",
          "When the climate warms, a butterfly can move higher. One that lives at the top already has nowhere to go.",
        ],
      ],
      "New land, new climate, new chances, and some endings.",
    ),
  ],
  terms: {
    "Invasive species": "An introduced species that spreads and harms the ecosystem.",
    Biomagnification:
      "The rise in the concentration of a substance at each step up a food chain.",
    Eutrophication:
      "The growth of too many algae because of added nutrients, which leads to a loss of oxygen.",
    "Heterozygote advantage":
      "A higher fitness in heterozygotes than in either homozygote.",
    Biogeography: "The study of where species live, now and in the past.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The last question of the course",
      body: "A lake becomes warmer over fifty years. One species of fish disappears, and another becomes common.",
      transferQuestion:
        "Explain this with natural selection, and without saying that a fish adapted.",
      feedback:
        "“In the second species, some fish already had alleles that let them live in warmer water. They left more offspring, and these alleles became more common. In the first species, too few fish had such alleles, so deaths were greater than births until none were left.” Variation, selection, population, and time. This is most of biology in three sentences.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
