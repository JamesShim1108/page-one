import { image, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("8.8", {
  summary:
    "How persistent substances accumulate in organisms and increase in concentration through a food chain.",
  minutes: 7,
  learningGoals: [
    "STB-3.I Describe bioaccumulation and biomagnification.",
    "STB-3.J Describe the effects of bioaccumulation and biomagnification.",
  ],
  bigIdea:
    "Bioaccumulation happens in one body over time. Biomagnification happens from one trophic level to the next.",
  context:
    "Mixing up these two words is the most common mistake here. Ask whether you are talking about one animal or a food chain.",
  sections: [
    section(
      "two",
      "One body, or a chain of bodies",
      [
        image(
          "biomagnification",
          "A pyramid of five levels with a value for DDT at each one. Water 0.00005 ppm, plankton 0.04, shrimp 0.16, needlefish 2.07, and ring-billed gull 75.5. Red dots become more crowded toward the top.",
          "DDT in a salt marsh on Long Island, measured in the 1960s. Original drawing by Page One, with data from Woodwell and others (1967).",
          [
            "How many times as much DDT did the gulls have as the plankton?",
            "75.5 ÷ 0.04 ≈ 1,900 times as much.",
          ],
        ),
        "Bioaccumulation is the buildup of a substance in one organism during its life. A fish takes in DDT with each meal and cannot get rid of it, so an old fish has more than a young one.",
        "Biomagnification is the increase in concentration at each higher trophic level. A needlefish eats hundreds of shrimp and keeps the DDT from all of them. A gull eats hundreds of needlefish.",
        sort(
          "Which one is it?",
          "Sort each case.",
          ["Bioaccumulation", "Biomagnification"],
          [
            [
              "A ten-year-old tuna has more mercury than a two-year-old tuna.",
              0,
              "It is the same species, over time.",
            ],
            [
              "Eagles have more DDT than the fish that they eat.",
              1,
              "The concentration rises from one level to the next.",
            ],
            [
              "Lead builds up in the bones of one person over the years.",
              0,
              "It happens in a single body.",
            ],
            [
              "Orcas have more PCBs than seals, and seals have more than herring.",
              1,
              "This is a food chain.",
            ],
          ],
        ),
      ],
      "Accumulate in one. Magnify up the chain.",
    ),
    section(
      "effects",
      "Who is harmed",
      [
        "Top predators are harmed most. DDT keeps birds from putting enough calcium into their eggshells. The shells of eagles, ospreys, and pelicans became so thin that they broke under the parents. After the United States banned most uses of DDT in 1972, these birds slowly recovered.",
        "People are top predators too. Mercury in large fish, such as swordfish, can harm the nervous system. Other effects involve reproduction and the heart and blood vessels. This is why doctors tell pregnant women which fish to avoid.",
        [
          "Three names to remember",
          "DDT, mercury, and PCBs are the substances that the course description names.",
        ],
      ],
      "Thin eggshells, deformed young, and risks for people.",
    ),
  ],
  terms: {
    Bioaccumulation: "The buildup of a substance in the body of one organism over time.",
    Biomagnification:
      "The increase in concentration of a substance at higher trophic levels.",
    "Parts per million (ppm)":
      "The number of parts of a substance in one million parts of a mixture.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Make a testable question",
      body: "You have samples of water, algae, snails, small fish, and herons from a lake with mercury.",
      transferQuestion:
        "Write a testable hypothesis about biomagnification for this lake.",
      feedback:
        "“If mercury biomagnifies in this lake, then its concentration will be higher in small fish than in snails and highest in herons.” It names what will be measured and predicts a pattern.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "woodwell"],
});
