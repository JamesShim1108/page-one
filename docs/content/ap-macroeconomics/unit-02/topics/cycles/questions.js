import { bank as build, question, stimulus, graph } from "../../../kit.js";

const cycle = stimulus(
  graph(
    "Real GDP of Tavia",
    "A wave that rises from point A at a low to a high at point B, falls to a low at point C, and rises again through point D. A dashed line shows potential output. Point D is on the dashed line.",
    [0, 12],
    [90, 126],
    {
      ticks: { x: 2, y: 10 },
      axisLabels: { x: "Year", y: "Real GDP" },
      functions: [
        {
          expr: "100 + 1.5x",
          dashed: true,
          color: 4,
          label: "Potential",
          labelAt: 11,
          labelPosition: "se",
        },
        {
          expr: "100 + 1.5x - 7cos(0.7854x)",
          label: "Actual",
          labelAt: 11.7,
          labelPosition: "nw",
        },
      ],
      points: [
        { at: [0.35, 93.7], label: "A", position: "e" },
        { at: [3.65, 112.2], label: "B", position: "n" },
        { at: [8.35, 105.8], label: "C", position: "s" },
        { at: [10, 115], label: "D", position: "se" },
      ],
      interactive: false,
    },
  ),
);

export const bank = build("2.7", [
  question(
    "phases",
    1,
    "easy",
    "What is a recession?",
    [
      [
        "A year in which real GDP is below potential",
        "Output can be below potential and rising.",
      ],
      ["A period in which real GDP falls", null],
      ["The lowest point of the business cycle", "This is the trough, a turning point."],
      ["A period in which prices fall", "Falling prices are deflation."],
    ],
    "D",
    "A recession runs from a peak to a trough, and output falls all the way.",
    "Which way is output moving?",
  ),
  question(
    "phases",
    4,
    "easy",
    "Which part of the graph shows a recession?",
    [
      ["From A to B", "Output rises here."],
      ["From C to D", "Output is rising after the low point."],
      ["Point C only", "This is the trough, where the recession ends."],
      ["From B to C", null],
    ],
    "A",
    "Real GDP falls from the peak at B to the trough at C.",
    "Identify the stretch that decreases.",
    cycle,
  ),
  question(
    "gap",
    1,
    "easy",
    "What is potential output?",
    [
      ["The output at full employment", null],
      ["The output that a government plans for the year", "It is not a plan."],
      [
        "The highest output that has been reached so far",
        "An economy can be above or below its past peak.",
      ],
      [
        "The most that an economy could make if no one ever rested",
        "This could not last.",
      ],
    ],
    "C",
    "At potential output, unemployment is at its natural rate.",
    "What is unemployment equal to at this output?",
  ),
  question(
    "gap",
    3,
    "medium",
    "What is true of Tavia at point C?",
    [
      [
        "The output gap is zero.",
        "At C, the actual curve is well below the dashed line.",
      ],
      ["Unemployment is below its natural rate.", "This is true above potential output."],
      ["Unemployment is above its natural rate.", null],
      [
        "Cyclical unemployment is negative.",
        "This occurs when output is above potential.",
      ],
    ],
    "A",
    "Actual output is below potential, so the output gap is negative and there is cyclical unemployment.",
    "Compare the two lines at C.",
    cycle,
  ),
  question(
    "gap",
    3,
    "medium",
    "Actual output is $480 billion, and potential output is $500 billion. What is the output gap, and what kind is it?",
    [
      ["$20 billion, an inflationary gap", "Actual output is below potential."],
      [
        "−$20 billion, an inflationary gap",
        "The number is correct, but the name is not.",
      ],
      ["$980 billion, a recessionary gap", "Subtract, and do not add."],
      ["−$20 billion, a recessionary gap", null],
    ],
    "B",
    "480 − 500 = −20. Output is below potential, so the gap is recessionary.",
    "Actual minus potential.",
  ),
  question(
    "trend",
    4,
    "medium",
    "What does the slope of the dashed line show?",
    [
      ["How fast prices rise", "The vertical axis is real GDP, which leaves prices out."],
      ["How fast the economy grows in the long run", null],
      ["How many people are unemployed", "Unemployment is not on this graph."],
      [
        "How deep the recessions are",
        "This is the distance between the wave and the line.",
      ],
    ],
    "A",
    "The line is potential output. It rises as the economy gains workers, capital, and technology.",
    "The wave is the cycle. What is the line?",
    cycle,
  ),
  question(
    "phases",
    2,
    "medium",
    "Real GDP reached its lowest point in March and rose a little in each month after. Unemployment in July is still high. Which phase is the economy in during July?",
    [
      [
        "Recession, because unemployment is high",
        "The phase depends on the direction of output.",
      ],
      ["Trough, because output is still low", "The trough was in March."],
      ["Expansion, because output is rising", null],
      [
        "Peak, because output is higher than in March",
        "The peak is where output stops rising.",
      ],
    ],
    "D",
    "After a trough, any period of rising output is an expansion, although jobs often return slowly.",
    "Is output going up or down?",
  ),
  question(
    "gap",
    3,
    "hard",
    "The unemployment rate is 3.5%, and the natural rate is 5%. What is most likely true?",
    [
      ["There is an inflationary gap, and prices are rising faster.", null],
      ["The economy is at its potential output.", "Then the two rates would be equal."],
      ["Structural unemployment has disappeared.", "Some of it is always there."],
      [
        "There is a recessionary gap, and prices are falling.",
        "Unemployment is below the natural rate, not above it.",
      ],
    ],
    "D",
    "With unemployment below the natural rate, output is above potential. Firms compete for workers and materials, which pushes prices up.",
    "Is output above or below potential?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "trend",
    2,
    "medium",
    "Real GDP has passed its trough and is rising, but it is still lower than before the recession. Which phase is the economy in?",
    [
      ["A recession", "In a recession, output is falling. Here it is rising."],
      ["A peak", "A peak is the highest point before output begins to fall."],
      [
        "Long-run equilibrium",
        "Output is still below its earlier level, so there is probably a gap.",
      ],
      ["An expansion", null],
    ],
    "A",
    "The phase depends on the direction of output, not on its level.",
    "Ask whether output is rising or falling.",
    { bookOnly: true },
  ),
]);
