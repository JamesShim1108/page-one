import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.1", {
  summary:
    "Bees dance, squirrels scream, and acacia trees call for help. Ask of each one: who gains, and how?",
  minutes: 8,
  learningGoals: [
    "8.1.A Explain how the behavioral and physiological response of an organism is related to changes in internal or external environment.",
    "8.1.B Explain how the behavioral responses of organisms affect their overall fitness and may contribute to the success of a population.",
  ],
  bigIdea:
    "A behavior that is inherited is a trait like any other. It lasts if it helps those who have it to leave offspring.",
  context:
    "The last unit of the course uses all of the others. It starts with single animals and plants and ends with the planet.",
  sections: [
    section(
      "respond",
      "Reacting to the world",
      [
        "Living things respond to what is around them. A plant grows toward light. A woodlouse moves until it finds somewhere damp. A bird flies south when the days become short. You sweat. You do not have to know how each response works. You do have to say how it helps.",
        table(
          "20 woodlice, 15 minutes (made up for practice)",
          ["Side of the box", "Observed", "Expected if moisture does not matter"],
          [
            ["Damp", "18", "10"],
            ["Dry", "2", "10"],
          ],
        ),
        "Chi-square is (18 − 10)² ÷ 10 + (2 − 10)² ÷ 10 = 12.8. The critical value for 1 degree of freedom is 3.84, so you can reject the idea that moisture does not matter. Woodlice breathe with gills and dry out easily. Choosing damp places keeps them alive.",
        [
          "A good cue is a reliable one",
          "Many birds use the length of the day and not the temperature. A warm week in the fall can be misleading. The length of the day is the same every year.",
        ],
      ],
      "Name the cue, the response, and the benefit.",
    ),
    section(
      "signals",
      "Sending messages",
      [
        "Organisms signal with sights, sounds, touch, chemicals, and even electricity. A signal changes what someone else does.",
        sort(
          "What is the signal for?",
          "Choose the main purpose of each signal.",
          ["Find or keep a mate", "Defend a territory", "Warn or protect", "Find food"],
          [
            ["A male bird of paradise dances for a female.", 0, "This is courtship."],
            [
              "A bee’s dance tells others where the flowers are.",
              3,
              "The hive gets more food.",
            ],
            [
              "A wolf marks the edge of its range with scent.",
              1,
              "It tells other packs to keep out.",
            ],
            ["A poisonous frog is bright blue.", 2, "Predators learn to leave it alone."],
            [
              "A chewed plant gives off a scent that brings wasps.",
              2,
              "The wasps attack the caterpillars.",
            ],
          ],
        ),
      ],
      "Ask what the receiver does differently.",
    ),
    section(
      "together",
      "Living in groups",
      [
        "A fish in a school is less likely to be the one that gets caught. A wolf in a pack can help to bring down an animal that it could not kill alone. Cooperation usually lasts because each member gains.",
        "But some animals seem to give more than they get. A ground squirrel that calls out when it sees a hawk is more likely to be caught. The ones that hear are often its relatives, who carry many of the same alleles. An allele for calling can spread if it saves enough of them.",
        [
          "Not “for the good of the species”",
          "Selection does not work for the species. Say how the behavior helps the individual, or relatives who share its alleles.",
        ],
      ],
      "Cooperation has to pay, in offspring or in relatives.",
    ),
  ],
  terms: {
    Behavior: "What an organism does in response to a cue from inside or outside.",
    Signal:
      "A sight, sound, scent, touch, or electrical message that changes the behavior of another organism.",
    "Innate behavior": "Behavior that is inherited and does not have to be learned.",
    "Kin selection":
      "Selection for behavior that helps relatives who share the same alleles.",
    Taxis: "Movement toward or away from a cue.",
    Kinesis: "A change in the rate of random movement in response to a cue.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Finish the sentence",
      body: "A student writes, “The bird sings to attract a mate.”",
      transferQuestion:
        "What is missing if the question asks how the behavior affects fitness?",
      feedback:
        "The link to offspring. “Males that sing more attract more females and so leave more offspring. If singing is inherited, it will become more common.” Fitness always comes back to reproduction.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
