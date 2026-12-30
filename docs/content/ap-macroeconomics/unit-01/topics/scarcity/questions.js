import { bank as build, question } from "../../../kit.js";

export const bank = build("1.1", [
  question(
    "limits",
    1,
    "easy",
    "What does scarcity mean in economics?",
    [
      [
        "That a good is sold out in most stores",
        "This is a shortage, and a higher price can end it.",
      ],
      ["That resources are limited and wants are not", null],
      [
        "That natural resources will run out one day",
        "Scarcity exists now, even for things that will never run out.",
      ],
      [
        "That a country is too poor to feed its people",
        "Rich countries face scarcity as well.",
      ],
    ],
    "A",
    "There is never enough of everything to satisfy every want, so people must choose.",
    "Would the problem go away if the price increased?",
  ),
  question(
    "resources",
    1,
    "easy",
    "Which of the following is capital, in the sense that economists use for a resource?",
    [
      ["A deposit of iron ore", "This is land, because it is a natural resource."],
      ["The hours of a mechanic", "This is labor."],
      [
        "$10,000 that is kept in a bank account",
        "Money can buy a machine, but it does not produce anything by itself.",
      ],
      ["A tire machine", null],
    ],
    "C",
    "Capital is something that people have made and that is used to produce other goods.",
    "Which one was made by people and is used in production?",
  ),
  question(
    "system",
    1,
    "easy",
    "Which question belongs to macroeconomics?",
    [
      ["Why did unemployment rise last year?", null],
      ["How many more workers should this bakery hire?", "This is about one firm."],
      [
        "Why do buyers of coffee also tend to buy milk?",
        "This concerns the choices of one group of buyers.",
      ],
      ["Why did the price of eggs go up last month?", "This is about one market."],
    ],
    "D",
    "Macroeconomics looks at the entire economy: total output, jobs, and the price level.",
    "Identify the question about the entire economy.",
  ),
  question(
    "limits",
    2,
    "medium",
    "A billionaire can buy nearly any good. Why does she still face scarcity?",
    [
      [
        "Prices are higher for wealthy people.",
        "They pay the same prices as other people.",
      ],
      [
        "Her wants are smaller than her income.",
        "If that were so, she would not need to choose.",
      ],
      ["Her time and attention are limited.", null],
      ["Money loses its value over time.", "Inflation is a different problem."],
    ],
    "B",
    "Scarcity applies to every resource, and time is one. An hour spent on one thing cannot be spent on another.",
    "What does she have no more of than anyone else?",
  ),
  question(
    "resources",
    1,
    "medium",
    "A woman borrows money, rents a shop, hires two cooks, and opens a restaurant. Which resource does she herself supply by starting and running the business at her own risk?",
    [
      ["Land", "The ground under the shop belongs to someone else."],
      ["Capital", "The stoves and tables are capital."],
      ["Money", "Money is not one of the factors of production."],
      ["Entrepreneurship", null],
    ],
    "B",
    "She brings the other resources together and takes the risk of failure.",
    "Who organizes the other factors?",
  ),
  question(
    "system",
    1,
    "medium",
    "Which of the following statements is positive and not normative?",
    [
      ["The government should raise the minimum wage.", "“Should” gives an opinion."],
      ["A 1% rise in income taxes lowers consumer spending.", null],
      [
        "It is unfair that some jobs pay so much more than others.",
        "“Unfair” cannot be tested.",
      ],
      [
        "Inflation is a worse problem than unemployment.",
        "“Worse” is a judgment of value.",
      ],
    ],
    "C",
    "A positive statement can be tested with data, whether or not it turns out to be true.",
    "Which one could be shown to be false?",
  ),
  question(
    "limits",
    2,
    "medium",
    "Which three questions must every economy answer because of scarcity?",
    [
      [
        "When to buy, where to sell, and how much to save",
        "These are choices of single households.",
      ],
      ["What to tax, whom to tax, and how much", "Only a government faces these."],
      ["What to make, how to make it, and for whom", null],
      ["Whether to grow, trade, or borrow", "An economy may do all or none of these."],
    ],
    "A",
    "Limited resources can be used in many ways, so a society must settle what is made, how, and who gets it.",
    "Consider a product from the idea to the person who uses it.",
  ),
  question(
    "resources",
    2,
    "hard",
    "A government prints enough money to double what every person holds. Why does this not end scarcity?",
    [
      ["The amount of land, labor, and capital has not changed.", null],
      ["The new money would be used only by the rich.", "Every person got some of it."],
      [
        "Printing money uses up a country’s paper.",
        "The cost of paper is not the issue.",
      ],
      [
        "Most people would save all of the new money.",
        "Even if they spent it, there would be no more goods.",
      ],
    ],
    "D",
    "Money is not a resource. The economy can make no more than it could before, so more money only bids up prices.",
    "What does a country need in order to make more goods?",
  ),
]);
