import { bank as build, question, stimulus, graph } from "../../../kit.js";

const cross = stimulus(
  graph(
    "The graphs of f and g on the interval 0 ≤ x ≤ 6",
    "Two curves that meet at x = 0, x = 4, and x = 6. From 0 to 4, f is above g, and the region between them is shaded. From 4 to 6, g is above f, and the region between them is shaded in another color. The scale is not shown.",
    [-0.5, 6.8],
    [-1.4, 3.4],
    {
      height: 260,
      tickLabels: false,
      regions: [
        { expr: "1 + 0.12x*(4 - x)*(6 - x)/1.4", base: "1", from: 0, to: 4 },
        { expr: "1", base: "1 + 0.12x*(4 - x)*(6 - x)/1.4", from: 4, to: 6, color: 3 },
      ],
      functions: [
        {
          expr: "1 + 0.12x*(4 - x)*(6 - x)/1.4",
          domain: [0, 6.2],
          label: "f",
          labelAt: 1.5,
        },
        { expr: "1", domain: [0, 6.4], color: 2, label: "g", labelAt: 2.6 },
      ],
    },
  ),
);

export const bank = build("8.6", [
  question(
    "crossings",
    1,
    "easy",
    "Two curves cross at x = 1, x = 3, and x = 6. What is the minimum number of integrals of the form ∫ (top − bottom) dx needed to calculate the total area between them from 1 to 6?",
    [
      ["1", "The curve on top may change at x = 3."],
      ["2", null],
      ["3", "There are three crossings but only two regions."],
      ["6", "This is the last crossing."],
    ],
    "A",
    "The top and bottom can trade places at each crossing, so there is one integral for each region between crossings.",
    "How many regions are there between three crossings?",
  ),
  question(
    "absolute",
    4,
    "easy",
    "Which integral gives the total area between f and g from a to b, even if the graphs cross?",
    [
      [
        "|∫[a, b] (f(x) − g(x)) dx|",
        "The positive and negative parts would cancel first.",
      ],
      ["∫[a, b] (f(x) − g(x)) dx", "The parts would cancel where g is on top."],
      [
        "∫[a, b] (|f(x)| − |g(x)|) dx",
        "The absolute value must be taken of the difference.",
      ],
      ["∫[a, b] |f(x) − g(x)| dx", null],
    ],
    "C",
    "|f(x) − g(x)| is the distance between the graphs, whichever one is on top.",
    "Where does the absolute value have to go so that nothing cancels?",
  ),
  question(
    "crossings",
    1,
    "easy",
    "At which values of x do y = x³ and y = x meet?",
    [
      ["−1, 0, and 1", null],
      ["1 only", "x = 0 works too, and so does a negative value."],
      ["0, 1, and 3", "At x = 3, the values are 27 and 3."],
      ["0 and 1 only", "There is one more, on the left."],
    ],
    "B",
    "x³ − x = x(x − 1)(x + 1) = 0.",
    "Move everything to one side, and factor.",
  ),
  question(
    "absolute",
    1,
    "medium",
    "What is the total area of the regions between y = x³ and y = x?",
    [
      ["0", "This is the integral of the difference, in which the two parts cancel."],
      ["1/4", "This is only one of the two regions."],
      ["1/2", null],
      ["1", "Each region has an area of 1/4."],
    ],
    "A",
    "From −1 to 0, x³ is on top, and from 0 to 1, x is on top. Each region has an area of 1/4.",
    "Find the area of one region. The other matches it.",
  ),
  question(
    "absolute",
    1,
    "medium",
    "The two shaded regions have areas of 5 and 2. What is ∫[0, 6] (f(x) − g(x)) dx?",
    [
      ["7", "This is the total area."],
      ["5", "The second region counts as well."],
      ["−3", "f is on top in the larger region, so the result is positive."],
      ["3", null],
    ],
    "C",
    "f is on top in the first region, which adds 5. g is on top in the second, which subtracts 2.",
    "Which region counts as negative when you take f minus g?",
    cross,
  ),
  question(
    "crossings",
    1,
    "medium",
    "What is the area between y = sin x and y = cos x from x = 0 to x = π/4?",
    [
      ["√2", "Subtract 1 for the value at x = 0."],
      ["√2 − 1", null],
      ["1", "Check the values at π/4: both are √2/2."],
      ["1 − √2/2", "This is the area under sin x alone."],
    ],
    "D",
    "cos x is on top. The integral of cos x − sin x is sin x + cos x, which goes from 1 to √2.",
    "Which one is larger at x = 0?",
  ),
  question(
    "signs",
    1,
    "hard",
    "What is the total area between the graph of y = x³ − 4x and the x-axis?",
    [
      ["0", "The parts above and below cancel in the integral."],
      ["4", "This is only one of the two regions."],
      ["8", null],
      ["16", "Each region has an area of 4."],
    ],
    "A",
    "The graph crosses at −2, 0, and 2. The integral from −2 to 0 is 4, and from 0 to 2 it is −4. The area is 4 + 4 = 8.",
    "Find the three zeros, and find the area of each region.",
  ),
  question(
    "signs",
    3,
    "hard",
    "∫[0, 5] (f(x) − g(x)) dx = 0, but f and g are different continuous functions. What must be true?",
    [
      ["The graphs cross somewhere between 0 and 5.", null],
      ["f(x) > g(x) for all x in (0, 5).", "The integral would then be positive."],
      [
        "f and g are both negative somewhere.",
        "Moving both graphs up would not change the integral.",
      ],
      [
        "The area between the graphs is 0.",
        "The area is 0 only if the graphs are the same.",
      ],
    ],
    "C",
    "For the integral to be 0, f − g must be positive in some places and negative in others. Since it is continuous, it is 0 somewhere in between.",
    "How can something that is not zero add up to zero?",
  ),
]);
