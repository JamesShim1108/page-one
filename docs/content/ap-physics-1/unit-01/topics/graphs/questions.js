import { bank as build, question, stimulus, graph } from "../../../kit.js";

const VT = stimulus(
  graph(
    "A toy car on a straight track",
    "A velocity–time graph made of three straight pieces. The velocity rises from 0 to 6 meters per second in the first 2 seconds, stays at 6 until 5 seconds, and falls to 0 at 8 seconds.",
    [0, 9],
    [-1, 8],
    {
      height: 280,
      ticks: { x: 1, y: 2 },
      axisLabels: { x: "t (s)", y: "v (m/s)" },
      segments: [
        { from: [0, 0], to: [2, 6] },
        { from: [2, 6], to: [5, 6] },
        { from: [5, 6], to: [8, 0] },
      ],
      points: [{ at: [2, 6] }, { at: [5, 6] }],
      interactive: false,
    },
  ),
);
const XT = stimulus(
  graph(
    "Positions of two carts",
    "A position–time graph. Cart 1 is a straight line from the origin to 12 meters at 6 seconds. Cart 2 is a curve that starts at the origin, is flat at first, and gets steeper. It meets the line at 4 seconds and 8 meters, and it reaches 18 meters at 6 seconds.",
    [0, 7],
    [0, 20],
    {
      height: 300,
      ticks: { x: 1, y: 4 },
      axisLabels: { x: "t (s)", y: "x (m)" },
      functions: [
        {
          expr: "2x",
          domain: [0, 6],
          label: "cart 1",
          labelAt: 5.4,
          labelPosition: "se",
        },
        {
          expr: "x^2/2",
          domain: [0, 6],
          color: 2,
          label: "cart 2",
          labelAt: 5,
          labelPosition: "nw",
        },
      ],
      interactive: false,
    },
  ),
);

