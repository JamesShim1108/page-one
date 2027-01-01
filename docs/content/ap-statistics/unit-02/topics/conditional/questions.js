import { bank as build, question, stimulus, table } from "../../../kit.js";

const flights = stimulus(
  table(
    "Weather and flights at an airport on 200 days (made up for practice)",
    ["Weather", "On time", "Late", "Total"],
    [
      ["Clear", "126", "14", "140"],
      ["Stormy", "24", "36", "60"],
      ["Total", "150", "50", "200"],
    ],
  ),
);

export const bank = build("2.6", [
  question(
    "shrink",
    3,
    "easy",
    "One of the days is chosen at random. What is P(late | stormy)?",
    [
      ["0.18", "This divides by all 200 days."],
      ["0.60", null],
      ["0.72", "This is P(stormy | late)."],
      ["0.25", "This is P(late)."],
    ],
    "C",
    "Look only at the 60 stormy days: 36/60 = 0.60.",
    "What comes after the bar is the group.",
    flights,
  ),
  question(
    "shrink",
    4,
    "easy",
    "How is P(A | B) read?",
    [
      ["The probability of A or B", "This is written P(A ∪ B)."],
      ["The probability of A and B", "This is written P(A ∩ B)."],
      [
        "The probability of B given A",
        "The event after the bar is the one that is given.",
      ],
      ["The probability of A given B", null],
    ],
    "C",
    "The bar means “given.”",
    "Read from left to right.",
  ),
  question(
    "multiply",
    3,
    "easy",
    "P(A) = 0.4 and P(B | A) = 0.5. What is P(A ∩ B)?",
    [
      ["0.20", null],
      ["0.90", "This adds the two."],
      ["0.80", "This divides one by the other."],
      ["0.10", "This subtracts one from the other."],
    ],
    "C",
    "P(A ∩ B) = P(A) × P(B | A) = 0.4 × 0.5.",
    "“And” with a “given” means multiply.",
  ),
  question(
    "shrink",
    3,
    "medium",
    "A flight on a randomly chosen day was late. What is the probability that the weather was clear?",
    [
      ["0.10", "This is P(late | clear)."],
      ["0.07", "This is P(clear and late)."],
      ["0.28", null],
      ["0.70", "This is P(clear)."],
    ],
    "A",
    "The group is the 50 late days, and 14 of them were clear: 14/50 = 0.28.",
    "Which event do you already know about?",
    flights,
  ),
  question(
    "multiply",
    3,
    "medium",
    "A drawer has 6 black socks and 4 white ones. Two are taken at random without putting the first one back. What is the probability that both are white?",
    [
      ["0.16", "This is 4/10 × 4/10. One white sock is gone after the first draw."],
      ["0.40", "This is the probability for the first sock only."],
      ["0.33", "This is the probability for the second sock given the first."],
      ["0.13", null],
    ],
    "A",
    "4/10 × 3/9 = 12/90, or about 0.13.",
    "How many socks are left for the second draw, and how many are white?",
  ),
  question(
    "tree",
    3,
    "medium",
    "Machine 1 produces 70% of a factory’s bolts, and 2% of them are defective. Machine 2 produces the rest, and 5% of them are defective. What is the probability that a randomly selected bolt is defective?",
    [
      ["0.070", "This adds 2% and 5% without the shares of each machine."],
      ["0.029", null],
      [
        "0.035",
        "This is the mean of 2% and 5%, but the machines do not make equal shares.",
      ],
      ["0.014", "This is only the path through machine 1."],
    ],
    "C",
    "0.70(0.02) + 0.30(0.05) = 0.014 + 0.015 = 0.029.",
    "Two paths lead to a defective bolt.",
  ),
  question(
    "tree",
    3,
    "hard",
    "A bolt from a factory with two machines is defective. Machine 1 produces 70% of the bolts, 2% of which are defective, and machine 2 produces 30%, 5% of which are defective. What is the probability that machine 2 produced the bolt?",
    [
      ["0.52", null],
      ["0.05", "This is P(defective | machine 2)."],
      ["0.30", "This is P(machine 2) before you know that the bolt is defective."],
      ["0.015", "This is P(machine 2 and defective)."],
    ],
    "B",
    "P(defective) = 0.014 + 0.015 = 0.029, and 0.015/0.029 is about 0.52.",
    "Divide one path by all of the paths that end in “defective.”",
  ),
  question(
    "shrink",
    4,
    "hard",
    "In a city, 90% of drivers in accidents were wearing seat belts. A driver says, “So it is safer not to wear one.” What is the best response?",
    [
      [
        "The driver is correct, because 90% is much more than 10%.",
        "This compares the wrong groups.",
      ],
      [
        "The driver is incorrect, because the 90% must be a mistake.",
        "It can be correct.",
      ],
      [
        "The 90% is about drivers in accidents, not the risk for those who wear belts.",
        null,
      ],
      [
        "The 90% shows that seat belts prevent most accidents.",
        "The number does not address preventing accidents.",
      ],
    ],
    "D",
    "It is P(belt | accident). To judge safety, you need the chance of injury given a belt and given no belt. If nearly everyone wears one, most drivers in accidents will as well.",
    "What is the group for the 90%?",
  ),
]);
