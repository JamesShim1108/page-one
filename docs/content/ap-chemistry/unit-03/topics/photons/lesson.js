import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.12", {
  summary: "How to find the energy of a photon from its frequency or wavelength.",
  minutes: 8,
  learningGoals: [
    "3.12.A Explain the properties of an absorbed or emitted photon in relationship to an electronic transition in an atom or molecule.",
  ],
  bigIdea:
    "When an atom or molecule absorbs a photon, it gains exactly the energy of that photon. When it gives one off, it loses exactly that much.",
  context:
    "Topic 3.11 ranked kinds of light by energy. This topic gives you two equations to calculate it.",
  sections: [
    section(
      "two-equations",
      "Two equations connect three quantities.",
      [
        "c = λν: the speed of light, 3.00 × 10⁸ m/s, equals wavelength (in meters) times frequency (in s⁻¹, or hertz). When one goes up, the other goes down.",
        "E = hν: the energy of one photon (in joules) equals Planck’s constant, 6.626 × 10⁻³⁴ J·s, times frequency. Together they give E = hc/λ.",
        table(
          "Three kinds of light",
          ["Light", "Wavelength", "Frequency", "Energy of one photon"],
          [
            ["Infrared", "3,000 nm", "1.0 × 10¹⁴ s⁻¹", "6.6 × 10⁻²⁰ J"],
            ["Green", "500 nm", "6.0 × 10¹⁴ s⁻¹", "4.0 × 10⁻¹⁹ J"],
            ["Ultraviolet", "100 nm", "3.0 × 10¹⁵ s⁻¹", "2.0 × 10⁻¹⁸ J"],
          ],
        ),
        order(
          "Find the energy of a photon of 600 nm light",
          "Put the steps in order.",
          [
            "Change nanometers to meters: 600 nm = 6.00 × 10⁻⁷ m",
            "Find the frequency: ν = c/λ = (3.00 × 10⁸)/(6.00 × 10⁻⁷) = 5.00 × 10¹⁴ s⁻¹",
            "Find the energy: E = hν = (6.626 × 10⁻³⁴)(5.00 × 10¹⁴)",
            "Write the answer: E = 3.31 × 10⁻¹⁹ J",
          ],
          "A photon of visible light has an energy of a few times 10⁻¹⁹ J. Use this to check your answer.",
        ),
        [
          "One photon, or one mole of photons",
          "E = hν gives the energy of a single photon. To compare it with a value in kJ/mol, multiply by 6.022 × 10²³ and divide by 1,000.",
        ],
      ],
      "Short wavelength, high frequency, high energy.",
    ),
    section(
      "transitions",
      "A photon matches a gap.",
      [
        "Electrons in an atom can have only certain energies. An atom absorbs a photon only if the photon’s energy equals the gap between two levels. When the electron falls back, the atom gives off a photon with that same energy.",
        "This is why each element gives off its own set of colors when it is heated. The colors show the gaps between its levels.",
        sort(
          "Absorbed or given off?",
          "Decide what happens to a photon in each case.",
          ["A photon is absorbed", "A photon is given off"],
          [
            [
              "An electron moves from a lower level to a higher one.",
              0,
              "The atom needs energy equal to the gap.",
            ],
            [
              "An electron falls from a higher level to a lower one.",
              1,
              "The atom loses energy equal to the gap.",
            ],
            [
              "A solution looks blue because it takes in orange light.",
              0,
              "Its electrons move to higher levels.",
            ],
            ["A sodium lamp glows yellow.", 1, "Its atoms lose energy as light."],
          ],
        ),
        "A larger gap means a photon with more energy, a higher frequency, and a shorter wavelength.",
      ],
      "Energy of the photon = size of the gap.",
    ),
  ],
  terms: {
    Photon: "One packet of light energy.",
    Wavelength: "The distance from one peak of a wave to the next.",
    Frequency: "The number of waves that pass a point in one second.",
    "Planck’s constant": "6.626 × 10⁻³⁴ J·s, which connects frequency with energy.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Is there enough energy to break a bond?",
      body: "A bond energy is given in kJ/mol. Divide by Avogadro’s number to find the energy for one bond, and then use E = hc/λ to find the longest wavelength that can break it.",
      transferQuestion:
        "The Cl–Cl bond energy is 243 kJ/mol. How much energy, in joules, does it take to break one bond?",
      feedback: "243,000 J/mol ÷ 6.022 × 10²³ = 4.04 × 10⁻¹⁹ J.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
