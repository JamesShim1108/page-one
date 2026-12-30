import { lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("8.12", {
  summary: "How to define and use LD50 to compare the toxicity of substances.",
  minutes: 4,
  learningGoals: ["EIN-3.A Define lethal dose 50% (LD₅₀)."],
  bigIdea:
    "The LD₅₀ is the dose that kills half of a test population. The smaller the number, the stronger the poison.",
  context: "This is a short topic with one trap and one calculation.",
  sections: [
    section(
      "meaning",
      "What the number means",
      [
        "To compare poisons, scientists find the dose that kills 50 percent of a group of test animals, such as rats. They give it in milligrams of the substance for each kilogram of body weight (mg/kg), because a large animal can stand a larger dose.",
        [
          "Low number, strong poison",
          "An LD₅₀ of 2 mg/kg means that a tiny amount kills. An LD₅₀ of 3,000 mg/kg means that it takes a great deal. Many students read this backward.",
        ],
        sort(
          "More toxic or less toxic than caffeine?",
          "The LD₅₀ of caffeine in rats is about 190 mg/kg. (All of the values are rounded.)",
          ["More toxic", "Less toxic"],
          [
            [
              "Table salt, about 3,000 mg/kg",
              1,
              "It takes far more salt to do the same harm.",
            ],
            ["Nicotine, about 50 mg/kg", 0, "A smaller dose is enough."],
            [
              "Table sugar, about 29,700 mg/kg",
              1,
              "It has one of the highest values of any common food.",
            ],
            [
              "Botulinum toxin, about 0.000001 mg/kg",
              0,
              "It is the most toxic substance that is known.",
            ],
          ],
        ),
      ],
      "Smaller LD₅₀, stronger poison.",
    ),
    section(
      "math",
      "The calculation",
      [
        "Multiply the LD₅₀ by the body mass. Suppose that a pesticide has an LD₅₀ of 25 mg/kg. For a dog of 12 kg, the dose is 25 mg/kg × 12 kg = 300 mg. The kilograms cancel.",
        "The value holds only for the species that was tested. A dose that kills half of the rats may not do the same to people, so safety limits for people are set far below it.",
      ],
      "Dose = LD₅₀ × body mass.",
    ),
  ],
  terms: {
    "LD₅₀": "The dose of a substance that kills 50 percent of a test population.",
    Dose: "The amount of a substance that is taken in.",
    Toxicity: "How poisonous a substance is.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "From tests to safety",
      body: "The LD₅₀ of a chemical in rats is 400 mg/kg. A safety office divides by 1,000 to set a limit for people.",
      transferQuestion:
        "What is the limit for a child of 20 kg? Why divide by such a large number?",
      feedback:
        "400 ÷ 1,000 = 0.4 mg/kg. For 20 kg: 0.4 × 20 = 8 mg. People may be more sensitive than rats, and children more than adults, so the limit has a wide margin of safety. Also, half of the group dying is far from “safe.”",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "princeton-9"],
});
