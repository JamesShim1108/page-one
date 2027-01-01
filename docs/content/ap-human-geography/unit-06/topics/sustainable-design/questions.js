import { bank as build, question, stimulus, table } from "../../../kit.js";

const areas = stimulus(
  table(
    "Three neighborhoods (made up for practice)",
    ["Neighborhood", "Homes per acre", "Distance to the nearest shop", "Public transit"],
    [
      ["L", "4", "2.6 miles", "A bus every hour"],
      ["M", "40", "0.2 miles", "A train every 6 minutes"],
      ["N", "1", "7 miles", "Two buses a day"],
    ],
  ),
);

export const bank = build("6.8", [
  question(
    "ideas",
    1,
    "easy",
    "What is mixed land use?",
    [
      ["Growing several crops in the same field", "This is a farming practice."],
      ["Homes, shops, and offices in the same area", null],
      ["Streets that are used by cars and trucks", "This describes nearly every street."],
      ["Houses that are built in many different styles", "Style is not the same as use."],
    ],
    "A",
    "People can walk to work or to a store and do not need to drive for every errand.",
    "“Use” means what a building is for.",
  ),
  question(
    "ideas",
    1,
    "easy",
    "What is a greenbelt?",
    [
      ["A row of trees in the middle of a road", "This is a median strip."],
      ["A path that joins two city parks", "This is a greenway."],
      ["A tax on companies that pollute the air", "This is an environmental tax."],
      ["A ring of open land that limits a city’s growth", null],
    ],
    "C",
    "London has had one since the middle of the 1900s. New building is restricted inside it.",
    "What does a belt go around?",
  ),
  question(
    "ideas",
    1,
    "easy",
    "Which project is the best example of transit-oriented development?",
    [
      ["Apartments and shops around a rail station", null],
      ["A golf course at the edge of the suburbs", "Most people would drive there."],
      ["A highway with eight lanes in each direction", "This is for cars and trucks."],
      ["A shopping mall with 6,000 parking spaces", "This is built for cars."],
    ],
    "B",
    "People who live there can reach much of the city without a car.",
    "What is at the center of the project?",
  ),
  question(
    "results",
    2,
    "medium",
    "What is a common criticism of New Urbanist neighborhoods?",
    [
      ["They have too few places to walk", "Walking is one of their main goals."],
      ["They use more land than suburbs do", "They usually use less."],
      ["Their homes often cost more than many can afford", null],
      ["They do not allow any type of shop", "Shops are a part of the plan."],
    ],
    "A",
    "If only wealthier people can move in, the result can be segregation in fact, though no law requires it.",
    "What happens to prices in a place where many people want to live?",
  ),
  question(
    "results",
    2,
    "medium",
    "Which result would supporters of smart growth hope to see?",
    [
      ["Longer drives from home to work", "They want shorter ones."],
      ["More farmland turned into parking lots", "They want to protect farmland."],
      ["One type of house for every family", "They want a variety."],
      ["More people walking and less sprawl", null],
    ],
    "C",
    "Smart growth directs new building to places that already have streets, pipes, and transit.",
    "Which one saves land and energy?",
  ),
  question(
    "results",
    3,
    "medium",
    "In which neighborhood in the table would a person most easily live without a car?",
    [
      ["Neighborhood L", "The nearest shop is 2.6 miles away."],
      ["Neighborhood M", null],
      ["None of them", "One of them has shops and trains nearby."],
      ["Neighborhood N", "It has few homes and almost no bus service."],
    ],
    "D",
    "Shops are 0.2 miles away, and a train comes every 6 minutes.",
    "Identify short distances and frequent service.",
    areas,
  ),
  question(
    "zoning",
    1,
    "hard",
    "How did older zoning laws in many U.S. suburbs add to sprawl?",
    [
      ["They required homes to be built above shops", "This would have reduced it."],
      [
        "They set a limit on how far a city could grow",
        "This would have reduced it as well.",
      ],
      ["They kept homes, shops, and offices apart", null],
      ["They made it illegal to own more than one car", "No such laws existed."],
    ],
    "A",
    "When every errand needs a drive, streets become wider, and towns spread out.",
    "If homes and shops may not be near each other, how do people get to the shops?",
  ),
  question(
    "results",
    5,
    "hard",
    "A city sets a strict limit on new building to protect its historic center. Which problem may follow?",
    [
      ["Rents may rise as more people compete for the same homes", null],
      [
        "Tourists will no longer want to visit",
        "The historic center may attract more of them.",
      ],
      [
        "The city will lose all of its public parks",
        "A limit on building would not remove parks.",
      ],
      ["Too many homes will stand empty", "Demand will probably be higher than supply."],
    ],
    "C",
    "A slow-growth policy can keep the character of a place and also push out people with low incomes.",
    "What happens when demand grows but supply does not?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "zoning",
    2,
    "medium",
    "Which change would do most to undo the effects of older single-use zoning in a suburb?",
    [
      [
        "Moving all the offices to one large park outside town",
        "This separates the uses further.",
      ],
      [
        "Widening the roads between the homes and the shops",
        "This makes driving easier, but the uses stay apart.",
      ],
      [
        "Raising the minimum lot size for houses",
        "Larger lots spread homes out even more.",
      ],
      ["Allowing shops and apartments on the same block", null],
    ],
    "B",
    "Mixed land use puts homes near shops, so that people can walk.",
    "The old rules kept uses apart. Look for the change that joins them.",
    { bookOnly: true },
  ),
]);
