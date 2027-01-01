import { bank as build, question, stimulus, table } from "../../../kit.js";

const zones = stimulus(
  table(
    "A price-taking firm (invented numbers)",
    ["Measure", "Lowest value"],
    [
      ["Average variable cost", "$8"],
      ["Average total cost", "$13"],
    ],
  ),
);

export const bank = build("3.6", [
  question(
    "tonight",
    1,
    "easy",
    "In the short run, when should a competitive firm shut down?",
    [
      ["When its economic profit is negative", "It may lose less by producing."],
      ["When its price is below average variable cost", null],
      [
        "When its price is below marginal cost at some output",
        "It can choose another output.",
      ],
      [
        "When its price is below average total cost",
        "It may still cover some of the fixed cost.",
      ],
    ],
    "D",
    "Then sales do not even cover the costs that it could avoid by closing.",
    "Which costs disappear if the firm closes for a time?",
  ),
  question(
    "tonight",
    2,
    "easy",
    "The price is $10 in the short run. What should the firm do?",
    [
      ["Shut down, because it has a loss", "Closing would cost it more."],
      ["Exit the market at once", "Exit is a decision for the long run."],
      ["Raise its price to $13", "It is a price taker."],
      ["Produce, although it has a loss", null],
    ],
    "A",
    "$10 covers the average variable cost and a part of the fixed cost.",
    "Is $10 above or below $8?",
    zones,
  ),
  question(
    "exit",
    3,
    "medium",
    "The price remains at $10. What happens in the long run?",
    [
      ["The firm exits, because the price does not cover its average total cost.", null],
      [
        "Nothing changes, because the firm covers its variable cost.",
        "In the long run, all costs are variable.",
      ],
      ["The firm raises its output until ATC falls to $10.", "ATC is never below $13."],
      [
        "New firms enter, because the price is above the lowest AVC.",
        "Entry needs an economic profit.",
      ],
    ],
    "D",
    "In the long run, a price below $13 always means an economic loss.",
    "Which average cost matters in the long run?",
    zones,
  ),
  question(
    "tonight",
    2,
    "medium",
    "A firm has a fixed cost of $500. At its best output, its revenue is $900, and its variable cost is $1,000. What should it do in the short run?",
    [
      ["Produce, and lose $100", "Do not forget the fixed cost."],
      ["Produce, and lose $600", "Closing would cost less."],
      ["Shut down, and lose $500", null],
      ["Shut down, and lose nothing", "The fixed cost is still due."],
    ],
    "D",
    "Producing would lose 1,500 − 900 = $600, which is worse than losing the $500.",
    "Compare the loss with production and the loss without it.",
  ),
  question(
    "graph",
    4,
    "medium",
    "Which part of its cost curves is a competitive firm’s short-run supply curve?",
    [
      ["All of its MC curve", "At low prices, it would shut down."],
      ["Its ATC curve above MC", "The firm chooses output where price equals MC."],
      ["Its AVC curve above MC", "The average does not tell it how much to make."],
      ["The part of its MC curve that lies above AVC", null],
    ],
    "B",
    "At each price above the lowest AVC, the firm produces where P = MC.",
    "Which curve tells how much, and when is the answer zero?",
  ),
  question(
    "tonight",
    1,
    "medium",
    "Why does a firm ignore its fixed cost when it decides whether to shut down for a month?",
    [
      ["Fixed costs are small compared with variable costs.", "They can be very large."],
      ["It must pay the fixed cost in either case.", null],
      ["Fixed costs fall to zero when the firm closes.", "They remain the same."],
      ["Fixed costs are not a part of total cost.", "They are."],
    ],
    "A",
    "A cost that is the same in both cases cannot change the choice.",
    "Consider a sunk cost.",
  ),
  question(
    "exit",
    3,
    "medium",
    "A movie theater remains open in September, although it loses money every day. In May, when its lease ends, it closes permanently. What is the best explanation?",
    [
      [
        "It made a mistake in September.",
        "Its sales may have covered more than its variable costs.",
      ],
      [
        "Its variable costs were higher than its revenue in September.",
        "Then it would have closed at once.",
      ],
      ["Its rent was fixed in September and could be avoided in May.", null],
      ["Its economic profit was positive until May.", "It lost money every day."],
    ],
    "D",
    "In the short run, it earned something toward the rent. In the long run, the rent itself was a choice.",
    "What changes when the lease ends?",
  ),
  question(
    "graph",
    2,
    "hard",
    "At a price of $15, a firm produces 100 units. Its ATC there is $18, and its AVC is $12. By how much is it better off than if it shut down?",
    [
      ["$300", null],
      ["−$300", "This is its profit rather than the difference."],
      ["$0", "Compare the two losses."],
      ["$600", "This is its fixed cost."],
    ],
    "B",
    "Producing loses (18 − 15) × 100 = $300. Shutting down loses the fixed cost, (18 − 12) × 100 = $600.",
    "Find the loss in each case.",
  ),
]);
