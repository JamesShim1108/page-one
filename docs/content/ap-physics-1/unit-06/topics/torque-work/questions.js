import { bank as build, question, stimulus, graph } from "../../../kit.js";

export const bank = build("6.2", [
  question(
    "work",
    2,
    "easy",
    "A torque of 8 N·m turns a wheel through 5 rad. How much work does it do?",
    [
      ["1.6 J", "This divides the torque by the angle."],
      ["40 J", null],
      ["13 J", "Work is a product, not a sum."],
      ["251 J", "The angle is already in radians. Do not multiply by 2π."],
    ],
    "A",
    "W = τΔθ = 8(5) = 40 J.",
    "Multiply the torque by the angle in radians.",
  ),
  question(
    "work",
    2,
    "medium",
    "A motor exerts a torque of 10 N·m on a drum for 3 full turns. How much work does it do?",
    [
      ["30 J", "This uses turns in place of radians."],
      ["94 J", "One turn is 2π radians, not π."],
      ["3.3 J", "This divides the torque by the number of turns."],
      ["190 J", null],
    ],
    "B",
    "Δθ = 3(2π) = 18.8 rad, and W = 10(18.8) = 188 J, or about 190 J.",
    "Change the turns into radians.",
  ),
  question(
    "work",
    3,
    "easy",
    "The brake pads of a bicycle exert a torque against the turning of a wheel. What is true of the work of this torque on the wheel?",
    [
      ["It is negative, and it lowers the wheel’s kinetic energy.", null],
      [
        "It is zero, because the pads do not move with the wheel.",
        "The wheel turns through an angle while the torque acts.",
      ],
      [
        "It is zero, because friction is not conservative.",
        "Nonconservative forces and torques can do work.",
      ],
      [
        "It is positive, because the wheel is still turning.",
        "The torque points against the turning.",
      ],
    ],
    "D",
    "The torque and the angular displacement have opposite directions, so W < 0.",
    "Does the wheel gain energy or lose it?",
  ),
  question(
    "graph",
    2,
    "medium",
    "How much work does the torque do from 0 to 9 rad?",
    [
      ["108 J", "This uses 12 N·m for the whole turn."],
      ["60 J", "This leaves out the first 4 rad."],
      ["84 J", null],
      ["54 J", "This is a triangle over the whole 9 rad."],
    ],
    "D",
    "½(4)(12) + 5(12) = 24 + 60 = 84 J.",
    "Split the area into a triangle and a rectangle.",
    stimulus(
      graph(
        "Torque on a wheel",
        "A graph of torque against angle. The torque rises in a straight line from 0 to 12 N·m at 4 rad and then stays at 12 N·m until 9 rad.",
        [0, 10],
        [0, 15],
        {
          height: 270,
          ticks: { x: 1, y: 3 },
          axisLabels: { x: "θ (rad)", y: "τ (N·m)" },
          segments: [
            { from: [0, 0], to: [4, 12] },
            { from: [4, 12], to: [9, 12] },
          ],
          points: [{ at: [4, 12] }],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "work",
    2,
    "medium",
    "A net torque of 6 N·m acts on a wheel (I = 3 kg·m²) that starts from rest. What is its angular velocity after it turns through 9 rad?",
    [
      ["18 rad/s", "This is the work divided by I. Remember the ½ and the square."],
      ["54 rad/s", "This is the work in joules."],
      ["4.2 rad/s", "This leaves out the ½ in ½Iω²."],
      ["6.0 rad/s", null],
    ],
    "A",
    "W = 54 J = ½(3)ω², so ω² = 36, and ω = 6.0 rad/s.",
    "Set the work equal to ½Iω².",
  ),
  question(
    "graph",
    3,
    "medium",
    "Which area gives the work done by a torque?",
    [
      [
        "The area under a graph of torque against time",
        "That area is the change in angular momentum.",
      ],
      ["The area under a graph of torque against angle", null],
      [
        "The area under a graph of angular momentum against time",
        "This area has no use here. Work is torque times angle.",
      ],
      [
        "The area under a graph of angular velocity against time",
        "That area is the angle turned.",
      ],
    ],
    "D",
    "W = τΔθ, so the axes must be torque and angle.",
    "Which two quantities multiply to give work?",
  ),
  question(
    "work",
    3,
    "hard",
    "The same net torque acts on two wheels at rest, and each turns through the same angle. Wheel P has twice the rotational inertia of wheel Q. How do they compare at the end?",
    [
      [
        "P has more kinetic energy, because its inertia is larger.",
        "The work is the same for both, so the kinetic energies are equal.",
      ],
      [
        "They have the same angular velocity.",
        "With the same energy, the larger inertia turns more slowly.",
      ],
      ["They have the same kinetic energy, and Q turns faster.", null],
      [
        "Q has more kinetic energy, because it turns faster.",
        "It turns faster, but its inertia is smaller.",
      ],
    ],
    "D",
    "W = τΔθ is equal for both, so ½Iω² is equal. The smaller I needs the larger ω.",
    "Compare the work done on each wheel first.",
  ),
  question(
    "work",
    2,
    "hard",
    "A string is pulled with 20 N and unwinds 3 m from the rim of a wheel (I = 0.30 kg·m²) that starts from rest. There is no friction. What is the angular velocity of the wheel at the end?",
    [
      ["20 rad/s", null],
      ["14 rad/s", "This leaves out the ½ in ½Iω²."],
      [
        "It cannot be found without the radius.",
        "The work of the pull is Fd, and that is enough.",
      ],
      ["200 rad/s", "This leaves out the ½ and the root."],
    ],
    "D",
    "The pull does 20(3) = 60 J of work. ½(0.30)ω² = 60, so ω² = 400, and ω = 20 rad/s.",
    "How much work does the hand do on the string?",
  ),
]);
