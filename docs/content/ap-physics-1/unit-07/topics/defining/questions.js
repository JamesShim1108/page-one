import { bank as build, question, stimulus, table } from "../../../kit.js";

export const bank = build("7.1", [
  question(
    "restoring",
    3,
    "easy",
    "What makes a motion simple harmonic?",
    [
      [
        "The object moves at a constant speed between two points.",
        "In SHM the speed changes all the time.",
      ],
      ["The restoring force is proportional to the displacement.", null],
      [
        "The object repeats its motion in equal times.",
        "This is true of all periodic motion. SHM needs more.",
      ],
      [
        "The force on the object is constant and points to the middle.",
        "The force has to grow with the displacement.",
      ],
    ],
    "A",
    "F = −kx: twice as far from equilibrium means twice the force back.",
    "What does Hooke’s law say?",
  ),
  question(
    "restoring",
    2,
    "easy",
    "A 2 kg block on a spring with k = 50 N/m is 0.20 m to the right of equilibrium. What is its acceleration?",
    [
      [
        "5 m/s² to the right",
        "The size is right, but the force points back to equilibrium.",
      ],
      ["10 m/s² to the left", "This is the force in newtons. Divide it by the mass."],
      ["25 m/s² to the left", "This leaves out the displacement."],
      ["5 m/s² to the left", null],
    ],
    "B",
    "F = kx = 10 N to the left, and a = 10/2 = 5 m/s² to the left.",
    "Find the force first. Which way does a stretched spring pull?",
  ),
  question(
    "which",
    3,
    "easy",
    "Which motion is very close to simple harmonic motion?",
    [
      ["A pendulum that swings through a small angle", null],
      [
        "A child who runs back and forth between two trees",
        "No restoring force is proportional to the displacement.",
      ],
      ["The tip of a clock’s second hand", "It moves around a circle."],
      ["A ball that bounces on a floor", "In the air the force is constant."],
    ],
    "C",
    "For small angles, the restoring torque is nearly proportional to the angle.",
    "Which one has an equilibrium and a force that grows with distance from it?",
  ),
  question(
    "restoring",
    3,
    "medium",
    "Where is the net force on a block in SHM the greatest?",
    [
      ["At equilibrium, where it moves fastest", "At equilibrium the net force is zero."],
      [
        "Halfway between equilibrium and an end",
        "The force keeps growing until the end.",
      ],
      ["At the ends, where its displacement is greatest", null],
      [
        "It is the same at every point.",
        "The force is proportional to the displacement.",
      ],
    ],
    "A",
    "F = −kx has its largest size where x is largest.",
    "Which position makes kx as large as possible?",
  ),
  question(
    "which",
    3,
    "medium",
    "A block hangs at rest from a vertical spring. It is pulled down a little and let go. Around which position does it oscillate?",
    [
      [
        "The position where the spring is relaxed",
        "There gravity still pulls down, so the net force is not zero.",
      ],
      ["The lowest position that it reaches", "This is one end of the motion."],
      ["The floor below the block", "The floor does not act on the block."],
      ["The position where it first hung at rest", null],
    ],
    "B",
    "There the spring force balances gravity, so the net force is zero. This is the equilibrium position.",
    "Where is the net force zero?",
  ),
  question(
    "restoring",
    3,
    "medium",
    "In F = −kx, what does the minus sign mean?",
    [
      [
        "The force is always smaller than zero.",
        "For a negative x, the force is positive.",
      ],
      ["The force is opposite to the displacement.", null],
      ["The spring loses energy as it moves.", "An ideal spring does not lose energy."],
      [
        "The force slows the object down all the time.",
        "On the way to the middle, the force speeds it up.",
      ],
    ],
    "C",
    "If x is to the right, the force is to the left, and the other way around.",
    "Compare the directions of F and x on both sides.",
  ),
  question(
    "which",
    3,
    "hard",
    "A pendulum is pulled aside to 80° and let go. Why is its motion not simple harmonic?",
    [
      ["It does not repeat its motion.", "Without friction it does repeat."],
      ["It has no equilibrium position.", "Its lowest point is the equilibrium."],
      ["Its restoring torque is not proportional to such a large angle.", null],
      ["Its mass is too large for its cord.", "The mass does not matter."],
    ],
    "A",
    "The torque is proportional to sin θ. Only for small angles is sin θ close to θ.",
    "When is sin θ about equal to θ?",
  ),
  question(
    "restoring",
    2,
    "medium",
    "Do the data fit simple harmonic motion? If so, what is the constant k?",
    [
      ["Yes, with k = 60 N/m", null],
      [
        "Yes, with k = 0.60 N/m",
        "Divide the force by the displacement. Do not multiply.",
      ],
      ["Yes, with k = −60 N/m", "The slope is −60 N/m, but the constant k is positive."],
      [
        "No, because the force changes its sign",
        "The sign has to change, since the force points back to the middle.",
      ],
    ],
    "D",
    "F is proportional to x and points the other way. k = 6.0/0.10 = 60 N/m.",
    "Is F/x the same for every row?",
    stimulus(
      table(
        "Net force on a cart at different positions",
        ["x (m)", "F (N)"],
        [
          ["−0.10", "+6.0"],
          ["−0.05", "+3.0"],
          ["0", "0"],
          ["0.05", "−3.0"],
          ["0.10", "−6.0"],
        ],
      ),
    ),
  ),
]);
