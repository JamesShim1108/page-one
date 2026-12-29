import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "How species interact when they share space and resources, and how they avoid competing.",
  minutes: 9,
  learningGoals: [
    "ERT-1.A Explain how the availability of resources influences species interactions.",
  ],
  bigIdea:
    "No species lives alone. Food, space, light, and water are limited, and that shapes who eats whom, who cooperates, and who competes.",
  context:
    "This topic opens the course because nearly everything after it, from fisheries to climate, comes back to how living things depend on each other.",
  sections: [
    section(
      "ecosystems",
      "An ecosystem includes the living and the nonliving.",
      [
        "An ecosystem is all the organisms in an area together with the nonliving, or abiotic, parts they depend on, such as sunlight, water, soil, and temperature.",
        "A community is only the living part: all the populations of different species in an area. A population is one species.",
        "In a predator-prey relationship, one organism eats another. A fox eating a rabbit is an example. So is a deer eating grass, which is often called herbivory.",
      ],
      "Population, community, ecosystem: one species, all species, and all species plus their surroundings.",
    ),
    section(
      "symbiosis",
      "Symbiosis is a close, long-term relationship.",
      [
        table(
          "Three kinds of symbiosis",
          ["Type", "Effect on each species", "Example"],
          [
            [
              "Mutualism",
              "Both benefit",
              "Bees feed on nectar and carry a flower’s pollen",
            ],
            [
              "Commensalism",
              "One benefits, and the other is not affected",
              "An orchid grows on a tree branch and gets light",
            ],
            [
              "Parasitism",
              "One benefits, and the other is harmed",
              "A tick feeds on the blood of a deer",
            ],
          ],
        ),
        image(
          "reef-sponge",
          "A green fish with red spots rests inside a large, blue, cup-shaped sponge on a coral reef.",
          "A fish shelters in a vase sponge near Bonaire. Living things can be habitat for other living things.",
          [
            "Suppose the fish gets shelter and the sponge is neither helped nor harmed. Which type of symbiosis is this? What evidence would make you change your answer?",
            "Commensalism. If the fish’s waste fed the sponge, it would be mutualism. If the fish damaged the sponge, it would be closer to parasitism.",
          ],
        ),
        [
          "Parasite or predator?",
          "A predator kills its prey and eats it. A parasite lives on or in a host and usually does not kill it quickly, because it depends on the host.",
        ],
      ],
      "Ask what happens to each species: helped, harmed, or not affected.",
    ),
    section(
      "competition",
      "Competition happens when a resource is limited.",
      [
        "Organisms compete when they need the same limited resource. Intraspecific competition is within one species. Interspecific competition is between different species.",
        "Competition can harm both sides. One way that species reduce it is resource partitioning, which means using the resource in different ways, places, or times.",
        "Several kinds of warblers feed in the same spruce trees. Each spends most of its time in a different part of the tree, so they share the insects with less conflict. Owls and hawks may hunt the same mice, but owls hunt at night and hawks hunt by day.",
        sort(
          "Name the interaction",
          "Decide what kind of relationship each case shows.",
          ["Mutualism", "Commensalism", "Parasitism", "Competition"],
          [
            [
              "A clownfish hides in a sea anemone and drives away fish that would eat it.",
              0,
              "The clownfish gets shelter, and the anemone gets protection.",
            ],
            [
              "Barnacles ride on a whale to new feeding areas without affecting it.",
              1,
              "The barnacles benefit, and the whale is not affected.",
            ],
            [
              "A tapeworm takes nutrients from a dog’s intestine.",
              2,
              "The worm benefits, and the dog is harmed.",
            ],
            [
              "Lions and hyenas both hunt the same herd.",
              3,
              "Two species need the same limited food.",
            ],
            [
              "Two maple seedlings grow in the same patch of sunlight.",
              3,
              "This is intraspecific competition, because both are the same species.",
            ],
          ],
        ),
      ],
      "Resource partitioning lets similar species share a resource by splitting it up.",
    ),
  ],
  terms: {
    Ecosystem: "All the living and nonliving parts of an area and their interactions.",
    Abiotic: "Nonliving.",
    Symbiosis: "A close, long-term interaction between two species.",
    Mutualism: "A symbiosis in which both species benefit.",
    Commensalism:
      "A symbiosis in which one species benefits and the other is not affected.",
    Parasitism: "A symbiosis in which one species benefits and the other is harmed.",
    "Interspecific competition": "Competition between members of different species.",
    "Intraspecific competition": "Competition between members of the same species.",
    "Resource partitioning":
      "Using a shared resource in different ways, places, or times to reduce competition.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "When competition goes wrong",
      body: "Unit 9 covers invasive species. They often win because they compete strongly and have no predators in their new home.",
      transferQuestion:
        "Two species of birds eat the same seeds. One species begins to eat larger seeds than the other. What is this called, and why does it help?",
      feedback:
        "Resource partitioning. Each species uses a different part of the resource, so they compete less and both can survive.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
