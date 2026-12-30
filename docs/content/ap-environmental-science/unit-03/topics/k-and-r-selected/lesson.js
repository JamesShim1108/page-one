import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "How r-selected and K-selected species differ in reproduction and parental care.",
  minutes: 8,
  learningGoals: ["ERT-3.B Identify differences between K- and r-selected species."],
  bigIdea:
    "Every parent has a limited amount of energy. It can be divided among a great many offspring, or spent on a few.",
  context:
    "Topic 3.1 sorted species by what they use. This topic sorts them by how they reproduce.",
  sections: [
    section(
      "two-strategies",
      "Elephants and mosquitoes.",
      [
        table(
          "Two ways to reproduce",
          ["Trait", "K-selected", "r-selected"],
          [
            ["Offspring at one time", "Few", "Many"],
            ["Care by parents", "A lot", "Little or none"],
            ["Body size", "Usually large", "Usually small"],
            ["Life span", "Long", "Short"],
            ["Age at first reproduction", "Late", "Early"],
            [
              "Can reproduce",
              "Several times in a life",
              "Often only once or a few times",
            ],
            ["Usual habitat", "Stable, with strong competition", "Changing or disturbed"],
            ["Examples", "Elephants, whales, humans", "Mosquitoes, mice, dandelions"],
          ],
        ),
        "The letters come from population equations. K stands for carrying capacity, and r stands for the rate of growth. K-selected populations tend to stay near the carrying capacity. r-selected populations can grow very fast and then crash.",
        ["A way to remember them", "K has few and cares a lot. r reproduces rapidly."],
        sort(
          "K-selected or r-selected?",
          "Use the clues about offspring and care.",
          ["K-selected", "r-selected"],
          [
            [
              "A cod releases millions of eggs and swims away.",
              1,
              "It has many offspring and gives no care.",
            ],
            [
              "A gorilla has one baby and nurses it for about three years.",
              0,
              "It has one offspring and gives a great deal of care.",
            ],
            [
              "A weed grows, scatters thousands of seeds, and dies in one summer.",
              1,
              "It has a short life and many offspring.",
            ],
            [
              "An albatross lays one egg every two years and lives for 50 years.",
              0,
              "It has few offspring and a long life.",
            ],
          ],
        ),
      ],
      "K-selected: few offspring, much care. r-selected: many offspring, little care.",
    ),
    section(
      "why-it-matters",
      "Who recovers, and who invades.",
      [
        "K-selected species recover slowly. If hunting removes half of the elephants in a park, replacing them may take decades, because each female has a calf only every few years. They are also more likely to be harmed when invasive species arrive.",
        "r-selected species recover quickly, and many invasive species and pests are r-selected. A few survivors can rebuild a population in one season.",
        "Many species do not fit either group exactly. A sea turtle is large and lives for a long time, but it lays about 100 eggs in a nest and gives them no care. Describe the traits, and do not force a label.",
      ],
      "K-selected: slow to recover. r-selected: quick to recover and to invade.",
    ),
  ],
  terms: {
    "K-selected species":
      "A species that has few offspring and gives them a lot of care.",
    "r-selected species": "A species that has many offspring and gives them little care.",
    "Biotic potential":
      "The fastest rate at which a population could grow under ideal conditions.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Justify with a trait",
      body: "If a question asks you to identify a species as K-selected or r-selected and justify the choice, name a reproductive trait: the number of offspring, the amount of care, or the age at first reproduction. Size alone is weak evidence.",
      transferQuestion:
        "Orangutans have one baby about every seven years. Why does this make them easy to overhunt?",
      feedback:
        "They are K-selected. Each female replaces very few animals in her life, so the population cannot make up quickly for the animals that are killed.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
