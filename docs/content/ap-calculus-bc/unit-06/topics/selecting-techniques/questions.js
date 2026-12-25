import { entries } from "../../../../ap-calculus-ab/unit-06/topics/selecting-techniques/questions.js";
import { bank as build, question } from "../../../kit.js";

export const bank = build("6.14", [
  ...entries,
  question(
    "bc-methods",
    1,
    "medium",
    "Which method fits ∫ x ln x dx best?",
    [
      [
        "Substitution with u = ln x",
        "du would be (1/x) dx, and the integral has a factor of x instead.",
      ],
      ["Integration by parts with u = ln x", null],
      [
        "Integration by parts with u = x",
        "Then dv = ln x dx, and that already needs parts.",
      ],
      ["Partial fractions", "There is no fraction to split."],
    ],
    "C",
    "With u = ln x and dv = x dx, the new integral is ∫ x/2 dx.",
    "Choose u so that its derivative is simpler. The derivative of ln x is 1/x.",
  ),
  question(
    "bc-methods",
    1,
    "hard",
    "Which integral calls for partial fractions?",
    [
      [
        "∫ (2x + 1)/(x² + x − 6) dx",
        "The top is the derivative of the bottom, so substitution is quicker.",
      ],
      ["∫ 3/(x² + 2x + 10) dx", "This quadratic does not factor. Complete the square."],
      ["∫ 3x²/(x³ − 8) dx", "Let u = x³ − 8."],
      ["∫ (x + 7)/(x² + x − 6) dx", null],
    ],
    "A",
    "The bottom factors as (x + 3)(x − 2), and the top is not a multiple of 2x + 1.",
    "Two integrals here have the same bottom. The top decides between them.",
  ),
]);
