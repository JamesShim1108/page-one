import { bank as build, question, stimulus, table } from "../../../kit.js";

const rust = stimulus(
  table(
    "Jobs in one city (made up for practice)",
    ["Year", "Total jobs", "In factories", "In services", "Other"],
    [
      ["1970", "310,000", "46%", "48%", "6%"],
      ["2020", "295,000", "9%", "88%", "3%"],
    ],
  ),
);

export const bank = build("7.7", [
  question(
    "moves",
    1,
    "easy",
    "What is deindustrialization?",
    [
      ["The cleaning of old factories", "This is the cleanup of brownfields."],
      ["The decline of manufacturing jobs in a region", null],
      ["The building of the first factories in a country", "This is industrialization."],
      ["The use of robots on farms", "This is mechanization."],
    ],
    "A",
    "The Rust Belt of the United States, around cities such as Detroit and Cleveland, is a well-known example.",
    "“De-” means away from.",
  ),
  question(
    "zones",
    1,
    "easy",
    "What is an export-processing zone?",
    [
      [
        "A park where no factories are allowed to operate",
        "Factories are the point of such a zone.",
      ],
      ["A border area where no one may live", "This is a demilitarized zone."],
      ["A part of a port that is used only for fishing", "It is for manufacturing."],
      ["A low-tax area where goods are made for export", null],
    ],
    "C",
    "Governments set them up to attract foreign companies. Mexico’s maquiladoras are an example.",
    "Who will buy what is made there?",
  ),
  question(
    "methods",
    1,
    "easy",
    "What is agglomeration?",
    [
      ["The grouping of similar businesses in one place", null],
      ["The movement of a factory to another country", "This is offshoring."],
      [
        "The spread of similar companies to far-off places",
        "Agglomeration brings them together.",
      ],
      ["The breaking up of a company into parts", "This is a breakup."],
    ],
    "B",
    "Technology companies in Silicon Valley share workers, suppliers, and ideas.",
    "Picture many things gathering into one mass.",
  ),
  question(
    "methods",
    2,
    "medium",
    "What is a risk of just-in-time delivery?",
    [
      ["Warehouses fill up with parts that no one uses", "It is meant to avoid this."],
      ["Workers have too many parts to choose from", "Few parts are kept."],
      ["One late shipment can stop the entire factory", null],
      ["Products can no longer be sold abroad", "They can."],
    ],
    "A",
    "Parts arrive just before they are needed, so there is no reserve if a ship or a truck is late.",
    "What happens if a part does not come today and there are no spares?",
  ),
  question(
    "moves",
    2,
    "medium",
    "What is the difference between outsourcing and offshoring?",
    [
      [
        "There is no difference between the two",
        "They can happen together, but they are not the same.",
      ],
      ["Outsourcing is legal, and offshoring is not", "Both are legal."],
      [
        "Outsourcing is for farms, and offshoring is for fishing",
        "Neither one concerns this.",
      ],
      ["One hires another company, and the other moves work abroad", null],
    ],
    "C",
    "A company in Texas that hires another Texas company to do its payroll is outsourcing but not offshoring.",
    "One word is about who does the work, and the other is about where.",
  ),
  question(
    "zones",
    5,
    "medium",
    "What does the new international division of labor mean?",
    [
      ["Each family divides the work at home", "The term concerns countries."],
      ["Better-paid work remains in core countries", null],
      ["All workers around the world earn the same wage", "Wages differ greatly."],
      ["Every country makes the same goods", "Countries do different parts of the work."],
    ],
    "D",
    "Shoes may be designed in Oregon and sewn in Vietnam.",
    "Who designs the product, and who puts it together?",
  ),
  question(
    "methods",
    2,
    "hard",
    "A car factory with 2,000 workers opens in a small city. Five years later, there are 3,500 more jobs in shops, schools, and parts suppliers. What is this called?",
    [
      ["Deindustrialization", "Jobs are growing here."],
      ["The break-of-bulk point", "This is a place where cargo changes transport."],
      ["The multiplier effect", null],
      ["Post-Fordism", "This is a flexible way to produce goods."],
    ],
    "A",
    "Workers spend their pay in the city, and the factory buys from others, so each new job helps to create more.",
    "How did the first 2,000 jobs lead to the others?",
  ),
  question(
    "moves",
    3,
    "hard",
    "What does the table suggest about the city?",
    [
      ["Its economy has changed from making goods to providing services", null],
      [
        "Its economy still depends mostly on factories",
        "Their share fell from 46 to 9 percent.",
      ],
      [
        "Its workers now earn much more than their parents did",
        "The table has no data on wages.",
      ],
      ["It has lost most of its jobs since 1970", "The total fell only a little."],
    ],
    "C",
    "Service jobs rose from 48 to 88 percent. This change is called economic restructuring.",
    "Which column grew, and which one shrank?",
    rust,
  ),
]);
