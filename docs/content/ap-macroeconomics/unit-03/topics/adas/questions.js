import { bank as build, question, stimulus, sketch } from "../../../kit.js";

const recession = stimulus(
  sketch(
    "The economy of Belmar",
    "AD slopes down, SRAS slopes up, and LRAS is vertical. AD and SRAS cross at output Y₁, to the left of LRAS at Yf.",
    ["Real GDP", "Price level"],
    [
      ["AD", "down", 7, { position: "sw" }],
      ["SRAS", "up", 0],
      ["LRAS", "vertical", 5.5, { position: "e", color: 4 }],
    ],
    [
      ["AD", "SRAS", "", "Y₁", "PL₁", "n"],
      ["LRAS", null, "", "Yf"],
    ],
  ),
);

export const bank = build("3.5", [
  question(
    "short",
    1,
    "easy",
    "Which two curves set an economy’s current price level and output?",
    [
      ["AD and LRAS", "They cross at the current output only when there is no gap."],
      ["AD and SRAS", null],
      ["LRAS and the PPC", "Both show capacity rather than current output."],
      ["SRAS and LRAS", "The buyers are missing."],
    ],
    "A",
    "Short-run equilibrium is where AD crosses SRAS. LRAS shows how far this is from full employment.",
    "Which curve shows only capacity?",
  ),
  question(
    "gaps",
    4,
    "easy",
    "What does the graph of Belmar show?",
    [
      ["An inflationary gap", "Output would be to the right of LRAS."],
      ["Long-run equilibrium", "The three curves would meet at one point."],
      ["Economic growth", "No curve has shifted."],
      ["A recessionary gap", null],
    ],
    "B",
    "Current output, Y₁, is less than full-employment output, Yf.",
    "Is Y₁ to the left or to the right of LRAS?",
    recession,
  ),
  question(
    "gaps",
    1,
    "easy",
    "When is an economy in long-run equilibrium?",
    [
      ["When AD, SRAS, and LRAS all meet", null],
      ["When unemployment is zero", "The natural rate is above zero."],
      ["When the budget is balanced", "The budget is not on this graph."],
      ["When the price level stops changing", "This can happen in a gap for a time."],
    ],
    "C",
    "Then current output equals full-employment output, and there is no gap.",
    "How many curves have to cross at the same point?",
  ),
  question(
    "gaps",
    3,
    "medium",
    "What is true of unemployment in Belmar?",
    [
      ["It is at the natural rate.", "This is true at Yf."],
      ["It is below the natural rate.", "This is true to the right of LRAS."],
      ["It is above the natural rate.", null],
      ["It is only frictional.", "There is cyclical unemployment as well."],
    ],
    "A",
    "Output is below Yf, so there is cyclical unemployment on top of the natural rate.",
    "Fewer goods, fewer workers.",
    recession,
  ),
  question(
    "short",
    1,
    "medium",
    "What is the difference between the short run and the long run in this model?",
    [
      ["The short run is less than one year.", "No number of months is set."],
      [
        "Prices are fixed in the short run and flexible in the long run.",
        "The price level can change in the short run.",
      ],
      [
        "Output is fixed in the short run and flexible in the long run.",
        "It is nearly the reverse.",
      ],
      ["Wages have fully adjusted in the long run, but not in the short run.", null],
    ],
    "B",
    "Sticky wages are what make the short run different.",
    "Which price is slow to change?",
  ),
  question(
    "gaps",
    3,
    "medium",
    "Current output is $820 billion, and full-employment output is $790 billion. What is the state of the economy?",
    [
      ["A recessionary gap of $30 billion", "Current output is above full employment."],
      ["An inflationary gap of $30 billion", null],
      ["Long-run equilibrium", "The two outputs are not equal."],
      ["An inflationary gap of $1,610 billion", "Subtract, and do not add."],
    ],
    "A",
    "820 − 790 = 30, and output is above full employment.",
    "Which one is larger?",
  ),
  question(
    "draw",
    4,
    "medium",
    "A student draws AD and SRAS crossing exactly on LRAS and writes “recession” beside the graph. What should be changed?",
    [
      ["LRAS should slope upward.", "LRAS is always vertical."],
      [
        "The axes should show price and quantity.",
        "They should show the price level and real GDP.",
      ],
      ["AD and SRAS should cross to the left of LRAS.", null],
      ["Nothing, because LRAS shows a recession.", "LRAS shows full employment."],
    ],
    "D",
    "In a recession, output is below full employment, so the crossing lies to the left.",
    "Where is output in a recession, compared with Yf?",
  ),
  question(
    "short",
    2,
    "hard",
    "Two economies have the same price level and the same real GDP. One has a recessionary gap, and the other has an inflationary gap. How is this possible?",
    [
      ["They have different full-employment outputs.", null],
      [
        "They have different inflation rates.",
        "The gap depends on output rather than on inflation.",
      ],
      ["One of them measured GDP wrongly.", "No error is needed."],
      ["They have different AD curves.", "The curves cross at the same point."],
    ],
    "D",
    "The gap compares current output with LRAS. The same output can be too low for one country and too high for another.",
    "What do you compare current output with?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "draw",
    4,
    "medium",
    "How does an AD–AS graph show an inflationary gap?",
    [
      [
        "LRAS is drawn as a horizontal line.",
        "LRAS is always vertical at the full-employment output.",
      ],
      [
        "AD and SRAS cross to the left of LRAS.",
        "This is a recessionary gap, with output below full employment.",
      ],
      [
        "AD, SRAS, and LRAS all cross at one point.",
        "This is long-run equilibrium, with no gap.",
      ],
      ["AD and SRAS cross to the right of LRAS.", null],
    ],
    "B",
    "In an inflationary gap, output is above the full-employment level, which LRAS marks.",
    "Compare short-run output with the position of LRAS.",
    { bookOnly: true },
  ),
]);
