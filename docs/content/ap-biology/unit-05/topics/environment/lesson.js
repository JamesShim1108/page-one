import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "Same genes, different results. Your DNA is less like a blueprint and more like a set of instructions that begins, “If it is cold...”",
  minutes: 7,
  learningGoals: [
    "5.5.A Explain how the same genotype can result in multiple phenotypes under different environmental conditions.",
  ],
  bigIdea:
    "Genes set out what is possible. The environment affects which of the possibilities you get.",
  context:
    "So far, a genotype has led straight to a phenotype. This short lesson adds the arrow that was missing.",
  sections: [
    section(
      "same",
      "One genotype, many phenotypes",
      [
        "Identical twins begin with the same DNA. By the age of fifty, they do not weigh the same, and their skin may not have the same number of wrinkles. The ability of one genotype to give different phenotypes is called phenotypic plasticity.",
        "It works through gene expression. Light, food, temperature, and even the presence of other organisms can turn genes up or down, or change how well their proteins work.",
        [
          "This is not evolution",
          "A hare that turns white in winter has the same alleles that it had in summer. Evolution is a change in the alleles of a population over generations.",
        ],
      ],
      "The DNA stays the same. Its expression changes.",
    ),
    section(
      "cases",
      "Four cases worth knowing",
      [
        image(
          "fur-temperature",
          "A number line of temperature from 25 to 38 degrees Celsius. Below 33 degrees, the enzyme works and the fur is black, as in the ears, nose, and feet. Above 33 degrees, no pigment is made and the fur is white, as on the back and belly.",
          "An enzyme that works only when it is cool, in a Himalayan rabbit. Original drawing by Page One.",
          [
            "Why is the rabbit black at the ears and white on its back?",
            "Every cell has the same allele. The ears lose heat and stay below about 33 °C, so the enzyme works there. The back is too warm.",
          ],
        ),
        table(
          "Same genes, different results",
          ["Organism", "What varies", "What it changes"],
          [
            ["Hydrangea", "the pH of the soil", "the color of the flowers"],
            [
              "Many turtles",
              "the temperature of the nest",
              "whether an egg becomes male or female",
            ],
            ["Humans", "sunlight", "how much pigment the skin makes"],
            ["Arctic fox and snowshoe hare", "the season", "the color of the coat"],
          ],
        ),
        sort(
          "Genes or conditions?",
          "What explains the difference in each case?",
          ["Different alleles", "Different conditions"],
          [
            [
              "Two cuttings from one plant grow to different heights in sun and in shade.",
              1,
              "Cuttings share the same genotype.",
            ],
            [
              "Two pea plants in one pot have purple and white flowers.",
              0,
              "The conditions are the same, so look to the genes.",
            ],
            [
              "A person’s arm is darker than the skin under their watch.",
              1,
              "The cells are from one person.",
            ],
            [
              "A child of two brown-eyed parents has blue eyes.",
              0,
              "A recessive allele has come from each parent.",
            ],
          ],
        ),
      ],
      "Name the condition, and then name what it does to a gene or a protein.",
    ),
    section(
      "test",
      "How would you show it?",
      [
        "Keep the genes the same, and change the conditions. In a famous series of experiments in California, researchers cut single yarrow plants into pieces and grew the pieces at different heights in the mountains. The same plant grew tall in one place and short in another.",
        order(
          "Plan the experiment",
          "Put the steps in order.",
          [
            "Take many cuttings from one plant.",
            "Divide them at random into groups.",
            "Give each group one condition, and keep everything else the same.",
            "Measure the trait in every plant.",
            "Compare the means, with error bars.",
          ],
          "Because the genotype is the same in every group, a difference between the means must come from the conditions.",
        ),
      ],
      "Hold the genes still, and move the world.",
    ),
  ],
  terms: {
    "Phenotypic plasticity":
      "The ability of one genotype to produce different phenotypes in different conditions.",
    "Gene expression":
      "The process by which the information in a gene is used to make a product.",
  },
  connections: [
    {
      type: "Real world",
      title: "Warmer sand",
      body: "On some beaches, nearly all of the sea turtles that hatch are now female. The eggs develop as females when the sand is warm.",
      transferQuestion:
        "Has the genetic makeup of the turtles changed? Why might scientists still worry?",
      feedback:
        "It has not. The same kinds of eggs are developing in warmer sand. They worry because a population needs males as well, and there may be too few of them to fertilize the eggs in the years to come.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
