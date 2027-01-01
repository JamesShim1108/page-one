import { bank as build, question, stimulus, table } from "../../../kit.js";

const velocityGraph = stimulus({
  type: "graph",
  caption: "The velocity v(t) of a particle on a line, for 0 ≤ t ≤ 4",
  alt: "A parabola that opens up. It starts at 3 when t = 0, crosses the t-axis at t = 1, reaches its lowest value of −1 at t = 2, crosses the axis again at t = 3, and ends at 3 when t = 4.",
  window: { x: [-0.5, 5], y: [-2, 4] },
  ticks: { x: 1, y: 1 },
  axisLabels: { x: "t", y: "v(t)" },
  functions: [
    {
      expr: "t^2 - 4t + 3",
      variable: "t",
      domain: [0, 4],
      endpoints: ["closed", "closed"],
    },
  ],
});

const velocityTable = stimulus(
  table(
    "Velocity of a particle (data made up for practice)",
    ["t (seconds)", "0", "2", "5", "7"],
    [["v(t) (meters per second)", "4", "7", "1", "−3"]],
  ),
);

export const bank = build("4.2", [
  question(
    "three-functions",
    1,
    "easy",
    "A particle moves along the x-axis with position x(t) = t² − 4t + 3. What is its velocity at t = 3?",
    [
      ["0", "This is x(3), the position."],
      ["2", null],
      ["6", "The derivative of −4t is −4, so subtract 4."],
      ["−4", "This is the velocity at t = 0."],
    ],
    "A",
    "v(t) = 2t − 4, so v(3) = 2.",
    "Differentiate first, and then substitute t = 3.",
  ),
  question(
    "three-functions",
    1,
    "easy",
    "A particle has velocity v(t) = 3t² − 12 for t ≥ 0. When is the particle at rest?",
    [
      ["t = 0", "v(0) = −12. The acceleration is 0 at this time."],
      ["t = 4", "This solves 3t = 12 and omits the square."],
      ["t = 12", "This is not a zero of v(t)."],
      ["t = 2", null],
    ],
    "A",
    "At rest means v(t) = 0. 3t² = 12 gives t² = 4, and t ≥ 0 leaves t = 2.",
    "Set the velocity equal to 0. Setting its derivative equal to 0 finds where the acceleration is 0.",
  ),
  question(
    "speeding-up",
    3,
    "easy",
    "At t = 2, a particle has velocity −3 and acceleration 4. What is happening to its speed at t = 2?",
    [
      ["It is decreasing, because velocity and acceleration have opposite signs.", null],
      [
        "It is increasing, because the acceleration is positive.",
        "A positive acceleration means that the velocity is increasing, here from −3 toward 0.",
      ],
      [
        "It is decreasing, because the velocity is negative.",
        "The conclusion is correct, but the reason needs both signs.",
      ],
      [
        "It is increasing, because 4 is greater than 3.",
        "The sizes of v and a are not compared. Only the signs matter.",
      ],
    ],
    "C",
    "The velocity is negative and the acceleration is positive. The signs are opposite, so the particle is slowing down.",
    "The reason must mention both velocity and acceleration.",
  ),
  question(
    "three-functions",
    1,
    "medium",
    "The position of a particle is x(t) = t³ − 6t² + 9t for t ≥ 0. For which values of t is the particle moving to the left?",
    [
      ["t < 2", "The acceleration is negative here. Direction depends on the velocity."],
      ["t > 3", "v(t) is positive here."],
      ["1 < t < 3", null],
      ["0 < t < 1", "v(t) is positive here."],
    ],
    "A",
    "v(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3), which is negative between 1 and 3.",
    "Moving left means that v is negative. Where a is negative, the velocity is only decreasing.",
  ),
  question(
    "three-functions",
    1,
    "medium",
    "The position of a particle is x(t) = t³ − 3t². What is its acceleration at the time t > 0 when it is at rest?",
    [
      ["0", "The velocity is 0 at that time, but the acceleration is not."],
      ["−6", "This is the acceleration at t = 0."],
      ["6", null],
      ["−4", "This is the position at t = 2."],
    ],
    "A",
    "v(t) = 3t² − 6t = 3t(t − 2), so the particle is at rest at t = 2. a(t) = 6t − 6, so a(2) = 6.",
    "A velocity of 0 at one instant does not address how fast the velocity is changing.",
  ),
  question(
    "speeding-up",
    2,
    "medium",
    "The graph shows the velocity of a particle. On which interval is the particle moving left and speeding up?",
    [
      ["0 < t < 1", "The velocity is positive here, so the particle is moving right."],
      ["1 < t < 2", null],
      [
        "2 < t < 3",
        "The velocity is negative but rising toward 0, so the particle is slowing down.",
      ],
      ["3 < t < 4", "The particle is speeding up here, but it is moving right."],
    ],
    "C",
    "On 1 < t < 2 the graph is below the axis and falling. Therefore, v and a are both negative.",
    "Moving left: the graph is below the axis. Speeding up: it is moving away from the axis.",
    velocityGraph,
  ),
  question(
    "three-functions",
    2,
    "medium",
    "The table gives values of the velocity v of a particle. Which is the best estimate of its acceleration at t = 3.5, in meters per second per second?",
    [
      ["4", "This is the average of the two velocities, 7 and 1."],
      ["2", "The velocity falls from 7 to 1, so the acceleration is negative."],
      ["−6", "This is the change in velocity. Divide it by the change in time."],
      ["−2", null],
    ],
    "C",
    "Use the interval from t = 2 to t = 5, which contains 3.5: (1 − 7)/(5 − 2) = −2.",
    "A rate needs a division by time. A change of −6 took 3 seconds.",
    velocityTable,
  ),
  question(
    "three-functions",
    3,
    "hard",
    "The table gives values of the differentiable velocity function v of a particle. Which of the following statements justifies that the particle is at rest at some time between t = 5 and t = 7?",
    [
      ["v is continuous, and 0 is between v(5) and v(7).", null],
      [
        "v is decreasing, and the particle must stop before turning.",
        "Values in a table do not show that v is decreasing at every time.",
      ],
      [
        "v is differentiable, and the average of 1 and −3 is near 0.",
        "The average value of the endpoints is −1 and does not prove anything about v = 0.",
      ],
      [
        "The acceleration is negative from t = 5 to t = 7.",
        "The average acceleration is negative, but that does not show that v reaches 0.",
      ],
    ],
    "B",
    "v is differentiable, so it is continuous. Since v(5) = 1 and v(7) = −3, the Intermediate Value Theorem gives a time with v(t) = 0.",
    "Name the condition, continuity, and show that 0 lies between two values of v.",
    velocityTable,
  ),
]);
