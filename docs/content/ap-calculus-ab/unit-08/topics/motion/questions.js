import { bank as build, question, stimulus, graph } from "../../../kit.js";

const vgraph = stimulus(
  graph(
    "The graph of v on the interval 0 ≤ t ≤ 8",
    "Line segments that go from (0, 0) up to (2, 3), down through (4, 0) to (6, −3), and up to (8, 0).",
    [-0.4, 8.8],
    [-4, 4],
    {
      height: 260,
      ticks: { x: 1, y: 1 },
      axisLabels: { x: "t", y: "v(t)" },
      segments: [
        { from: [0, 0], to: [2, 3] },
        { from: [2, 3], to: [6, -3] },
        { from: [6, -3], to: [8, 0] },
      ],
      points: [{ at: [2, 3] }, { at: [4, 0] }, { at: [6, -3] }],
    },
  ),
);

export const bank = build("8.2", [
  question(
    "displacement",
    1,
    "easy",
    "A particle moves along a line with velocity v(t). Which expression gives its displacement from t = 1 to t = 5?",
    [
      ["v(5) − v(1)", "This is the change in velocity."],
      ["∫[1, 5] v(t) dt", null],
      ["∫[1, 5] |v(t)| dt", "This is the total distance."],
      ["(v(1) + v(5))/2", "This averages two velocities."],
    ],
    "A",
    "The integral of velocity is the change in position.",
    "Displacement is the change in position.",
  ),
  question(
    "distance",
    4,
    "easy",
    "Which expression gives the total distance that the particle travels from t = 1 to t = 5?",
    [
      [
        "|∫[1, 5] v(t) dt|",
        "This is the size of the displacement. Motion back and forth would still cancel.",
      ],
      ["∫[1, 5] v(t) dt", "This is the displacement."],
      ["∫[1, 5] |a(t)| dt", "This uses acceleration."],
      ["∫[1, 5] |v(t)| dt", null],
    ],
    "C",
    "Speed is |v(t)|, and the integral of speed is distance.",
    "The absolute value must be taken before anything can cancel.",
  ),
  question(
    "position",
    1,
    "easy",
    "A particle has position x(0) = 4 and velocity v(t) = 2t. What is its position at t = 3?",
    [
      ["13", null],
      ["6", "This is the velocity at t = 3."],
      ["10", "This adds 4 to the velocity."],
      ["9", "This is the displacement. Add the starting position."],
    ],
    "B",
    "x(3) = 4 + ∫[0, 3] 2t dt = 4 + 9 = 13.",
    "Start value plus change.",
  ),
  question(
    "distance",
    1,
    "medium",
    "A particle has velocity v(t) = 2t − 6 for 0 ≤ t ≤ 5. What total distance does it travel?",
    [
      ["5", "This is the size of the displacement, which is −5."],
      ["9", "This is only the distance from t = 0 to t = 3."],
      ["13", null],
      ["25", "This omits the −6."],
    ],
    "A",
    "v changes sign at t = 3. The particle goes 9 units back and then 4 units forward: 9 + 4 = 13.",
    "Find when v = 0. Integrate on each side, and add the sizes.",
  ),
  question(
    "displacement",
    1,
    "medium",
    "Which is the displacement of the particle with v(t) = 2t − 6 from t = 0 to t = 5?",
    [
      ["13", "This is the total distance."],
      ["5", "The particle finishes behind where it started, so the sign is negative."],
      ["4", "This is the change from t = 3 to t = 5."],
      ["−5", null],
    ],
    "B",
    "The integral of 2t − 6 is t² − 6t. From 0 to 5, it is 25 − 30 = −5.",
    "Do not split the interval. Let the parts cancel.",
  ),
  question(
    "position",
    1,
    "medium",
    "A particle has acceleration a(t) = 6t and velocity v(1) = 5. What is its velocity at t = 2?",
    [
      ["9", "This is only the change in velocity."],
      ["14", null],
      ["17", "This adds a(2) to v(1)."],
      ["12", "This is the acceleration at t = 2."],
    ],
    "C",
    "v(2) = 5 + ∫[1, 2] 6t dt = 5 + (12 − 3) = 14.",
    "The integral of acceleration is the change in velocity.",
  ),
  question(
    "speed",
    3,
    "hard",
    "At t = 2, a particle has v(2) = −3 and a(2) = −1. Is it speeding up or slowing down at t = 2?",
    [
      [
        "Slowing down, because the acceleration is negative",
        "You must compare the signs of both.",
      ],
      [
        "Slowing down, because the velocity is negative",
        "This indicates only the direction.",
      ],
      ["Speeding up, because the signs are the same", null],
      [
        "Neither one, because it is moving to the left",
        "It can speed up in either direction.",
      ],
    ],
    "A",
    "When velocity and acceleration have the same sign, speed increases. The velocity is going from −3 to more negative values.",
    "Is the size of the velocity growing or shrinking?",
  ),
  question(
    "position",
    3,
    "hard",
    "The graph shows the velocity of a particle that starts at x(0) = 2. When is the particle farthest to the right for 0 ≤ t ≤ 8?",
    [
      ["At t = 4, because the velocity changes from positive to negative there", null],
      [
        "At t = 8, because the interval of time ends there",
        "From t = 4 to t = 8, it moves left.",
      ],
      [
        "At t = 6, because the velocity has its least value there",
        "It is moving left fastest at that time.",
      ],
      [
        "At t = 2, because the velocity has its greatest value there",
        "The particle is still moving immediately after that.",
      ],
    ],
    "B",
    "The particle moves right while v > 0, until t = 4, and then moves left. Therefore, its position has its maximum at t = 4.",
    "Position is greatest when the particle turns around from right to left.",
    vgraph,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "speed",
    2,
    "easy",
    "At t = 5, a particle on the x-axis has v(5) = 6 and a(5) = −2. What is the particle doing at t = 5?",
    [
      ["Moving to the right and slowing down", null],
      [
        "Moving to the left and slowing down",
        "The velocity gives the direction, and it is positive.",
      ],
      [
        "Moving to the right and speeding up",
        "The velocity and the acceleration have opposite signs.",
      ],
      [
        "Moving to the left and speeding up",
        "A negative acceleration does not mean that the particle moves to the left.",
      ],
    ],
    "B",
    "A positive velocity means motion to the right. The signs of v and a are opposite, so the speed is decreasing.",
    "Velocity gives the direction. Compare the two signs to find the change in speed.",
    { bookOnly: true },
  ),
]);
