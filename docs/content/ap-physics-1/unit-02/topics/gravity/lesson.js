import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How to calculate gravitational force, and how to distinguish weight from apparent weight.",
  minutes: 11,
  learningGoals: [
    "2.6.A Describe the gravitational force between two masses, and the gravitational field.",
    "2.6.B Say when gravity can be treated as constant.",
    "2.6.C Say when apparent weight differs from the gravitational force.",
    "2.6.D Describe inertial mass and gravitational mass.",
  ],
  bigIdea:
    "Gravity grows with each mass and falls with the square of the distance between centers.",
  context:
    "You have used mg for the weight. Here is where g comes from, and why the scale can disagree.",
  sections: [
    section(
      "law",
      "Newton’s law of gravitation",
      [
        "Any two masses attract each other with a force F_g = Gm₁m₂/r². Here r is the distance between their centers of mass, and G = 6.67 × 10⁻¹¹ N·m²/kg². The force acts along the line between the centers.",
        graph(
          "Gravity at r Earth radii from the center",
          "A curve of force against distance that starts high and falls quickly. At 1 radius the force is 1, at 2 it is one quarter, and at 3 it is one ninth.",
          [0, 5],
          [0, 1.2],
          {
            height: 280,
            ticks: { x: 1, y: 0.25 },
            axisLabels: { x: "r", y: "force (share of surface value)" },
            functions: [{ expr: "1/x^2", domain: [1, 5] }],
            points: [
              { at: [1, 1], label: "1", position: "ne" },
              { at: [2, 0.25], label: "1/4", position: "ne" },
              { at: [3, 0.1111], label: "1/9", position: "ne" },
            ],
            interactive: false,
          },
        ),
        "Double the distance, and the force falls to a quarter. Double one of the masses, and the force doubles.",
        [
          "Measure from the center",
          "A satellite that is one Earth radius above the surface is two radii from Earth’s center. The pull on it is 1/4 of the pull at the surface, not zero.",
        ],
      ],
      "Double r, and the force drops to a quarter.",
    ),
    section(
      "field",
      "The gravitational field",
      [
        "The gravitational field g at a point is the gravitational force on a small mass there, divided by that mass. Around a planet of mass M, g = GM/r². It points toward the planet’s center, and its unit is N/kg, which is the same as m/s².",
        "If gravity is the only force on an object, then its acceleration equals g. The mass cancels, so a hammer and a feather fall together on the Moon.",
        "Near Earth’s surface, a change of a few hundred meters hardly changes r, so g is close to a constant 10 N/kg. The gravitational force on an object is then its weight, F_g = mg.",
        table(
          "One planet compared with Earth",
          ["Planet", "g compared with Earth’s"],
          [
            ["Twice the mass, same radius", "2 times"],
            ["Same mass, twice the radius", "1/4"],
            ["Twice the mass, twice the radius", "2/4 = 1/2"],
          ],
        ),
      ],
      "g = GM/r², and weight is mg.",
    ),
    section(
      "apparent",
      "What the scale says",
      [
        "A scale does not measure gravity. It measures how hard it pushes up on you, which is the normal force. This is your apparent weight.",
        "Stand on a scale in an elevator, and write ΣF = ma with up as positive: F_N − mg = ma. So F_N = m(g + a).",
        sort(
          "What does the scale show?",
          "You stand on a scale in an elevator. Compare the reading with mg.",
          ["More than mg", "Equal to mg", "Less than mg"],
          [
            ["The elevator is at rest.", 1, "a = 0, so F_N = mg."],
            ["It moves up and speeds up.", 0, "The acceleration is up."],
            ["It moves up at a constant 4 m/s.", 1, "A constant velocity means a = 0."],
            [
              "It moves up and slows down for a stop.",
              2,
              "The acceleration is down, although the elevator moves up.",
            ],
            [
              "It moves down and slows down for a stop.",
              0,
              "The acceleration is up, against the motion.",
            ],
          ],
        ),
        "If the elevator falls freely, a = −g and F_N = 0. You feel weightless. Astronauts in orbit feel the same, and gravity still pulls on them strongly. They and their ship are falling together.",
      ],
      "Look at the acceleration, not at the velocity.",
    ),
    section(
      "masses",
      "Two kinds of mass",
      [
        "Inertial mass says how hard it is to change an object’s motion. It is the m in F = ma. Gravitational mass says how strongly gravity pulls on an object. It is the m in F_g = mg. Experiments show that the two are equal, which is why all objects fall with the same acceleration.",
        "The equivalence principle says that inside a closed box, you cannot tell whether you stand on a planet or accelerate through empty space.",
      ],
      "The two masses are equal.",
    ),
  ],
  terms: {
    "Gravitational field":
      "The gravitational force per unit of mass at a point, in N/kg.",
    Weight: "The gravitational force on an object, mg near the surface of a planet.",
    "Apparent weight":
      "The size of the normal force on an object, which is what a scale reads.",
    "Inertial mass": "A measure of how much an object resists a change in its motion.",
    "Equivalence principle":
      "The idea that an observer cannot tell the effect of an acceleration from the effect of a gravitational field.",
  },
  connections: [
    {
      type: "Same idea, new place",
      title: "A smaller planet",
      body: "Mars has about 0.11 of Earth’s mass and 0.53 of its radius.",
      transferQuestion: "Estimate g on Mars, compared with Earth.",
      feedback:
        "0.11 ÷ 0.53² = 0.39. A person weighs a little less than 40% as much there, and has the same mass.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
