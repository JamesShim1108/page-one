import { bank as build, question, stimulus, table } from "../../../kit.js";

const day = stimulus(
  table(
    "Pollutants in a city on one July day (made up for practice)",
    ["Time", "NO (ppb)", "NO₂ (ppb)", "Ozone (ppb)"],
    [
      ["6 a.m.", "60", "20", "10"],
      ["9 a.m.", "25", "55", "30"],
      ["Noon", "8", "30", "75"],
      ["3 p.m.", "5", "15", "110"],
      ["9 p.m.", "10", "20", "40"],
    ],
  ),
);

export const bank = build("7.2", [
  question(
    "recipe",
    1,
    "easy",
    "Which conditions are needed for photochemical smog to form?",
    [
      ["Cold, fog, and coal smoke", "These describe the gray smog of old London."],
      ["NOₓ, VOCs, and sunlight", null],
      ["Rain, wind, and dust", "Rain and wind clear the air."],
      ["Radon, mold, and heat", "Radon and mold are indoor pollutants."],
    ],
    "A",
    "“Photo” means light. Sunlight drives the reactions between nitrogen oxides and VOCs.",
    "What does “photochemical” tell you?",
  ),
  question(
    "recipe",
    1,
    "easy",
    "In which season is photochemical smog usually worst?",
    [
      ["Winter", "Sunlight is weaker, and the air is colder."],
      ["Spring", "Sunlight and heat are not at their highest."],
      ["It is the same in every season.", "It depends on sunlight and heat."],
      ["Summer", null],
    ],
    "C",
    "Strong sunlight and high temperatures speed up the reactions that make ozone.",
    "When are heat and sunlight strongest?",
  ),
  question(
    "day",
    5,
    "medium",
    "According to the table, how does ozone change during the day?",
    [
      ["It rises after NO and NO₂ have peaked.", null],
      ["It is highest at 6 a.m., with NO.", "At 6 a.m., ozone is at its lowest."],
      ["It remains the same all day.", "It goes from 10 to 110 ppb."],
      ["It falls from morning to afternoon.", "It rises until 3 p.m."],
    ],
    "B",
    "NO is highest at 6 a.m., NO₂ at 9 a.m., and ozone at 3 p.m.",
    "Find the highest value in each column.",
    day,
  ),
  question(
    "day",
    5,
    "medium",
    "Why is ozone lower at 9 p.m. than at 3 p.m.?",
    [
      ["More cars are on the road at night.", "There are usually fewer."],
      [
        "Ozone turns into lead after sunset.",
        "One element cannot become another in this way.",
      ],
      ["There is no sunlight.", null],
      ["NO₂ stops all chemical reactions.", "It does not have this effect."],
    ],
    "A",
    "Ozone forms only in sunlight. After sunset, it reacts away or spreads.",
    "What does the reaction need that is missing at night?",
    day,
  ),
  question(
    "harm",
    1,
    "medium",
    "How does photochemical smog harm human health?",
    [
      ["It causes radon to enter homes from the soil.", "Radon comes from the ground."],
      ["It prevents sunburn and so weakens the skin.", "This is not an effect of smog."],
      ["It lowers the temperature of the body.", "This is not an effect of smog."],
      ["It irritates the eyes and lungs.", null],
    ],
    "A",
    "Ozone inflames the lungs and makes asthma worse.",
    "Which parts of the body touch the air?",
  ),
  question(
    "harm",
    7,
    "medium",
    "Which change would most directly reduce photochemical smog in a large city?",
    [
      [
        "Painting the roofs white",
        "This can cool the city a little but does not cut the ingredients much.",
      ],
      ["Replacing cars with electric trains", null],
      [
        "Closing its parks in summer",
        "Trees release some VOCs, but traffic is the larger source.",
      ],
      [
        "Building taller chimneys on its factories",
        "This spreads pollution but does not reduce it.",
      ],
    ],
    "C",
    "Cars are the primary source of NOₓ and a large source of VOCs in cities.",
    "Which one removes the ingredients of smog?",
  ),
  question(
    "harm",
    1,
    "medium",
    "How does ozone in the stratosphere differ from ozone near the ground?",
    [
      ["It is made of different atoms.", "Both are O₃."],
      ["It comes from car exhaust.", "It forms from oxygen high in the air."],
      ["It protects living things.", null],
      ["It causes asthma in more people each year.", "Ozone near the ground does this."],
    ],
    "B",
    "The molecule is the same. High up, it is a shield. Near the ground, it is a pollutant.",
    "Where is the ozone layer, and what does it do?",
  ),
  question(
    "recipe",
    4,
    "hard",
    "Students want to test whether sunlight is needed to make ozone. They fill two clear bags with the same mix of NO₂, VOCs, and air. What should they do next?",
    [
      ["Put both in the sun, with one wrapped in foil", null],
      [
        "Put both bags in the sun for different lengths of time",
        "This tests time rather than whether light is needed.",
      ],
      [
        "Add more NO₂ to one bag and put both in the sun",
        "This tests the amount of NO₂.",
      ],
      [
        "Put one bag in the sun and the other in a freezer",
        "Temperature would change as well as light.",
      ],
    ],
    "D",
    "Only the light should differ. The foil keeps light out, and the temperature must be the same for both.",
    "Change only one thing.",
  ),
]);
