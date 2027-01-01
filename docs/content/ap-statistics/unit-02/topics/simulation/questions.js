import { bank as build, question, stimulus, table } from "../../../kit.js";

const runs = stimulus(
  table(
    "Number of defective bulbs in boxes of 12, in 400 simulated boxes (made up for practice)",
    ["Defective", "Boxes"],
    [
      ["0", "216"],
      ["1", "132"],
      ["2", "40"],
      ["3 or more", "12"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "long-run",
    4,
    "easy",
    "The probability of rain on a day like today is 0.3. What does this mean?",
    [
      [
        "It will rain for 30% of the day.",
        "The number concerns how often it rains rather than how long.",
      ],
      ["It will rain over 30% of the city.", "The number is not about area."],
      [
        "It will certainly not rain, because 0.3 is less than 0.5.",
        "Rain occurs on some of these days.",
      ],
      ["It rains on about 30% of days like this one in the long run.", null],
    ],
    "A",
    "A probability is a long-run proportion.",
    "Consider a large number of days like this.",
  ),
  question(
    "long-run",
    4,
    "easy",
    "A fair coin lands on tails six times in a row. What is the probability of heads on the next flip?",
    [
      ["0.5", null],
      ["More than 0.5, because heads are due", "The coin has no memory."],
      ["Less than 0.5, because tails are on a streak", "The coin has no memory."],
      ["1/64", "This is the probability of six tails in a row."],
    ],
    "B",
    "The flips are independent, so what came before does not matter.",
    "Does the coin know what it did?",
  ),
  question(
    "estimate",
    3,
    "easy",
    "Based on the simulation, what is the estimated probability that a box has exactly 1 defective bulb?",
    [
      ["0.083", "This is 1/12. Use the results of the simulation."],
      ["0.132", "This divides by 1,000. There were 400 boxes."],
      ["0.33", null],
      ["0.46", "This is the proportion with at least 1."],
    ],
    "D",
    "132/400 = 0.33.",
    "Divide by the number of trials.",
    runs,
  ),
  question(
    "estimate",
    3,
    "medium",
    "Based on the simulation, what is the estimated probability that a box has at least 2 defective bulbs?",
    [
      ["0.10", "This is exactly 2. “At least 2” includes 3 or more."],
      ["0.13", null],
      ["0.46", "This is at least 1."],
      ["0.87", "This is 1 or fewer."],
    ],
    "A",
    "(40 + 12)/400 = 0.13.",
    "Which rows count as “at least 2”?",
    runs,
  ),
  question(
    "steps",
    2,
    "medium",
    "A cereal box has a prize 20% of the time. Which plan correctly simulates opening one box with random digits from 0 to 9?",
    [
      ["Let 0 be a prize and 1–9 be no prize.", "This gives a prize 10% of the time."],
      ["Let 0–4 be a prize and 5–9 be no prize.", "This gives a prize 50% of the time."],
      [
        "Let 2 be a prize, and skip all other digits.",
        "Then every box that counts has a prize.",
      ],
      ["Let 0 and 1 be a prize and 2–9 be no prize.", null],
    ],
    "A",
    "Two of the ten digits is 20%.",
    "How many of the ten digits should mean a prize?",
  ),
  question(
    "long-run",
    4,
    "medium",
    "Ana flips a fair coin 10 times, and Ben flips one 1,000 times. Who is more likely to obtain at least 70% heads?",
    [
      ["Ana, because small numbers of flips vary more", null],
      [
        "Ben, because he has more chances to get heads",
        "He also has more flips to divide by.",
      ],
      [
        "Both are equally likely, because the coins are fair",
        "The number of flips matters.",
      ],
      [
        "Neither, because a fair coin gives 50% heads",
        "It does so only in the long run.",
      ],
    ],
    "C",
    "By the law of large numbers, Ben’s proportion will be close to 0.5. Ana’s can easily be 0.7.",
    "Which proportion has settled down?",
  ),
  question(
    "steps",
    2,
    "hard",
    "To estimate the chance that at least 2 of 5 randomly chosen people share a birth month, a student uses random whole numbers from 1 to 12 and treats the months as equally likely. What is one trial?",
    [
      ["One random number from 1 to 12", "This is one person."],
      [
        "Twelve random numbers, one for each month",
        "The numbers stand for people’s months. There are 5 people.",
      ],
      ["Five random numbers, with a check for a repeat", null],
      [
        "1,000 random numbers, with a count of the repeats",
        "This mixes many groups of people together.",
      ],
    ],
    "D",
    "A trial acts out the entire situation once: five people and one question about them.",
    "What happens one time in the real situation?",
  ),
  question(
    "estimate",
    4,
    "hard",
    "A company says that 5% of its bulbs are defective. The simulation used that rate. A customer opens one box and finds 3 defective bulbs. What is the best conclusion?",
    [
      [
        "The company’s claim must be false.",
        "A rare result can still happen when the claim is true.",
      ],
      ["This would be rare if the claim is true, so there is reason to doubt it.", null],
      [
        "This proves nothing, because any result is possible.",
        "It is possible but unlikely, and that is evidence.",
      ],
      [
        "This is what the claim predicts for a box of 12.",
        "Most boxes in the simulation had 0 or 1.",
      ],
    ],
    "A",
    "Only 12 of 400 simulated boxes, or 3%, had 3 or more.",
    "How often did this happen in the simulation?",
    runs,
  ),
]);
