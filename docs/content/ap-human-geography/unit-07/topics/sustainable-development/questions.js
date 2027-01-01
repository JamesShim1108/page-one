import { bank as build, question, stimulus, table } from "../../../kit.js";

const energy = stimulus(
  table(
    "Energy used in one country (made up for practice)",
    ["Year", "Total (units)", "Coal", "Oil and gas", "Wind, sun, and water"],
    [
      ["2000", "100", "60%", "34%", "6%"],
      ["2020", "150", "48%", "30%", "22%"],
    ],
  ),
);

export const bank = build("7.8", [
  question(
    "idea",
    1,
    "easy",
    "What is sustainable development?",
    [
      ["Growth that is as fast as possible at any cost", "This ignores the future."],
      ["Meeting today’s needs without harming the future", null],
      ["Stopping all economic growth", "It is a type of development."],
      [
        "Moving factories and their smoke to poorer countries",
        "This only moves the problem.",
      ],
    ],
    "A",
    "It tries to balance the economy, society, and the environment.",
    "What does it mean to sustain something?",
  ),
  question(
    "tourism",
    1,
    "easy",
    "What is the goal of ecotourism?",
    [
      ["To build the largest hotels on every beach", "This is mass tourism."],
      ["To bring in as many visitors as possible", "Large numbers can do harm."],
      [
        "To replace a forest with a theme park",
        "This destroys what visitors came to see.",
      ],
      ["To protect nature and give local people work", null],
    ],
    "C",
    "Costa Rica earns money from visitors who come to see its forests, so it has a reason to keep them.",
    "The name joins two ideas. What are they?",
  ),
  question(
    "idea",
    1,
    "easy",
    "Which is a renewable source of energy?",
    [
      ["Wind", null],
      ["Natural gas", "It is a fossil fuel."],
      ["Oil", "It is a fossil fuel as well."],
      ["Coal", "It takes millions of years to form."],
    ],
    "B",
    "Sunlight, wind, and flowing water do not run out when we use them.",
    "Which one will be there tomorrow, however much we use today?",
  ),
  question(
    "goals",
    1,
    "medium",
    "What are the Sustainable Development Goals?",
    [
      [
        "Laws that every company in the world must obey",
        "They are goals rather than laws.",
      ],
      ["A list of the wealthiest countries in the world", "They are not a ranking."],
      ["Seventeen aims that UN members set for 2030", null],
      ["A trade agreement among the core countries", "They cover the entire world."],
    ],
    "A",
    "They include ending poverty and hunger, clean water, gender equality, and action on climate change.",
    "Who set them, and what does the word “goals” tell you?",
  ),
  question(
    "tourism",
    2,
    "medium",
    "Which is a possible problem with ecotourism?",
    [
      ["It never brings any money to local people", "It often does."],
      ["It requires nearly all of the trees there to be cut down", "This would end it."],
      [
        "It is allowed only in cold countries",
        "Many of its best-known sites are in the tropics.",
      ],
      ["Too many visitors can harm the place that they came to see", null],
    ],
    "C",
    "Paths wear away, animals are disturbed, and much of the money may go to foreign companies.",
    "What happens when a quiet place becomes popular?",
  ),
  question(
    "problems",
    3,
    "medium",
    "What does the table show about the country?",
    [
      ["It used less energy in 2020 than in 2000", "The total rose by half."],
      ["Coal’s share fell, but coal use rose", null],
      [
        "Its pollution must have ended",
        "Most of its energy still comes from fossil fuels.",
      ],
      ["It no longer burns any coal for power", "Coal still supplies 48 percent."],
    ],
    "D",
    "In 2000, 60 percent of 100 units is 60. In 2020, 48 percent of 150 units is 72.",
    "Multiply each share by the total for that year.",
    energy,
  ),
  question(
    "problems",
    5,
    "hard",
    "Rich countries ask poorer ones to burn less coal. Why do some poorer countries call this unfair?",
    [
      [
        "They have already burned far more than the rich ones",
        "The rich countries burned more in the past.",
      ],
      ["Coal does not add any carbon dioxide to the air", "It adds a great deal."],
      ["Rich countries burned coal in order to grow", null],
      ["They have no plans to build any industry of their own", "Most of them do."],
    ],
    "A",
    "Many ask for money and technology so that they can grow in a cleaner way.",
    "How did the rich countries become rich?",
  ),
  question(
    "goals",
    2,
    "hard",
    "A city borrows a small sum to run electric buses to its poorest districts. Which goals does this serve at the same time?",
    [
      ["All three types of goals", null],
      ["Only environmental goals", "It also helps people to reach jobs."],
      ["No goals at all, because the sum is so small", "Small projects can count."],
      ["Only economic goals", "It also helps people and cleans the air."],
    ],
    "C",
    "People can reach jobs, poor districts are better connected, and there is less exhaust.",
    "Test the project against each of the three.",
  ),
]);
