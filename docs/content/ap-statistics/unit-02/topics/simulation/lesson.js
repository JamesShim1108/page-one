import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary: "Do not know the probability? Act it out a few thousand times.",
  minutes: 6,
  learningGoals: ["2.3.A Estimate probabilities using simulation."],
  bigIdea:
    "Probability describes the long run. It says little about the next try and a great deal about the next thousand.",
  context:
    "This topic explains what a probability is. The rest of the unit shows how to calculate one.",
  sections: [
    section(
      "long-run",
      "What does 0.5 mean?",
      [
        "The probability of an event is the proportion of times that it would happen in a very long run of tries. The law of large numbers says that as the number of independent tries grows, the proportion settles close to one value.",
        image(
          "long-run",
          "A graph of the proportion of heads as a coin is flipped 1,000 times. The line starts at 1 and jumps up and down between 0.33 and 0.6 in the first 20 flips. By 200 flips, it stays close to a dashed line at 0.5, and by 1,000 flips, it is almost on it.",
          "A thousand flips of a fair coin, made by a computer.",
          [
            "Does the graph show that heads were “due” after a run of tails?",
            "No. The coin has no memory. The early runs matter less and less because they are divided by a larger and larger number of flips.",
          ],
        ),
        [
          "No one is due",
          "After five tails in a row, the chance of heads on a fair coin is still 0.5. The law is about long runs and not about the next flip.",
        ],
      ],
      "Early on, wild. In the long run, steady.",
    ),
    section(
      "steps",
      "Run a simulation.",
      [
        "A family plans to have children until they have a girl or until they have four children. How often would all four be boys? You can act this out with random numbers.",
        order(
          "Plan the simulation",
          "Put the steps in order.",
          [
            "Let the digits 0–4 stand for a girl and 5–9 for a boy",
            "Read random digits until a girl appears or four digits are used",
            "Record whether all four digits were boys",
            "Repeat many times, such as 1,000",
            "Divide the number of all-boy families by the number of trials",
          ],
          "The answer is an estimate. It should be close to 0.5⁴, which is 0.0625.",
        ),
        "On the exam, describe a simulation so clearly that a stranger could carry it out. Say what each number stands for, what one trial is, what you record, and how you use the results.",
      ],
      "Assign, run one trial, record, repeat, and divide.",
    ),
    section(
      "estimate",
      "Read the results.",
      [
        table(
          "Free throws made in 10 tries by a player who makes 70%, in 500 simulated games (made up for practice)",
          ["Made", "Games", "Relative frequency"],
          [
            ["4 or fewer", "24", "0.048"],
            ["5", "52", "0.104"],
            ["6", "99", "0.198"],
            ["7", "134", "0.268"],
            ["8 or more", "191", "0.382"],
          ],
        ),
        "Based on the simulation, the probability that this player makes 5 or fewer is about 0.048 + 0.104 = 0.152. More trials would give a better estimate.",
        [
          "Use it to judge a claim",
          "Suppose that she makes only 3 of 10. In the simulation, results that low were rare. That would be some evidence that she is not making 70% any more.",
        ],
      ],
      "Estimated probability = trials in which it happened ÷ all trials.",
    ),
  ],
  terms: {
    Probability: "The proportion of times that an event would happen in the long run.",
    Simulation:
      "A way to act out a random process many times, often with random numbers.",
    "Law of large numbers":
      "As the number of independent trials grows, the relative frequency of an event gets close to one value.",
    Trial: "One run of a random process or a simulation.",
    "Random process": "A process with results that are decided by chance.",
  },
  connections: [
    {
      type: "Money",
      title: "Why the casino always wins",
      body: "On an American roulette wheel, a bet on red wins 18 times out of 38. A player may win for an hour. The casino takes hundreds of thousands of bets.",
      transferQuestion:
        "Why can the casino count on a profit when a player cannot count on a loss tonight?",
      feedback:
        "The law of large numbers works for the one with the large number. Over hundreds of thousands of bets, the proportion won by players will be very close to 18/38, which is less than half. Over 20 bets, almost anything can happen.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
