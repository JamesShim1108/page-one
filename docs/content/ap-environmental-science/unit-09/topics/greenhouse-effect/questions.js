import { bank as build, question, stimulus, table } from "../../../kit.js";

const gases = stimulus(
  table(
    "Emissions from one region (made up for practice)",
    ["Gas", "Tons per year", "GWP"],
    [
      ["Carbon dioxide", "900,000", "1"],
      ["Methane", "12,000", "25"],
      ["Nitrous oxide", "500", "300"],
    ],
  ),
);

export const bank = build("9.3", [
  question(
    "how",
    1,
    "easy",
    "What do greenhouse gases absorb?",
    [
      ["Visible light on its way down from the sun", "Most of it passes through."],
      ["Heat that the Earth releases", null],
      ["Ultraviolet light in the stratosphere", "Ozone does this."],
      ["Sound from cars and factories", "Gases do not absorb sound in this sense."],
    ],
    "A",
    "The ground absorbs sunlight and emits infrared radiation, which the gases absorb.",
    "Is it energy that comes in or goes out?",
  ),
  question(
    "gases",
    1,
    "easy",
    "Which list has only greenhouse gases?",
    [
      ["Oxygen, nitrogen, and methane", "Oxygen and nitrogen do not trap heat."],
      [
        "Carbon monoxide, lead, and ozone",
        "Lead is not a gas, and carbon monoxide is not a main greenhouse gas.",
      ],
      ["Radon, helium, and water vapor", "Radon and helium are not greenhouse gases."],
      ["Methane, CO₂, and nitrous oxide", null],
    ],
    "A",
    "Water vapor and CFCs are the other main ones.",
    "Which ones appear in the table of gases?",
  ),
  question(
    "how",
    1,
    "medium",
    "What would conditions on Earth be without a greenhouse effect?",
    [
      ["Too cold for most life", null],
      [
        "The same as now, because the effect is small",
        "It makes a difference of more than 30°C.",
      ],
      [
        "Much hotter, because more sunlight would arrive",
        "The sunlight would be about the same.",
      ],
      [
        "Covered by forests, because of the extra carbon",
        "There would be less carbon dioxide.",
      ],
    ],
    "B",
    "The average temperature would be about −18°C rather than 15°C.",
    "What does the effect add to the surface?",
  ),
  question(
    "gases",
    1,
    "medium",
    "Why does water vapor not drive climate change, although it is a greenhouse gas?",
    [
      ["There is almost none of it in the air.", "There is a great deal."],
      ["It does not absorb any heat.", "It does."],
      ["It remains in the air for only a short time.", null],
      ["It destroys other greenhouse gases.", "Water vapor adds to the effect."],
    ],
    "A",
    "It falls as rain after about ten days, so extra vapor does not accumulate over the years.",
    "What happens to water vapor after a few days?",
  ),
  question(
    "gases",
    1,
    "medium",
    "What does a global warming potential of 25 mean for methane?",
    [
      [
        "Methane remains in the air for 25 years.",
        "The number compares heat rather than time.",
      ],
      [
        "Methane warms the air by 25°C for each ton that is released.",
        "The number is a ratio rather than a temperature.",
      ],
      ["Methane makes up 25% of the air.", "It is a very small share of the air."],
      ["It traps 25 times as much heat as CO₂, ton for ton.", null],
    ],
    "A",
    "Carbon dioxide is the standard, with a value of 1.",
    "What is each gas compared with?",
  ),
  question(
    "gases",
    6,
    "medium",
    "How many tons of CO₂ equivalent does the region release as methane?",
    [
      ["12,000 tons", "This is the mass of the methane. Multiply by the GWP."],
      ["300,000 tons", null],
      ["150,000 tons", "This is the value for nitrous oxide."],
      ["480 tons", "This divides by the GWP."],
    ],
    "C",
    "12,000 × 25 = 300,000 tons.",
    "Multiply the mass by the GWP.",
    gases,
  ),
  question(
    "gases",
    5,
    "medium",
    "Which gas adds the most to warming in this region?",
    [
      [
        "Nitrous oxide, because its GWP is the highest",
        "500 × 300 = 150,000 tons, which is the smallest of the three.",
      ],
      ["Methane, because it comes from cattle", "Its source does not decide this."],
      ["Carbon dioxide, because so much of it is released", null],
      [
        "All three add the same amount",
        "The totals are 900,000, 300,000, and 150,000 tons.",
      ],
    ],
    "B",
    "900,000 × 1 = 900,000 tons of CO₂ equivalent, more than the other two together.",
    "Multiply across each row.",
    gases,
  ),
  question(
    "gases",
    7,
    "hard",
    "The region can afford one project. Which one would lower its warming effect the most?",
    [
      ["Cut methane by 40%", null],
      ["Cut carbon dioxide by 10%", "90,000 tons of CO₂ equivalent."],
      ["Cut methane by 25%", "75,000 tons of CO₂ equivalent."],
      ["Cut nitrous oxide by half", "75,000 tons of CO₂ equivalent."],
    ],
    "D",
    "300,000 × 0.40 = 120,000 tons of CO₂ equivalent, more than any other choice.",
    "Find the CO₂ equivalent that each project would save.",
    gases,
  ),
]);
