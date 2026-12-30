import { bank as build, question, stimulus, graph } from "../../../kit.js";

export const bank = build("2.8", [
  question(
    "hooke",
    2,
    "easy",
    "A spring with k = 250 N/m is stretched 0.08 m from its relaxed length. How large is the force that it exerts?",
    [
      ["3,125 N", "This divides the spring constant by the stretch."],
      ["20 N", null],
      ["250 N", "This is the force for a stretch of a full meter."],
      ["0.8 N", "This is ½kx², the energy stored in the spring, not the force."],
    ],
    "A",
    "F_s = k|Δx| = 250(0.08) = 20 N.",
    "Multiply the spring constant by the stretch.",
  ),
  question(
    "hooke",
    2,
    "medium",
    "A spring is 20 cm long when relaxed. With a 0.50 kg mass hanging from it at rest, it is 25 cm long. What is the spring constant?",
    [
      ["20 N/m", "This divides 5 N by the full length of 0.25 m."],
      ["1.0 N/m", "This leaves the stretch in centimeters."],
      ["10 N/m", "This uses the mass in place of the weight."],
      ["100 N/m", null],
    ],
    "C",
    "The stretch is 0.05 m, and the weight is 5 N. k = 5/0.05 = 100 N/m.",
    "How much longer is the spring than when it is relaxed?",
  ),
  question(
    "direction",
    3,
    "easy",
    "A block is attached to a spring on a smooth table. It is pulled to the right of the relaxed position and is moving to the right. In which direction does the spring pull it?",
    [
      ["To the left, toward the relaxed position", null],
      [
        "In no direction, until the block turns around",
        "The spring is stretched, so it is pulling already.",
      ],
      [
        "To the right, away from the relaxed position",
        "A stretched spring pulls back, not outward.",
      ],
      [
        "To the right, in the direction of its motion",
        "The spring force does not depend on the velocity.",
      ],
    ],
    "B",
    "The spring force always points back to the relaxed position.",
    "Where would the spring like the block to be?",
  ),
  question(
    "hooke",
    3,
    "medium",
    "Which of the following statements about the two springs is supported by the graph?",
    [
      [
        "Spring B is stiffer, because its line goes farther to the right.",
        "The line shows only how far the spring was stretched. Compare the slopes.",
      ],
      [
        "The springs are equally stiff, because both lines start at the origin.",
        "Every ideal spring gives a line through the origin.",
      ],
      ["Spring A is stiffer, and its constant is 300 N/m.", null],
      [
        "Spring A is stiffer, and its constant is 30 N/m.",
        "Spring A is stiffer. Its slope is 30 N ÷ 0.10 m.",
      ],
    ],
    "A",
    "The slope is the spring constant: 30/0.10 = 300 N/m for A, and 100 N/m for B.",
    "What does the slope of this graph mean?",
    stimulus(
      graph(
        "Two springs",
        "A graph of force against stretch with two straight lines from the origin. Line A reaches 30 N at 0.10 m. Line B reaches 15 N at 0.15 m.",
        [0, 0.2],
        [0, 36],
        {
          height: 270,
          ticks: { x: 0.05, y: 6 },
          axisLabels: { x: "stretch (m)", y: "force (N)" },
          functions: [
            {
              expr: "300x",
              domain: [0, 0.115],
              label: "A",
              labelAt: 0.09,
              labelPosition: "nw",
            },
            {
              expr: "100x",
              domain: [0, 0.2],
              color: 2,
              label: "B",
              labelAt: 0.17,
              labelPosition: "nw",
            },
          ],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "direction",
    3,
    "medium",
    "A block oscillates on a horizontal spring with no friction. Where is the force of the spring on the block zero?",
    [
      [
        "At the point farthest to the right, where the block turns around",
        "There the stretch is largest, so the force is largest.",
      ],
      [
        "At the point farthest to the left, where the spring is shortest",
        "There the spring is squeezed the most, so the force is largest.",
      ],
      [
        "Nowhere, because the block never stops permanently",
        "The force depends on the position. It is zero at one point.",
      ],
      ["At the relaxed position, where the block is moving", null],
    ],
    "C",
    "F_s = k|Δx| is zero where Δx = 0. The block passes this point because of its inertia.",
    "Set the stretch equal to zero.",
  ),
  question(
    "direction",
    3,
    "medium",
    "Why can v² = v₀² + 2aΔx not be applied with a single value of a to a block that is pushed by a spring as the spring expands?",
    [
      [
        "The block has no acceleration while it touches the spring.",
        "The spring pushes it, so it accelerates.",
      ],
      [
        "The spring force changes as the spring expands, so the acceleration does as well.",
        null,
      ],
      ["The mass of the block changes as it moves.", "The mass remains the same."],
      [
        "The equation works only for objects that fall.",
        "It works for any constant acceleration.",
      ],
    ],
    "A",
    "The push shrinks as the spring expands. The three equations need a constant acceleration.",
    "What do those equations assume?",
  ),
  question(
    "hooke",
    2,
    "medium",
    "A force of 12 N stretches a spring by 4 cm. How far does a force of 30 N stretch it? Assume that the spring remains ideal.",
    [
      [
        "22 cm",
        "This adds 18 to the stretch because the force rose by 18. The two are proportional.",
      ],
      ["7.5 cm", "This divides 30 by 4."],
      ["10 cm", null],
      ["25 cm", "This squares the factor of 2.5. Force and stretch are proportional."],
    ],
    "B",
    "30 N is 2.5 times 12 N, so the stretch is 2.5 × 4 = 10 cm.",
    "How many times as large is the new force?",
  ),
  question(
    "hooke",
    2,
    "hard",
    "A 3 kg block hangs from a spring with k = 200 N/m in an elevator that accelerates upward at 2 m/s². The block is at rest relative to the elevator. How far is the spring stretched?",
    [
      ["0.18 m", null],
      ["0.12 m", "This subtracts the acceleration. For an upward acceleration, add it."],
      ["0.03 m", "This is only the part that comes from the acceleration."],
      [
        "0.15 m",
        "This would be right in an elevator at rest. The spring also has to accelerate the block.",
      ],
    ],
    "D",
    "kΔx − 30 = 3(2), so kΔx = 36 N, and Δx = 36/200 = 0.18 m.",
    "Is the net force on the block zero?",
  ),
]);
