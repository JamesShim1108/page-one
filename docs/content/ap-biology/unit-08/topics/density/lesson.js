import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.4", {
  summary:
    "How density-dependent and density-independent factors limit population growth, and how to use the logistic model.",
  minutes: 9,
  learningGoals: [
    "8.4.A Explain how the density of a population affects and is determined by resource availability in the environment.",
  ],
  bigIdea:
    "As a population nears its carrying capacity, there is less room for each new individual, and growth slows to zero.",
  context:
    "The last lesson ended with a population that was doubling and doubling. You know that this cannot last.",
  sections: [
    section(
      "limits",
      "Carrying capacity",
      [
        "Every place can support only so many. The number that it can support over time is the carrying capacity, K. It is set by food, water, space, and whatever else is in short supply. If conditions change, K changes.",
        "A population can go past K for a while. In 1944, 29 reindeer were brought to an island in the Bering Sea. It had thick lichen and no predators. By 1963, there were about 6,000. They had eaten the lichen, which grows very slowly. After one hard winter, 42 were left.",
      ],
      "K belongs to the place and not to the species.",
    ),
    section(
      "logistic",
      "The S-curve",
      [
        image(
          "growth-curves",
          "Two graphs of size against time. The first, no limits, exponential, is a J-shaped curve labeled dN/dt = rmax N. The second, limits, logistic, is an S-shaped curve that levels off at a dashed line labeled K. A point halfway up is labeled fastest at half of K.",
          "Two kinds of growth. Original drawing by Page One.",
          [
            "Where do the two curves look alike?",
            "At the start. When N is small, there is so much room left that the limit hardly matters.",
          ],
        ),
        "The logistic equation is dN/dt = rmax N (K − N) ÷ K. The new part is the share of room that is left. Suppose that rmax = 0.5 and K = 1,000.",
        table(
          "What the new part does",
          ["N", "(K − N) ÷ K", "dN/dt"],
          [
            ["50", "0.95", "0.5 × 50 × 0.95 = 24"],
            ["500", "0.50", "0.5 × 500 × 0.50 = 125"],
            ["950", "0.05", "0.5 × 950 × 0.05 = 24"],
            ["1,000", "0", "0"],
          ],
        ),
        "Growth is fastest at half of K. Below that, there are too few to reproduce. Above it, there is too little room.",
      ],
      "Fastest at K/2, and zero at K.",
    ),
    section(
      "factors",
      "What does the limiting?",
      [
        "Some limits become stronger as a population becomes more crowded. These are density-dependent: competition, disease, and predators that find it easier to hunt where there are many. Others strike without regard to how many there are. These are density-independent: a frost, a fire, a flood.",
        sort(
          "Does crowding matter?",
          "Sort the factors.",
          ["Density-dependent", "Density-independent"],
          [
            [
              "A flu that spreads through a crowded colony",
              0,
              "More contact means more infection.",
            ],
            ["A wildfire", 1, "It burns whatever is there."],
            [
              "Too few places to nest",
              0,
              "The more pairs there are, the more go without.",
            ],
            ["A sudden freeze", 1, "Cold does not count the insects first."],
            [
              "Lions that hunt where the zebras are thickest",
              0,
              "The risk rises with the number of zebras.",
            ],
          ],
        ),
        order(
          "Test whether crowding slows growth",
          "Put the steps in order.",
          [
            "Choose tanks of the same size, at the same temperature.",
            "Put 5, 20, or 50 tadpoles in each, with several tanks for each number.",
            "Give each tadpole the same amount of food.",
            "Measure the mass of the tadpoles after four weeks.",
            "Compare the means, with error bars.",
          ],
          "If you gave each tank the same food, you would be testing hunger as well as crowding.",
        ),
      ],
      "Ask whether it would be worse if there were twice as many.",
    ),
  ],
  terms: {
    "Carrying capacity (K)":
      "The number of individuals that an environment can support over time.",
    "Logistic growth":
      "Growth that slows as a population nears its carrying capacity, giving an S-shaped curve.",
    "Density-dependent factor":
      "A limit that has a greater effect when a population is more crowded.",
    "Density-independent factor": "A limit that has the same effect at any density.",
  },
  connections: [
    {
      type: "Real world",
      title: "How many fish can you take?",
      body: "A lake can hold 10,000 fish. The managers want to let people catch as many as possible, year after year.",
      transferQuestion: "At about what size should they keep the population? Why?",
      feedback:
        "At about 5,000, half of K, because the population grows fastest there. The fish that are caught are replaced most quickly. In real lakes, managers stay well above this size, since a bad year or a wrong estimate could cause a collapse.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
