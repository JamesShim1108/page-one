import { bank as build, question, stimulus, sketch } from "../../../kit.js";

const boom = stimulus(
  sketch(
    "The economy of Tarn",
    "AD and SRAS cross at output Y₁, to the right of LRAS at Yf.",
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
);

export const bank = build("3.7", [
  question(
    "down",
    2,
    "easy",
    "An economy has a recessionary gap, and the government does nothing. What closes the gap in the long run?",
    [
      [
        "AD shifts right because people become tired of saving.",
        "In this model, AD does not move by itself.",
      ],
      ["SRAS shifts right because wages fall.", null],
      ["SRAS shifts left because prices rise.", "This would make the gap larger."],
      ["LRAS shifts left to meet output.", "Capacity has not changed."],
    ],
    "A",
    "High unemployment pushes wages down, which makes production cheaper.",
    "What do many unemployed workers do to wages?",
  ),
  question(
    "up",
    3,
    "easy",
    "What will happen to wages in Tarn if no policy is used?",
    [
      [
        "They will fall, because output is too high.",
        "High output means that workers are in demand.",
      ],
      [
        "They will remain the same permanently.",
        "They are sticky only in the short run.",
      ],
      [
        "They will fall to the natural rate.",
        "The natural rate is a rate of unemployment.",
      ],
      ["They will rise, because workers are difficult to find.", null],
    ],
    "B",
    "Output is above full employment, so unemployment is below the natural rate, and firms compete for workers.",
    "Is unemployment high or low in Tarn?",
    boom,
  ),
  question(
    "lesson",
    1,
    "easy",
    "In the long run, what is the effect of a rightward shift of AD, if nothing else shifts it back?",
    [
      ["The same output and higher prices", null],
      ["Higher output and the same prices", "Prices rise, and output returns."],
      [
        "Lower output and higher prices",
        "Output returns to full employment and does not go below it.",
      ],
      ["Higher output and higher prices", "Higher output lasts only for the short run."],
    ],
    "D",
    "Wages rise, SRAS shifts left, and output returns to Yf at a higher price level.",
    "Where does output end up in the long run?",
  ),
  question(
    "up",
    4,
    "medium",
    "How does Tarn return to long-run equilibrium by itself?",
    [
      [
        "AD shifts left until it crosses SRAS on LRAS.",
        "This is what contractionary policy would do.",
      ],
      [
        "LRAS shifts right until it reaches Y₁.",
        "Capacity does not grow because output is high.",
      ],
      ["SRAS shifts left until output is at Yf.", null],
      ["SRAS shifts right until output is at Yf.", "This would raise output even more."],
    ],
    "A",
    "Higher wages raise costs, so SRAS shifts left along AD, and output falls to Yf.",
    "Which curve do wages move?",
    boom,
  ),
  question(
    "down",
    3,
    "medium",
    "A recession begins with a fall in AD and ends through self-adjustment. How do prices and output compare with those before the recession?",
    [
      [
        "Prices are higher, and output is the same.",
        "SRAS shifted right, which lowers prices.",
      ],
      ["Prices are the same, and output is lower.", "Output returns to full employment."],
      ["Both are lower.", "Output returns to where it was."],
      ["Prices are lower, and output is the same.", null],
    ],
    "B",
    "AD shifted left, and then SRAS shifted right. Both lower the price level, and output ends at Yf.",
    "Follow both shifts from the start.",
  ),
  question(
    "lesson",
    2,
    "medium",
    "Why do many economists not want to wait for self-adjustment in a deep recession?",
    [
      ["It works only when prices are rising.", "It works from both types of gap."],
      ["Wages fall slowly, so unemployment can remain high for years.", null],
      ["It moves LRAS to the left.", "The model says that LRAS stays."],
      ["It always leads to high inflation.", "Out of a recession, prices end lower."],
    ],
    "C",
    "Workers and contracts resist pay cuts, so the shift of SRAS can take a long time.",
    "Which price in the model is sticky?",
  ),
  question(
    "lesson",
    1,
    "medium",
    "Which shift can change real GDP in the long run?",
    [
      ["A shift of AD", "This changes only the price level in the long run."],
      ["A shift of SRAS that does not last", "Output returns to Yf."],
      ["A shift of LRAS", null],
      ["A change in the price level", "LRAS is vertical."],
    ],
    "A",
    "Long-run output is full-employment output, which is where LRAS stands.",
    "What decides long-run output?",
  ),
  question(
    "up",
    2,
    "hard",
    "A student writes, “In an inflationary gap, people spend less because prices are high, so AD shifts left and closes the gap.” What is the mistake?",
    [
      ["Higher prices move people along AD. It is SRAS that shifts.", null],
      ["The gap closes because LRAS shifts right.", "Capacity does not change."],
      ["AD shifts right in the long run, not left.", "AD does not shift at all."],
      [
        "In an inflationary gap, prices are low.",
        "Prices are higher than in long-run equilibrium.",
      ],
    ],
    "D",
    "The price level cannot shift AD. The gap closes because wages rise and SRAS shifts left.",
    "Can a change in the price level shift AD?",
  ),
]);
