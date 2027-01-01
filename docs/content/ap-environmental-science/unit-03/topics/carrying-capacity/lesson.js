import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "How carrying capacity limits a population, and what occurs when the population exceeds it.",
  minutes: 8,
  learningGoals: [
    "ERT-3.D Describe carrying capacity.",
    "ERT-3.E Describe the impact of carrying capacity on ecosystems.",
  ],
  bigIdea:
    "A place has only so much food, water, and space. A population can go past that limit for a while, but not for long.",
  context:
    "K-selected species are named for K, the carrying capacity. This topic explains what K is.",
  sections: [
    section(
      "the-limit",
      "K is a limit set by resources.",
      [
        "Carrying capacity, or K, is the largest population that an environment can support over a long time. It is set by the resource that runs out first, such as food, water, shelter, or space.",
        "K is not the size of the population. The population may be above or below it. K can also change: a drought lowers it, and a wet year may raise it.",
        graph(
          "Change the carrying capacity",
          "An S-shaped curve that rises slowly, then quickly, and then levels off at a dashed horizontal line that marks the carrying capacity. A slider raises or lowers the line.",
          [0, 20],
          [0, 1100],
          {
            axisLabels: { x: "years", y: "deer" },
            ticks: { x: 5, y: 200 },
            sliders: [
              {
                name: "K",
                label: "Carrying capacity",
                min: 300,
                max: 1000,
                step: 100,
                value: 800,
              },
            ],
            functions: [{ expr: "K/(1 + (K/20 - 1)*exp(-0.7*x))" }],
            asymptotes: [{ y: "K" }],
          },
        ),
      ],
      "K depends on the environment. It is the number that the resources can support.",
    ),
    section(
      "overshoot",
      "Overshoot, and then dieback.",
      [
        "When a population goes above K, it is in overshoot. This often happens when it grows quickly, because births go on for a while after food becomes short. Then many individuals starve or get sick, and numbers fall sharply. This fall is a dieback.",
        order(
          "Reindeer on a small island",
          "Put the events in order.",
          [
            "A few reindeer are brought to an island with thick lichen and no predators",
            "Food is plentiful, and the herd grows quickly",
            "The herd grows past the carrying capacity",
            "The reindeer eat the lichen faster than it can grow back",
            "Most of the herd starves in a hard winter",
          ],
          "This happened on St. Matthew Island in Alaska. A herd of 29 in 1944 grew to about 6,000 by 1963, and only 42 were alive in 1966.",
        ),
        [
          "Overshoot can lower K",
          "When animals eat plants down to the roots, less food grows the next year. So the carrying capacity after a dieback may be lower than it was before.",
        ],
        sort(
          "What does it do to the carrying capacity?",
          "Decide how each change affects K for deer in a forest.",
          ["Raises K", "Lowers K", "Does not change K"],
          [
            ["A fire kills most of the plants that deer eat.", 1, "There is less food."],
            ["A mild, wet spring makes more plants grow.", 0, "There is more food."],
            [
              "Hunters remove 50 deer.",
              2,
              "The population is smaller, but the resources are the same.",
            ],
            ["Half of the forest is paved.", 1, "There is less habitat."],
          ],
        ),
      ],
      "Overshoot means above K. Dieback is the crash that follows.",
    ),
  ],
  terms: {
    "Carrying capacity":
      "The largest population that an environment can support over a long time.",
    Overshoot: "The state of a population that is above its carrying capacity.",
    Dieback: "A sharp fall in a population after overshoot.",
    "Limiting resource": "The resource that runs out first and limits a population.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Tell the whole story of a crash",
      body: "To explain a dieback, connect three steps: the population went above K, a named resource was used up, and deaths rose or births fell. Leaving out the resource can cost the point.",
      transferQuestion:
        "Fish in a pond increase from 100 to 900, and then fall to 200. What probably happened?",
      feedback:
        "The population overshot its carrying capacity. The fish used up food or oxygen, and many died.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
