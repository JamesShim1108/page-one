import { bank as build, question, stimulus, table } from "../../../kit.js";

const bulbs = stimulus(
  table(
    "Two light bulbs that give the same light",
    ["Bulb", "Power (W)", "Price", "Life (hours)"],
    [
      ["Incandescent", "60", "$1", "1,000"],
      ["LED", "9", "$3", "15,000"],
    ],
  ),
);

export const bank = build("6.13", [
  question(
    "ways",
    1,
    "easy",
    "Which action conserves energy at home?",
    [
      [
        "Setting the air conditioner to a lower temperature in summer",
        "This uses more energy.",
      ],
      ["Setting the thermostat lower in winter", null],
      [
        "Leaving chargers plugged in all day",
        "Many draw power even when they are not charging.",
      ],
      ["Taking longer hot showers", "Heating the water takes energy."],
    ],
    "C",
    "The furnace runs less when the house does not have to be as warm.",
    "Which choice makes a machine work less?",
  ),
  question(
    "ways",
    1,
    "easy",
    "Which is a method for conserving energy on a large scale?",
    [
      ["Turning off the lights in one bedroom", "This is a home method."],
      ["Fixing a dripping tap in a kitchen", "This is a home method as well."],
      ["Wearing a sweater indoors in winter", "One person can do this."],
      ["Building a new train line in a city", null],
    ],
    "A",
    "Public transport moves many people with less fuel for each of them.",
    "Which one would a government do?",
  ),
  question(
    "ways",
    1,
    "medium",
    "A family plants a tree beside the sunny wall of their house. Why should they choose one that loses its leaves in the fall?",
    [
      ["It gives shade in summer and lets sunlight in during winter.", null],
      ["It will need no water in summer.", "Trees need water in summer."],
      [
        "It will block the winter sun.",
        "Blocking the winter sun would raise the cost of heating.",
      ],
      [
        "It will release more heat than an evergreen.",
        "Trees do not heat houses in this way.",
      ],
    ],
    "B",
    "The leaves keep the house cool in summer. In winter, bare branches let the sun warm the wall and windows.",
    "When do you want the sun on the house, and when do you not?",
  ),
  question(
    "ways",
    1,
    "medium",
    "What is phantom power?",
    [
      [
        "Electricity that is made at night",
        "The word does not refer to the time of day.",
      ],
      ["Electricity that comes from the wind", "This is wind power."],
      ["Electricity that devices use while they are turned off", null],
      [
        "Electricity that is lost in long wires",
        "This loss is real, but it has another cause.",
      ],
    ],
    "D",
    "Televisions, game consoles, and chargers can draw a little power all day. A power strip with a switch can stop it.",
    "Something is being used though it seems to be off.",
  ),
  question(
    "math",
    6,
    "medium",
    "How much energy does the LED use in 1,000 hours?",
    [
      ["111 kWh", "This divides 1,000 by 9."],
      ["60 kWh", "This is what the incandescent bulb uses."],
      ["9,000 kWh", "Divide by 1,000 to change watts to kilowatts."],
      ["9 kWh", null],
    ],
    "B",
    "9 W ÷ 1,000 = 0.009 kW. 0.009 kW × 1,000 h = 9 kWh.",
    "Change watts to kilowatts first.",
    bulbs,
  ),
  question(
    "math",
    6,
    "medium",
    "Electricity costs $0.20 per kWh. How much would one LED save on electricity, compared with the incandescent bulb, in 1,000 hours of use?",
    [
      ["$1.80", "This is the cost of running the LED."],
      ["$10.20", null],
      ["$51.00", "51 is the difference in kWh. Multiply it by the price."],
      ["$12.00", "This is the cost of running the incandescent bulb."],
    ],
    "A",
    "60 − 9 = 51 kWh saved. 51 × $0.20 = $10.20.",
    "Find the kWh that are saved, and multiply by the price.",
    bulbs,
  ),
  question(
    "math",
    6,
    "medium",
    "A 1,500 W heater runs for 4 hours per day. How many kilowatt-hours does it use in 30 days?",
    [
      ["6 kWh", "This is the use for one day."],
      ["45 kWh", "This omits the 4 hours."],
      ["180 kWh", null],
      ["180,000 kWh", "Change watts to kilowatts by dividing by 1,000."],
    ],
    "A",
    "1.5 kW × 4 h × 30 days = 180 kWh.",
    "Use kilowatts, hours, and days.",
  ),
  question(
    "math",
    6,
    "hard",
    "A car that travels 10 km per liter of gasoline is replaced by one that travels 20 km per liter. Each year, the driver travels 16,000 km. How much gasoline is saved?",
    [
      ["800 L", null],
      ["1,600 L", "This is what the old car uses."],
      ["160,000 L", "This multiplies the distance by 10. Divide it."],
      ["320,000 L", "Divide the distance by the kilometers per liter."],
    ],
    "C",
    "Old car: 16,000 ÷ 10 = 1,600 L. New car: 16,000 ÷ 20 = 800 L. 1,600 − 800 = 800 L.",
    "Find the liters for each car, and then subtract.",
  ),
]);
