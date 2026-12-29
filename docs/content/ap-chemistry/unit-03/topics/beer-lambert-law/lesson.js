import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("3.13", {
  summary:
    "How to find the concentration of a colored solution from the light that it absorbs.",
  minutes: 9,
  learningGoals: [
    "3.13.A Explain the amount of light absorbed by a solution of molecules or ions in relationship to the concentration, path length, and molar absorptivity.",
  ],
  bigIdea:
    "The more absorbing particles that light meets on its way through, the more of it is absorbed.",
  context:
    "Hold a glass of weak tea and a glass of strong tea up to a window. You can already tell which is more concentrated. This topic turns that into a number.",
  sections: [
    section(
      "the-law",
      "A = εbc.",
      [
        "Absorbance, A, tells how much light a solution takes in. It depends on three things. The molar absorptivity, ε, says how strongly the substance absorbs at one wavelength. The path length, b, is how far the light travels through the solution. The concentration is c.",
        "Absorbance is proportional to each of them. Double the concentration, and the absorbance doubles. Use a container that is twice as wide, and the absorbance doubles as well.",
        graph(
          "Change the solution and the container",
          "A straight line through the origin that shows absorbance against concentration. A larger path length or a larger molar absorptivity makes the line steeper.",
          [0, 0.5],
          [0, 2],
          {
            axisLabels: { x: "c (M)", y: "A" },
            ticks: { x: 0.1, y: 0.5 },
            sliders: [
              {
                name: "b",
                label: "Path length (cm)",
                min: 0.5,
                max: 2,
                step: 0.5,
                value: 1,
              },
              {
                name: "m",
                label: "Molar absorptivity (1/(M·cm))",
                min: 1,
                max: 5,
                step: 1,
                value: 3,
              },
            ],
            functions: [{ expr: "m*b*x" }],
            points: [{ at: [0.2, "0.2*m*b"], label: "A = {0.2*m*b}", position: "se" }],
          },
        ),
        "Absorbance has no units. If ε is in 1/(M·cm) and b is in cm, then c is in M.",
      ],
      "A is proportional to ε, to b, and to c.",
    ),
    section(
      "calibration",
      "Use a calibration curve.",
      [
        order(
          "Find the concentration of an unknown solution",
          "Put the steps in order.",
          [
            "Choose the wavelength that the substance absorbs most",
            "Set the spectrophotometer to zero with a blank of pure solvent",
            "Measure the absorbance of several solutions of known concentration",
            "Plot absorbance against concentration and draw the best-fit line",
            "Measure the unknown, and use the line to find its concentration",
          ],
          "Every measurement uses the same wavelength and the same kind of container, so only the concentration changes.",
        ),
        "Suppose that a line has the equation A = 3.0c. An unknown with A = 0.45 has a concentration of 0.45/3.0 = 0.15 M.",
        [
          "Why the wavelength of greatest absorbance?",
          "There the measurement is most sensitive: a small change in concentration makes the largest change in absorbance. Red dye absorbs green light best, and it hardly absorbs red light at all.",
        ],
        sort(
          "Will the measured absorbance be too high or too low?",
          "Each mistake is made while the unknown is measured.",
          ["Too high", "Too low"],
          [
            [
              "There are fingerprints on the outside of the container.",
              0,
              "They block some of the light, which the machine counts as absorbed.",
            ],
            [
              "The container was rinsed with water, and drops were left inside.",
              1,
              "The water dilutes the solution.",
            ],
            [
              "The machine was never set to zero with a blank.",
              0,
              "Light absorbed by the water and the container is counted as well.",
            ],
            [
              "Bits of solid are floating in the solution.",
              0,
              "They scatter light away from the detector.",
            ],
          ],
        ),
      ],
      "Same wavelength, same container: absorbance depends only on concentration.",
    ),
  ],
  terms: {
    Absorbance: "A number without units that tells how much light a sample takes in.",
    "Molar absorptivity": "How strongly a substance absorbs light at one wavelength.",
    "Path length": "The distance that light travels through a sample.",
    "Beer-Lambert law": "A = εbc, which relates absorbance to concentration.",
    "Calibration curve":
      "A graph of absorbance against known concentrations, used to find an unknown one.",
  },
  connections: [
    {
      type: "Lab",
      title: "Think through an error",
      body: "Free-response questions like to ask how a mistake changes a result. Follow the light first: is more or less of it reaching the detector? Then follow the number: a higher absorbance gives a higher calculated concentration.",
      transferQuestion:
        "Drops of water are left in the container before the unknown is added. Is the calculated concentration too high or too low?",
      feedback:
        "Too low. The water dilutes the sample, so the absorbance is lower than it should be, and so is the concentration read from the line.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
