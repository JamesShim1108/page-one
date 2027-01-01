import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary: "How to interpret the meaning of a derivative in context, with units.",
  minutes: 8,
  learningGoals: ["CHA-3.A Interpret the meaning of a derivative in context."],
  bigIdea:
    "A derivative is a rate at one instant. Its units are the units of the function per unit of the input.",
  context:
    "You can now differentiate almost anything. Unit 4 asks what the answer tells you about a tank, a moving particle, or a balloon.",
  sections: [
    section(
      "units",
      "The units tell you what f′ measures.",
      [
        "f′(x) is a limit of (change in f)/(change in x). So its units are the units of f divided by the units of x.",
        table(
          "Units of a derivative",
          ["Function", "Input", "Units of the derivative"],
          [
            ["Water in a tank, in gallons", "Time, in minutes", "Gallons per minute"],
            ["Cost of cable, in dollars", "Length, in meters", "Dollars per meter"],
            ["Temperature, in °C", "Altitude, in kilometers", "°C per kilometer"],
            [
              "Velocity, in meters per second",
              "Time, in seconds",
              "Meters per second, per second",
            ],
          ],
        ),
        "The input does not have to be time. In the third row, the derivative says how fast the temperature changes as you climb.",
      ],
      "Units of f′: units of the output per one unit of the input.",
    ),
    section(
      "the-sentence",
      "A complete interpretation has four parts.",
      [
        "Let C(t) be the temperature of a cup of coffee, in °C, t minutes after it is poured. Suppose that C′(5) = −3.",
        order(
          "Build the interpretation",
          "Put the parts of the sentence in order.",
          [
            "When: 5 minutes after the coffee is poured,",
            "What: the temperature of the coffee",
            "Direction: is decreasing",
            "How fast: at a rate of 3°C per minute",
          ],
          "The word “decreasing” already carries the negative sign, so the rate is written as 3 and not as −3.",
        ),
        sort(
          "Does the sentence say what C′(5) = −3 means?",
          "Decide whether each sentence is a correct interpretation.",
          ["Correct", "Not correct"],
          [
            [
              "At t = 5 minutes, the coffee is cooling at 3°C per minute.",
              0,
              "It gives the time, the quantity, the direction, and the rate.",
            ],
            [
              "The coffee is −3°C after 5 minutes.",
              1,
              "This describes C(5), the temperature, and not its rate of change.",
            ],
            [
              "The coffee cooled by 3°C in the first 5 minutes.",
              1,
              "This describes a change over an interval, C(5) − C(0).",
            ],
            [
              "The coffee is cooling at 3°C per minute.",
              1,
              "The rate holds at t = 5, and this sentence does not say when.",
            ],
            [
              "Five minutes after pouring, the coffee’s temperature is changing at −3°C per minute.",
              0,
              "“Changing at −3” is correct. “Decreasing at −3” would count the sign twice.",
            ],
          ],
        ),
        [
          "At an instant, and not over an interval",
          "C′(5) = −3 does not promise that the coffee will lose 3°C in the next minute. The rate itself is changing. It describes the moment t = 5.",
        ],
      ],
      "Say when, what, which direction, and how fast, with units.",
    ),
  ],
  terms: {
    "Units of a derivative":
      "The units of the function divided by the units of its input, such as gallons per minute.",
    "Instantaneous rate of change in context":
      "How fast a real quantity is changing at one input, given with units of the quantity per unit of the input.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Using correct units, interpret…”",
      body: "This wording appears often in free-response questions. An answer without the time, or without units, is incomplete even if the number is right.",
      transferQuestion:
        "H(t) is the height of a plant in centimeters after t days. Interpret H′(10) = 2.",
      feedback:
        "When the plant is 10 days old, its height is increasing at a rate of 2 centimeters per day.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
