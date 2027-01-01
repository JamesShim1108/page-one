import { lesson as build, order, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "How the Phillips curve represents the relationship between inflation and unemployment.",
  minutes: 12,
  learningGoals: [
    "MOD-3.A Define the short-run and long-run Phillips curves, and explain equilibrium.",
    "MOD-3.B Explain how unemployment and inflation respond to shocks.",
  ],
  bigIdea:
    "An AD shock moves the economy along the short-run Phillips curve, a supply shock shifts it, and the long-run curve stands at the natural rate.",
  context:
    "In 3.3, moving up along SRAS meant more inflation and less unemployment. Draw that trade-off by itself, and you get this curve.",
  sections: [
    section(
      "curves",
      "Two curves",
      [
        sketch(
          "The Phillips curves in long-run equilibrium",
          "The short-run Phillips curve, SRPC, slopes down. The long-run Phillips curve, LRPC, is a vertical line at the natural rate of unemployment, U with a subscript n. They cross at point E.",
          ["Unemployment rate", "Inflation rate"],
          [
            ["SRPC", "down", 9.5],
            ["LRPC", "vertical", 5, { color: 4 }],
          ],
          [["SRPC", "LRPC", "E", "Uₙ", "π₁", "e"]],
        ),
        "The short-run Phillips curve slopes down. In the short run, a country can have lower unemployment if it accepts higher inflation.",
        "The long-run Phillips curve is vertical at the natural rate of unemployment. In the long run, unemployment returns there, whatever inflation is. It says the same thing as a vertical LRAS.",
      ],
      "SRPC slopes down. LRPC is vertical at the natural rate.",
    ),
    section(
      "gaps",
      "Read a gap",
      [
        "To the left of LRPC, unemployment is below the natural rate. This is an inflationary gap. To the right, unemployment is above it. This is a recessionary gap. It is the mirror image of the AD–AS graph, because high output means low unemployment.",
        table(
          "The same economy on two graphs",
          ["State", "AD–AS", "Phillips curve"],
          [
            ["Recessionary gap", "Left of LRAS", "Right of LRPC"],
            ["Full employment", "On LRAS", "On LRPC"],
            ["Inflationary gap", "Right of LRAS", "Left of LRPC"],
          ],
        ),
      ],
      "It is a mirror: left becomes right.",
    ),
    section(
      "moves",
      "Slide or shift?",
      [
        "When AD changes, the economy slides along SRPC. More AD means less unemployment and more inflation, up and to the left. When SRAS changes, SRPC itself shifts, in the opposite direction. SRAS to the left means SRPC to the right: more inflation and more unemployment at once.",
        sort(
          "What happens on the Phillips curve graph?",
          "Start with the AD–AS model.",
          ["Up along SRPC", "Down along SRPC", "SRPC shifts right", "SRPC shifts left"],
          [
            [
              "Consumer confidence rises.",
              0,
              "AD shifts right: lower unemployment, higher inflation.",
            ],
            [
              "The central bank raises interest rates.",
              1,
              "AD shifts left: higher unemployment, lower inflation.",
            ],
            [
              "The price of oil doubles.",
              2,
              "SRAS shifts left, and both problems get worse.",
            ],
            [
              "People begin to expect less inflation.",
              3,
              "Wages grow more slowly, and SRAS shifts right.",
            ],
            ["The government cuts its purchases.", 1, "AD shifts left."],
          ],
        ),
        [
          "LRPC moves for one reason",
          "It shifts only when the natural rate changes. Better job training could lower structural unemployment and shift LRPC to the left.",
        ],
      ],
      "AD: slide. SRAS: shift.",
    ),
    section(
      "long",
      "Why the trade-off does not last",
      [
        "Suppose that a central bank keeps AD growing fast to hold unemployment below the natural rate. Inflation rises. After a while, workers expect it, and they ask for higher wages. SRPC shifts right. Unemployment goes back to the natural rate, and inflation is higher than before.",
        order(
          "From a boom back to the natural rate",
          "Put the steps in order.",
          [
            "AD shifts right.",
            "The economy moves up along SRPC: lower unemployment, higher inflation.",
            "People begin to expect the higher inflation.",
            "Wages rise, and SRPC shifts right.",
            "Unemployment returns to the natural rate, with higher inflation.",
          ],
          "This is long-run self-adjustment from 3.7, drawn on the twin graph.",
        ),
      ],
      "In the long run, there is no trade-off.",
    ),
  ],
  terms: {
    "Short-run Phillips curve (SRPC)":
      "A downward-sloping curve that shows the short-run trade-off between inflation and unemployment.",
    "Long-run Phillips curve (LRPC)":
      "A vertical line at the natural rate of unemployment, which shows that there is no long-run trade-off.",
  },
  connections: [
    {
      type: "Draw it",
      title: "One event, two graphs",
      body: "Exam questions love to ask for both graphs side by side.",
      transferQuestion:
        "An economy is in long-run equilibrium, and exports fall sharply. Describe the change on an AD–AS graph and on a Phillips curve graph.",
      feedback:
        "AD shifts left, so output and the price level fall. On the other graph, the economy moves down and to the right along SRPC, to a point with lower inflation and with unemployment above the natural rate. Neither SRPC nor LRPC shifts.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
