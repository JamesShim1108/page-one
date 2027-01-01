import { bank as build, question, stimulus, sketch } from "../../../kit.js";

const twin = stimulus(
  sketch(
    "The economy of Vale",
    "SRPC slopes down, and LRPC is a vertical line at the natural rate. Point A is where they cross. Point B is on SRPC, up and to the left. Point C is on SRPC, down and to the right.",
    ["Unemployment rate", "Inflation rate"],
    [
      ["SRPC", "down", 9.5],
      ["LRPC", "vertical", 5, { color: 4 }],
      ["b", "vertical", 3, { color: 4 }],
      ["c", "vertical", 7, { color: 4 }],
    ],
    [
      ["SRPC", "LRPC", "A"],
      ["SRPC", "b", "B"],
      ["SRPC", "c", "C", "", "", "ne"],
    ],
  ),
);

export const bank = build("5.2", [
  question(
    "curves",
    1,
    "easy",
    "What does the short-run Phillips curve show?",
    [
      ["Output rises when the price level rises.", "This is SRAS."],
      ["Unemployment is lower when inflation is higher.", null],
      ["Interest rates fall when the money supply rises.", "This is the money market."],
      [
        "Unemployment is always at its natural rate.",
        "This is the long-run Phillips curve.",
      ],
    ],
    "A",
    "In the short run, there is a trade-off between the two.",
    "Which two things are on the axes?",
  ),
  question(
    "curves",
    1,
    "easy",
    "Where does the long-run Phillips curve stand?",
    [
      ["At zero unemployment", "Some unemployment always remains."],
      [
        "At the current rate of inflation",
        "It is vertical, so it is not tied to one rate of inflation.",
      ],
      ["At full-employment output", "This is where LRAS stands, on another graph."],
      ["At the natural rate of unemployment", null],
    ],
    "B",
    "In the long run, unemployment returns to its natural rate at any rate of inflation.",
    "What is on the horizontal axis?",
  ),
  question(
    "gaps",
    4,
    "easy",
    "Which point shows an economy with a recessionary gap?",
    [
      ["C", null],
      ["B", "Here, unemployment is below the natural rate."],
      ["A and B", "Neither has unemployment above the natural rate."],
      ["A", "Here, unemployment is at the natural rate."],
    ],
    "D",
    "At C, unemployment is above its natural rate.",
    "In a recession, is unemployment to the right or to the left of LRPC?",
    twin,
  ),
  question(
    "moves",
    4,
    "medium",
    "Vale is at point A. Then its firms become very optimistic and invest much more. What happens in the short run?",
    [
      ["SRPC shifts right.", "This occurs when production costs rise."],
      ["LRPC shifts left.", "The natural rate has not changed."],
      ["The economy moves from A to B.", null],
      ["The economy moves from A to C.", "This would follow a fall in AD."],
    ],
    "A",
    "AD shifts right, so unemployment falls and inflation rises along SRPC.",
    "Does more AD raise or lower unemployment?",
    twin,
  ),
  question(
    "moves",
    3,
    "medium",
    "The price of energy jumps. What happens to the short-run Phillips curve?",
    [
      [
        "The economy moves up along it.",
        "This would lower unemployment, and here it rises.",
      ],
      ["It shifts left.", "This would mean less inflation and less unemployment."],
      ["It becomes vertical.", "Its slope does not change."],
      ["It shifts right.", null],
    ],
    "B",
    "SRAS shifts left, so inflation and unemployment both rise.",
    "Can both worsen if you stay on the same curve?",
  ),
  question(
    "long",
    2,
    "medium",
    "A central bank keeps unemployment below the natural rate for several years. What happens to the short-run Phillips curve, and why?",
    [
      [
        "It shifts left, because people get used to having jobs.",
        "Expected inflation is what shifts it here.",
      ],
      ["It shifts right, because people expect more inflation.", null],
      ["It shifts left, because output is higher.", "Output does not shift SRPC."],
      ["It stays, because policy moves along it.", "Expectations change over time."],
    ],
    "A",
    "Workers ask for higher wages, which raises costs. Each rate of unemployment now corresponds to more inflation.",
    "What do workers learn from several years of inflation?",
  ),
  question(
    "moves",
    3,
    "medium",
    "Which policy could shift the long-run Phillips curve to the left?",
    [
      ["A tax cut that raises consumption", "This moves the economy along SRPC."],
      ["A lower interest rate", "This raises AD."],
      ["A program that matches workers’ skills to open jobs", null],
      ["A larger money supply", "This changes prices in the long run."],
    ],
    "D",
    "It lowers structural unemployment, so the natural rate falls.",
    "What is the natural rate made of?",
  ),
  question(
    "gaps",
    4,
    "hard",
    "On an AD–AS graph, an economy is to the right of LRAS. Where is it on the Phillips curve graph, and where will it be in the long run without policy?",
    [
      ["To the left of LRPC, and later on it with more inflation", null],
      ["To the left of LRPC, and it will stay there", "The gap closes in the long run."],
      [
        "On LRPC, because output is high",
        "On LRPC, unemployment is at the natural rate.",
      ],
      [
        "To the right of LRPC, and later on it with less inflation",
        "High output means low unemployment.",
      ],
    ],
    "D",
    "There is an inflationary gap. Wages rise, SRPC shifts right, and unemployment returns to the natural rate at a higher rate of inflation.",
    "The two graphs are mirror images.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "long",
    1,
    "medium",
    "A central bank keeps AD growing fast to hold unemployment below the natural rate. What is the result in the long run?",
    [
      [
        "Unemployment stays below the natural rate, and inflation is higher.",
        "This trade-off lasts only until people expect the higher inflation.",
      ],
      [
        "Unemployment stays below the natural rate, and inflation does not change.",
        "Fast growth in AD raises inflation.",
      ],
      [
        "Unemployment returns to the natural rate, and inflation is lower.",
        "Expected inflation has risen, so SRPC has shifted right.",
      ],
      ["Unemployment returns to the natural rate, and inflation is higher.", null],
    ],
    "A",
    "Workers come to expect more inflation and ask for higher wages, so SRPC shifts right.",
    "In the long run, the Phillips curve is vertical.",
    { bookOnly: true },
  ),
]);
