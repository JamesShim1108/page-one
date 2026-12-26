import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.6", {
  summary:
    "Two quantities stay the same along an orbit. They explain why a comet races past the Sun and crawls far away from it.",
  minutes: 9,
  learningGoals: [
    "6.6.A Describe the motion of two objects that interact only through gravity.",
  ],
  bigIdea:
    "In any orbit, the total mechanical energy and the angular momentum are constant.",
  context:
    "You met circular orbits in Topic 2.9. Now conservation laws take over, and orbits can be stretched.",
  sections: [
    section(
      "circle",
      "Circular orbits",
      [
        "If a satellite has much less mass than the planet, the planet hardly moves, and only the satellite’s motion matters. In a circular orbit the distance r and the speed v are constant. So the kinetic energy, the potential energy, the total energy, and the angular momentum are all constant.",
        "From GMm/r² = mv²/r you get K = GMm/(2r). The potential energy is U = −GMm/r. The total is E = −GMm/(2r). It is negative, which means that the satellite is bound to the planet.",
      ],
      "In a circle, everything is constant.",
    ),
    section(
      "ellipse",
      "Elliptical orbits",
      [
        "Most orbits are ellipses. The satellite comes closer and moves away again. Gravity always points at the planet, so it has no torque about the planet, and L is constant. No outside force does work on the pair, so E is constant.",
        graph(
          "An elliptical orbit",
          "An ellipse with a planet at one focus, on the right side of the center. The nearest point is on the right, and the farthest point is on the left. The velocity arrow at the nearest point is three times as long as the one at the farthest point.",
          [-7.5, 8],
          [-4.6, 5.4],
          {
            height: 280,
            axes: false,
            tickLabels: false,
            grid: false,
            parametric: [{ x: "4cos(t)", y: "3.46sin(t)", domain: [0, "2pi"], color: 4 }],
            segments: [
              { from: [4, 0], to: [4, 3.9], arrow: true },
              { from: [-4, 0], to: [-4, -1.3], arrow: true, color: 2 },
            ],
            points: [
              { at: [2, 0], label: "planet", position: "s" },
              { at: [4, 0], label: "near: fast", position: "se" },
              { at: [-4, 0], label: "far: slow", position: "nw" },
            ],
            interactive: false,
          },
        ),
        "At the near point and the far point, the velocity is at a right angle to the line to the planet. So L = mrv there, and r₁v₁ = r₂v₂. Three times as far means one third of the speed.",
        table(
          "From the far point to the near point",
          ["Quantity", "What it does"],
          [
            ["Distance r", "Gets smaller"],
            ["Potential energy U", "Gets smaller (more negative)"],
            ["Kinetic energy K", "Gets larger"],
            ["Total energy E", "Stays the same"],
            ["Angular momentum L", "Stays the same"],
          ],
        ),
        sort(
          "Constant or changing?",
          "A comet moves around the Sun in a long ellipse.",
          ["Constant", "Changing"],
          [
            ["Its speed", 1, "It is fastest when it is closest to the Sun."],
            [
              "Its angular momentum about the Sun",
              0,
              "Gravity has no torque about the Sun.",
            ],
            ["The potential energy of the comet and the Sun", 1, "The distance changes."],
            [
              "The total mechanical energy",
              0,
              "Only gravity acts, and it is a conservative force.",
            ],
            ["The gravitational force on it", 1, "It depends on the distance."],
          ],
        ),
      ],
      "In an ellipse, E and L are constant.",
    ),
    section(
      "escape",
      "Escape velocity",
      [
        "Throw a rock hard enough, and it never comes back. The least speed for this is the escape velocity. At that speed the total energy is exactly zero: ½mv² − GMm/r = 0, so v_esc = √(2GM/r).",
        "The mass of the rock cancels. A rock at exactly this speed slows down all the way, and its speed comes closer and closer to zero as the distance grows without limit. From Earth’s surface, v_esc is about 11 km/s.",
        "Compare it with the speed of a circular orbit at the same distance, √(GM/r). The escape velocity is √2 times as large.",
      ],
      "Escape: total energy = 0.",
    ),
  ],
  terms: {
    "Escape velocity":
      "The least speed at which an object can move away from a planet or star and never fall back, if only gravity acts.",
    "Elliptical orbit": "An oval orbit with the central object at one focus.",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "Sweeping areas",
      body: "The constant L of an orbit is another form of a law that Kepler found: a planet’s line to the Sun sweeps equal areas in equal times.",
      transferQuestion: "In which part of its orbit does a planet move fastest?",
      feedback:
        "Where it is closest to the Sun. The line is short there, so it has to turn faster to sweep the same area. The exam does not ask for this law by name, but the reasoning with L is the same.",
    },
  ],
  sourceIds: ["ced", "albert6", "fiveable", "princeton"],
});
