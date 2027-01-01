import { bank as build, question, stimulus, table } from "../../../kit.js";

const lratc = stimulus(
  table(
    "Long-run average total cost of a brewery (invented numbers)",
    ["Barrels a day", "LRATC"],
    [
      ["100", "$90"],
      ["200", "$70"],
      ["300", "$60"],
      ["400", "$60"],
      ["500", "$60"],
      ["600", "$75"],
    ],
  ),
);

export const bank = build("3.3", [
  question(
    "scale",
    1,
    "easy",
    "A firm doubles all of its inputs, and its output more than doubles. What is this called?",
    [
      ["Diminishing marginal returns", "Here, all inputs changed, not only one."],
      ["Increasing returns to scale", null],
      ["Constant returns to scale", "Output would then exactly double."],
      ["Decreasing returns to scale", "Output would then less than double."],
    ],
    "A",
    "Output grows by a larger percentage than the inputs.",
    "Compare “more than doubles” with “doubles.”",
  ),
  question(
    "envelope",
    1,
    "easy",
    "Which costs are fixed in the long run?",
    [
      ["Rent only", "A lease can end, and a firm can move."],
      ["Machines and buildings", "The firm can sell or replace them."],
      ["All costs", "It is the reverse."],
      ["No costs", null],
    ],
    "B",
    "In the long run, all inputs can change, so all costs are variable.",
    "What makes a period the long run?",
  ),
  question(
    "scale",
    2,
    "medium",
    "Over which outputs does the brewery have economies of scale?",
    [
      ["From 100 to 300 barrels", null],
      ["From 500 to 600 barrels", "The average cost rises there."],
      ["At every output in the table", "Consider the last row."],
      ["From 300 to 500 barrels", "The average cost is constant there."],
    ],
    "C",
    "The average cost falls from $90 to $60 as output grows.",
    "Where does the average cost fall?",
    lratc,
  ),
  question(
    "mes",
    2,
    "medium",
    "What is the brewery’s minimum efficient scale?",
    [
      ["100 barrels", "This is the smallest output, but not the cheapest."],
      [
        "500 barrels",
        "This has the lowest cost, but it is not the smallest such output.",
      ],
      ["300 barrels", null],
      ["600 barrels", "Costs are rising again here."],
    ],
    "A",
    "It is the smallest output at the lowest average cost, $60.",
    "Where does the cost first reach its lowest value?",
    lratc,
  ),
  question(
    "scale",
    3,
    "medium",
    "A company grows until its managers spend most of their day passing on messages, and its average cost increases. What does this demonstrate?",
    [
      [
        "Diminishing marginal returns, because one input is fixed",
        "Nothing is fixed when a company grows as a whole.",
      ],
      ["Economies of scale, because the company is larger", "Average cost would fall."],
      [
        "Constant returns to scale, because the managers do the same work",
        "Average cost would remain the same.",
      ],
      ["Diseconomies of scale, because a large firm is difficult to coordinate", null],
    ],
    "B",
    "Problems of coordination raise the long-run average cost.",
    "Is the entire firm changing, or only one input?",
  ),
  question(
    "mes",
    3,
    "medium",
    "The minimum efficient scale of a car factory is 40% of the cars sold in a country. What is likely?",
    [
      [
        "Hundreds of small car makers",
        "They would have much higher costs than a large one.",
      ],
      ["Two or so large car makers", null],
      ["One car maker only", "There is room for a second one."],
      ["No car makers at all", "A large factory can be cheap enough."],
    ],
    "A",
    "Each firm needs about 40% of the market for the lowest cost, so there is room for about two.",
    "How many times does 40% fit into 100%?",
  ),
  question(
    "envelope",
    2,
    "medium",
    "A firm uses a small plant to make a large quantity. How does its short-run ATC compare with its LRATC at this quantity?",
    [
      [
        "It is lower, because the small plant has a low fixed cost.",
        "The LRATC is the lowest possible cost.",
      ],
      [
        "It is equal, because the quantity is the same.",
        "They are equal only at the quantity that suits this plant.",
      ],
      ["It is higher, because a larger plant would suit it better.", null],
      [
        "They cannot be compared, because the periods differ.",
        "Both are costs per unit at the same output.",
      ],
    ],
    "D",
    "The long-run curve shows the cost with the best size of plant for each quantity.",
    "Could another size of plant make this quantity more cheaply?",
  ),
  question(
    "scale",
    3,
    "hard",
    "A firm uses 10 workers and 5 machines to make 200 units. With 15 workers and 7.5 machines, it makes 280 units. Input prices do not change. What happens to its long-run average cost?",
    [
      ["It rises, because output has risen by less than the inputs.", null],
      [
        "It remains the same, because the mix of inputs is the same.",
        "The mix is the same, but output grew more slowly.",
      ],
      [
        "It cannot be known without the prices of the inputs.",
        "The prices are the same, so the percentages are enough.",
      ],
      ["It falls, because output has risen by 80 units.", "Compare percentages."],
    ],
    "B",
    "Inputs, and therefore costs, rise by 50%, and output rises by 40%.",
    "Find both percentage changes.",
  ),
]);
