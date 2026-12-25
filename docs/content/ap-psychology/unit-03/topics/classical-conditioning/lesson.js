import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.7", {
  summary: "How one event comes to signal another, and why a song can make you hungry.",
  minutes: 12,
  learningGoals: [
    "3.7.A Explain how classical conditioning applies to behavior and mental processes.",
  ],
  bigIdea:
    "When two things keep happening together, the first one becomes a signal for the second. The body starts to respond to the signal.",
  context:
    "The behavioral perspective grew out of this work. It studies behavior that can be observed, and leaves out thoughts and feelings that cannot.",
  sections: [
    section(
      "the-four-parts",
      "Four parts, and one question about each.",
      [
        "Ivan Pavlov noticed that dogs in his laboratory drooled before their food arrived. The sound of footsteps was enough. The dogs had learned that footsteps meant food.",
        table(
          "The parts of classical conditioning",
          ["Part", "Meaning", "Pavlov’s dogs"],
          [
            [
              "Unconditioned stimulus (UCS)",
              "Causes a response with no learning",
              "Food",
            ],
            [
              "Unconditioned response (UCR)",
              "The natural response to the UCS",
              "Drooling at food",
            ],
            [
              "Conditioned stimulus (CS)",
              "A signal that meant nothing before it was paired with the UCS",
              "The sound of a tone",
            ],
            [
              "Conditioned response (CR)",
              "The learned response to the CS",
              "Drooling at the tone",
            ],
          ],
        ),
        order(
          "How a tone comes to cause drooling",
          "Put the steps in order.",
          [
            "Food makes the dog drool, and a tone does not",
            "A tone sounds just before the food, again and again",
            "The dog begins to drool when it hears the tone",
            "The tone alone makes the dog drool",
          ],
          "The tone works best as a signal when it comes before the food.",
        ),
        [
          "A quick method",
          "Conditioned means learned. First find the response that needed no learning. What caused it is the UCS. Then find the signal that was paired with it. This is the CS.",
        ],
        sort(
          "Label the parts",
          "Tia got sick with the flu a few hours after she ate shrimp tacos. Now the smell of shrimp makes her feel sick. What is each part?",
          ["UCS", "UCR", "CS", "CR"],
          [
            ["The flu", 0, "It causes sickness with no learning."],
            ["Feeling sick from the flu", 1, "It is the natural response to the flu."],
            [
              "The smell of shrimp",
              2,
              "It meant nothing until it was paired with being sick.",
            ],
            ["Feeling sick at the smell of shrimp", 3, "This response was learned."],
          ],
        ),
      ],
      "Unconditioned means not learned. Conditioned means learned.",
    ),
    section(
      "over-time",
      "Learning, fading, and coming back.",
      [
        "Acquisition is the first stage, when the signal and the UCS are paired and the response grows. If the signal then appears again and again without the UCS, the response fades. This is extinction.",
        {
          type: "graph",
          caption:
            "Strength of a conditioned response over time (invented data for practice)",
          alt: "Three curves. During acquisition the response rises from 0 to about 90. During extinction it falls to about 5. After a rest it returns at about 45 and falls again.",
          window: { x: [0, 30], y: [0, 100] },
          axisLabels: { x: "trials", y: "strength" },
          ticks: { x: 5, y: 20 },
          curves: [
            {
              through: [
                [0, 0],
                [2, 40],
                [4, 68],
                [7, 85],
                [10, 90],
              ],
              label: "acquisition",
              labelAt: 3,
              labelPosition: "se",
            },
            {
              through: [
                [10, 90],
                [12, 55],
                [14, 30],
                [17, 12],
                [20, 5],
              ],
              color: 3,
              label: "extinction",
              labelAt: 13,
              labelPosition: "ne",
            },
            {
              through: [
                [24, 45],
                [26, 22],
                [28, 9],
                [30, 3],
              ],
              color: 2,
              label: "recovery",
              labelAt: 24,
              labelPosition: "n",
            },
          ],
          points: [{ at: [24, 45] }],
        },
        "After a rest, the signal may bring back a weaker response. This spontaneous recovery shows that extinction does not erase what was learned.",
      ],
      "Pair them: acquisition. Stop pairing them: extinction. Wait: spontaneous recovery.",
    ),
    section(
      "similar-signals",
      "Similar signals, and signals for signals.",
      [
        "Generalization is responding to things that are like the CS. A child who was scratched by one cat may be afraid of all cats. Discrimination is learning to respond only to the CS. The child learns that the neighbor’s cat is safe.",
        "In higher-order conditioning, a CS that already works is used in place of the UCS. If a tone makes a dog drool, and a light then comes before the tone, the light can come to cause drooling too, without ever being paired with food.",
      ],
      "Generalization spreads a response. Discrimination narrows it.",
    ),
    section(
      "emotion-and-biology",
      "Emotions, tastes, and getting used to things.",
      [
        "Emotions can be conditioned. A sound that comes just before pain can become frightening. Some therapies use the same process to undo a fear. In counterconditioning, the thing that is feared is paired with something pleasant or relaxing.",
        "Taste aversion is unusual. One bad experience is enough, and the sickness can come hours after the food. This is one-trial conditioning. It also shows biological preparedness: animals are ready by nature to learn some links, such as taste with sickness, more easily than others.",
        "Habituation is a weaker response to something that is repeated, such as the noise of a fan. No second stimulus is involved, so it is not classical conditioning.",
        [
          "Extinction or habituation?",
          "In extinction, a learned response fades because the UCS no longer comes. In habituation, a response that was never learned fades because the stimulus is repeated.",
        ],
      ],
      "Taste aversions take one trial. Habituation takes only one stimulus.",
    ),
  ],
  terms: {
    "Classical conditioning":
      "Learning in which one stimulus comes to signal another and causes a response.",
    "Unconditioned stimulus": "Something that causes a response with no learning.",
    "Unconditioned response": "The natural response to an unconditioned stimulus.",
    "Conditioned stimulus":
      "A signal that causes a response after it is paired with an unconditioned stimulus.",
    "Conditioned response": "The learned response to a conditioned stimulus.",
    Acquisition: "The stage in which the conditioned response is learned.",
    Extinction:
      "The fading of a conditioned response when the signal comes without the unconditioned stimulus.",
    "Spontaneous recovery": "The return of a weaker conditioned response after a rest.",
    Generalization: "Responding to things that are similar to the conditioned stimulus.",
    Discrimination: "Responding to the conditioned stimulus and not to similar things.",
    "Higher-order conditioning": "Using a conditioned stimulus to condition a new one.",
    "Taste aversion": "A learned dislike of a taste that was followed by sickness.",
    "Biological preparedness":
      "Being ready by nature to learn some links more easily than others.",
    Habituation: "A weaker response to something that is repeated.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Start with the response that needs no learning",
      body: "Scenario questions hide the four parts in a story. Find the natural response first. Then name what caused it, and only then look for the signal.",
      transferQuestion:
        "A phone buzzes just before a puff of air hits a person’s eye. Soon the person blinks at the buzz. What are the UCS and the CS?",
      feedback:
        "The puff of air is the UCS, because it causes a blink with no learning. The buzz is the CS.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
