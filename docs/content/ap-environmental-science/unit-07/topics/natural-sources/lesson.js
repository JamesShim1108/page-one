import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.4", {
  summary: "Volcanoes, forests, and your own lungs all add carbon dioxide to the air.",
  minutes: 4,
  learningGoals: ["STB-2.D Describe natural sources of CO₂ and particulates."],
  bigIdea:
    "Nature releases carbon dioxide and particles too. Scientists measure these sources so that they can tell what people have added.",
  context:
    "This is a short topic. Learn three natural sources of each, and be ready for a question about how to collect data.",
  sections: [
    section(
      "sources",
      "Natural sources",
      [
        table(
          "Not from people",
          ["Carbon dioxide", "Particulates"],
          [
            ["respiration by living things", "dust from deserts"],
            ["decomposition of dead matter", "ash from volcanoes"],
            ["eruptions of volcanoes", "smoke from wildfires started by lightning"],
            ["release from warm ocean water", "pollen, and salt from sea spray"],
          ],
        ),
        sort(
          "Natural or from people?",
          "Sort each source.",
          ["Natural", "From people"],
          [
            ["Ash from a volcano", 0, "An eruption is a natural event."],
            ["Soot from a diesel bus", 1, "The bus burns fossil fuel."],
            [
              "Carbon dioxide from decaying leaves",
              0,
              "Decomposers release it as they respire.",
            ],
            ["Dust from the Sahara", 0, "Wind lifts it from dry ground."],
            [
              "Carbon dioxide from a cement plant",
              1,
              "Cement is made by people from heated limestone.",
            ],
          ],
        ),
      ],
      "Lungs, rot, and volcanoes. Dust, ash, and pollen.",
    ),
    section(
      "balance",
      "If nature does it too, why worry?",
      [
        "Natural processes release a great deal of carbon dioxide, but others, such as photosynthesis, take about as much back. The balance held for thousands of years. Burning fossil fuels adds carbon with nothing to take up all of it, so the amount in the air rises.",
        "Particles come in different sizes. Coarse ones, up to 10 micrometers wide (PM₁₀), are mostly caught in the nose and throat. Fine ones, 2.5 micrometers or less (PM₂.₅), go deep into the lungs and can enter the blood, so they are more dangerous.",
      ],
      "Nature is balanced. The extra is ours.",
    ),
    section(
      "measure",
      "Design a measurement",
      [
        "To study particles, a class spreads petroleum jelly on microscope slides, leaves them at several places for 24 hours, and counts the specks under a microscope. To be fair, each slide needs the same area, the same time, and the same height above the ground.",
        [
          "What is the variable?",
          "If the class compares a road, a park, and a roof, the location is the independent variable, and the number of particles is the dependent variable.",
        ],
      ],
      "Same slide, same time, different place.",
    ),
  ],
  terms: {
    Respiration:
      "The process by which living things release energy from food and give off carbon dioxide.",
    "Fine particles (PM₂.₅)":
      "Particles that are 2.5 micrometers wide or less, which can reach deep into the lungs.",
    "Coarse particles (PM₁₀)":
      "Particles up to 10 micrometers wide, which are mostly caught in the nose and throat.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Improve the method",
      body: "A student leaves one slide beside a road on Monday and one in a park on Saturday. The road slide has more particles, and the student concludes that roads are dirtier.",
      transferQuestion: "Name two problems with this method, and fix them.",
      feedback:
        "The slides were out on different days, so weather or traffic could explain the difference. Put both out on the same day. There was only one slide at each place, so chance could explain it too. Use several slides at each place and find the mean.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
