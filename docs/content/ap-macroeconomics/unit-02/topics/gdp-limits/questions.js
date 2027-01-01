import { bank as build, question } from "../../../kit.js";

export const bank = build("2.2", [
  question(
    "missing",
    1,
    "easy",
    "Which activity is left out of GDP?",
    [
      ["A restaurant serves dinner to a customer.", "This is a service that is sold."],
      ["A man cooks dinner for his own family.", null],
      [
        "A school buys new desks.",
        "These are final goods bought by the government or a school.",
      ],
      ["A city pays workers to repair a road.", "This is a government purchase."],
    ],
    "A",
    "It is useful work, but nothing is bought or sold, so it is a nonmarket transaction.",
    "In which case does no money change hands?",
  ),
  question(
    "missing",
    2,
    "easy",
    "Why can the underground economy make GDP too low?",
    [
      ["It makes goods of low quality.", "Quality is not the reason."],
      [
        "It sells only goods from other countries.",
        "Many hidden sales are of work done at home.",
      ],
      [
        "It uses only cash, and cash is not counted.",
        "A cash sale counts if it is reported.",
      ],
      ["Its sales are hidden, so no one can count them.", null],
    ],
    "B",
    "People hide income to avoid taxes or the law, so the work does not appear in the records behind GDP.",
    "How do the people who calculate GDP learn about a sale?",
  ),
  question(
    "welfare",
    1,
    "easy",
    "Which number is best for comparing how well people live in two countries of different sizes?",
    [
      ["Real GDP per capita", null],
      [
        "Total real GDP",
        "A country with a billion people can have a large total and be poor.",
      ],
      [
        "The size of the labor force",
        "This counts workers rather than what they can buy.",
      ],
      ["Nominal GDP", "This depends on prices and on how many people there are."],
    ],
    "C",
    "It corrects for prices and divides by the number of people.",
    "What do you have to divide by?",
  ),
  question(
    "welfare",
    2,
    "medium",
    "A hurricane destroys homes, and the next year real GDP is higher than before. How can this be?",
    [
      ["The value of the lost homes was added to GDP.", "Losses are not counted at all."],
      ["The hurricane raised everyone’s wages.", "This is not how a loss enters GDP."],
      ["Rebuilding is production, and the loss is not subtracted.", null],
      ["GDP was calculated by mistake.", "No mistake is needed."],
    ],
    "A",
    "GDP counts the new homes. It does not take away the wealth that was destroyed, so people may be worse off with a higher GDP.",
    "What does GDP count, and what does it never subtract?",
  ),
  question(
    "missing",
    3,
    "medium",
    "Parents in a country formerly cared for their own children, and most now pay day care centers. The quality of care is unchanged. What happens to GDP?",
    [
      [
        "It falls, because parents have less money left.",
        "The payment is income for someone else.",
      ],
      [
        "It remains the same, because the care is the same.",
        "The care is now sold in a market.",
      ],
      [
        "It rises only if the centers are run by the state.",
        "Private centers count as well.",
      ],
      ["It rises, because the care is now bought and sold.", null],
    ],
    "B",
    "A nonmarket activity has become a market one. Part of the rise in GDP is only a change in what is counted.",
    "What is different about the care now?",
  ),
  question(
    "welfare",
    1,
    "medium",
    "Two countries have the same real GDP per capita. In one, a tenth of the families receive nearly all of the income. Which limit of GDP does this illustrate?",
    [
      ["It omits services.", "Services are part of GDP."],
      ["It says nothing about how income is shared.", null],
      ["It ignores people without jobs.", "Per capita GDP divides by everyone."],
      ["It is raised by inflation.", "Real GDP is corrected for prices."],
    ],
    "A",
    "An average can be the same in a country of equals and in a country with a few rich families.",
    "What can an average hide?",
  ),
  question(
    "welfare",
    3,
    "medium",
    "People in a country decide to work four days per week instead of five, and they report greater well-being. What is likely to happen to GDP?",
    [
      [
        "It rises, because happier people spend more.",
        "Fewer hours of work mean less is produced.",
      ],
      ["It does not change, because the same people work.", "They work fewer hours."],
      ["It falls, although people feel better off.", null],
      ["It rises, because leisure is a final good.", "Leisure is not counted."],
    ],
    "D",
    "Output falls with the hours of work, and GDP gives no value to the extra day of leisure.",
    "What does GDP do with free time?",
  ),
  question(
    "missing",
    2,
    "hard",
    "Many farmers in a poor country eat most of what they grow. How does this affect a comparison of its GDP per capita with that of a rich country?",
    [
      ["It makes the gap between them look larger than it is.", null],
      [
        "It has no effect, because food is a final good.",
        "It is final, but it never reaches a market.",
      ],
      [
        "It makes both countries look poorer by the same amount.",
        "Few people in the rich country grow their own food.",
      ],
      [
        "It makes the poor country look richer than it is.",
        "Food that is not sold is missing from its GDP.",
      ],
    ],
    "B",
    "The poor country’s GDP omits food that its people actually have, so its living standard is higher than the number suggests.",
    "Whose GDP is too low, and what does this do to the difference?",
  ),
]);
