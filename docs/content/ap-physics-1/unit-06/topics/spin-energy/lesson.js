import { lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("6.1", {
  summary: "A flywheel that spins in place goes nowhere and still holds a lot of energy.",
  minutes: 5,
  learningGoals: ["6.1.A Describe the rotational kinetic energy of a rigid system."],
  bigIdea: "K_rot = ½Iω². It is the same formula as ½mv², in the language of rotation.",
  context:
    "Unit 5 gave you rotational inertia and angular velocity. Put them into the formula for kinetic energy.",
  sections: [
    section(
      "formula",
      "Energy of rotation",
      [
        "Each bit of a spinning wheel moves, so each bit has kinetic energy. Add up all the bits, and you get K_rot = ½Iω². The unit is the joule, as before.",
        "A flywheel with I = 2 kg·m² at 30 rad/s has K_rot = ½(2)(900) = 900 J. Its center of mass is at rest, so all of its kinetic energy is rotational.",
        "Like every kinetic energy, it is a scalar and never negative. Clockwise and counterclockwise give the same value. Twice the angular velocity gives four times the energy.",
      ],
      "K_rot = ½Iω².",
    ),
    section(
      "total",
      "Moving and spinning",
      [
        "A thrown wrench does two things at once: its center of mass moves along an arc, and the wrench spins around it. Its total kinetic energy is the sum of both parts: K = ½mv_cm² + ½I_cmω².",
        sort(
          "Which kinetic energy does it have?",
          "Think of the center of mass and of the spin.",
          ["Only from moving", "Only from spinning", "Both"],
          [
            ["A block slides down a smooth ramp.", 0, "It does not turn."],
            ["A ceiling fan runs.", 1, "Its center of mass stays in place."],
            ["A bowling ball rolls down the lane.", 2, "It moves forward and turns."],
            ["A grindstone turns on a fixed axle.", 1, "It turns in place."],
            [
              "A football flies in a spiral.",
              2,
              "It moves along an arc and spins around its long axis.",
            ],
          ],
        ),
        [
          "Do not forget the spinning parts",
          "In an energy equation for a pulley with mass, a yo-yo, or a rolling ball, write a term ½Iω². If you leave it out, the speed comes out too large.",
        ],
      ],
      "Total = moving part + spinning part.",
    ),
  ],
  terms: {
    "Rotational kinetic energy":
      "The kinetic energy that a system has because it rotates: ½Iω².",
  },
  connections: [
    {
      type: "Real use",
      title: "Storing energy in a wheel",
      body: "Some buses and power plants store energy in a fast flywheel.",
      transferQuestion:
        "Is it better to double the mass of the wheel or to double its angular velocity?",
      feedback:
        "Double the angular velocity. Twice the mass gives twice the energy, and twice ω gives four times the energy.",
    },
  ],
  sourceIds: ["ced", "albert6", "fiveable", "princeton"],
});
