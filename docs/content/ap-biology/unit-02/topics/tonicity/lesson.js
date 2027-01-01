import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "How to predict the movement of water by osmosis, and how to calculate water potential.",
  minutes: 9,
  learningGoals: [
    "2.7.A Explain how concentration gradients affect the movement of molecules across membranes.",
    "2.7.B Explain how osmoregulatory mechanisms contribute to the health and survival of organisms.",
  ],
  bigIdea:
    "Water moves toward lower water potential. More solute means lower potential, and more pressure means higher.",
  context:
    "The equations here are on the exam’s formula sheet. You will use them in the osmosis lab.",
  sections: [
    section(
      "tonicity",
      "Hyper, hypo, iso.",
      [
        "These words compare the solutes in two places. A hypertonic solution has more solute than the cell. A hypotonic one has less. An isotonic one has the same.",
        image(
          "tonicity",
          "Three beakers, each with an animal cell and a plant cell. Hypotonic: arrows show water entering. The animal cell is swollen and bursting, and the plant cell is firm. Isotonic: water moves both ways equally. The animal cell is normal, and the plant cell is limp. Hypertonic: water leaves. The animal cell is shriveled, and the plant cell’s membrane has pulled away from its wall.",
          "Follow the arrows. They show the net movement of water.",
          [
            "In which solution is a plant cell the healthiest? Is it the same one for an animal cell?",
            "A plant cell does best in a hypotonic solution, which keeps it firm. An animal cell does best in an isotonic one, because it has no wall to keep it from bursting.",
          ],
        ),
        sort(
          "What will the cell do?",
          "A cell is placed in each solution. Choose the net movement of water.",
          ["Water enters", "Water leaves", "No net movement"],
          [
            [
              "The solution is hypotonic to the cell.",
              0,
              "The cell has more solute, so water goes in.",
            ],
            [
              "The solution has more salt than the cell.",
              1,
              "Water goes toward the salt.",
            ],
            [
              "The solution and the cell have equal solutes.",
              2,
              "Water moves both ways at the same rate.",
            ],
            ["A red blood cell is put in pure water.", 0, "Pure water has no solute."],
          ],
        ),
      ],
      "Water moves toward the hypertonic side.",
    ),
    section(
      "water-potential",
      "Water potential.",
      [
        "Water potential, written Ψ, tells you which way water will go. It moves from higher Ψ to lower Ψ. Pure water in an open container has Ψ = 0. Solutes make it negative.",
        table(
          "Two parts",
          ["Symbol", "Name", "What it does"],
          [
            ["Ψs", "Solute potential", "Zero or negative. More solute, lower"],
            [
              "Ψp",
              "Pressure potential",
              "Zero in an open container. Positive when a wall pushes back",
            ],
            ["Ψ", "Water potential", "Ψ = Ψp + Ψs"],
          ],
        ),
        [
          "Be careful with negatives",
          "−8 is lower than −3. So water moves from −3 bars to −8 bars.",
        ],
      ],
      "Higher to lower: from −3 toward −8.",
    ),
    section(
      "solute-potential",
      "Find the solute potential.",
      [
        "Ψs = −iCRT. Here i is the number of particles that each unit of solute makes in water, C is the concentration in moles per liter, R is 0.0831 L·bar/(mol·K), and T is the temperature in kelvins.",
        table(
          "0.20 M sucrose at 27 °C in an open beaker",
          ["Step", "Work"],
          [
            ["i", "1, because sucrose does not break apart. For NaCl, it is 2"],
            ["T", "27 + 273 = 300 K"],
            ["Ψs", "−(1)(0.20)(0.0831)(300) = −5.0 bars"],
            ["Ψp", "0, because the beaker is open"],
            ["Ψ", "0 + (−5.0) = −5.0 bars"],
          ],
        ),
        "In the lab, you may weigh pieces of potato before and after they sit in different sugar solutions. The solution in which the mass does not change is isotonic to the potato. Its Ψ is the potato’s Ψ.",
      ],
      "Kelvins, the right i, and a minus sign.",
    ),
    section(
      "regulation",
      "How organisms keep their balance.",
      [
        "Osmoregulation is the control of water and solutes. A Paramecium lives in fresh water, so water is always coming in. It collects the extra in a contractile vacuole and squeezes it out. A plant stores water in its central vacuole and stays firm.",
        [
          "Turgor",
          "The push of water against a plant’s cell wall is turgor pressure. When it is lost, the plant wilts.",
        ],
      ],
      "Pump it out, wall it in, or match the surroundings.",
    ),
  ],
  terms: {
    Osmosis: "The movement of water across a selectively permeable membrane.",
    Hypertonic: "Having more solute than the solution or cell that it is compared with.",
    Hypotonic: "Having less solute than the solution or cell that it is compared with.",
    Isotonic:
      "Having the same amount of solute as the solution or cell that it is compared with.",
    "Water potential":
      "A measure of the tendency of water to move. Water moves from higher to lower.",
    "Solute potential":
      "The part of water potential that comes from solutes. It is zero or negative.",
    "Pressure potential": "The part of water potential that comes from pressure.",
    Osmoregulation: "The control of water and solute balance by an organism.",
    "Turgor pressure": "The push of water inside a plant cell against its wall.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Do not drink seawater",
      body: "Seawater is hypertonic to your cells. If you drink it, water leaves your cells to dilute the salt, and your kidneys need even more water to get rid of the salt than you drank.",
      transferQuestion: "Why does a person who drinks seawater become more thirsty?",
      feedback:
        "The salt lowers the water potential of the fluid around the cells. Water moves out of the cells toward it, so the cells lose water, and the body signals thirst.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
