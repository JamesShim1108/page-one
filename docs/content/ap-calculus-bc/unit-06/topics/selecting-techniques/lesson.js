// The AB lesson with one more section, on when to use the BC-only methods.
import { lesson as shared } from "../../../../ap-calculus-ab/unit-06/topics/selecting-techniques/lesson.js";
import { fromAB } from "../../../from-ab.js";
import { section, sort, table } from "../../../kit.js";

const base = fromAB(shared);

export const lesson = {
  ...base,
  minutes: 13,
  learningGoals: [
    ...base.learningGoals,
    "FUN-6.E and FUN-6.F Recognize integrands that call for integration by parts or linear partial fractions.",
  ],
  sections: [
    ...base.sections,
    section(
      "bc-methods",
      "Two more questions for BC.",
      [
        "If none of the questions so far gives a method, ask two more. Is it a product of two different kinds of functions? Is it a fraction whose bottom factors?",
        table(
          "The BC-only methods",
          ["What you see", "Try", "Example"],
          [
            [
              "a power of x times eˣ, sin x, or cos x",
              "parts, with u = the power",
              "x cos x",
            ],
            [
              "ln x or arctan x, alone or times a power",
              "parts, with u = the log or arctan",
              "x ln x",
            ],
            [
              "a bottom with different linear factors",
              "partial fractions",
              "1/((x − 1)(x + 4))",
            ],
          ],
        ),
        sort(
          "Parts, fractions, or substitution?",
          "Name the method for each integral.",
          ["Integration by parts", "Partial fractions", "Substitution"],
          [
            ["∫ x eˣ dx", 0, "It is a power of x times an exponential."],
            ["∫ x e^(x²) dx", 2, "x is the derivative of x², up to a constant."],
            ["∫ 5/(x² − 4) dx", 1, "The bottom factors as (x − 2)(x + 2)."],
            ["∫ 2x/(x² − 4) dx", 2, "The top is the derivative of the bottom."],
            ["∫ arctan x dx", 0, "Let u = arctan x and dv = dx."],
          ],
        ),
      ],
      "Always check for a substitution before you use parts or partial fractions.",
    ),
  ],
};
