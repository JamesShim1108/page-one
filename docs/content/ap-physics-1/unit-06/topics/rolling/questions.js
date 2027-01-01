import { bank as build, question } from "../../../kit.js";

export const bank = build("6.5", [
  question(
    "link",
    2,
    "easy",
    "A wheel with a radius of 0.30 m rolls without slipping. Its center moves at 6 m/s. What is its angular velocity?",
    [
      ["1.8 rad/s", "This multiplies by the radius. Divide by it."],
      ["20 rad/s", null],
      [
        "40 rad/s",
        "This doubles the speed. The top of the wheel moves at 12 m/s, but v_cm = Rω uses the center.",
      ],
      ["6 rad/s", "This would be correct for a radius of 1 m."],
    ],
    "A",
    "v_cm = Rω, so ω = 6/0.30 = 20 rad/s.",
    "Solve v_cm = Rω for ω.",
  ),
  question(
    "race",
    3,
    "easy",
    "A hoop and a solid disk with the same mass and radius roll from rest down the same ramp without slipping. Which one reaches the bottom first?",
    [
      [
        "The hoop, because its mass is at the edge",
        "Mass at the edge puts more energy into the spin and less into the motion.",
      ],
      [
        "Neither, because they have the same mass",
        "The mass cancels. The shape does not.",
      ],
      [
        "Neither, because they lose the same potential energy",
        "They share it in different ways.",
      ],
      ["The disk, because less of its energy goes into the spin", null],
    ],
    "B",
    "The disk has the smaller I for its mass and radius, so more of its energy goes into moving.",
    "Compare the shares of the spin.",
  ),
  question(
    "race",
    3,
    "medium",
    "A solid steel ball and a solid wooden ball of a different size roll from rest down the same ramp without slipping. How do their speeds at the bottom compare?",
    [
      ["They are equal, because the shapes are the same.", null],
      [
        "The larger ball is faster, because it covers more ground in each turn.",
        "The radius cancels as well.",
      ],
      [
        "The smaller ball is faster, because it spins faster.",
        "It does spin faster, but v_cm is the same.",
      ],
      [
        "The steel ball is faster, because it is heavier.",
        "The mass cancels in the energy equation.",
      ],
    ],
    "D",
    "v = √(2gh/(1 + c)), with c = ⅖ for every solid ball.",
    "Which quantities are left after you cancel M and R?",
  ),
  question(
    "link",
    3,
    "medium",
    "A ball rolls down a rough ramp without slipping. How much mechanical energy does friction take from it, in the ideal case?",
    [
      [
        "All of the energy of the spin",
        "Friction gives the torque for the spin. It does not take the energy away.",
      ],
      [
        "An amount equal to the friction times the length of the ramp",
        "That holds for sliding. Here the contact point is at rest.",
      ],
      ["None, because the contact point does not slide", null],
      [
        "Half of the potential energy",
        "The energy is shared between moving and spinning, and nothing is lost.",
      ],
    ],
    "D",
    "The friction is static and acts at a point that is at rest for an instant, so no energy is dissipated.",
    "Does the point of contact slide on the ramp?",
  ),
  question(
    "slip",
    3,
    "medium",
    "A bowling ball slides onto a lane without spinning. Before it begins to roll without slipping, what does friction do?",
    [
      [
        "It makes both its speed and its spin smaller.",
        "The torque of friction makes the spin grow.",
      ],
      [
        "It makes its speed grow and its spin smaller.",
        "Friction points against the sliding, so the ball slows down.",
      ],
      [
        "It has no effect until the ball rolls.",
        "Kinetic friction acts as long as the ball slips.",
      ],
      ["It makes its speed smaller and its spin faster.", null],
    ],
    "A",
    "Kinetic friction points backward. It slows the center and has a torque that spins the ball up, until v_cm = Rω.",
    "Consider the force and the torque one at a time.",
  ),
  question(
    "race",
    2,
    "medium",
    "A solid disk (I = ½MR²) rolls without slipping. What fraction of its kinetic energy is rotational?",
    [
      ["1/2", "This is the factor in I. Compare ¼Mv² with the total."],
      ["1/3", null],
      ["2/3", "This is the share of the moving part."],
      ["1/4", "The rotational part is ¼Mv², but the total is ¾Mv²."],
    ],
    "D",
    "K_rot = ½(½MR²)(v/R)² = ¼Mv². The moving part is ½Mv². Therefore, the share is ¼/(¾) = 1/3.",
    "Write both parts in terms of Mv².",
  ),
  question(
    "race",
    2,
    "hard",
    "A hoop (I = MR²) rolls from rest down a hill that is 2.5 m high, without slipping. How fast is it at the bottom?",
    [
      ["7.1 m/s", "This omits the spin: √(2gh)."],
      ["5.8 m/s", "This is the result for a solid disk."],
      ["5.0 m/s", null],
      ["3.5 m/s", "Check the energy: Mgh = ½Mv² + ½Mv² = Mv²."],
    ],
    "A",
    "For a hoop, both parts are ½Mv². Therefore, gh = v² = 25, and v = 5.0 m/s.",
    "Write ½Iω² in terms of M and v.",
  ),
  question(
    "slip",
    3,
    "hard",
    "A car’s wheels spin on ice, and the car hardly moves. How do Rω and v_cm compare for a wheel, and what type of friction acts?",
    [
      ["Rω > v_cm, and the friction is kinetic.", null],
      ["Rω < v_cm, and the friction is kinetic.", "That fits a locked wheel in a skid."],
      [
        "Rω > v_cm, and the friction is static.",
        "The surfaces slide against each other.",
      ],
      [
        "Rω = v_cm, and the friction is static.",
        "That is true for rolling without slipping.",
      ],
    ],
    "B",
    "The rim moves faster than the car, so the tire slides backward on the ice.",
    "Does the rubber slide on the ice?",
  ),
]);
