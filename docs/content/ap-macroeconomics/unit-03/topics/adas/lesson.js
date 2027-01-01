import { lesson as build, order, section, sketch, sort } from "../../../kit.js";

export const lesson = build("3.5", {
  summary:
    "How to represent short-run and long-run equilibrium, and recessionary and inflationary gaps.",
  minutes: 9,
  learningGoals: [
    "MOD-2.E Define the short run and the long run.",
    "MOD-2.G Explain equilibrium in the short run and in the long run, and define output gaps.",
  ],
  bigIdea:
    "AD and SRAS set today’s output and price level, and LRAS shows whether that output is too low, too high, or right.",
  context: "You have all three curves. Put them on one graph.",
  sections: [
    section(
      "short",
      "Equilibrium in the short run",
      [
        "The economy sits where AD crosses SRAS. This point gives the price level and real GDP. LRAS does not decide where the economy is today. It tells you where it would be at full employment.",
        sketch(
          "Long-run equilibrium: all three curves meet",
          "AD slopes down, SRAS slopes up, and LRAS is vertical. All three cross at one point, with price level PL₁ and output Yf.",
          ["Real GDP", "Price level"],
          [
            ["AD", "down", 9],
            ["SRAS", "up", 0],
            ["LRAS", "vertical", 4.5, { position: "e", color: 4 }],
          ],
          [["AD", "SRAS", "", "Yf", "PL₁", "e"]],
        ),
        "When all three meet at one point, the economy is in long-run equilibrium. Actual output equals potential output, and there is no gap.",
      ],
      "AD meets SRAS. Then look at LRAS.",
    ),
    section(
      "gaps",
      "Two kinds of gap",
      [
        sketch(
          "A recessionary gap",
          "AD and SRAS cross to the left of the vertical LRAS line. Current output Y₁ is less than full-employment output Yf.",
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
        sketch(
          "An inflationary gap",
          "AD and SRAS cross to the right of the vertical LRAS line. Current output Y₁ is greater than full-employment output Yf.",
          ["Real GDP", "Price level"],
          [
            ["AD", "down", 11.5],
            ["SRAS", "up", 0],
            ["LRAS", "vertical", 3.8, { position: "w", color: 4 }],
          ],
          [
            ["AD", "SRAS", "", "Y₁", "PL₁", "n"],
            ["LRAS", null, "", "Yf"],
          ],
        ),
        sort(
          "Which gap is it?",
          "Each sentence describes an economy today.",
          ["Recessionary gap", "Inflationary gap", "No gap"],
          [
            ["Unemployment is 9%, and the natural rate is 5%.", 0, "Output is below Yf."],
            [
              "Factories run at night, and firms cannot find workers.",
              1,
              "Output is above what can be kept up.",
            ],
            ["Cyclical unemployment is zero.", 2, "The economy is at full employment."],
            [
              "Real GDP is $480 billion, and Yf is $500 billion.",
              0,
              "Actual output is lower than potential.",
            ],
            [
              "Unemployment is below its natural rate.",
              1,
              "This happens only when output is above Yf.",
            ],
          ],
        ),
      ],
      "Left of LRAS: recessionary. Right: inflationary.",
    ),
    section(
      "draw",
      "Draw it for points",
      [
        order(
          "Draw an economy in a recession",
          "Put the steps in order.",
          [
            "Label the axes: price level and real GDP.",
            "Draw a vertical LRAS, and label its foot Yf.",
            "Draw an upward-sloping SRAS.",
            "Draw AD so that it crosses SRAS to the left of LRAS.",
            "Mark the crossing, and carry it to both axes: PL₁ and Y₁.",
          ],
          "Draw LRAS early. It is easier to place the crossing beside it than to squeeze it in later.",
        ),
      ],
      "Axes, LRAS, SRAS, AD, labels.",
    ),
  ],
  terms: {
    "Short-run equilibrium": "The point at which AD crosses SRAS.",
    "Long-run equilibrium":
      "The point at which AD, SRAS, and LRAS all meet, with output at full employment.",
    "Recessionary gap":
      "The amount by which short-run equilibrium output is less than full-employment output.",
    "Inflationary gap":
      "The amount by which short-run equilibrium output is greater than full-employment output.",
  },
  connections: [
    {
      type: "Link back",
      title: "Three graphs of the same gap",
      body: "You have met this gap twice already.",
      transferQuestion:
        "Where is a recessionary gap on a PPC, and where is it on a graph of the business cycle?",
      feedback:
        "On a PPC, it is a point inside the curve. On the business cycle graph, it is any place where actual output is below the potential output line.",
    },
  ],
  sourceIds: ["princeton", "fiveable-3", "albert-3"],
});
