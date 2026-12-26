import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.10", {
  summary: "When does one species become two? When the genes stop moving between them.",
  minutes: 10,
  learningGoals: [
    "7.10.A Describe the conditions under which new species may arise.",
    "7.10.B Describe the rate of evolution and speciation under different ecological conditions.",
    "7.10.C Explain the processes and mechanisms that drive speciation.",
  ],
  bigIdea: "Stop the gene flow, wait, and let selection and drift do their work.",
  context:
    "In 7.4, gene flow kept two populations alike. Here is what happens without it.",
  sections: [
    section(
      "species",
      "What is a species?",
      [
        "The biological species concept says that a species is a group whose members can interbreed and have offspring that live and are fertile. Both parts matter. A horse and a donkey can have a mule. The mule is nearly always sterile, so horses and donkeys are two species.",
        "This definition works well for animals that you can watch. It does not help with fossils, or with bacteria, which divide in two and never mate.",
      ],
      "Offspring that live and can have offspring of their own.",
    ),
    section(
      "barriers",
      "What keeps them apart",
      [
        "Any barrier that stops gene flow is a reproductive barrier. Some act before a zygote forms, and some act after.",
        sort(
          "Before or after?",
          "Is the barrier prezygotic or postzygotic?",
          ["Prezygotic", "Postzygotic"],
          [
            [
              "Two kinds of toads breed in different months.",
              0,
              "They never meet at the right time.",
            ],
            ["A mule cannot have young.", 1, "The hybrid lives but is sterile."],
            ["A bird ignores the song of another species.", 0, "They do not mate."],
            [
              "A hybrid frog dies as a tadpole.",
              1,
              "The zygote formed but could not develop.",
            ],
            [
              "Sperm of one sea urchin cannot bind to the egg of another.",
              0,
              "Fertilization does not take place.",
            ],
          ],
        ),
        [
          "For full credit",
          "Name the barrier, say whether it acts before or after the zygote, and explain how it stops gene flow.",
        ],
      ],
      "Ask whether a zygote ever formed.",
    ),
    section(
      "places",
      "Together or apart",
      [
        "In allopatric speciation, land or water separates the populations. A river moves, a glacier comes down, or a few birds reach an island. In sympatric speciation, they live in the same area, and something else separates them. A kind of fly that lived on hawthorn trees began to use apple trees in the same places. Each group mates on its own kind of tree, so few genes pass between them.",
        order(
          "From one species to two",
          "Put the events in order.",
          [
            "A mountain range divides a population.",
            "Genes no longer flow between the two groups.",
            "Mutation, drift, and selection change each group in its own way.",
            "The two meet again and can no longer have fertile young.",
          ],
          "Without the last step, they are still one species with two addresses.",
        ),
        table(
          "Matings among flies raised on two foods (D. Dodd, 1989)",
          ["Female raised on", "Starch males", "Maltose males"],
          [
            ["Starch", "22", "9"],
            ["Maltose", "8", "20"],
          ],
        ),
        "The flies came from one population. After many generations on different foods, they mostly chose mates from their own group. A barrier had begun to form, though nobody was selecting for it.",
      ],
      "Allopatric: other places. Sympatric: the same place.",
    ),
    section(
      "pace",
      "Fast, slow, and alike",
      [
        table(
          "Four patterns",
          ["Name", "What it looks like"],
          [
            ["Gradualism", "slow, steady change over a very long time"],
            [
              "Punctuated equilibrium",
              "long periods with little change, broken by short bursts",
            ],
            [
              "Divergent evolution",
              "one ancestor, and descendants that become different",
            ],
            [
              "Convergent evolution",
              "different ancestors, and descendants that become similar",
            ],
          ],
        ),
        "When many new ways of life are open, as on a new chain of islands, one species can become many in a short time. This is adaptive radiation. Convergence is the reverse. Sharks and dolphins are not close relatives, but the water has given both of them the same smooth shape.",
      ],
      "Divergent: same start, different ends. Convergent: different starts, similar ends.",
    ),
  ],
  terms: {
    "Biological species concept":
      "The definition of a species as a group that can interbreed and produce viable, fertile offspring.",
    "Reproductive isolation": "The absence of gene flow between two populations.",
    "Prezygotic barrier": "A barrier that stops mating or fertilization.",
    "Postzygotic barrier": "A barrier that acts after a hybrid zygote has formed.",
    "Allopatric speciation": "Speciation in populations that are separated by geography.",
    "Sympatric speciation": "Speciation in populations that live in the same area.",
    "Adaptive radiation":
      "The rapid rise of many species from one ancestor as new habitats open.",
    "Convergent evolution":
      "The evolution of similar traits in lineages that are not closely related.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Predict what a bridge would do",
      body: "A canyon has separated two groups of squirrels for 10,000 years. Someone plans to build a wide green bridge across it.",
      transferQuestion: "What could happen, and what would it depend on?",
      feedback:
        "If the two groups can still have fertile young, the bridge would bring back gene flow, and they would become more alike. If they are already isolated by a difference in mating season or by sterile hybrids, the bridge would let them meet, and they would stay two species.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
