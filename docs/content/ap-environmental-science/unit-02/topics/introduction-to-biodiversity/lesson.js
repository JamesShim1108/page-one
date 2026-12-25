import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "The three levels of biodiversity, and why variety helps living things recover.",
  minutes: 10,
  learningGoals: [
    "ERT-2.A Explain levels of biodiversity and their importance to ecosystems.",
  ],
  bigIdea:
    "Variety is insurance. The more kinds of genes, species, and habitats there are, the more likely it is that something will survive a shock.",
  context:
    "Unit 1 followed matter and energy through ecosystems. Unit 2 looks at who is in the ecosystem, and at what happens when some of them disappear.",
  sections: [
    section(
      "three-levels",
      "Biodiversity has three levels.",
      [
        table(
          "What varies at each level",
          ["Level", "What varies", "Example"],
          [
            [
              "Genetic diversity",
              "Genes among the members of one species",
              "Some wheat plants resist a fungus, and others do not",
            ],
            [
              "Species diversity",
              "Species within an ecosystem",
              "A reef with 300 kinds of fish",
            ],
            [
              "Habitat diversity",
              "Habitats within a region",
              "Ponds, meadows, and woods in one valley",
            ],
          ],
        ),
        "Species richness is the number of different species in an ecosystem. It is only a count. Two forests can both have ten species, but if one is 90% oak and the other has equal numbers of all ten, the second has greater species evenness.",
        sort(
          "Which level?",
          "Decide which level of biodiversity each observation describes.",
          ["Genetic", "Species", "Habitat"],
          [
            [
              "Deer in one herd differ in how well they resist a disease.",
              0,
              "The variation is within one species.",
            ],
            [
              "A county has wetlands, prairie, and forest.",
              2,
              "These are different places to live.",
            ],
            [
              "A net pulled through a lake brings up 14 kinds of insect larvae.",
              1,
              "This counts species.",
            ],
            [
              "All of the bananas on a plantation are clones of one plant.",
              0,
              "They share the same genes, so genetic diversity is very low.",
            ],
          ],
        ),
      ],
      "Genes within a species, species within an ecosystem, habitats within a region.",
    ),
    section(
      "why-it-matters",
      "Diversity helps populations and ecosystems recover.",
      [
        "A population with more genetic diversity is more likely to include individuals that can survive a new disease, a drought, or a change in temperature.",
        "A population bottleneck happens when a population falls to a small number. The few survivors carry only a small part of the original genes. Even if the numbers recover, the genetic diversity does not come back quickly. Cheetahs are thought to have gone through a bottleneck, and today they are genetically very similar to one another.",
        "The same idea works for whole ecosystems. An ecosystem with more species is more likely to recover from a disruption, because other species can do the work of one that is lost.",
        [
          "Numbers are not enough",
          "A population of 10,000 that came from 20 survivors can be less able to adapt than a population of 2,000 that never crashed.",
        ],
      ],
      "A bottleneck cuts genetic diversity, and growing back in number does not restore it.",
    ),
    section(
      "habitat-loss",
      "Losing habitat removes specialists first.",
      [
        "Specialists need particular foods or conditions. Generalists can live in many places and eat many things. When habitat is lost, specialists tend to disappear first, and generalists follow if the loss continues.",
        "Species with large territories are also at risk. A mountain lion may need well over 100 square kilometers. When a forest is cut into pieces, no piece may be large enough.",
        table(
          "Who is more at risk when habitat shrinks?",
          ["Trait", "At greater risk", "At less risk"],
          [
            [
              "Diet and habitat",
              "Specialist, such as the koala",
              "Generalist, such as the raccoon",
            ],
            ["Territory", "Large, such as the wolf", "Small, such as the field mouse"],
          ],
        ),
      ],
      "Specialists and species with large territories go first.",
    ),
  ],
  terms: {
    Biodiversity:
      "The variety of life, including genetic, species, and habitat diversity.",
    "Genetic diversity": "Variation in genes among the members of a population.",
    "Species richness": "The number of different species in an ecosystem.",
    "Species evenness": "How equal the numbers of individuals are among species.",
    "Population bottleneck":
      "A sharp fall in population size that reduces genetic diversity.",
    Specialist: "A species that needs particular foods or conditions.",
    Generalist: "A species that can live in many conditions and eat many foods.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Write the whole chain",
      body: "Free-response answers need every step. “Habitat loss lowers biodiversity” leaves out the reason. Write: a road divides the forest, so each group of animals is smaller and isolated; they breed with relatives, so genetic diversity falls; the population is then less likely to survive a disease.",
      transferQuestion:
        "Two bird populations each have 500 members. One grew from 12 survivors. Which is more likely to survive a new virus, and why?",
      feedback:
        "The one that did not go through a bottleneck. It has more genetic diversity, so it is more likely to include birds that resist the virus.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
