import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.11", {
  summary:
    "How chains connect into webs, and how a change to one species spreads to the others.",
  minutes: 9,
  learningGoals: [
    "ENG-1.D Describe food chains and food webs, and their constituent members by trophic level.",
  ],
  bigIdea:
    "Pull on one strand of a web and the whole web moves. To predict what happens, go one link at a time.",
  context:
    "This topic ends the unit by bringing together interactions, trophic levels, and energy. It is also one of the topics that students miss most.",
  sections: [
    section(
      "chains-and-webs",
      "Chains are simple, and webs are real.",
      [
        "A food chain shows one path of energy: grass → cricket → frog → snake. A food web shows many chains linked together, because most animals eat more than one thing.",
        [
          "Which way does the arrow point?",
          "The arrow points in the direction that energy flows, from the one that is eaten to the one that eats. Read it as “is eaten by.”",
        ],
        "Detritivores, such as earthworms, eat dead matter. Decomposers, such as fungi and bacteria, break it down chemically. Both return nutrients to the soil, and both belong in a complete web.",
        "A web with many links is usually more stable. If one food becomes scarce, animals can switch to another.",
      ],
      "Arrows show the flow of energy, from food to feeder.",
    ),
    section(
      "ripple-effects",
      "One change moves through the web.",
      [
        "Off the Pacific coast, sea otters eat sea urchins, and urchins eat kelp. When hunters nearly wiped out the otters, urchins multiplied and ate whole kelp forests. The fish that lived in the kelp lost their homes.",
        image(
          "sea-otters",
          "Several sea otters float on their backs close together in blue water, with their paws in the air.",
          "A raft of sea otters. One animal can eat many urchins in a day.",
          [
            "If otters return to an area, what should happen to the number of urchins? And to the kelp?",
            "Urchins should decrease, because more of them are eaten. Kelp should increase, because fewer urchins are grazing on it.",
          ],
        ),
        "An effect that passes down from a predator through several levels is called a trophic cascade. Notice the pattern: up, down, up. Each level changes in the opposite direction from the one that eats it.",
        order(
          "What happens when otters disappear",
          "Put the chain of effects in order.",
          [
            "The number of otters falls",
            "Fewer urchins are eaten, so their number rises",
            "More kelp is eaten, so the kelp forest shrinks",
            "Fish that shelter in kelp decline",
          ],
          "State the direction of change and the reason at every step.",
        ),
      ],
      "Work link by link: who eats it, and what does it eat?",
    ),
    section(
      "feedback-loops",
      "Feedback loops push back or push further.",
      [
        "In a negative feedback loop, a change leads to effects that reduce it. More rabbits means more food for foxes. More foxes means fewer rabbits. The system is pulled back toward balance.",
        "In a positive feedback loop, a change leads to effects that increase it. Suppose plants die, and the bare soil washes away. Then fewer plants can grow, and even more soil is lost.",
        table(
          "Two kinds of feedback",
          ["Type", "Effect on the first change", "Result"],
          [
            ["Negative", "Reduces it", "Tends to stabilize the system"],
            [
              "Positive",
              "Increases it",
              "Tends to push the system further from where it began",
            ],
          ],
        ),
        sort(
          "Positive or negative feedback?",
          "Ask whether the change is reduced or increased.",
          ["Negative feedback", "Positive feedback"],
          [
            [
              "More hares support more lynx, and more lynx eat more hares.",
              0,
              "The rise in hares leads to its own reduction.",
            ],
            [
              "Loss of trees dries the soil, and dry soil kills more trees.",
              1,
              "The loss leads to more loss.",
            ],
            [
              "When deer are crowded, food runs short and fewer fawns survive.",
              0,
              "Growth in the population slows its own growth.",
            ],
            [
              "Melting ice exposes dark water, which absorbs heat and melts more ice.",
              1,
              "Melting leads to more melting.",
            ],
          ],
        ),
        [
          "Positive does not mean good",
          "The words describe the direction of the feedback. Positive feedback often makes environmental problems worse.",
        ],
      ],
      "Negative feedback reduces a change. Positive feedback increases it.",
    ),
  ],
  terms: {
    "Food chain": "A single path of energy from one organism to the next.",
    "Food web": "A diagram of many linked food chains.",
    Detritivore: "An animal that eats dead matter, such as an earthworm.",
    "Trophic cascade":
      "A chain of effects that passes through several trophic levels after a change at one of them.",
    "Negative feedback loop":
      "A process in which a change leads to effects that reduce the change.",
    "Positive feedback loop":
      "A process in which a change leads to effects that increase the change.",
  },
  connections: [
    {
      type: "Unit wrap-up",
      title: "Everything is connected",
      body: "You can now follow matter, energy, and populations through an ecosystem. Unit 2 asks what happens when the variety of species goes up or down.",
      transferQuestion:
        "In the chain algae → snails → crayfish → raccoons, what would you expect to happen to algae if raccoons increased?",
      feedback:
        "More raccoons eat more crayfish, so crayfish fall. Fewer crayfish means more snails, and more snails eat more algae, so algae would decrease.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
