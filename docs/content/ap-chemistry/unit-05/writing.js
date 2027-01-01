// Free-response practice in the AP Chemistry format: one long question and one short one.
// Data are made up unless a source is given.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Bleach and a purple dye",
    headline:
      "Determine a rate law from trials, use a linear plot, and evaluate a mechanism.",
    kind: "Long question",
    prompt:
      "A student studies how fast a dye, D, loses its color in a solution of OH⁻. The table shows initial rates at 25°C. (The data are hypothetical.)",
    blocks: [
      table(
        "Initial rates",
        ["Trial", "[D] (M)", "[OH⁻] (M)", "Rate (M/s)"],
        [
          ["1", "2.0 × 10⁻⁵", "0.010", "4.0 × 10⁻⁸"],
          ["2", "4.0 × 10⁻⁵", "0.010", "8.0 × 10⁻⁸"],
          ["3", "2.0 × 10⁻⁵", "0.030", "1.2 × 10⁻⁷"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Determine the order of the reaction in D and in OH⁻. Justify each answer with data.",
        points: [
          [
            "Order in D",
            "Earn the point for 1, because the rate doubles from trial 1 to trial 2 when only [D] doubles.",
          ],
          [
            "Order in OH⁻",
            "Earn the point for 1, because the rate triples from trial 1 to trial 3 when only [OH⁻] triples.",
          ],
        ],
        answer:
          "From trial 1 to trial 2, [OH⁻] is constant, [D] doubles, and the rate doubles, so the order in D is 1. From trial 1 to trial 3, [D] is constant, [OH⁻] triples, and the rate triples, so the order in OH⁻ is 1.",
        review: ["5.2", "data", "Compare two trials"],
      },
      {
        id: "a2",
        ask: "Write the rate law, and calculate k with its units.",
        points: [
          [
            "Rate law",
            "Earn the point for rate = k[D][OH⁻], or the law that fits your orders.",
          ],
          ["Value of k with units", "Earn the point for 0.20 M⁻¹s⁻¹."],
        ],
        answer:
          "rate = k[D][OH⁻]. k = 4.0 × 10⁻⁸ M/s ÷ (2.0 × 10⁻⁵ M × 0.010 M) = 0.20 M⁻¹s⁻¹.",
        review: ["5.2", "constant", "Find k, with its units"],
      },
      {
        id: "b1",
        ask: "In a longer experiment, [OH⁻] is 0.10 M, and a graph of ln[D] against time is a straight line. Explain why the reaction behaves as if it were first order.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that [OH⁻] is so much larger than [D] that it hardly changes, so the rate depends only on [D].",
          ],
        ],
        answer:
          "[OH⁻] is thousands of times as large as [D]. It hardly changes during the reaction, so the rate is a constant times [D].",
        review: ["5.3", "plots", "Look for the straight line"],
      },
      {
        id: "b2",
        ask: "The slope of the line is −0.020 s⁻¹. Calculate the half-life of D under these conditions.",
        points: [["Half-life", "Earn the point for 0.693 ÷ 0.020 = 35 s."]],
        answer: "t₁/₂ = 0.693 ÷ 0.020 s⁻¹ = 35 s.",
        review: ["5.3", "half-life", "Half, and half again"],
      },
      {
        id: "c1",
        ask: "A classmate proposes this mechanism: (1) D + OH⁻ → X, slow; (2) X + H₂O → Y, fast. Does it agree with the rate law? Justify your answer.",
        points: [
          [
            "Judgment with a reason",
            "Earn the point for yes, because the slow first step predicts rate = k[D][OH⁻].",
          ],
        ],
        answer:
          "Yes. The slow step is elementary, so it predicts rate = k[D][OH⁻], which matches the experiment.",
        review: ["5.8", "predict", "Write the rate law of the slow step"],
      },
      {
        id: "c2",
        ask: "Identify the role of X in the mechanism.",
        points: [["Role", "Earn the point for intermediate."]],
        answer: "X is an intermediate. It is made in step 1 and used up in step 2.",
        review: ["5.7", "cast", "Intermediate or catalyst?"],
      },
      {
        id: "d1",
        ask: "The solution is warmed to 35°C, and the reaction is faster. Explain why, in terms of collisions.",
        points: [
          [
            "Energy",
            "Earn the point for stating that a larger fraction of collisions have at least the activation energy.",
          ],
        ],
        answer:
          "At 35°C, the particles have more kinetic energy on average, so a larger fraction of the collisions have energy greater than or equal to Eₐ.",
        review: ["5.5", "distribution", "How many are fast enough?"],
      },
      {
        id: "d2",
        ask: "On an energy profile for the two-step mechanism, which peak has the larger climb? Explain.",
        points: [
          [
            "Peak with a reason",
            "Earn the point for the first one, because the first step is slow and so has the larger activation energy.",
          ],
        ],
        answer:
          "The first climb is larger. The first step is the slow one, so its activation energy is larger.",
        review: ["5.10", "compare", "Measure each climb from its own start"],
      },
    ],
    alternate: "In (a2), any of the three trials gives the same value of k.",
    errors: [
      "Writing “the rate doubled” in (a1) without stating which concentration was constant.",
      "Omitting the units of k, or writing s⁻¹.",
      "Writing “more collisions” as the only reason in (d1). The energy of the collisions matters more.",
      "Calling X a catalyst. It is made before it is used.",
    ],
  }),
  frq(5, 2, {
    title: "Ozone in two steps",
    headline: "Eliminate an intermediate from a rate law.",
    kind: "Short question",
    prompt:
      "The reaction 2 O₃ → 3 O₂ may happen in two steps: (1) O₃ ⇌ O₂ + O, fast and reversible; (2) O₃ + O → 2 O₂, slow.",
    parts: [
      {
        id: "a1",
        ask: "Show that the steps sum to the overall reaction.",
        points: [
          [
            "Sum",
            "Earn the point for adding the steps and canceling O to obtain 2 O₃ → 3 O₂.",
          ],
        ],
        answer: "O₃ + O₃ + O → O₂ + O + 2 O₂. Cancel O on both sides: 2 O₃ → 3 O₂.",
        review: ["5.7", "add", "Add up the steps"],
      },
      {
        id: "b1",
        ask: "Write the rate law of the slow step, and explain why it cannot be the final answer.",
        points: [
          [
            "Slow step with a reason",
            "Earn the point for rate = k₂[O₃][O], with the statement that O is an intermediate.",
          ],
        ],
        answer:
          "rate = k₂[O₃][O]. O is an intermediate, so it cannot appear in the rate law of the overall reaction.",
        review: ["5.9", "problem", "An intermediate in the way"],
      },
      {
        id: "b2",
        ask: "Use the first step to find the rate law in terms of O₃ and O₂ only. Show your work.",
        points: [
          [
            "Equal rates",
            "Earn the point for k₁[O₃] = k₋₁[O₂][O], or the same thing solved for [O].",
          ],
          ["Final rate law", "Earn the point for rate = k[O₃]²/[O₂]."],
        ],
        answer:
          "k₁[O₃] = k₋₁[O₂][O], so [O] = k₁[O₃]/(k₋₁[O₂]). Put this into the slow step: rate = k[O₃]²/[O₂], where k = k₂k₁/k₋₁.",
        review: ["5.9", "replace", "Let the fast step help"],
      },
    ],
    alternate: "In (b2), you may write [O₃]²[O₂]⁻¹ in place of the fraction.",
    errors: [
      "Leaving [O] in the final rate law.",
      "Forgetting O₂, which the first step also makes. It slows the reaction down.",
      "Taking the orders from the overall equation.",
    ],
  }),
];
