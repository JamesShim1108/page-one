import { bank as build, question, stimulus, table } from "../../../kit.js";

const balloon = stimulus(
  table(
    "Readings from a balloon (data made up for practice)",
    ["Height (km)", "0", "5", "10", "15", "20", "25", "30"],
    [["Temperature (°C)", "14", "−18", "−50", "−56", "−55", "−51", "−46"]],
  ),
);

export const bank = build("4.4", [
  question(
    "composition",
    1,
    "easy",
    "Which gas makes up most of Earth’s atmosphere?",
    [
      ["Oxygen", "Oxygen is about 21%."],
      ["Carbon dioxide", "Carbon dioxide is about 0.04%."],
      ["Water vapor", "Water vapor is at most about 4%."],
      ["Nitrogen", null],
    ],
    "A",
    "Nitrogen, N₂, is about 78% of dry air.",
    "We need oxygen to breathe, but there is almost four times as much nitrogen.",
  ),
  question(
    "layers",
    1,
    "easy",
    "In which layer does almost all weather occur?",
    [
      ["The troposphere", null],
      ["The stratosphere", "This layer is above the weather and is very dry."],
      ["The mesosphere", "This layer is more than 50 km up and has very little water."],
      ["The thermosphere", "The air here is extremely thin."],
    ],
    "B",
    "The lowest layer holds most of the air and nearly all of the water vapor.",
    "Airplanes often fly near the bottom of the stratosphere to remain above storms.",
  ),
  question(
    "layers",
    1,
    "easy",
    "Where is the ozone layer that protects life from ultraviolet light?",
    [
      ["In the troposphere", "Ozone here is a pollutant."],
      ["In the exosphere", "There is almost no gas here."],
      ["In the stratosphere", null],
      ["In the mesosphere", "This layer is above the ozone layer."],
    ],
    "A",
    "Most of the atmosphere’s ozone is in the stratosphere, where it absorbs UV.",
    "Protective ozone is high up. Harmful ozone is near the ground.",
  ),
  question(
    "layers",
    5,
    "medium",
    "Based on the balloon’s readings, at about what height did it enter the stratosphere?",
    [
      ["At the ground, at 0 km", "This is the ground, at the bottom of the troposphere."],
      ["Between 10 and 20 km", null],
      ["Between 0 and 5 km", "The temperature was still falling at a steady rate."],
      ["Between 25 and 30 km", "The temperature had already been rising for some time."],
    ],
    "D",
    "The temperature stops falling at about 15 km and then starts to rise. That change marks the boundary between the two layers.",
    "Identify the height at which the trend turns.",
    balloon,
  ),
  question(
    "layers",
    1,
    "medium",
    "Why does the temperature rise with height in the stratosphere?",
    [
      [
        "The air there is closer to the sun.",
        "A few kilometers make no difference to the distance from the sun.",
      ],
      [
        "Warm air from the ground rises and collects there.",
        "Rising air cools, and little of it crosses into the stratosphere.",
      ],
      [
        "Greenhouse gases are most concentrated there.",
        "Most CO₂ and water vapor are in the troposphere.",
      ],
      ["Ozone there absorbs ultraviolet light.", null],
    ],
    "A",
    "Ozone absorbs the energy of UV light and releases it as heat.",
    "If distance from the sun were the cause, the troposphere would also become warmer with height.",
  ),
  question(
    "layers",
    6,
    "medium",
    "Based on the balloon’s readings, how fast does the temperature change from the ground to 10 km?",
    [
      ["It falls by 6.4°C per km.", null],
      [
        "It falls by 3.6°C per km.",
        "This uses −50 + 14 = −36. The change is 14 − (−50) = 64.",
      ],
      ["It falls by 5.0°C per km.", "This omits the starting temperature of 14°C."],
      ["It falls by 64°C per km.", "This is the total change over 10 km."],
    ],
    "B",
    "The temperature falls from 14°C to −50°C, a change of 64°C. 64 ÷ 10 = 6.4°C per km.",
    "Take care with the negative number: from 14 down to −50 is 64 degrees.",
    balloon,
  ),
  question(
    "composition",
    1,
    "medium",
    "A student says, “Carbon dioxide cannot affect climate, because it is only 0.04% of the air.” What is the best response?",
    [
      [
        "The student is correct, because only the most common gases affect climate.",
        "Nitrogen and oxygen absorb almost no heat.",
      ],
      [
        "The student is incorrect, because CO₂ makes up nearly as much of the air as oxygen.",
        "Oxygen is 21%, about 500 times as much.",
      ],
      [
        "The student is incorrect, because CO₂ absorbs heat that nitrogen and oxygen do not.",
        null,
      ],
      [
        "The student is correct, because all of the CO₂ is in the stratosphere.",
        "CO₂ is found throughout the lower atmosphere.",
      ],
    ],
    "A",
    "What matters is how a gas acts with heat radiation. A small amount of a strong absorber has a large effect.",
    "The number is correct. The conclusion drawn from it is incorrect.",
  ),
  question(
    "layers",
    2,
    "hard",
    "On a graph of temperature against height, a planet’s atmosphere cools steadily from the ground up, with no layer that warms. What does this suggest about the planet?",
    [
      [
        "It has no atmosphere at all.",
        "The graph shows the temperature of an atmosphere.",
      ],
      ["It has no gas high up that absorbs ultraviolet light.", null],
      [
        "It has much more ozone than Earth does.",
        "Ozone would make a layer that becomes warmer with height.",
      ],
      [
        "It is heated only from the top of its atmosphere.",
        "Then it would be warmest at the top.",
      ],
    ],
    "C",
    "On Earth, ozone creates the warm part of the stratosphere. Without such a gas, the air would only become colder with distance from the ground.",
    "Match the cause with the shape: no rise in temperature means no absorber in the middle.",
  ),
]);
