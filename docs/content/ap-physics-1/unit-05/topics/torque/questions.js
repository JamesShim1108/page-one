import { bank as build, question } from "../../../kit.js";

export const bank = build("5.3", [
  question(
    "define",
    2,
    "easy",
    "A 20 N force is applied to a door at a right angle, 0.80 m from the hinges. What is the torque?",
    [
      ["25 N·m", "This divides the force by the distance."],
      ["16 N·m", null],
      ["21 N·m", "This adds the force and the distance."],
      ["0 N·m", "That would be correct for a push straight toward the hinges."],
    ],
    "A",
    "τ = rF sin 90° = 0.80(20) = 16 N·m.",
    "Multiply the force by the distance from the axis.",
  ),
  question(
    "define",
    3,
    "easy",
    "Which push on a door gives the largest torque about the hinges? All pushes have the same size.",
    [
      [
        "At the middle of the door, at a right angle to it",
        "The distance from the hinges is only half as large.",
      ],
      [
        "At the handle, straight toward the hinges",
        "The line of this force passes through the axis, so there is no torque.",
      ],
      ["At the hinges, at a right angle to the door", "At the axis, r = 0."],
      ["At the handle, at a right angle to the door", null],
    ],
    "B",
    "The torque is largest when both r and sin θ are as large as possible.",
    "Compare the distance and the angle in each case.",
  ),
  question(
    "define",
    2,
    "medium",
    "A 50 N force acts at the end of a 0.40 m wrench, at 30° to the wrench. What is the torque?",
    [
      ["10 N·m", null],
      ["17 N·m", "This uses the cosine, which gives the part along the wrench."],
      ["12 N·m", "This multiplies by tan 30°."],
      ["20 N·m", "This is for a force at a right angle."],
    ],
    "D",
    "τ = rF sin θ = 0.40(50)(0.50) = 10 N·m.",
    "Only the part of the force across the wrench turns it.",
  ),
  question(
    "lever",
    3,
    "medium",
    "What is the lever arm of a force?",
    [
      [
        "The distance from the axis to the center of mass",
        "This distance matters for the weight only.",
      ],
      ["The length of the entire object", "A force can act anywhere on the object."],
      ["The shortest distance from the axis to the force’s line", null],
      [
        "The distance from one end of the object to the force",
        "Measure from the axis, not from an end.",
      ],
    ],
    "A",
    "The lever arm is measured at a right angle to the line along which the force acts. It equals r sin θ.",
    "Consider the word “shortest.”",
  ),
  question(
    "lever",
    2,
    "medium",
    "A seesaw pivots at its center. A 300 N child sits 2.0 m to the left of the pivot, and a 400 N child sits 1.2 m to the right. What is the net torque about the pivot?",
    [
      [
        "1,080 N·m, clockwise",
        "The two torques turn in opposite directions, so subtract them.",
      ],
      [
        "120 N·m, clockwise",
        "The size is correct. Compare 600 with 480 to find the direction.",
      ],
      [
        "100 N·m, clockwise",
        "This subtracts the weights. Multiply by the distances first.",
      ],
      ["120 N·m, counterclockwise", null],
    ],
    "B",
    "Left: 300(2.0) = 600 N·m counterclockwise. Right: 400(1.2) = 480 N·m clockwise. The net is 120 N·m counterclockwise.",
    "Find each torque with its direction, and then combine them.",
  ),
  question(
    "diagram",
    3,
    "easy",
    "Why is a dot not enough to show the forces on a beam that may rotate?",
    [
      ["The beam has more mass than a dot.", "A dot can stand for any mass."],
      ["The torque depends on where each force acts.", null],
      ["Gravity does not act on a beam.", "It does, at the center of mass."],
      ["Forces on a beam are not vectors.", "Every force is a vector."],
    ],
    "C",
    "The same force gives a different torque at a different place, so the drawing must show the place.",
    "Which part of τ = rF sin θ cannot be seen with a dot?",
  ),
  question(
    "diagram",
    3,
    "medium",
    "A uniform beam is hinged to a wall at its left end. Where does its weight act on the force diagram, and what does it do about the hinge?",
    [
      [
        "At the hinge, and it gives no torque",
        "The weight acts at the center of mass, which is not at the hinge.",
      ],
      [
        "At the right end, and it gives a clockwise torque",
        "The direction is correct, but the mass is not all at the end.",
      ],
      ["At its middle, and it gives a clockwise torque", null],
      [
        "At its middle, and it gives no torque",
        "The middle is half a length away from the hinge.",
      ],
    ],
    "A",
    "The center of mass of a uniform beam is its middle. A downward force to the right of the axis turns the beam clockwise.",
    "Where is the center of mass?",
  ),
  question(
    "lever",
    2,
    "hard",
    "A 2 m rod is hinged at its left end. A 30 N force acts at its right end, straight up. A 40 N force acts at its middle, straight down. The rod is level, and its weight can be ignored. What is the net torque about the hinge?",
    [
      ["20 N·m counterclockwise", null],
      ["100 N·m counterclockwise", "The two torques have opposite directions."],
      ["20 N·m clockwise", "Check which of the two torques is larger."],
      ["10 N·m clockwise", "This subtracts the forces and omits the distances."],
    ],
    "B",
    "Up at the end: 2(30) = 60 N·m counterclockwise. Down at the middle: 1(40) = 40 N·m clockwise. The net is 20 N·m counterclockwise.",
    "The smaller force has the longer arm.",
  ),
]);
