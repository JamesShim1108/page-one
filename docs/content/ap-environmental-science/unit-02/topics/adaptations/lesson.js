import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How populations change over generations, and what happens when the environment changes too fast.",
  minutes: 9,
  learningGoals: ["ERT-2.H Describe how organisms adapt to their environment."],
  bigIdea:
    "Individuals do not evolve. Populations do, when some individuals leave more offspring than others because of traits that they inherited.",
  context:
    "Tolerance sets the limits of a species today. Over many generations, natural selection can move those limits.",
  sections: [
    section(
      "natural-selection",
      "Populations adapt over generations.",
      [
        "An adaptation is an inherited trait that helps an organism survive and reproduce in its environment. It may be a body part, a chemical process, or a behavior.",
        order(
          "How a population adapts",
          "Put the steps in order. Insects in a field are sprayed with the same insecticide each year.",
          [
            "The insects vary, and a few carry a gene for resistance",
            "The field is sprayed",
            "Most insects without the gene die",
            "The survivors reproduce and pass on the gene",
            "After several generations, most of the insects are resistant",
          ],
          "The variation comes first. The insecticide does not create the gene. It changes which insects survive.",
        ),
        graph(
          "Share of insects that are resistant (invented data for practice)",
          "An S-shaped curve. The share is near 2% at first, rises steeply between generations 5 and 12, and levels off near 98%.",
          [0, 20],
          [0, 100],
          {
            axisLabels: { x: "generation", y: "%" },
            ticks: { x: 4, y: 20 },
            functions: [{ expr: "100/(1 + 49*exp(-0.5x))" }],
          },
        ),
        [
          "Watch your verbs",
          "Avoid “The insects developed resistance to survive.” Write “Resistant insects survived and reproduced more, so resistance became more common.”",
        ],
      ],
      "Variation, selection, reproduction, and time.",
    ),
    section(
      "when-change-is-fast",
      "When the environment changes, there are three outcomes.",
      [
        "An environmental change can be sudden, such as a flood, or gradual, such as a slowly warming sea. Either one can threaten survival. Individuals may change their behavior, move, or die.",
        "Whether a population can adapt depends on its genetic diversity, on how quickly it reproduces, and on how fast the change comes. Insects with many generations a year can adapt within a few years. Elephants, which have a calf only every few years, cannot.",
        sort(
          "What kind of response is it?",
          "Decide what each example shows.",
          ["Change in behavior", "Migration", "Adaptation over generations"],
          [
            [
              "Lizards spend more of the day in the shade during a hot summer.",
              0,
              "Individuals change what they do.",
            ],
            [
              "Fish move toward the poles as the ocean warms.",
              1,
              "They move to conditions that suit them.",
            ],
            [
              "Over many years, plants near old mines become mostly metal-tolerant.",
              2,
              "The makeup of the population changed over generations.",
            ],
            [
              "Raccoons in a city begin to feed at night when fewer people are about.",
              0,
              "Individuals change when they are active.",
            ],
          ],
        ),
      ],
      "Change behavior, move, or die. Adaptation takes generations.",
    ),
  ],
  terms: {
    Adaptation:
      "An inherited trait that helps an organism survive and reproduce in its environment.",
    "Natural selection":
      "The process in which individuals with helpful inherited traits leave more offspring, so the traits become more common.",
    "Selective pressure":
      "A condition, such as a predator or a drought, that affects which individuals survive and reproduce.",
    Heritable: "Able to be passed from parents to offspring through genes.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Acclimatization is not adaptation",
      body: "A person who moves to the mountains makes more red blood cells within weeks. This is acclimatization in one individual, and it is not inherited. Adaptation is a genetic change in a population over generations.",
      transferQuestion:
        "Why is a species with little genetic diversity less likely to adapt to a new disease?",
      feedback:
        "Selection needs variation. If no individual carries a gene for resistance, there is nothing to become more common.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
