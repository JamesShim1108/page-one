import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.8", {
  summary:
    "Let electrons go from one metal to another, but make them take the long way, through a wire. That is a battery.",
  minutes: 9,
  learningGoals: [
    "9.8.A Explain the relationship between the physical components of an electrochemical cell and the overall operational principles of the cell.",
  ],
  bigIdea:
    "Oxidation happens at the anode, and reduction at the cathode. Electrons travel through the wire from anode to cathode.",
  context:
    "In Unit 4, zinc gave electrons directly to copper ions. Now pull the two half-reactions apart.",
  sections: [
    section(
      "parts",
      "The parts of a galvanic cell",
      [
        table(
          "Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)",
          ["Part", "What it does"],
          [
            ["Anode, Zn", "Zn → Zn²⁺ + 2 e⁻. The metal gets lighter."],
            ["Cathode, Cu", "Cu²⁺ + 2 e⁻ → Cu. The metal gets heavier."],
            ["Wire", "carries electrons from anode to cathode"],
            ["Salt bridge", "lets ions flow, so that no charge builds up"],
          ],
        ),
        "In the salt bridge, negative ions move toward the anode, where Zn²⁺ is forming. Positive ions move toward the cathode, where Cu²⁺ is being used up. Without the bridge, the cell stops at once.",
        order(
          "Follow the charge around the cell",
          "Begin at the zinc.",
          [
            "A Zn atom loses two electrons and goes into solution as Zn²⁺.",
            "The electrons travel through the wire.",
            "At the copper, a Cu²⁺ ion takes the two electrons and becomes a Cu atom.",
            "Ions in the salt bridge move to balance the charges.",
          ],
          "Electrons go through the wire and never through the solution. Ions go through the solution and never through the wire.",
        ),
        [
          "Two ways to remember",
          "An ox and a red cat: anode = oxidation, reduction = cathode. Also, both vowels go together, and so do both consonants.",
        ],
      ],
      "An ox, a red cat.",
    ),
    section(
      "kinds",
      "Galvanic or electrolytic?",
      [
        table(
          "Two kinds of cells",
          ["Compare", "Galvanic (voltaic)", "Electrolytic"],
          [
            ["Reaction", "favored, ΔG° < 0", "not favored, ΔG° > 0"],
            ["Energy", "makes electricity", "uses electricity"],
            [
              "Example",
              "a battery that runs a flashlight",
              "plating a spoon with silver",
            ],
            ["Oxidation at…", "the anode", "the anode"],
          ],
        ),
        sort(
          "Which kind of cell is it?",
          "Does it make electricity, or use it?",
          ["Galvanic", "Electrolytic"],
          [
            ["A battery that powers a watch", 0, "It makes a current."],
            ["Water is split into H₂ and O₂.", 1, "A current has to be supplied."],
            ["A phone is being charged.", 1, "The reaction is pushed backward."],
            [
              "A lemon with a nail and a coin lights a tiny lamp.",
              0,
              "The reaction is favored.",
            ],
          ],
        ),
      ],
      "Makes current, or needs current.",
    ),
    section(
      "particles",
      "What you would see",
      [
        "At the cathode, metal ions from the solution stick to the electrode, and it grows. The blue color of Cu²⁺ fades. At the anode, the metal wears away. If no solid metal takes part, as with Fe³⁺ and Fe²⁺, an electrode of platinum or graphite carries the electrons.",
      ],
      "The anode shrinks, and the cathode grows.",
    ),
  ],
  terms: {
    "Galvanic cell":
      "A cell in which a favored redox reaction makes an electric current. It is also called a voltaic cell.",
    "Electrolytic cell":
      "A cell in which an electric current drives an unfavored redox reaction.",
    Anode: "The electrode where oxidation happens.",
    Cathode: "The electrode where reduction happens.",
    "Salt bridge":
      "A path for ions between the two half-cells, which keeps them neutral.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain the mass change",
      body: "The copper electrode gained 0.32 g while the zinc electrode lost 0.33 g.",
      transferQuestion: "Why did the zinc not lose the same mass?",
      feedback:
        "The moles are equal, because each atom of Zn gives two electrons and each Cu²⁺ takes two. But the molar masses are 65.4 and 63.5 g/mol, so the masses are slightly different.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
