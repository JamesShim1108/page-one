import { bank as build, question } from "../../../kit.js";

export const bank = build("4.3", [
  question(
    "amount-or-rate",
    4,
    "easy",
    "Water flows into a tank at a rate of R(t) gallons per hour, where t is measured in hours. What are the units of R′(t)?",
    [
      ["Gallons", "These are the units of the amount of water."],
      ["Gallons per hour", "These are the units of R(t)."],
      ["Hours per gallon", "The units of the output go on top."],
      ["Gallons per hour per hour", null],
    ],
    "B",
    "R is measured in gallons per hour, and its derivative divides by hours again.",
    "R is already a rate, so its derivative says how fast the rate is changing.",
  ),
  question(
    "in-and-out",
    1,
    "easy",
    "At t = 4, water enters a tank at 12 gallons per hour and leaves at 15 gallons per hour. How is the amount of water changing at t = 4?",
    [
      [
        "It is increasing at 12 gallons per hour.",
        "This omits the water that is leaving.",
      ],
      ["It is decreasing at 3 gallons per hour.", null],
      [
        "It is increasing at 27 gallons per hour.",
        "The rate out is subtracted rather than added.",
      ],
      [
        "It is decreasing at 15 gallons per hour.",
        "This omits the water that is entering.",
      ],
    ],
    "D",
    "The net rate is 12 − 15 = −3 gallons per hour.",
    "Use both rates: rate in minus rate out.",
  ),
  question(
    "amount-or-rate",
    1,
    "easy",
    "The number of visitors to a website after t days is N(t) = 200 + 10t². At what rate is the number of visitors growing at t = 3, in visitors per day?",
    [
      ["60", null],
      ["290", "This is N(3), the number of visitors."],
      ["30", "This is the average rate from t = 0 to t = 3."],
      ["260", "The derivative of the constant 200 is 0."],
    ],
    "C",
    "N′(t) = 20t, so N′(3) = 60.",
    "“At t = 3” asks for N′(3). Dividing the total growth by 3 gives an average rate.",
  ),
  question(
    "amount-or-rate",
    1,
    "medium",
    "What is the rate of change of the volume of a sphere with respect to its radius when the radius is 3 centimeters? The volume is V = (4/3)πr³.",
    [
      [
        "12π cubic centimeters per centimeter",
        "This uses 4πr. The derivative of r³ is 3r².",
      ],
      [
        "36π cubic centimeters per second",
        "The rate is with respect to the radius, and no time is involved.",
      ],
      ["36π cubic centimeters per centimeter", null],
      [
        "108π cubic centimeters per centimeter",
        "The factor 1/3 cancels the 3 from the power rule.",
      ],
    ],
    "B",
    "dV/dr = 4πr², which is 36π at r = 3. The units are cubic centimeters per centimeter of radius.",
    "“With respect to its radius” makes r the input, so the units are per centimeter.",
  ),
  question(
    "in-and-out",
    4,
    "medium",
    "The cost of making x lamps is C(x) = 500 + 8x + 0.01x² dollars. Which of the following statements best interprets C′(100)?",
    [
      ["Making 100 lamps costs $1,400.", "This is C(100)."],
      ["After 100 lamps, one more lamp costs about $10.", null],
      [
        "The 100 lamps cost an average of $14 each.",
        "This is C(100)/100, the average cost.",
      ],
      [
        "After 100 lamps, one more lamp costs about $8.",
        "The term 0.01x² adds 0.02(100) = 2 to the rate.",
      ],
    ],
    "D",
    "C′(x) = 8 + 0.02x, so C′(100) = 10. The cost is rising at $10 per lamp, which is about the cost of the next one.",
    "Differentiate every term that contains x.",
  ),
  question(
    "amount-or-rate",
    4,
    "medium",
    "People enter a museum at a rate of R(t) people per hour. At t = 2, R(2) = 300 and R′(2) = −40. What is happening at t = 2?",
    [
      ["People are entering, but the rate of entry is falling.", null],
      [
        "People are leaving the museum at 40 people per hour.",
        "R is the rate of entry, and it is positive.",
      ],
      [
        "There are 300 people in the museum, and 40 are leaving.",
        "R(2) is a rate, in people per hour, not a number of people.",
      ],
      [
        "People are entering at 260 people per hour.",
        "R(2) and R′(2) have different units, so they cannot be added.",
      ],
    ],
    "B",
    "R(2) = 300 means that 300 people per hour are entering. R′(2) = −40 means that this rate is going down.",
    "A negative R′ describes the rate. The number of people inside depends on R itself.",
  ),
  question(
    "amount-or-rate",
    4,
    "medium",
    "The air temperature at altitude h kilometers is T(h) degrees Celsius, and T′(h) = −6.5 at every altitude up to 10 kilometers. What does this mean?",
    [
      ["The air cools by 6.5°C each hour.", "The input is altitude rather than time."],
      [
        "The air at 1 kilometer is −6.5°C.",
        "This describes a temperature. T′ is a rate.",
      ],
      ["The air is 6.5°C cooler for each kilometer gained.", null],
      [
        "The air is 6.5°C cooler at 10 kilometers than at the ground.",
        "The rate is per kilometer, so over 10 kilometers the change is 65°C.",
      ],
    ],
    "D",
    "T′ is measured in °C per kilometer. Since it is constant, each kilometer of altitude lowers the temperature by 6.5°C.",
    "Attach “per kilometer” to the number before you interpret it.",
  ),
  question(
    "in-and-out",
    1,
    "hard",
    "Water enters a tank at I(t) = 10 + 2t gallons per hour and leaves at O(t) = t² + 2 gallons per hour, for 0 ≤ t ≤ 6. At what time does the amount of water change from increasing to decreasing?",
    [
      ["t = 1", "This is where I − O is greatest, so the tank is filling fastest."],
      [
        "t = 2",
        "At this time, 14 gallons per hour enter and 6 leave, so the amount is increasing.",
      ],
      ["t = 6", "The amount is already decreasing, since I(6) = 22 and O(6) = 38."],
      ["t = 4", null],
    ],
    "A",
    "Solve 10 + 2t = t² + 2: t² − 2t − 8 = 0, so t = 4. Before then I > O, and after then I < O.",
    "The amount stops increasing where the net rate is 0, not where the net rate is greatest.",
  ),
]);
