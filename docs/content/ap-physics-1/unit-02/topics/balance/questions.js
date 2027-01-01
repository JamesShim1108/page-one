import { bank as build, question } from "../../../kit.js";

export const bank = build("2.4", [
  question(
    "first",
    3,
    "easy",
    "A hockey puck slides over frictionless ice at 8 m/s. What force is needed to keep it moving at 8 m/s in a straight line?",
    [
      [
        "A small constant force in the direction of motion",
        "This force would speed the puck up.",
      ],
      ["No force in the direction of motion", null],
      [
        "A force that shrinks as the puck moves",
        "Any net force would change the velocity.",
      ],
      ["A force equal to the weight of the puck", "The ice already balances the weight."],
    ],
    "A",
    "With zero net force, the velocity remains constant. Motion does not need a force. A change of motion does.",
    "What would a net force do to the puck?",
  ),
  question(
    "first",
    2,
    "easy",
    "A worker pushes a 30 kg box across a level floor at a constant 1.5 m/s with a horizontal force of 90 N. What is the magnitude of the friction force on the box?",
    [
      ["45 N", "This multiplies mass and velocity. That is not a force."],
      ["300 N", "This is the weight of the box."],
      ["0 N", "Then the box would speed up under the worker’s push."],
      ["90 N", null],
    ],
    "B",
    "The velocity is constant, so the net force is zero. Friction balances the push.",
    "What does a constant velocity say about the net force?",
  ),
  question(
    "equilibrium",
    2,
    "medium",
    "A picture with a weight of 40 N hangs from two cords. Each makes a 30° angle with the horizontal. What is the tension in each cord?",
    [
      ["40 N", null],
      ["23 N", "This uses cos 30° in place of sin 30°."],
      ["80 N", "This omits that there are two cords."],
      [
        "20 N",
        "This would be correct for two vertical cords. Here only part of each tension points up.",
      ],
    ],
    "D",
    "2F_T sin 30° = 40 N, and sin 30° = 0.50, so F_T = 40 N.",
    "Only the vertical parts of the tensions hold the picture up.",
  ),
  question(
    "one",
    3,
    "medium",
    "A ball is thrown at an angle. Air resistance is negligible. Which of the following statements about the forces on it is correct?",
    [
      [
        "They balance in both directions, because the ball moves freely.",
        "Gravity acts down, and nothing balances it.",
      ],
      [
        "They balance in the vertical direction only.",
        "Vertically there is only gravity, with nothing against it.",
      ],
      ["They balance in the horizontal direction only.", null],
      [
        "They balance in neither direction, because the ball is moving.",
        "With no horizontal force, the horizontal sum is zero.",
      ],
    ],
    "D",
    "No force acts horizontally, so v_x is constant. Gravity acts vertically, so v_y changes.",
    "Consider one axis at a time.",
  ),
  question(
    "equilibrium",
    2,
    "medium",
    "Three horizontal forces act on a ring that is at rest: 30 N to the east, 40 N to the north, and a third force. What is the size of the third force?",
    [
      ["70 N", "Perpendicular forces do not add like plain numbers."],
      ["10 N", "This subtracts the forces as if they were on one line."],
      ["35 N", "This is the average of the two."],
      ["50 N", null],
    ],
    "B",
    "The third force balances the sum of the other two, which has the size √(30² + 40²) = 50 N. It points to the southwest.",
    "Add the two perpendicular forces first.",
  ),
  question(
    "first",
    3,
    "medium",
    "A crate rides on the back of a flatbed truck. The truck brakes hard, and the crate slides forward along the bed. How does an observer on the road explain this?",
    [
      [
        "A forward force acts on the crate when the truck brakes.",
        "No object pushes the crate forward.",
      ],
      ["The crate keeps moving while the truck slows down.", null],
      [
        "The crate loses its inertia when the truck brakes.",
        "Inertia is the reason that it keeps going.",
      ],
      [
        "The truck pushes the crate forward as the truck slows down.",
        "The only horizontal force from the truck is friction, and it points backward.",
      ],
    ],
    "A",
    "By the first law, the crate tends to keep its velocity. The friction is not enough to slow it as quickly as the truck.",
    "Which one of the two changes its velocity more?",
  ),
  question(
    "equilibrium",
    3,
    "medium",
    "Which object is in translational equilibrium?",
    [
      [
        "A ball at the highest point of a vertical throw",
        "Its velocity is zero for an instant, but the net force on it is its weight.",
      ],
      [
        "A car that rounds a circular curve at a steady speed",
        "Its direction changes, so there is a net force.",
      ],
      [
        "A parachutist who falls straight down at a constant 5 m/s with an open parachute",
        null,
      ],
      [
        "A stone just after it is dropped from rest",
        "Its velocity is zero at that instant, but it is accelerating.",
      ],
    ],
    "B",
    "A constant velocity means that the net force is zero. Air resistance balances the weight.",
    "Look for zero acceleration, not for zero velocity.",
  ),
  question(
    "equilibrium",
    2,
    "hard",
    "A 50 N block is held at rest on a smooth 37° ramp by a cord that is parallel to the ramp. (sin 37° = 0.60, cos 37° = 0.80) What are the tension and the normal force?",
    [
      ["Tension 30 N, normal force 40 N", null],
      ["Tension 40 N, normal force 30 N", "The sine and the cosine are switched."],
      [
        "Tension 30 N, normal force 50 N",
        "The tension is correct. The ramp balances only the part of the weight into it.",
      ],
      [
        "Tension 50 N, normal force 50 N",
        "Each of the two balances only a part of the weight.",
      ],
    ],
    "C",
    "Along the ramp: F_T = 50(0.60) = 30 N. At a right angle to it: F_N = 50(0.80) = 40 N.",
    "Write one balance along the ramp and one across it.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "one",
    3,
    "medium",
    "A car brakes hard, and a loose ball on the seat rolls forward. What is the best explanation?",
    [
      [
        "A forward force acts on the ball when the car brakes.",
        "No object pushes the ball forward.",
      ],
      ["The ball keeps its velocity while the car slows down.", null],
      [
        "The ball has no inertia, so it cannot stay in place.",
        "Inertia is the reason that the ball keeps moving.",
      ],
      [
        "The brakes act on the ball and the car in the same way.",
        "The brakes slow the car. Almost nothing slows the ball.",
      ],
    ],
    "A",
    "Almost no net force acts on the ball, so it continues at the speed that the car had.",
    "Describe the motion as a person on the sidewalk would see it.",
    { bookOnly: true },
  ),
]);
