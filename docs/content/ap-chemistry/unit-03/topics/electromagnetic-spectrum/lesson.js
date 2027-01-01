import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.11", {
  summary:
    "How different regions of the electromagnetic spectrum affect molecules, and what each reveals about structure.",
  minutes: 6,
  learningGoals: [
    "3.11.A Explain the relationship between a region of the electromagnetic spectrum and the types of molecular or electronic transitions associated with that region.",
  ],
  bigIdea:
    "Each kind of light carries a certain range of energy, and each range matches one kind of change in a molecule.",
  context:
    "You used light in Topic 1.6, where high-energy photons knocked electrons out of atoms. The light in this topic has less energy, and it leaves the molecule in one piece.",
  sections: [
    section(
      "three-regions",
      "Turn, vibrate, or move an electron.",
      [
        table(
          "Three regions of the spectrum",
          ["Region", "Energy", "What it changes in a molecule"],
          [
            ["Microwave", "Lowest", "How the molecule rotates"],
            ["Infrared (IR)", "Middle", "How the bonds vibrate"],
            [
              "Ultraviolet and visible (UV-vis)",
              "Highest",
              "The energy level of an electron",
            ],
          ],
        ),
        "Moving an electron to a higher level takes much more energy than making a bond vibrate faster. Making a molecule turn faster takes the least.",
        order(
          "From lowest to highest energy",
          "Put these kinds of light in order.",
          [
            "Radio waves",
            "Microwaves",
            "Infrared",
            "Visible light",
            "Ultraviolet",
            "X-rays",
          ],
          "Frequency rises in the same order, and wavelength falls.",
        ),
        sort(
          "Which region?",
          "Match each change or tool with a region of the spectrum.",
          ["Microwave", "Infrared", "UV-visible"],
          [
            [
              "A C=O bond stretches back and forth faster.",
              1,
              "Bond vibrations absorb infrared light.",
            ],
            [
              "An electron moves to a higher energy level.",
              2,
              "Electronic transitions need more energy.",
            ],
            ["A water molecule spins faster.", 0, "Rotations absorb microwaves."],
            [
              "A chemist identifies an O–H group from the vibration of its bond.",
              1,
              "Each kind of bond absorbs its own range of infrared light.",
            ],
            [
              "A colored solution absorbs green light.",
              2,
              "Color comes from electronic transitions.",
            ],
          ],
        ),
      ],
      "Microwave: rotation. Infrared: vibration. UV-visible: electrons.",
    ),
    section(
      "using-spectra",
      "Choose the right tool.",
      [
        "An infrared spectrum shows which kinds of bonds are in a molecule, because each kind vibrates at its own set of frequencies. Chemists use it to find out what a substance is.",
        "UV-visible light is most useful for finding out how much of a colored substance is in a solution. You will do this in Topic 3.13.",
        [
          "Absorbing is not breaking",
          "In these regions, a molecule usually takes in the energy and stays whole. It rotates faster, vibrates more, or has an electron at a higher level.",
        ],
      ],
      "IR: which bonds are there. UV-visible: how much is there.",
    ),
  ],
  terms: {
    "Electromagnetic spectrum": "All kinds of light, from radio waves to gamma rays.",
    "Infrared spectroscopy":
      "Using infrared light to learn which bonds a molecule contains.",
    "Electronic transition": "The move of an electron from one energy level to another.",
  },
  connections: [
    {
      type: "Everyday chemistry",
      title: "Greenhouse gases",
      body: "The ground gives off infrared light. CO₂ and H₂O absorb some of it, because their bonds vibrate at matching frequencies. N₂ and O₂, which make up most of the air, hardly absorb it.",
      transferQuestion:
        "What change takes place in a CO₂ molecule when it absorbs infrared light?",
      feedback:
        "Its bonds vibrate with more energy. No bond breaks, and no electron changes level.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
