import { bank as build, question, stimulus, table } from "../../../kit.js";

const farms = stimulus(
  table(
    "Farms in a large country (rounded, and made up for practice)",
    ["Year", "Number of farms (millions)", "Farmland (millions of acres)"],
    [
      ["1945", "6.0", "1,000"],
      ["1980", "2.5", "950"],
      ["2020", "2.0", "900"],
    ],
  ),
);

export const bank = build("5.7", [
  question(
    "size",
    1,
    "easy",
    "What is agribusiness?",
    [
      ["The study of soils and how to improve them", "This is soil science."],
      ["The large companies that make, process, and sell food", null],
      [
        "A market where farmers sell what they grow to neighbors",
        "This is a farmers’ market.",
      ],
      ["A loan that a government gives to a new farm", "This is one kind of policy."],
    ],
    "A",
    "It includes seeds, machines, processing plants, and supermarkets, and not only farms.",
    "The word joins “agriculture” and another word.",
  ),
  question(
    "size",
    1,
    "easy",
    "What does “economies of scale” mean for a farm?",
    [
      [
        "A small farm uses less water than a large one",
        "The term is about cost for each item.",
      ],
      ["A farm weighs all of its crops before it sells them", "“Scale” here means size."],
      ["The price of food rises when a farm grows larger", "It often falls."],
      ["Each bushel costs less when more bushels are grown", null],
    ],
    "C",
    "A combine costs the same whether it harvests 200 acres or 2,000.",
    "What happens to the cost of a tractor for each acre as the number of acres grows?",
  ),
  question(
    "chains",
    1,
    "easy",
    "What is a commodity chain?",
    [
      ["The steps that link a product’s origin to its buyer", null],
      ["A group of stores with the same owner", "This is a chain of stores."],
      ["A law that sets the price of a product", "This is a price control."],
      [
        "A fence that keeps animals off the crops",
        "“Chain” here is not a physical object.",
      ],
    ],
    "B",
    "For chocolate, it runs from a cacao farm in Ghana to a factory in Belgium and a shop near you.",
    "Follow a chocolate bar back to the tree.",
  ),
  question(
    "size",
    3,
    "medium",
    "What does the table show?",
    [
      ["The total area of farmland grew quickly", "It fell a little, from 1,000 to 900."],
      ["Small farms became more important over time", "The average size grew."],
      ["There are fewer farms, and they are much larger", null],
      ["The number of farms stayed about the same", "It fell from 6.0 to 2.0 million."],
    ],
    "A",
    "Dividing the land by the number of farms gives about 167 acres in 1945 and 450 in 2020.",
    "Compare the change in the number of farms with the change in the land.",
    farms,
  ),
  question(
    "chains",
    2,
    "medium",
    "A pound of coffee sells for $16 in a café, and the farmer who grew it was paid about $2. Why is the difference so large?",
    [
      [
        "The coffee loses most of its weight on the way",
        "This explains only a small part.",
      ],
      ["Farmers give most of the coffee away", "They sell it."],
      ["The café pays the farmer in other goods", "The farmer is paid in money."],
      ["Many others add value and take a share", null],
    ],
    "C",
    "Exporters, shippers, roasters, and shops each do some of the work, and most of the profit is made far from the farm.",
    "How many hands does the coffee pass through?",
  ),
  question(
    "size",
    2,
    "medium",
    "Which is a likely result when large farms replace small ones in a rural county?",
    [
      ["More young families move in to run the new farms", "Fewer people are needed."],
      ["The population falls, and small-town shops close", null],
      ["The price of machines goes down for everyone", "This does not follow."],
      ["Farms begin to use more workers per acre", "They usually use fewer."],
    ],
    "D",
    "Fewer farmers means fewer customers, pupils, and churchgoers.",
    "Who used to shop, study, and worship in the nearest town?",
  ),
  question(
    "technology",
    2,
    "hard",
    "How can technology raise the carrying capacity of farmland?",
    [
      [
        "It makes people need less food than before",
        "People need about as much as ever.",
      ],
      [
        "It brings back wild plants and animals",
        "Farming technology usually does the reverse.",
      ],
      ["It lets the same land feed more people", null],
      ["It moves the land closer to a city", "Land does not move."],
    ],
    "A",
    "Better seeds, irrigation, and fertilizer raise the harvest from each acre, at least while the soil and water last.",
    "What does carrying capacity measure?",
  ),
  question(
    "technology",
    5,
    "hard",
    "A new machine picks tomatoes as fast as 40 workers do. Which effect is at the local scale?",
    [
      ["Farm workers in one town lose their jobs", null],
      ["World exports of tomatoes rise by 5 percent", "This is a global effect."],
      [
        "The maker of the machine opens offices on three continents",
        "This is a global effect.",
      ],
      ["Canned tomatoes cost less across the country", "This is a national effect."],
    ],
    "C",
    "The same change can help shoppers everywhere and hurt a single town.",
    "Which effect takes place in the smallest area?",
  ),
]);
