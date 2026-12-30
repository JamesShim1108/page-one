import { bank as build, question } from "../../../kit.js";

export const bank = build("5.2", [
  question(
    "demand",
    1,
    "easy",
    "Which change shifts the demand for bakers to the right?",
    [
      ["A rise in the wage of bakers", "This moves firms along the curve."],
      ["A rise in the price of bread", null],
      ["A rise in the number of trained bakers", "This shifts supply."],
      ["A fall in the price of bread", "Each loaf is worth less, so demand falls."],
    ],
    "D",
    "A higher price raises the marginal revenue product of each baker.",
    "Which one makes a baker’s output worth more?",
  ),
  question(
    "supply",
    1,
    "easy",
    "Which change shifts the supply of electricians to the right?",
    [
      ["A building boom", "This raises demand."],
      ["A rise in electricians’ wages", "This moves people along the supply curve."],
      ["A better tool that doubles their output", "This changes demand."],
      ["A new training program", null],
    ],
    "A",
    "More people have the skill, so more offer to work at each wage.",
    "Which one adds people who can do the job?",
  ),
  question(
    "both",
    3,
    "medium",
    "A town’s largest factory closes. What happens in the market for workers in the town’s stores?",
    [
      ["Supply shifts right, and wages fall.", null],
      ["Supply shifts left, and wages rise.", "People have fewer other choices."],
      [
        "Nothing, because stores and factories are different.",
        "Workers can move between them.",
      ],
      ["Demand shifts right, and wages rise.", "Stores do not need more people now."],
    ],
    "D",
    "Former factory workers look for jobs in the stores.",
    "Where do the factory workers go?",
  ),
  question(
    "demand",
    3,
    "medium",
    "Self-checkout machines become much cheaper. They replace cashiers. What happens to the demand for cashiers?",
    [
      [
        "It shifts right, because stores save money.",
        "They save by using fewer cashiers.",
      ],
      [
        "It does not shift, but fewer are hired at a higher wage.",
        "The wage has not changed.",
      ],
      ["It shifts left, because the machines are substitutes.", null],
      [
        "It shifts right, because the machines are complements.",
        "They perform the same function as a cashier.",
      ],
    ],
    "D",
    "A cheaper substitute makes stores want fewer cashiers at each wage.",
    "Do the machines work with cashiers or in place of them?",
  ),
  question(
    "demand",
    3,
    "medium",
    "Delivery bikes become cheaper, and each rider needs a bike. What happens to the demand for riders?",
    [
      [
        "It shifts left, because bikes replace riders.",
        "A bike cannot deliver anything alone.",
      ],
      [
        "It does not shift, because the wage is the same.",
        "Another factor’s price can shift the curve.",
      ],
      [
        "It shifts left, because companies spend more on bikes.",
        "Cheaper bikes free money for more deliveries.",
      ],
      ["It shifts right, because bikes and riders are complements.", null],
    ],
    "B",
    "More bikes in use need more people to ride them.",
    "Are the two factors used together?",
  ),
  question(
    "both",
    3,
    "medium",
    "The wage of software testers rises, and fewer of them have jobs. Which single change explains this?",
    [
      ["An increase in demand", "Then more would have jobs."],
      ["A decrease in supply", null],
      ["An increase in supply", "Then the wage would fall."],
      ["A decrease in demand", "Then the wage would fall."],
    ],
    "A",
    "With fewer testers available at each wage, the wage rises and employment falls.",
    "Which shift moves the wage and the number of jobs in opposite directions?",
  ),
  question(
    "supply",
    3,
    "medium",
    "A company makes its warehouse much safer and quieter. The demand for its workers does not change. What happens to the wage that it needs to pay?",
    [
      [
        "It rises, because safety costs money.",
        "The question is what workers will accept.",
      ],
      [
        "It rises, because workers are now more productive.",
        "Demand is said not to change.",
      ],
      ["It falls, because more people are willing to work there.", null],
      [
        "It remains the same, because the work is the same.",
        "The working conditions are different.",
      ],
    ],
    "B",
    "Better conditions shift labor supply to the right.",
    "Would you accept slightly less pay for a better place to work?",
  ),
  question(
    "both",
    3,
    "hard",
    "A new device makes roofers twice as productive. At the same time, many roofers retire. What happens to the wage and to the number of roofers with jobs?",
    [
      ["The wage rises, and the number is indeterminate.", null],
      [
        "The number rises, and the wage is indeterminate.",
        "Consider which way each shift moves the wage.",
      ],
      ["The wage falls, and the number is indeterminate.", "Both shifts raise the wage."],
      [
        "Both rise for certain.",
        "The two shifts push employment in opposite directions.",
      ],
    ],
    "C",
    "Demand shifts right, and supply shifts left.",
    "Draw each shift alone, and see where they agree.",
  ),
]);
