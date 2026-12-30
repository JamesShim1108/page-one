import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "How cells communicate through direct contact and through local and long-distance chemical signals.",
  minutes: 7,
  learningGoals: [
    "4.1.A Describe the ways that cells can communicate with one another.",
    "4.1.B Explain how cells communicate with one another over short and long distances.",
  ],
  bigIdea:
    "A signal can reach many cells. Only the ones with the right receptor can hear it.",
  context:
    "In Unit 2, you saw how the membrane controls what gets in. In this unit, news crosses the membrane too, often without anything going in at all.",
  sections: [
    section(
      "touch",
      "By touch.",
      [
        "Some cells send messages by direct contact. Neighbors may be joined by small channels that let ions and small molecules pass from one to the other. Animals have gap junctions, and plants have plasmodesmata.",
        "Other cells touch and read each other’s surfaces. In your immune system, one kind of cell holds up a piece of an invader on its surface, like a photograph. A helper T cell with a matching receptor binds to it, and the alarm begins.",
      ],
      "Contact: through a channel, or by reading a surface.",
    ),
    section(
      "distance",
      "Across a gap, or across the body.",
      [
        "Most messages are chemicals that a cell releases. The difference is how far they travel.",
        table(
          "Three distances",
          ["Kind", "How it travels", "Example"],
          [
            ["Direct contact", "Cells touch", "Helper T cells; plasmodesmata in plants"],
            [
              "Local regulator",
              "It spreads through the fluid to cells nearby",
              "A neurotransmitter that crosses a synapse",
            ],
            [
              "Hormone",
              "In an animal, the blood carries it to far parts of the body",
              "Insulin, from the pancreas to muscle and liver",
            ],
          ],
        ),
        "Bacteria do it too. Many of them release a small molecule all the time. When there are few bacteria, it drifts away. When there are many, it builds up, and they all change what they are doing at once, for example by starting to glow. This is called quorum sensing.",
        sort(
          "How far?",
          "Choose the kind of communication.",
          ["Direct contact", "Local regulator", "Hormone"],
          [
            [
              "A nerve cell releases a chemical onto the muscle cell beside it.",
              1,
              "It crosses only a tiny gap.",
            ],
            [
              "The thyroid gland in the neck releases a signal that reaches the feet.",
              2,
              "The blood carries it.",
            ],
            [
              "Ions flow from one heart cell to the next through a gap junction.",
              0,
              "The cells are joined.",
            ],
            [
              "A wounded leaf cell warns its nearest neighbors with a chemical.",
              1,
              "The signal stays close by.",
            ],
            [
              "An immune cell binds to a molecule on another cell’s surface.",
              0,
              "The two cells have to touch.",
            ],
          ],
        ),
      ],
      "Local signals act nearby. Hormones travel far.",
    ),
    section(
      "listeners",
      "Everyone gets the mail, but only some can read it.",
      [
        "Insulin floats past nearly every cell in your body. A cell responds only if it has a receptor that fits. A cell that has the receptor for a signal is called a target cell.",
        [
          "One signal, two answers",
          "Two kinds of cells can have the same receptor and still do different things. The answer depends on the proteins inside. Epinephrine makes the heart beat harder and tells the liver to release sugar.",
        ],
      ],
      "No receptor, no response.",
    ),
  ],
  terms: {
    Ligand: "A molecule, such as a hormone, that binds to a receptor.",
    "Target cell": "A cell that has the receptor for a certain signal.",
    "Local regulator":
      "A chemical signal that acts on cells near the one that released it.",
    Hormone:
      "A chemical signal that travels a long way, in animals usually through the blood.",
    "Quorum sensing":
      "The way in which bacteria sense how many of them there are, by the amount of a signal around them.",
  },
  connections: [
    {
      type: "Everyday",
      title: "A radio in an empty room",
      body: "Hundreds of radio stations are passing through you right now. You hear nothing, because you are not a radio. Turn one on, set to one station, and it plays as if nothing else were in the air.",
      transferQuestion:
        "In this picture, what stands for the ligand, the receptor, and the target cell? What would a mutation in the receptor be?",
      feedback:
        "The radio wave is the ligand, the tuner is the receptor, and the radio is the target cell. A mutation could be a broken tuner. The station still broadcasts, and this radio is silent.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
