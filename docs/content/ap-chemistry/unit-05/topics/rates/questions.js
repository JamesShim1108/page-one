import { bank as build, question, stimulus, table } from "../../../kit.js";

const trace = stimulus(
  table(
    "Concentration of a reactant (made up for practice)",
    ["Time (s)", "[A] (M)"],
    [
      ["0", "1.00"],
      ["10", "0.60"],
      ["20", "0.36"],
      ["30", "0.22"],
    ],
  ),
);

export const bank = build("5.1", [
  question(
    "measure",
    1,
    "easy",
    "What does the rate of a reaction measure?",
    [
      [
        "The amount of product that forms in total",
        "This is the yield. A rate includes time.",
      ],
      ["How quickly a concentration changes", null],
      ["The time at which the reaction stops", "A rate is a change divided by time."],
      ["The energy that is released", "Energy and speed are different things."],
    ],
    "D",
    "Rate = change in concentration ÷ change in time.",
    "Which quantity is divided by time?",
  ),
  question(
    "coefficients",
    5,
    "easy",
    "In 2 H₂O₂ → 2 H₂O + O₂, H₂O₂ disappears at 0.040 M/s. How fast does O₂ form?",
    [
      ["0.040 M/s", "Two H₂O₂ are used for each O₂."],
      ["0.080 M/s", "Multiply by 1/2 rather than by 2."],
      ["0.010 M/s", "Divide by 2 only once."],
      ["0.020 M/s", null],
    ],
    "A",
    "0.040 × (1 O₂ ÷ 2 H₂O₂) = 0.020 M/s.",
    "Use the mole ratio.",
  ),
  question(
    "factors",
    6,
    "easy",
    "Why does powdered calcium carbonate react with acid faster than a lump of the same mass?",
    [
      ["More of its particles are exposed to the acid.", null],
      [
        "The powder lowers the activation energy.",
        "Only a new path, such as with a catalyst, does this.",
      ],
      ["The powder is hotter than the lump.", "They are at the same temperature."],
      [
        "The powder has more moles of CaCO₃.",
        "The masses are the same, so the moles are as well.",
      ],
    ],
    "D",
    "More surface area means more collisions between H⁺ and the solid each second.",
    "What changes when you break a solid into small pieces?",
  ),
  question(
    "measure",
    5,
    "medium",
    "What is the average rate of disappearance of A from 0 to 10 s?",
    [
      ["0.060 M/s", "This divides the final concentration by the time."],
      ["0.10 M/s", "This divides the starting concentration by the time."],
      ["0.040 M/s", null],
      ["0.026 M/s", "This is the average over 30 s."],
    ],
    "A",
    "(1.00 − 0.60) ÷ 10 s = 0.040 M/s.",
    "Change in concentration ÷ time.",
    trace,
  ),
  question(
    "measure",
    6,
    "medium",
    "Why is the rate smaller from 20 to 30 s than from 0 to 10 s?",
    [
      [
        "The activation energy has become higher.",
        "It does not change during the reaction.",
      ],
      ["The products have cooled the mixture to 0 K.", "This cannot happen."],
      [
        "The rate constant becomes smaller as time passes.",
        "At a constant temperature, k remains the same.",
      ],
      ["There are fewer particles of A left to collide.", null],
    ],
    "C",
    "As [A] falls, there are fewer collisions each second.",
    "What has happened to [A]?",
    trace,
  ),
  question(
    "coefficients",
    5,
    "medium",
    "In N₂ + 3 H₂ → 2 NH₃, NH₃ forms at 0.60 M/min. How fast does H₂ disappear?",
    [
      ["0.40 M/min", "The ratio is 3 H₂ to 2 NH₃. Turn it over."],
      ["0.90 M/min", null],
      ["1.8 M/min", "Multiply by 3/2 rather than by 3."],
      ["0.30 M/min", "This is the rate for N₂."],
    ],
    "D",
    "0.60 × 3/2 = 0.90 M/min.",
    "3 H₂ for every 2 NH₃.",
  ),
  question(
    "measure",
    3,
    "medium",
    "On a graph of the concentration of a reactant against time, how is the instantaneous rate determined?",
    [
      ["Read the height of the curve.", "This is the concentration."],
      ["Find the area under the curve.", "This does not give a rate."],
      ["Find the slope of the tangent line, and make it positive.", null],
      ["Divide the height by the time.", "This is not the change at that moment."],
    ],
    "A",
    "The rate of disappearance is −Δ[A]/Δt, the steepness of the curve.",
    "What indicates how steep a curve is?",
  ),
  question(
    "coefficients",
    5,
    "hard",
    "In a reaction, A disappears at 0.12 M/s, B disappears at 0.24 M/s, and C forms at 0.36 M/s. Which equation fits?",
    [
      ["A + 2 B → 3 C", null],
      ["A + B → C", "All three rates would be the same."],
      ["2 A + B → 3 C", "Then A would disappear faster than B."],
      ["3 A + 2 B → C", "The largest rate belongs to the largest coefficient."],
    ],
    "B",
    "0.12 : 0.24 : 0.36 = 1 : 2 : 3.",
    "Divide each rate by the smallest one.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "factors",
    6,
    "medium",
    "Hydrochloric acid reacts with zinc faster when its concentration is 2.0 M than when it is 0.5 M. What is the best explanation?",
    [
      [
        "The activation energy is lower in the 2.0 M acid.",
        "Concentration does not change the activation energy. A catalyst does.",
      ],
      [
        "Each acid particle moves faster in the 2.0 M acid.",
        "Speed depends on temperature, which is the same.",
      ],
      [
        "The 2.0 M acid gives the zinc a larger surface.",
        "The surface of the zinc is the same in both cases.",
      ],
      ["More acid particles hit the zinc each second.", null],
    ],
    "A",
    "A higher concentration means more collisions per second, so the rate is higher.",
    "Ask whether a change affects the number of collisions or their energy.",
    { bookOnly: true },
  ),
]);
