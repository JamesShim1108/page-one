import { bank as build, question, stimulus, graph } from "../../../kit.js";

export const bank = build("4.2", [
  question(
    "theorem",
    2,
    "easy",
    "A net force of 20 N acts on a 4 kg cart for 3 s. How much does its momentum change?",
    [
      ["240 kg·m/s", "The mass is not needed. The impulse is force times time."],
      ["60 kg·m/s", null],
      ["6.7 kg·m/s", "This divides the force by the time."],
      ["15 kg·m/s", "This is the change in velocity, 15 m/s, with the incorrect unit."],
    ],
    "A",
    "Δp = FΔt = 20(3) = 60 kg·m/s.",
    "Which quantity equals the change in momentum?",
  ),
  question(
    "theorem",
    2,
    "medium",
    "Right is positive. A 0.50 kg ball hits a wall at +8 m/s and bounces back at −6 m/s. What impulse does the wall exert on the ball?",
    [
      ["−1 N·s", "This uses 8 − 6. The ball turned around, so the change is larger."],
      ["+7 N·s", "The size is correct, but the wall pushes the ball to the left."],
      ["−4 N·s", "This only stops the ball. The wall also sends it back."],
      ["−7 N·s", null],
    ],
    "B",
    "J = Δp = 0.50(−6) − 0.50(8) = −3 − 4 = −7 N·s.",
    "Final minus initial, with both signs.",
  ),
  question(
    "time",
    3,
    "easy",
    "How does an airbag protect a driver in a crash?",
    [
      ["It makes the stop last longer, so the average force is smaller.", null],
      [
        "It reduces the impulse on the driver.",
        "The impulse equals the change in momentum, which is the same.",
      ],
      [
        "It increases the force so that the driver stops sooner.",
        "A shorter stop means a larger force, which hurts more.",
      ],
      [
        "It reduces the driver’s change in momentum.",
        "The driver still goes from the same speed to zero.",
      ],
    ],
    "D",
    "Δp is fixed by the speed before the crash. F_avg = Δp/Δt, so a longer time means a smaller force.",
    "Which quantity is fixed, and which one can the airbag change?",
  ),
  question(
    "graphs",
    2,
    "medium",
    "The cart starts from rest. How fast does it move at t = 4 s?",
    [
      ["30 m/s", "This is the impulse in N·s. Divide it by the mass."],
      ["20 m/s", "This uses 10 N for all 4 s. The force falls after 2 s."],
      ["15 m/s", null],
      ["10 m/s", "This omits the triangle after 2 s."],
    ],
    "D",
    "The area is 10(2) + ½(2)(10) = 30 N·s. v = 30/2 = 15 m/s.",
    "Find the area under the graph.",
    stimulus(
      graph(
        "Net force on a 2 kg cart",
        "A graph of net force against time. The force is a constant 10 N from 0 to 2 s and then falls in a straight line to 0 at 4 s.",
        [0, 5],
        [0, 14],
        {
          height: 270,
          ticks: { x: 1, y: 2 },
          axisLabels: { x: "t (s)", y: "F_net (N)" },
          segments: [
            { from: [0, 10], to: [2, 10] },
            { from: [2, 10], to: [4, 0] },
          ],
          points: [{ at: [2, 10] }],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "theorem",
    3,
    "medium",
    "Two balls with the same mass and speed hit a wall. Ball 1 sticks, and ball 2 bounces straight back at the same speed. Which ball receives the larger impulse from the wall?",
    [
      [
        "Ball 1, because it stops completely",
        "Stopping takes an impulse of size mv. Bouncing takes more.",
      ],
      [
        "Neither, because their speeds were equal",
        "Their velocities after the hit are different.",
      ],
      [
        "Neither, because ball 2 has no change in speed",
        "Its velocity changes from +v to −v.",
      ],
      ["Ball 2, because its velocity changes by 2v", null],
    ],
    "A",
    "Ball 1 has a change of size mv, and ball 2 has a change of size 2mv.",
    "Write the change in velocity for each ball.",
  ),
  question(
    "graphs",
    3,
    "easy",
    "What does the slope of a graph of an object’s momentum against time represent?",
    [
      ["Its velocity", "Velocity is momentum divided by mass."],
      ["The net force on it", null],
      ["Its kinetic energy", "Kinetic energy depends on the square of the momentum."],
      ["The impulse on it", "Impulse is a change in momentum, not a rate."],
    ],
    "D",
    "The rate of change of momentum is the net force: F_net = Δp/Δt.",
    "What are the units of momentum divided by time?",
  ),
  question(
    "theorem",
    3,
    "hard",
    "The same net force acts on a light cart and a heavy cart, both from rest, for the same time. Which of the following statements is correct at the end?",
    [
      [
        "The heavy cart has more momentum, because it has more mass.",
        "Both receive the same impulse.",
      ],
      [
        "Both have the same momentum and the same kinetic energy.",
        "The momentum is equal. For equal p, the smaller mass has more kinetic energy.",
      ],
      ["Both have the same momentum, and the light cart has more kinetic energy.", null],
      [
        "The light cart has more momentum, because it is faster.",
        "Its larger speed is balanced by its smaller mass.",
      ],
    ],
    "D",
    "Δp = FΔt is equal for both. K = p²/(2m) is larger for the smaller mass.",
    "Compare the impulses, and then compare how far each cart moved.",
  ),
  question(
    "time",
    2,
    "hard",
    "A 70 kg person jumps down and lands at 6 m/s. She comes to rest in 0.35 s. What is the average force of the ground on her during the landing?",
    [
      ["1,900 N", null],
      [
        "500 N",
        "This subtracts the weight. The ground pushes up against gravity as well.",
      ],
      ["700 N", "This is her weight, which would not slow her down."],
      ["1,200 N", "This is the net force. The ground also has to hold up her weight."],
    ],
    "D",
    "F_net = 70(6)/0.35 = 1,200 N up. F_N − 700 = 1,200, so F_N = 1,900 N.",
    "Is the force of the ground the only force on her?",
  ),
]);
