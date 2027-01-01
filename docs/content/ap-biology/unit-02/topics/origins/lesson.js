import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.10", {
  summary:
    "The evidence that mitochondria and chloroplasts originated as free-living prokaryotes.",
  minutes: 6,
  learningGoals: [
    "2.10.A Describe similarities and/or differences in compartmentalization between prokaryotic and eukaryotic cells.",
  ],
  bigIdea:
    "Two of your most important organelles began as bacteria that were swallowed and not digested.",
  context:
    "This is the last topic of the unit, and it leads to evolution. The evidence matters more than the story.",
  sections: [
    section(
      "endosymbiosis",
      "Swallowed, and kept.",
      [
        "According to the theory of endosymbiosis, mitochondria came from free-living bacteria that could use oxygen. A larger cell took one in and did not digest it. The guest had shelter and food. The host had a source of ATP. Over a very long time, neither could live alone.",
        image(
          "endosymbiosis",
          "Three steps. First, a large cell folds its membrane around a small bacterium. Second, the bacterium is inside, with two membranes around it: its own and one from the host. Third, the cell has many of them, now called mitochondria.",
          "Count the membranes in the middle picture.",
          [
            "Why does this explain why a mitochondrion has two membranes?",
            "The inner membrane was the bacterium’s own. The outer one came from the host’s membrane when it folded around the bacterium.",
          ],
        ),
        "Chloroplasts came later, from bacteria that could carry out photosynthesis. That is why plants have both, and animals have only mitochondria.",
      ],
      "Mitochondria first, and then chloroplasts.",
    ),
    section(
      "evidence",
      "The evidence.",
      [
        table(
          "Match each fact to a bacterial trait",
          ["In mitochondria and chloroplasts", "In bacteria"],
          [
            ["Their own DNA, in a circle", "DNA in a circle"],
            ["Ribosomes of the small kind", "Ribosomes of the small kind"],
            ["Divide by splitting in two", "Divide by splitting in two"],
            ["About the size of a bacterium", "The same"],
            ["Two membranes", "Fits a cell that was swallowed"],
          ],
        ),
        sort(
          "Does it support the theory?",
          "Choose for each fact.",
          ["Supports it", "Does not"],
          [
            [
              "Mitochondria have DNA that is much like that of certain bacteria.",
              0,
              "It points to a shared ancestor.",
            ],
            [
              "Mitochondria are found in most eukaryotic cells.",
              1,
              "This is true but does not show where they came from.",
            ],
            ["Chloroplasts divide on their own schedule.", 0, "Bacteria do too."],
            [
              "Mitochondria make ATP.",
              1,
              "Many things make ATP. By itself, this shows nothing about origin.",
            ],
          ],
        ),
        [
          "Finish the argument",
          "“They have their own DNA” is half of the evidence. Add “as bacteria do, and the DNA is circular like theirs.” The link is what earns the point.",
        ],
      ],
      "State the fact, and then the trait of bacteria that it matches.",
    ),
    section(
      "prokaryotes",
      "Prokaryotes are not empty bags.",
      [
        "Bacteria and archaea have no nucleus and usually no organelles with membranes. They still have special regions. Their DNA is gathered in an area called the nucleoid. Some fold their plasma membrane inward to make room for reactions.",
        table(
          "Compare",
          ["Feature", "Prokaryote", "Eukaryote"],
          [
            ["Nucleus", "No", "Yes"],
            ["Organelles with membranes", "Usually none", "Many"],
            ["Ribosomes", "Yes", "Yes"],
            ["Usual size", "1–5 μm", "10–100 μm"],
          ],
        ),
      ],
      "No membrane around the DNA does not mean no order.",
    ),
  ],
  terms: {
    Endosymbiosis:
      "A relationship in which one organism lives inside another, and the theory that some organelles began this way.",
    Prokaryote: "An organism whose cells have no nucleus, such as a bacterium.",
    Nucleoid: "The region of a prokaryotic cell where its DNA is found.",
    "Binary fission": "The splitting of a cell in two, as bacteria do.",
  },
  connections: [
    {
      type: "Today",
      title: "It is still going on",
      body: "Some sea slugs eat algae and keep the chloroplasts working in their own cells for weeks or months. Corals depend on algae that live inside their cells.",
      transferQuestion:
        "How are these cases like the origin of chloroplasts, and how are they different?",
      feedback:
        "They are alike because one organism takes in another’s ability to carry out photosynthesis. They differ because the slug does not pass working chloroplasts to its young, and coral algae can live alone. In plants, the chloroplast is a permanent part of the cell that is passed on.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
