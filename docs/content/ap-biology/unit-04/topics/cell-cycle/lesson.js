import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "The phases of the cell cycle, and how mitosis distributes identical chromosomes to daughter cells.",
  minutes: 10,
  learningGoals: [
    "4.5.A Describe the events that occur in the cell cycle.",
    "4.5.B Explain how mitosis results in the transmission of chromosomes from one generation to the next.",
  ],
  bigIdea:
    "The hard part of dividing is not splitting in two. It is making sure that each half gets one complete copy of the DNA.",
  context:
    "You began as one cell. You are now about thirty trillion. Nearly all of them carry the same DNA, because of the process in this topic.",
  sections: [
    section(
      "interphase",
      "Interphase is most of the story.",
      [
        "A cell spends most of its life in interphase. Through a microscope, it looks as if nothing is happening. It is doing nearly everything.",
        table(
          "The stages",
          ["Stage", "What happens"],
          [
            ["G1", "The cell works, grows, and makes more organelles"],
            [
              "S",
              "It copies its DNA. Each chromosome becomes two sister chromatids, joined at the centromere",
            ],
            ["G2", "It makes proteins and ATP and copies its centrosomes"],
            ["Mitosis", "The copied chromosomes are divided between two nuclei"],
            ["Cytokinesis", "The cytoplasm divides"],
          ],
        ),
        "Some cells leave the cycle and stop dividing. This resting state is called G0. A liver cell can come back from G0 when the liver is injured. Most nerve cells never do.",
        [
          "G0 is not G1",
          "A cell in G1 is on its way to dividing. A cell in G0 has stepped out of the line.",
        ],
      ],
      "G1: grow. S: copy the DNA. G2: get ready. Then divide.",
    ),
    section(
      "mitosis",
      "Mitosis: four pictures.",
      [
        image(
          "mitosis-phases",
          "Four cells. In prophase, X-shaped chromosomes appear in the cell and two star-shaped centrosomes begin to move apart. In metaphase, the chromosomes stand in a line across the middle, held by fibers from both ends. In anaphase, the two halves of each X move to opposite ends. In telophase, there is a nucleus at each end with single chromosomes inside, and the cell pinches in the middle.",
          "Mitosis in a cell with four chromosomes. Original drawing by Page One.",
          [
            "How many chromosomes does each new cell get?",
            "Four, the same as the first cell had. Before the chromatids separate, the cell has four X-shaped chromosomes. Afterward, there are four at each end.",
          ],
        ),
        order(
          "Put mitosis in order",
          "Order the events.",
          [
            "The chromosomes condense, and the spindle begins to form.",
            "The chromosomes line up at the middle of the cell.",
            "Sister chromatids separate and move to opposite ends.",
            "A new nuclear envelope forms around each set.",
            "The cytoplasm divides.",
          ],
          "Prophase, metaphase, anaphase, telophase, and then cytokinesis. You cannot pull things apart fairly until they are lined up.",
        ),
        "The last step is different in plants and animals. An animal cell pinches in from the outside, as if someone had tied a string around it. A plant cell has a stiff wall, so it builds a new wall from the middle outward, called a cell plate.",
      ],
      "Condense, line up, separate, and rebuild.",
    ),
    section(
      "counting",
      "Count carefully.",
      [
        "Students lose points here because the same word is used for two things. Count centromeres. A chromosome with two sister chromatids is still one chromosome.",
        table(
          "A human cell with 46 chromosomes",
          ["Time", "Chromosomes", "Amount of DNA"],
          [
            ["G1", "46", "1×"],
            ["After S", "46, each with two chromatids", "2×"],
            ["Anaphase, before the cell divides", "92", "2×"],
            ["Each new cell", "46", "1×"],
          ],
        ),
        sort(
          "What is mitosis for?",
          "Is each one a use of mitosis?",
          ["Yes", "No"],
          [
            ["Growing from a child to an adult", 0, "It adds cells."],
            ["Healing a cut", 0, "It replaces cells that were lost."],
            [
              "Making egg and sperm cells",
              1,
              "This takes meiosis, in Unit 5. It cuts the number in half.",
            ],
            [
              "A strawberry plant sending out a runner that becomes a new plant",
              0,
              "This is asexual reproduction.",
            ],
          ],
        ),
      ],
      "S doubles the DNA and not the number of chromosomes.",
    ),
  ],
  terms: {
    Interphase: "The part of the cell cycle between divisions, made up of G1, S, and G2.",
    "Sister chromatids":
      "The two identical copies of a chromosome, joined at the centromere.",
    Mitosis: "The division of the copied chromosomes into two identical sets.",
    Cytokinesis: "The division of the cytoplasm into two cells.",
    G0: "A state in which a cell has left the cycle and is not preparing to divide.",
    Spindle: "The fibers that line up the chromosomes and pull the chromatids apart.",
  },
  connections: [
    {
      type: "Study skill",
      title: "Read the clock from a slide",
      body: "You look at 200 cells from the tip of an onion root and find 180 of them in interphase. The onion’s cell cycle takes about 24 hours.",
      transferQuestion:
        "About how many hours does a cell spend in interphase? How do you know?",
      feedback:
        "About 21.6 hours. If 180 of 200 cells, or 90%, are in a stage at any moment, then each cell spends about 90% of its time there. 0.90 × 24 = 21.6.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
