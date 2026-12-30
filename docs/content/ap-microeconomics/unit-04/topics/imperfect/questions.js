import { bank as build, question, stimulus, table } from "../../../kit.js";

const seats = stimulus(
  table(
    "Tickets that a small theater can sell (invented numbers)",
    ["Price", "Tickets"],
    [
      ["$12", "20"],
      ["$11", "21"],
      ["$10", "22"],
    ],
  ),
);

export const bank = build("4.1", [
  question(
    "types",
    1,
    "easy",
    "Which structure has many firms, easy entry, and differentiated products?",
    [
      ["Perfect competition", "Its products are identical."],
      ["Monopolistic competition", null],
      ["Monopoly", "It has one firm."],
      ["Oligopoly", "It has a few firms and high barriers."],
    ],
    "A",
    "Hair salons and restaurants are the usual examples.",
    "Each firm is slightly different, and there are many of them.",
  ),
  question(
    "mr",
    1,
    "easy",
    "What do all imperfectly competitive sellers have in common?",
    [
      ["They make an economic profit in the long run.", "Easy entry can remove it."],
      ["They have no rivals at all.", "Only a monopoly has none."],
      ["They sell identical products.", "Many of them sell different ones."],
      ["They face a falling demand curve.", null],
    ],
    "B",
    "To sell more, they must cut the price.",
    "What must they do to sell one more unit?",
  ),
  question(
    "barriers",
    1,
    "easy",
    "A drug company holds a patent on a new medicine. What type of barrier to entry is this?",
    [
      ["A legal barrier", null],
      ["Economies of scale", "This concerns lower average cost at a larger size."],
      ["High start-up costs", "These may exist as well, but a patent is something else."],
      ["Control of a key resource", "The ingredients may be easy to buy."],
    ],
    "C",
    "The law stops other firms from selling the same medicine for some years.",
    "Who enforces a patent?",
  ),
  question(
    "mr",
    2,
    "medium",
    "What is the marginal revenue of the 21st ticket?",
    [
      ["$11", "This is its price. The other 20 tickets now bring in less."],
      ["$231", "This is the total revenue from 21 tickets."],
      ["−$9", null],
      ["$21", "This is the number of tickets."],
    ],
    "A",
    "Total revenue goes from 12 × 20 = $240 to 11 × 21 = $231.",
    "Find the total revenue twice, and subtract.",
    seats,
  ),
  question(
    "mr",
    3,
    "medium",
    "Why is the output of a firm with market power inefficient?",
    [
      [
        "Its average total cost is always too high.",
        "Its cost may be low. Consider the last unit.",
      ],
      [
        "It makes more units than buyers want at its price.",
        "It sells all that it makes.",
      ],
      [
        "Its marginal revenue is above its price.",
        "Marginal revenue is below the price.",
      ],
      ["Buyers value one more unit above its cost.", null],
    ],
    "C",
    "The firm stops where the price is still above MC, so worthwhile units are not made.",
    "Compare price with marginal cost at its output.",
  ),
  question(
    "barriers",
    3,
    "medium",
    "Two markets earn economic profits this year. In the first, a firm can enter at very low cost. In the second, a new firm needs a $4 billion factory. What is the most likely outcome in ten years?",
    [
      [
        "Profits remain in both, because demand is strong in both.",
        "Strong demand also brings in rivals.",
      ],
      ["Profits remain in the second market only.", null],
      ["Profits remain in the first market only.", "The first is the easy one to join."],
      [
        "Profits disappear in both, because profit always attracts entry.",
        "Entry must be possible.",
      ],
    ],
    "D",
    "High start-up costs keep new firms out of the second market.",
    "Where can newcomers join in?",
  ),
  question(
    "types",
    3,
    "medium",
    "Three companies sell nearly all of the cement in a region. Each changes its price soon after another does. What describes this market best?",
    [
      [
        "Perfect competition, because cement is identical",
        "Identical products are not enough. Count the firms.",
      ],
      [
        "Monopolistic competition, because there is more than one firm",
        "It has many firms with different products.",
      ],
      ["Oligopoly, because a few firms depend on each other", null],
      [
        "Monopoly, because the firms act together",
        "They react to each other, and there are three of them.",
      ],
    ],
    "A",
    "Interdependence among a few firms is the mark of an oligopoly.",
    "How many firms are there, and do they watch each other?",
  ),
  question(
    "mr",
    2,
    "hard",
    "Each ticket costs the theater $1 in cleaning. It now sells 20 tickets at $12. Should it cut its price to $11?",
    [
      ["No, because its revenue would fall and its cost would rise.", null],
      [
        "Yes, because a full theater is more efficient.",
        "Efficiency is not the theater’s goal.",
      ],
      [
        "No, because $11 is less than its average cost.",
        "We do not know its average cost.",
      ],
      [
        "Yes, because the 21st ticket brings in $11 and costs $1.",
        "The first 20 buyers pay less as well.",
      ],
    ],
    "B",
    "Marginal revenue is −$9, and marginal cost is $1.",
    "Compare MR with MC, not the price with MC.",
    seats,
  ),
]);
