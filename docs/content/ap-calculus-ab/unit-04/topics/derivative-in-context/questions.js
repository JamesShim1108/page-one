import { bank as build, question } from "../../../kit.js";

export const bank = build("4.1", [
  question(
    "units",
    4,
    "easy",
    "The amount of water in a tank is W(t) gallons, where t is measured in minutes. What are the units of W′(t)?",
    [
      ["Gallons", "These are the units of W(t) itself."],
      ["Minutes per gallon", "The units of the output go on top."],
      ["Gallons per minute", null],
      ["Gallon-minutes", "A derivative divides the units and does not multiply them."],
    ],
    "B",
    "W′ is a limit of (change in gallons)/(change in minutes), so it is measured in gallons per minute.",
    "The function’s units come first, and then “per” one unit of the input.",
  ),
  question(
    "the-sentence",
    4,
    "easy",
    "The temperature of a cup of coffee is C(t) degrees Celsius, t minutes after it is poured. If C′(5) = −3, which of the following statements is the best interpretation?",
    [
      ["At t = 5, the coffee’s temperature is −3°C.", "This would be C(5) = −3."],
      ["At t = 5, the temperature is falling at 3°C per minute.", null],
      [
        "From t = 0 to t = 5, the temperature fell by 3°C.",
        "This describes a change over an interval rather than a rate at an instant.",
      ],
      [
        "At t = 5, the temperature is falling at −3°C per minute.",
        "“Falling at −3” counts the negative sign twice.",
      ],
    ],
    "D",
    "C′(5) is the rate of change at t = 5. The negative sign means that the temperature is falling.",
    "Use the sign for the direction, and then give the size of the rate as a positive number.",
  ),
  question(
    "the-sentence",
    4,
    "easy",
    "The height of a plant is H(t) centimeters after t days. Which equation says that the plant is growing at 2 centimeters per day when it is 10 days old?",
    [
      ["H′(10) = 2", null],
      ["H(10) = 2", "This says that the plant is 2 centimeters tall on day 10."],
      ["H′(2) = 10", "This switches the input and the rate."],
      ["H(2) = 10", "This gives a height, and on day 2."],
    ],
    "C",
    "The time, 10 days, is the input, and the rate, 2 centimeters per day, is the value of the derivative.",
    "The input goes inside the parentheses. Here that is the age of the plant.",
  ),
  question(
    "the-sentence",
    4,
    "medium",
    "The population of a bacteria culture is P(t) thousand cells after t hours. What does P′(2) = 1.5 mean?",
    [
      [
        "After 2 hours, there are 1,500 cells in the culture.",
        "This would be P(2) = 1.5.",
      ],
      [
        "After 2 hours, the culture is growing at 1.5 cells per hour.",
        "P is measured in thousands of cells.",
      ],
      [
        "In the first 2 hours, the culture grew by 1,500 cells.",
        "This describes a total change from t = 0 to t = 2.",
      ],
      ["After 2 hours, the culture is growing at 1,500 cells per hour.", null],
    ],
    "B",
    "P′ is measured in thousands of cells per hour, so 1.5 means 1,500 cells per hour.",
    "Read the units of the function carefully. “Thousand” belongs to the rate as well.",
  ),
  question(
    "units",
    4,
    "medium",
    "A car’s fuel efficiency is E(v) miles per gallon when its speed is v miles per hour. What are the units of E′(v)?",
    [
      [
        "Miles per gallon, per hour",
        "The input is a speed, in miles per hour, not a time.",
      ],
      ["Miles per gallon, per mile per hour", null],
      [
        "Miles per hour, per gallon",
        "The output of E is miles per gallon, and those units go first.",
      ],
      ["Miles per gallon", "These are the units of E(v)."],
    ],
    "A",
    "Divide the units of E by the units of v: (miles per gallon) per (mile per hour).",
    "Check what the input measures. It is not always time.",
  ),
  question(
    "units",
    4,
    "medium",
    "The depth of water in a harbor is D(t) feet, t hours after midnight. What does D″(t) measure?",
    [
      ["The depth of the water, in feet", "This is D(t)."],
      ["How fast the depth is changing, in feet per hour", "This is D′(t)."],
      ["How fast the rate D′(t) is changing, in feet per hour per hour", null],
      [
        "The total change in depth, in feet, since midnight at time t",
        "This is D(t) − D(0).",
      ],
    ],
    "B",
    "D″ is the derivative of D′, so it says how fast the rate is changing. Its units are the units of D′ per hour.",
    "Each derivative adds one more “per hour.”",
  ),
  question(
    "the-sentence",
    3,
    "hard",
    "The cost of making x meters of cable is C(x) dollars, and C′(100) = 4.2. Which of the following conclusions does this support?",
    [
      ["It costs $4.20 to make 100 meters of cable.", "This would be C(100) = 4.2."],
      [
        "Each of the first 100 meters costs $4.20 to make.",
        "The rate holds at x = 100 and may be different at other lengths.",
      ],
      [
        "The average cost of 100 meters is $4.20 per meter.",
        "The average cost is C(100)/100, which is a different quantity.",
      ],
      ["At 100 meters, cost is rising at $4.20 per meter.", null],
    ],
    "C",
    "C′(100) is the rate at which cost is changing with length at the moment when 100 meters have been made.",
    "Average cost divides the total cost by the length. The derivative looks only at the change at x = 100.",
  ),
  question(
    "the-sentence",
    1,
    "hard",
    "The volume of water in a tank is V(t) = 200 − 5t² liters, where t is measured in minutes. How fast is the tank losing water at t = 3, in liters per minute?",
    [
      ["30", null],
      ["15", "This is the average rate of loss from t = 0 to t = 3."],
      ["45", "This is the total amount lost by t = 3, in liters."],
      ["155", "This is V(3), the amount left, in liters."],
    ],
    "B",
    "V′(t) = −10t, so V′(3) = −30. The tank is losing 30 liters per minute.",
    "“At t = 3” asks for the derivative. An average rate would need an interval.",
  ),
]);
