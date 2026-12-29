import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.8", {
  summary: "A whale’s call can cross an ocean. So can the sound of a ship’s engine.",
  minutes: 4,
  learningGoals: [
    "STB-2.J Describe human activities that result in noise pollution and its effects.",
  ],
  bigIdea:
    "Sound that is loud enough to cause stress or hearing loss is pollution, for people and for animals.",
  context:
    "This is a short topic with a reading skill: find a claim and judge the evidence for it.",
  sections: [
    section(
      "sources",
      "Sources and effects",
      [
        table(
          "Who makes it, and who is harmed",
          ["Sources in cities", "Effects on people", "Effects on wildlife"],
          [
            ["traffic, trains, and aircraft", "stress and poor sleep", "stress"],
            ["construction", "loss of hearing", "damaged hearing"],
            [
              "factories and homes",
              "trouble learning and working",
              "calls are hidden, and migration routes change",
            ],
          ],
        ),
        "Animals use sound to find mates, warn others, and hunt. When noise covers these sounds, it is called masking. Birds near busy roads sing higher or louder so that they can be heard. Bats and owls that hunt by sound catch less.",
        sort(
          "Which effect is it?",
          "Match each case.",
          ["Masking", "Change in migration", "Damaged hearing"],
          [
            [
              "A frog’s call cannot be heard over a highway.",
              0,
              "The noise covers the call, so females do not find him.",
            ],
            [
              "Whales swim around an area where ships drill for oil.",
              1,
              "They change their route to stay away from the noise.",
            ],
            [
              "A dolphin near an underwater blast can no longer find fish by sound.",
              2,
              "The blast injured its ears.",
            ],
            [
              "An owl misses a mouse because trucks are passing.",
              0,
              "It hunts by listening, and the sound of the mouse is hidden.",
            ],
          ],
        ),
      ],
      "Stress, lost hearing, hidden calls, new routes.",
    ),
    section(
      "decibels",
      "How loud is loud?",
      [
        "Sound is measured in decibels (dB). Like pH, the scale uses factors of 10. Each increase of 10 dB means 10 times the intensity. A 100 dB saw is not a little louder than a 60 dB office. It is 40 dB higher, so its intensity is 10 × 10 × 10 × 10 = 10,000 times as great.",
        "Walls beside highways, quieter engines, and rules about night flights all reduce noise.",
      ],
      "Ten decibels, ten times.",
    ),
  ],
  terms: {
    "Noise pollution": "Sound that is loud enough to cause stress or hearing loss.",
    "Decibel (dB)":
      "A unit for the loudness of sound. Each 10 dB is a factor of 10 in intensity.",
    Masking: "The hiding of one sound by another.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Judge the evidence",
      body: "An author claims that road noise harms songbirds. As evidence, she reports that there were 28 percent fewer birds within 100 meters of a speaker that played road noise in a quiet forest. (These figures are for practice.)",
      transferQuestion:
        "Why is this better evidence than a count of birds beside a real road?",
      feedback:
        "Beside a real road, there are also cars, lights, exhaust, and fewer trees, and any of these could keep birds away. The speaker adds only the noise, so noise is the likely cause of the difference.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
