import { bank as build, question, stimulus, table } from "../../../kit.js";

const studio = stimulus(
  table(
    "One year of Omar’s photo studio (invented numbers)",
    ["Item", "Amount"],
    [
      ["Total revenue", "$150,000"],
      ["Rent, supplies, and wages paid", "$85,000"],
      ["Pay that he gave up at his old job", "$50,000"],
      ["Interest that his savings could have earned", "$3,000"],
    ],
  ),
);

export const bank = build("3.4", [
  question(
    "two",
    1,
    "easy",
    "What is the difference between accounting profit and economic profit?",
    [
      [
        "Economic profit leaves out taxes.",
        "Taxes that a firm pays are explicit costs in both.",
      ],
      ["Economic profit also subtracts implicit costs.", null],
      [
        "Economic profit is measured in the long run only.",
        "Both can be measured in any period.",
      ],
      ["Accounting profit counts future sales.", "Neither one does."],
    ],
    "A",
    "Implicit costs are the value of what the owner gives up without a payment.",
    "Which cost does an accountant not see?",
  ),
  question(
    "normal",
    1,
    "easy",
    "What does a normal profit mean?",
    [
      [
        "The firm earns more than other firms.",
        "This would be a positive economic profit.",
      ],
      ["The firm’s accounting profit is zero.", "It is usually positive."],
      ["The firm’s revenue is zero.", "It has enough revenue to cover all costs."],
      ["The firm’s economic profit is zero.", null],
    ],
    "B",
    "The owner earns just what the resources could earn elsewhere.",
    "Which kind of profit is zero?",
  ),
  question(
    "two",
    2,
    "medium",
    "What is Omar’s accounting profit?",
    [
      ["$65,000", null],
      ["$15,000", "This subtracts his old pay but not the interest."],
      ["$100,000", "This subtracts his old pay only."],
      ["$12,000", "This subtracts the implicit costs as well."],
    ],
    "D",
    "150,000 − 85,000 = $65,000.",
    "An accountant counts only what was paid.",
    studio,
  ),
  question(
    "two",
    2,
    "medium",
    "What is Omar’s economic profit?",
    [
      ["$65,000", "This leaves out the implicit costs."],
      ["$15,000", "This leaves out the interest."],
      ["$12,000", null],
      ["−$3,000", "Subtract every cost from the revenue once."],
    ],
    "D",
    "150,000 − 85,000 − 50,000 − 3,000 = $12,000.",
    "Subtract explicit and implicit costs.",
    studio,
  ),
  question(
    "normal",
    3,
    "medium",
    "Other photographers are just like Omar and have the same choices. What do you expect in the long run?",
    [
      [
        "Photographers leave, because Omar’s costs are high.",
        "He covers all of his costs, and more.",
      ],
      [
        "Nothing changes, because Omar has a normal profit.",
        "His economic profit is above zero.",
      ],
      [
        "Nothing changes, because only Omar can see his books.",
        "Others can see a busy studio.",
      ],
      ["More photographers open studios.", null],
    ],
    "B",
    "A positive economic profit means that this work pays better than the next best choice.",
    "Is his economic profit positive, zero, or negative?",
    studio,
  ),
  question(
    "normal",
    3,
    "medium",
    "A farmer has an accounting profit of $40,000. She could earn $55,000 by renting out her land and taking a job. What should an economist say?",
    [
      [
        "She should stay, because she makes a profit.",
        "Compare it with her other choice.",
      ],
      ["Her economic loss is $15,000.", null],
      [
        "Her economic profit is $95,000.",
        "Subtract the implicit cost, and do not add it.",
      ],
      [
        "She should stay, because she has no loss in her books.",
        "Her books leave out what she gives up.",
      ],
    ],
    "A",
    "40,000 − 55,000 = −$15,000, so her resources would earn more elsewhere.",
    "Subtract what she gives up.",
  ),
  question(
    "two",
    1,
    "medium",
    "Which of these is an implicit cost for a bike shop?",
    [
      ["The wages of a mechanic", "They are paid in money."],
      ["Interest on a bank loan", "The shop pays it to the bank."],
      ["The owner’s own unpaid hours", null],
      ["The electricity bill", "It is an explicit cost."],
    ],
    "B",
    "She receives no pay for them, but she could have sold those hours to someone else.",
    "Which one has no bill?",
  ),
  question(
    "normal",
    3,
    "hard",
    "A firm’s accounting profit is $30,000, and its economic profit is zero. Its owner gets an offer for a job that pays $5,000 more than the job that she gave up. What happens to her two profits?",
    [
      ["Accounting profit stays the same, and economic profit falls to −$5,000.", null],
      [
        "Accounting profit falls by $5,000, and economic profit is still zero.",
        "The offer changes an implicit cost.",
      ],
      [
        "Neither changes until she takes the job.",
        "The value of her next best choice has changed already.",
      ],
      ["Both fall by $5,000.", "Her books do not change."],
    ],
    "C",
    "The offer raises her implicit cost, although no money changes hands.",
    "Which profit depends on her next best choice?",
  ),
]);
