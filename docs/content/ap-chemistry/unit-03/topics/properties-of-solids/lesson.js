import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "How to distinguish the four types of solids, and how interparticle forces determine boiling points.",
  minutes: 10,
  learningGoals: [
    "3.2.A Explain the relationship among the macroscopic properties of a substance, the particulate-level structure of the substance, and the interactions between these particles.",
  ],
  bigIdea:
    "What you can measure about a solid, such as its melting point and hardness, tells you what its particles are and what holds them together.",
  context:
    "You met ionic and metallic solids in Unit 2. This topic adds two more kinds and links all of them to properties.",
  sections: [
    section(
      "forces-and-properties",
      "Strong attractions, high boiling point.",
      [
        "To boil, particles must be pulled apart. Stronger attractions mean a higher boiling point. They also mean a lower vapor pressure, because fewer particles can escape from the liquid.",
        table(
          "Three liquids at 25°C",
          ["Liquid", "Strongest force", "Vapor pressure (torr)", "Boiling point (°C)"],
          [
            ["Diethyl ether", "Dipole-dipole", "534", "35"],
            ["Ethanol", "Hydrogen bonding", "59", "78"],
            ["Water", "Hydrogen bonding, two O–H bonds in each molecule", "24", "100"],
          ],
        ),
        "Melting points follow the same trend, but less closely. Melting only loosens the particles, so how well they pack together matters too.",
        [
          "The two properties go in opposite directions",
          "Strong forces: high boiling point and low vapor pressure. Weak forces: low boiling point and high vapor pressure.",
        ],
      ],
      "Stronger forces: higher boiling point, lower vapor pressure.",
    ),
    section(
      "four-kinds",
      "Four kinds of solids.",
      [
        table(
          "How to recognize a solid",
          ["Kind", "Held together by", "Properties"],
          [
            [
              "Ionic (NaCl)",
              "Attractions between ions",
              "High melting point, brittle, conducts only when melted or dissolved",
            ],
            [
              "Covalent network (diamond, SiO₂)",
              "Covalent bonds through the whole solid",
              "Very high melting point, hard, usually does not conduct",
            ],
            [
              "Molecular (ice, sugar, I₂)",
              "Intermolecular forces",
              "Low melting point, soft, does not conduct",
            ],
            [
              "Metallic (Cu)",
              "Metal ions in a sea of electrons",
              "Conducts as a solid, can be bent and shaped",
            ],
          ],
        ),
        "Graphite is a network solid with a twist. Strong covalent bonds join its atoms in flat layers, but only weak forces hold the layers together. The layers slide, so graphite is soft enough to write with.",
        sort(
          "Which kind of solid?",
          "Use the properties to decide.",
          ["Ionic", "Covalent network", "Molecular", "Metallic"],
          [
            [
              "Melts at 801°C, and conducts only when melted",
              0,
              "Its charged particles are locked in place until it melts.",
            ],
            [
              "Melts at 1,085°C, conducts as a solid, and bends",
              3,
              "Free electrons carry charge in the solid.",
            ],
            [
              "Melts at 114°C, and never conducts",
              2,
              "Weak forces between molecules are easy to overcome.",
            ],
            [
              "Melts above 3,500°C, and is extremely hard",
              1,
              "Covalent bonds must be broken to melt it.",
            ],
          ],
        ),
        "Very large molecules, such as proteins and plastics, are held in shape by many weak attractions between their parts. The shape decides what the molecule can do. Heat an egg, and its proteins lose their shape for good.",
      ],
      "Check two things: the melting point, and when it conducts.",
    ),
  ],
  terms: {
    "Vapor pressure":
      "The pressure of a vapor above its liquid when the two are in balance.",
    "Boiling point":
      "The temperature at which a liquid’s vapor pressure equals the pressure around it.",
    "Covalent network solid": "A solid in which covalent bonds join all of the atoms.",
    "Molecular solid":
      "A solid made of separate molecules held by intermolecular forces.",
  },
  connections: [
    {
      type: "Compare",
      title: "Two substances with C and O or Si and O",
      body: "CO₂ and SiO₂ have similar formulas. CO₂ is a gas at room temperature because it is made of separate small molecules with weak forces between them. SiO₂ is sand, a covalent network with bonds in every direction.",
      transferQuestion:
        "What must be broken to melt SiO₂, and what must be overcome to separate CO₂ molecules?",
      feedback:
        "To melt SiO₂, covalent bonds must be broken. To separate CO₂ molecules, only dispersion forces must be overcome.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
