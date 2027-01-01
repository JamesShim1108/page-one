import { bank as build, question, stimulus, table } from "../../../kit.js";

const plant = stimulus(
  table(
    "Emissions from one coal plant (made up for practice)",
    [
      "Pollutant",
      "Before (tons/yr)",
      "After device X (tons/yr)",
      "After device Y (tons/yr)",
    ],
    [
      ["SO₂", "8,000", "8,000", "800"],
      ["Particulates", "5,000", "100", "1,000"],
      ["CO₂", "2,000,000", "2,000,000", "2,000,000"],
    ],
  ),
);

export const bank = build("7.6", [
  question(
    "cars",
    1,
    "easy",
    "What does a catalytic converter do?",
    [
      ["It turns gasoline into diesel fuel.", "It does not change the fuel."],
      ["It makes exhaust gases less harmful.", null],
      ["It sprays water on the engine.", "It works on the exhaust."],
      ["It stores carbon dioxide in the trunk.", "Carbon dioxide still leaves the car."],
    ],
    "A",
    "CO, NOₓ, and hydrocarbons become CO₂, N₂, O₂, and water.",
    "Where in the car is it, and what passes through it?",
  ),
  question(
    "cars",
    1,
    "easy",
    "What does a vapor recovery nozzle prevent from entering the air?",
    [
      ["Lead", "Gasoline for cars no longer contains lead."],
      ["Radon from soil", "Radon enters houses from the ground."],
      ["Sulfur dioxide from coal", "The nozzle is on a gasoline pump."],
      ["VOCs from gasoline", null],
    ],
    "C",
    "Gasoline evaporates easily. The nozzle catches the fumes as you fill the tank.",
    "What evaporates at a gas station?",
  ),
  question(
    "plants",
    1,
    "medium",
    "How does an electrostatic precipitator clean smoke?",
    [
      ["It charges particles, which stick to plates.", null],
      ["It burns the smoke a second time in a hotter fire.", "No second fire is used."],
      ["It sprays the smoke with lime and water.", "This is a wet scrubber."],
      ["It cools the smoke until it freezes.", "It does not do this."],
    ],
    "B",
    "The charged particles are drawn to plates with the opposite charge and fall off as ash.",
    "“Electrostatic” refers to charge.",
  ),
  question(
    "plants",
    5,
    "medium",
    "Which device is most likely a scrubber, and why?",
    [
      [
        "X, because it removed almost all of the particulates",
        "This fits an electrostatic precipitator.",
      ],
      ["X, because it had no effect on SO₂", "A scrubber removes SO₂."],
      ["Y, because it removed most of the SO₂", null],
      ["Y, because it had no effect on CO₂", "Neither device changed CO₂."],
    ],
    "D",
    "Device Y cut SO₂ from 8,000 to 800 tons. A precipitator catches only particles, as X did.",
    "Which device can remove a gas?",
    plant,
  ),
  question(
    "plants",
    6,
    "medium",
    "By what percent did device X reduce particulates?",
    [
      ["2%", "This is the share that was left."],
      ["49%", "Check the division: 4,900 ÷ 5,000."],
      ["80%", "This is the reduction by device Y."],
      ["98%", null],
    ],
    "A",
    "(5,000 − 100) ÷ 5,000 × 100 = 98%.",
    "Divide the reduction by the amount before.",
    plant,
  ),
  question(
    "policy",
    1,
    "medium",
    "Which is a conservation practice that reduces air pollution?",
    [
      ["A law that limits lead in fuel", "This is a regulation."],
      ["A family that drives less", null],
      ["A scrubber on a chimney", "This is a device."],
      ["A change from coal to wind power", "This is an alternative source of energy."],
    ],
    "C",
    "Conservation means using less. Less fuel burned means fewer pollutants.",
    "Which one uses less energy?",
  ),
  question(
    "policy",
    1,
    "medium",
    "How does a cap-and-trade plan reduce pollution?",
    [
      ["It bans the pollutant completely.", "Some pollution is still allowed."],
      [
        "It pays companies for each ton that they release.",
        "This would increase pollution.",
      ],
      ["It limits the total and lets companies trade permits.", null],
      ["It moves factories to other countries.", "This is not the plan."],
    ],
    "A",
    "Companies that can cut pollution cheaply do so and sell their permits, so the total remains under the cap.",
    "What does “cap” mean, and what is traded?",
  ),
  question(
    "plants",
    7,
    "hard",
    "The plant installs both devices, and its owner says, “Now our plant does not affect the climate.” What do the data demonstrate?",
    [
      ["The owner is incorrect, because CO₂ has not changed.", null],
      [
        "The owner is correct, because the smoke is clear.",
        "Carbon dioxide has no color.",
      ],
      [
        "The owner is incorrect, because particulates rose.",
        "They fell with both devices.",
      ],
      [
        "The owner is correct, because SO₂ has fallen.",
        "SO₂ causes acid rain and is not the primary cause of warming.",
      ],
    ],
    "D",
    "Neither device removed CO₂. It remained at 2,000,000 tons a year.",
    "Which gas affects the climate most? Consider its row.",
    plant,
  ),
]);
