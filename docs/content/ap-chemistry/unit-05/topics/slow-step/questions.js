import { bank as build, question, stimulus, table } from "../../../kit.js";

const slow = stimulus(
  table(
    "A proposed mechanism for 2 NO₂ + F₂ → 2 NO₂F",
    ["Step", "Equation", "Speed"],
    [
      ["1", "NO₂ + F₂ → NO₂F + F", "slow"],
      ["2", "NO₂ + F → NO₂F", "fast"],
    ],
  ),
);

export const bank = build("5.8", [
  question(
    "bottleneck",
    1,
    "easy",
    "What is the rate-determining step of a mechanism?",
    [
      [
        "The first step, whatever its speed",
        "The order of the steps does not decide this.",
      ],
      ["The slowest step", null],
      ["The step with the most products", "This does not matter."],
      ["The fastest step", "The fast steps have to wait."],
    ],
    "A",
    "The reaction as a whole cannot go faster than its slowest step.",
    "Think of a line of workers.",
  ),
  question(
    "predict",
    5,
    "easy",
    "Which rate law does this mechanism predict?",
    [
      ["rate = k[NO₂]²[F₂]", "These are the coefficients of the overall equation."],
      ["rate = k[NO₂][F]", "This is the fast step."],
      ["rate = k[NO₂F][F]", "These are products of step 1."],
      ["rate = k[NO₂][F₂]", null],
    ],
    "A",
    "The slow step is elementary, and it is the first step.",
    "Use the reactants of the slow step.",
    slow,
  ),
  question(
    "meaning",
    6,
    "medium",
    "[F₂] is doubled. What happens to the rate, according to this mechanism?",
    [
      ["It doubles.", null],
      ["It does not change.", "F₂ takes part in the slow step."],
      ["It is cut in half.", "More reactant does not slow it down."],
      ["It is multiplied by 4.", "The order in F₂ is 1."],
    ],
    "C",
    "rate = k[NO₂][F₂].",
    "What is the order in F₂?",
    slow,
  ),
  question(
    "predict",
    4,
    "medium",
    "For NO₂ + CO → NO + CO₂, experiment gives rate = k[NO₂]². Which first step, if slow, fits?",
    [
      ["NO₂ + CO → NO + CO₂", "This would give k[NO₂][CO]."],
      ["CO + CO → CO₂ + C", "This would give k[CO]²."],
      ["NO₂ + NO₂ → NO₃ + NO", null],
      ["NO₂ → NO + O", "This would give k[NO₂]."],
    ],
    "B",
    "Its rate law is k[NO₂]².",
    "The slow step needs two NO₂.",
  ),
  question(
    "meaning",
    6,
    "medium",
    "Experiment shows that a reaction is zeroth order in CO. What does this suggest?",
    [
      ["CO is not a reactant.", "It may still be used up in a fast step."],
      [
        "CO is a catalyst.",
        "A catalyst is not used up, and this is not what order 0 means.",
      ],
      ["The slow step uses two CO molecules.", "Then the order would be 2."],
      ["CO reacts only after the slow step.", null],
    ],
    "A",
    "Changing [CO] does not change the rate, so CO is not needed for the slow step.",
    "Is CO in the slow step?",
  ),
  question(
    "bottleneck",
    6,
    "medium",
    "In a mechanism with a slow first step, a chemist doubles the rate constant of the fast second step. What happens to the overall rate?",
    [
      ["It doubles.", "The second step is not the bottleneck."],
      ["It hardly changes.", null],
      ["It falls by half.", "Nothing makes it slower."],
      ["It is multiplied by 4.", "The overall rate does not depend on this step."],
    ],
    "A",
    "The second step was already waiting for the first one.",
    "Does a faster dryer finish more dishes?",
  ),
  question(
    "meaning",
    4,
    "medium",
    "Experiment: rate = k[A]. Which mechanism is possible?",
    [
      ["A + B → C (slow)", "This predicts k[A][B]."],
      ["A + A → X (slow), X + B → C (fast)", "This predicts k[A]²."],
      ["A → X (slow), X + B → C (fast)", null],
      ["B → X (slow), X + A → C (fast)", "This predicts k[B]."],
    ],
    "B",
    "Only one A takes part in the slow step.",
    "The slow step has one A and nothing else.",
  ),
  question(
    "predict",
    4,
    "hard",
    "For 2 A + B → D, experiment gives rate = k[A][B]. A student proposes: (1) A + B → C (slow); (2) C + A → D (fast). Is it acceptable?",
    [
      ["Yes, because it passes both tests.", null],
      [
        "No, because C is not in the overall equation.",
        "C is an intermediate, which is allowed.",
      ],
      ["No, because the order in A should be 2.", "The orders come from the slow step."],
      [
        "No, because the steps do not add up.",
        "A + B + C + A → C + D gives 2 A + B → D.",
      ],
    ],
    "C",
    "The steps add up to the overall equation, and the slow step predicts k[A][B].",
    "Check the sum, and then the rate law.",
  ),
]);
