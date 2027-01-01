import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "How variation, heritability, and differential reproductive success produce natural selection.",
  minutes: 7,
  learningGoals: [
    "7.1.A Describe the causes of natural selection.",
    "7.1.B Explain how natural selection affects populations.",
  ],
  bigIdea: "Individuals live or die, reproduce or do not. Populations evolve.",
  context:
    "Units 5 and 6 showed where differences come from. This unit is about what happens to them.",
  sections: [
    section(
      "recipe",
      "Four facts and a result",
      [
        "Darwin’s argument has very few parts. Members of a population differ. Some of the differences are inherited. More young are born than food and space can support. So some survive and reproduce, and others do not, and it is not only a matter of luck.",
        order(
          "Natural selection, step by step",
          "Put the steps in order.",
          [
            "Individuals in a population have different inherited traits.",
            "Resources are limited, so they compete.",
            "Those with helpful traits survive and reproduce more.",
            "Their traits are more common in the next generation.",
          ],
          "Each step needs the one before it. If the differences were not inherited, step 4 could not follow.",
        ),
      ],
      "Variation, inheritance, competition, and unequal reproduction.",
    ),
    section(
      "fitness",
      "What fitness means",
      [
        "In biology, fitness has nothing to do with the gym. It is reproductive success: how many fertile offspring you leave. A weak animal with ten young is fitter than a strong one with none.",
        table(
          "Three colors of lizard (hypothetical data)",
          ["Color", "Survived the first year", "Length of life", "Young"],
          [
            ["Green", "40%", "3 years", "9"],
            ["Brown", "55%", "4 years", "5"],
            ["Gray", "50%", "6 years", "2"],
          ],
        ),
        "Brown lizards survive best, and gray ones live longest. Green ones are the fittest. Survival counts only because you have to be alive to reproduce.",
      ],
      "Count the offspring.",
    ),
    section(
      "change",
      "How to talk about it",
      [
        "Most of the points that students lose in this unit are lost to a few phrases. Evolution has no plan. A population cannot get a trait because it needs one.",
        sort(
          "Would this sentence earn a point?",
          "Decide whether each explanation is sound.",
          ["Sound", "Not sound"],
          [
            [
              "The mice turned dark so that hawks would not see them.",
              1,
              "This gives the mice a purpose.",
            ],
            [
              "Dark mice were seen less often, so more of them lived to reproduce.",
              0,
              "It names the variation and the difference in survival.",
            ],
            [
              "The giraffe’s neck grew as it stretched, and its young inherited this.",
              1,
              "Changes from use are not inherited.",
            ],
            [
              "Over many generations, the allele for dark fur became more common.",
              0,
              "This is about a population and its alleles.",
            ],
          ],
        ),
        "The direction can change, too. In a dry year, birds with large beaks do well. In a wet year, small beaks may be better. The environment sets the test, and it can write a new one.",
      ],
      "Say what varied, who reproduced, and what became more common.",
    ),
  ],
  terms: {
    "Natural selection":
      "The process in which individuals with helpful inherited traits leave more offspring.",
    Fitness: "Reproductive success, measured by the number of fertile offspring.",
    Adaptation: "An inherited trait that has become common because it raises fitness.",
    Evolution: "A change in the genetic makeup of a population over generations.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The three-sentence answer",
      body: "Explain how a population of beetles became green in a forest with many birds.",
      transferQuestion: "What do your three sentences say?",
      feedback:
        "“The beetles varied in color, and color was inherited. Birds found and ate more of the brown beetles than the green ones, so green beetles left more offspring. Over many generations, the alleles for green became more common.” Variation, difference in reproduction, change in alleles.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
