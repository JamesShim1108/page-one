import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "How an equation between two quantities becomes an equation between their rates.",
  minutes: 9,
  learningGoals: ["CHA-3.D Calculate related rates in applied contexts."],
  bigIdea:
    "If two changing quantities are tied together by an equation, their rates are tied together too. Differentiate the equation with respect to time to find out how.",
  context:
    "This is implicit differentiation with a new variable. In Topic 3.2 you treated y as a function of x. Here every quantity is a function of t.",
  sections: [
    section(
      "with-respect-to-t",
      "Differentiate both sides with respect to t.",
      [
        "The area of a circle is A = πr². If the circle is growing, both A and r depend on time. The chain rule gives dA/dt = 2πr · dr/dt.",
        "The factor dr/dt is there because r is a function of t. Leaving it out is the most common mistake in this topic.",
        sort(
          "Differentiate with respect to t",
          "All of the letters except π stand for quantities that change with time. Which rule do you need?",
          ["Chain rule only", "Product rule as well"],
          [
            ["V = s³", 0, "dV/dt = 3s² · ds/dt."],
            ["A = lw", 1, "dA/dt = (dl/dt)w + l(dw/dt)."],
            ["x² + y² = z²", 0, "2x · dx/dt + 2y · dy/dt = 2z · dz/dt."],
            ["V = πr²h", 1, "dV/dt = 2πrh · dr/dt + πr² · dh/dt."],
            ["V = (4/3)πr³", 0, "dV/dt = 4πr² · dr/dt."],
          ],
        ),
        [
          "If a quantity never changes, it is a constant",
          "In a pipe with a fixed radius of 2, V = πr²h becomes V = 4πh, and dV/dt = 4π · dh/dt. You may put in a value that stays the same the whole time.",
        ],
      ],
      "Every variable that changes brings its own rate: dr/dt, dh/dt, dx/dt.",
    ),
    section(
      "words-to-symbols",
      "Turn the words into rates.",
      [
        "Before you calculate, write what you are given and what you want in symbols. A quantity that is growing has a positive rate, and one that is shrinking has a negative rate.",
        order(
          "Air is pumped into a ball at 36π cubic centimeters per second. How fast is the radius growing when it is 3 centimeters?",
          "Put the steps in order.",
          [
            "Write what is given: dV/dt = 36π, and r = 3 at the moment in question",
            "Write what is wanted: dr/dt",
            "Write an equation that links the two quantities: V = (4/3)πr³",
            "Differentiate with respect to t: dV/dt = 4πr² · dr/dt",
            "Substitute and solve: 36π = 36π · dr/dt, so dr/dt = 1 centimeter per second",
          ],
          "The value r = 3 goes in only after differentiating, because r is changing.",
        ),
      ],
      "Given, wanted, equation, differentiate, substitute.",
    ),
  ],
  terms: {
    "Differentiate with respect to t":
      "To find how each side of an equation changes with time, with a rate such as dr/dt for every quantity that changes.",
    "Related rates":
      "Rates of change of quantities that are linked by an equation, so that one rate determines another.",
  },
  connections: [
    {
      type: "Compare",
      title: "The same rule as dy/dx",
      body: "In Topic 3.2, d/dx [y²] = 2y · dy/dx because y depends on x. Here d/dt [y²] = 2y · dy/dt because y depends on t. Now x² also needs a factor: d/dt [x²] = 2x · dx/dt.",
      transferQuestion: "If y = x² and dx/dt = 4, what is dy/dt when x = 3?",
      feedback: "dy/dt = 2x · dx/dt = 2(3)(4) = 24.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "albert-related"],
});
