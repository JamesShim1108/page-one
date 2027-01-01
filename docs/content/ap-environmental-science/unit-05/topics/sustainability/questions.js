import { bank as build, question, stimulus, table } from "../../../kit.js";

const forest = stimulus(
  table(
    "A managed forest (made up for practice)",
    ["Year", "Wood at the start (m³)", "Growth (m³)", "Harvest (m³)"],
    [
      ["2021", "50,000", "1,500", "1,200"],
      ["2022", "50,300", "1,510", "1,500"],
      ["2023", "50,310", "1,510", "2,100"],
    ],
  ),
);

export const bank = build("5.12", [
  question(
    "idea",
    1,
    "easy",
    "Which of the following statements describes sustainability?",
    [
      [
        "Using resources as fast as possible before they run out",
        "This leaves nothing for later generations.",
      ],
      ["Using resources without depleting them", null],
      [
        "Using only resources that cannot be replaced",
        "These are the hardest to use sustainably.",
      ],
      ["Using no natural resources at all", "People cannot live without them."],
    ],
    "C",
    "The test is whether people in the future will still have what they need.",
    "Who else has to use these resources?",
  ),
  question(
    "idea",
    1,
    "easy",
    "What is the sustainable yield of a resource?",
    [
      ["The price of the resource when it becomes scarce", "This concerns markets."],
      [
        "The largest amount that can be absorbed one year",
        "This could use up the entire supply.",
      ],
      ["The amount that is wasted during harvest", "Yield is what is taken for use."],
      ["The amount that can be taken without reducing the supply", null],
    ],
    "B",
    "If you take only what is added each year, the supply remains the same.",
    "Compare it to living on the interest from savings.",
  ),
  question(
    "idea",
    1,
    "medium",
    "Why does oil have no sustainable yield?",
    [
      ["It is not replaced quickly enough.", null],
      ["It burns too quickly to be stored.", "The issue is how fast it forms."],
      [
        "It is too expensive to pump from deep wells.",
        "Cost does not decide whether a use is sustainable.",
      ],
      ["It is found in only one country.", "It is found in many."],
    ],
    "B",
    "Oil forms over millions of years. Any rate of use reduces the supply that people will have.",
    "How long does oil take to form?",
  ),
  question(
    "indicators",
    1,
    "medium",
    "Which change would be a sign that a region is becoming less sustainable?",
    [
      ["The number of native species is stable.", "This is a good sign."],
      [
        "Farmers grow the same amount of food with less water.",
        "This is a good sign as well.",
      ],
      ["The water table falls each year.", null],
      [
        "Forests grow faster than they are cut.",
        "This means that the supply is increasing.",
      ],
    ],
    "A",
    "A falling water table means that people take groundwater faster than it is refilled.",
    "Identify a supply that is shrinking.",
  ),
  question(
    "idea",
    5,
    "medium",
    "In which year was the harvest not sustainable?",
    [
      ["2021", "The harvest, 1,200, was below the growth, 1,500."],
      ["2022", "The harvest, 1,500, was just below the growth, 1,510."],
      ["All three years", "In the first two, the forest gained wood."],
      ["2023", null],
    ],
    "A",
    "In 2023, 2,100 m³ were cut and only 1,510 m³ grew.",
    "Compare the last two columns.",
    forest,
  ),
  question(
    "idea",
    6,
    "medium",
    "How much wood was in the forest at the start of 2024?",
    [
      ["50,900 m³", "This adds the difference and should subtract it."],
      ["49,720 m³", null],
      ["48,210 m³", "This omits the growth."],
      ["51,820 m³", "This omits the harvest."],
    ],
    "C",
    "50,310 + 1,510 − 2,100 = 49,720 m³.",
    "Start with the amount for 2023, add the growth, and subtract the harvest.",
    forest,
  ),
  question(
    "idea",
    6,
    "hard",
    "A lake holds 80,000 fish of one kind. The population would grow by 12% a year if no one fished. What is the largest yearly catch that is sustainable?",
    [
      ["960 fish", "Check the decimal. 12% is 0.12."],
      ["70,400 fish", "This is the number that would be left if 12% were taken."],
      ["9,600 fish", null],
      ["89,600 fish", "This is the population after a year of growth."],
    ],
    "A",
    "80,000 × 0.12 = 9,600. If people catch this many, the population remains at 80,000.",
    "How many fish are added in one year?",
  ),
  question(
    "indicators",
    5,
    "hard",
    "A country reports that its economy has grown for 30 years. Why is this not enough to show that it is sustainable?",
    [
      ["It does not show whether soil, water, and species are being depleted.", null],
      [
        "Sustainability can be measured only in poor countries.",
        "It can be measured anywhere.",
      ],
      [
        "Thirty years is too long a period to study.",
        "Longer records are usually more useful.",
      ],
      ["Economic growth always harms the environment.", "It can, but not always."],
    ],
    "D",
    "Income can rise while forests and aquifers shrink. Environmental indicators show what the economy is using up.",
    "What could be shrinking while income rises?",
  ),
]);