export const bank = build("1.3", [
  question(
    "slopes",
    2,
    "easy",
    "What is the acceleration of the toy car during the first 2 s?",
    [
      ["6 m/s²", "This is the velocity at 2 s. Divide by the time."],
      ["3 m/s²", null],
      ["0.33 m/s²", "This is the run over the rise."],
      ["12 m/s²", "This multiplies the velocity by the time. Slope is a quotient."],
    ],
    "C",
    "The slope of a velocity–time graph is the acceleration: (6 − 0)/(2 − 0) = 3 m/s².",
    "Rise over run.",
    VT,
  ),
  question(
    "slopes",
    2,
    "medium",
    "How far does the toy car travel from t = 0 to t = 8 s?",
    [
      ["48 m", "This is 6 × 8, as if it moved at 6 m/s the entire time."],
      ["18 m", "This is only the part with the steady velocity."],
      ["24 m", "This uses an average of 3 m/s, but the velocity is 6 m/s for 3 s."],
      ["33 m", null],
    ],
    "B",
    "Add the areas: ½(2)(6) + (3)(6) + ½(3)(6) = 6 + 18 + 9 = 33 m.",
    "Split the shape into a triangle, a rectangle, and another triangle.",
    VT,
  ),
  question(
    "slopes",
    3,
    "medium",
    "At what time do the two carts have the same velocity?",
    [
      ["At 2 s, where the graphs have equal slopes", null],
      [
        "At 0 s, where both graphs begin",
        "They start at the same position, but cart 2 starts from rest.",
      ],
      [
        "At no time from 0 s to 6 s",
        "Cart 2 starts slower than cart 1 and ends faster, so the two must match once.",
      ],
      [
        "At 4 s, where the graphs cross",
        "There the carts have the same position. Compare the slopes.",
      ],
    ],
    "D",
    "Velocity is slope. The slope of the line is 2 m/s, and the curve has the slope 2 m/s at t = 2 s.",
    "Where is the curve as steep as the line?",
    XT,
  ),
  question(
    "equations",
    2,
    "medium",
    "A car brakes from 24 m/s to a stop over 48 m, with constant acceleration. What is the magnitude of the acceleration?",
    [
      ["0.50 m/s²", "This divides the velocity by the distance."],
      ["12 m/s²", "Do not omit the 2 in v² = v₀² + 2aΔx."],
      ["6.0 m/s²", null],
      ["2.0 m/s²", "48 ÷ 24 is the time that the trip would take at a constant 24 m/s."],
    ],
    "D",
    "Time is not given, so use v² = v₀² + 2aΔx: 0 = 576 + 2a(48), and a = −6.0 m/s².",
    "Which equation has no time in it?",
  ),
  question(
    "fall",
    2,
    "medium",
    "A stone is dropped from rest. How does the distance that it falls in the first 4 s compare with the distance that it falls in the first 2 s?",
    [
      [
        "It is 2 times as large.",
        "The speed doubles, but the distance grows with the square of the time.",
      ],
      ["It is 8 times as large.", "The time is squared in the equation, not cubed."],
      [
        "It is 3 times as large.",
        "From 2 s to 4 s it falls 3 times as far as before. The question asks for the total.",
      ],
      ["It is 4 times as large.", null],
    ],
    "A",
    "From rest, the distance is ½gt². Twice the time gives 2² = 4 times the distance: 80 m and 20 m.",
    "How does the distance depend on t?",
  ),
  question(
    "dots",
    3,
    "easy",
    "A motion diagram marks the position of a cart once every second. From left to right, the gaps between the dots become smaller and smaller. The cart moves to the right. What can be concluded?",
    [
      ["It moves at a constant velocity.", "Then the gaps would all be equal."],
      ["It slows down.", null],
      ["It is at rest.", "Then all the dots would lie on top of each other."],
      ["It speeds up.", "Then the gaps would grow."],
    ],
    "D",
    "A smaller gap means that the cart covered less distance in the same time.",
    "What does the size of one gap stand for?",
  ),
  question(
    "equations",
    3,
    "medium",
    "For which motion can v = v₀ + at be applied to the entire trip?",
    [
      [
        "A car whose acceleration rises steadily from 0 to 4 m/s²",
        "The equation needs one constant value of a.",
      ],
      [
        "A skydiver whose acceleration shrinks as the air pushes back",
        "The acceleration changes during the fall.",
      ],
      ["A cart that rolls down a straight ramp with no friction", null],
      [
        "A bus that speeds up, cruises, and then brakes",
        "Each stage has a different acceleration, so you need three steps.",
      ],
    ],
    "A",
    "The equation holds only while the acceleration is constant. On a straight ramp without friction, it is.",
    "In which case does the acceleration keep one value?",
  ),
  question(
    "slopes",
    2,
    "hard",
    "A ball’s velocity is given by a straight line on a velocity–time graph, from +12 m/s at t = 0 to −8 m/s at t = 4 s. What is its displacement from t = 0 to t = 4 s?",
    [
      ["8 m", null],
      [
        "18 m",
        "This is 14.4 m plus 3.2 m or so, with the second part counted as positive.",
      ],
      ["40 m", "This uses 10 m/s. The average velocity is (12 + (−8))/2."],
      ["20 m", "This is the change in velocity in m/s, not a displacement."],
    ],
    "C",
    "For a straight line, the average velocity is (12 + (−8))/2 = 2 m/s, and 2 × 4 = 8 m.",
    "Area below the axis counts as negative.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "dots",
    1,
    "easy",
    "A motion diagram marks the position of a cart once every second, and the dots are evenly spaced. What can be concluded?",
    [
      ["The cart is at rest.", "All the dots would be in one place."],
      ["The cart moves at a constant speed.", null],
      [
        "The cart slows down, because the gaps do not grow.",
        "Gaps that shrink show slowing. Equal gaps show a steady speed.",
      ],
      [
        "The cart has a constant acceleration that is not zero.",
        "The gaps would grow or shrink steadily.",
      ],
    ],
    "D",
    "The cart covers equal distances in equal times.",
    "Look at how the gaps change, not at the dots.",
    { bookOnly: true },
  ),
  question(
    "fall",
    3,
    "medium",
    "A 2 kg stone and a 6 kg stone are dropped from the same height at the same time. Air resistance is negligible. Which one lands first?",
    [
      ["They land together, because their accelerations are equal.", null],
      [
        "The 6 kg stone, because its acceleration is 3 times as large",
        "Every object in free fall has the same acceleration, about 10 m/s².",
      ],
      [
        "The 6 kg stone, because gravity pulls it harder",
        "The force is 3 times as large, but so is the mass that it has to accelerate.",
      ],
      [
        "The 2 kg stone, because it has less inertia",
        "It has less inertia, but the force on it is smaller in the same proportion.",
      ],
    ],
    "C",
    "In free fall, the acceleration does not depend on the mass.",
    "Use a = F/m, and compare both the force and the mass.",
    { bookOnly: true },
  ),
]);
