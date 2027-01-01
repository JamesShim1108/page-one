import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.15", {
  summary:
    "How pathogens spread through the environment, and how climate change affects their range.",
  minutes: 7,
  learningGoals: [
    "EIN-3.D Explain human pathogens and their cycling through the environment.",
  ],
  bigIdea:
    "Pathogens reach people through water, air, animals, and insects. Warming, poverty, and poor sanitation give them new openings.",
  context:
    "The course description names nine diseases. Learn how each one spreads, because that tells you how to stop it.",
  sections: [
    section(
      "list",
      "Nine diseases, four paths",
      [
        table(
          "How each one spreads",
          ["Path", "Diseases"],
          [
            ["Mosquito bites", "malaria (a parasite), West Nile virus, Zika virus"],
            ["Dirty water", "cholera (bacteria)"],
            [
              "Air and fluids from a sick person",
              "tuberculosis (bacteria), SARS (virus)",
            ],
            [
              "Animals or their fleas",
              "plague (bacteria, often by flea bites), MERS (virus)",
            ],
          ],
        ),
        "The ninth, dysentery, was in the last topic and also spreads in dirty water. An animal that carries a pathogen from one host to another, as a mosquito does, is called a vector.",
        sort(
          "How would you stop it?",
          "Match each disease with the best step.",
          [
            "Nets and draining ponds",
            "Clean water and toilets",
            "Masks and care for the sick",
          ],
          [
            ["Malaria", 0, "Mosquitoes carry it, and they breed in still water."],
            ["Cholera", 1, "It spreads in water that is polluted by sewage."],
            ["Tuberculosis", 2, "People breathe it in when a sick person coughs."],
            ["West Nile virus", 0, "Mosquitoes carry it too."],
          ],
        ),
      ],
      "Know the path, and you know the fix.",
    ),
    section(
      "change",
      "Why diseases move",
      [
        order(
          "A warmer climate and malaria",
          "Put the steps in order.",
          [
            "Average temperatures rise.",
            "Places outside the tropics become warm enough for the mosquitoes.",
            "Mosquitoes that can carry malaria move into these places.",
            "They bite people who have never met the disease.",
            "Malaria appears where it was not known before.",
          ],
          "The course description describes this as tropical climate zones spreading north and south.",
        ),
        "Poverty matters too. Where there are no sewers and no clean wells, pathogens pass easily from person to person. But a place that looks clean can still have pathogens in it.",
        "Pathogens also adapt. Bacteria that survive a drug pass on their resistance, just as insects do with pesticides.",
      ],
      "Warmer places, crowded places, and places without clean water.",
    ),
  ],
  terms: {
    Pathogen: "An organism or virus that causes disease.",
    Vector:
      "An animal, such as a mosquito, that carries a pathogen from one host to another.",
    "Infectious disease": "A disease that is caused by a pathogen and can spread.",
    Cholera: "A bacterial disease that spreads in contaminated water.",
    Malaria: "A disease caused by a parasite that mosquitoes carry.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Fix the path",
      body: "After a flood, sewers overflow into the wells of a town, and hundreds of people have severe diarrhea.",
      transferQuestion:
        "Name the likely disease and a step that would stop it from spreading.",
      feedback:
        "It is probably cholera, which spreads in water that is polluted by sewage. The town could boil or chlorinate its water or bring in clean water. Mosquito nets would not help, because no insect carries the disease.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
