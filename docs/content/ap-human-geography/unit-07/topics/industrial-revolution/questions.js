import { bank as build, question, stimulus, table } from "../../../kit.js";

const output = stimulus(
  table(
    "Coal mined, in millions of tons (rounded, and made up for practice)",
    ["Country", "1800", "1850", "1900"],
    [
      ["Britain", "10", "60", "230"],
      ["Germany", "1", "6", "150"],
      ["United States", "0.1", "7", "245"],
    ],
  ),
);

export const bank = build("7.1", [
  question(
    "began",
    1,
    "easy",
    "Which natural resource helped Britain to industrialize first?",
    [
      ["Rubber from its forests", "Rubber came from the tropics."],
      ["Coal from its mines", null],
      ["Oil from the North Sea", "It was found there about 200 years later."],
      ["Cotton from its fields", "Britain is too cold for cotton and imported it."],
    ],
    "A",
    "Coal powered steam engines and was used to make iron. Britain had plenty, close to its ports.",
    "What did the first steam engines burn?",
  ),
  question(
    "began",
    1,
    "easy",
    "Where was most cloth made in Britain before the Industrial Revolution?",
    [
      ["In large factories run by steam", "These came with the revolution."],
      ["In large workshops that were owned by the king", "Most of the work was private."],
      [
        "On ships between Britain and India",
        "Cloth was carried by ship but not made there.",
      ],
      ["In the homes of families in the countryside", null],
    ],
    "C",
    "This is called the cottage industry. Machines that were too large for a home moved the work to factories.",
    "Consider the word “cottage.”",
  ),
  question(
    "society",
    2,
    "easy",
    "How did industrialization change where people lived?",
    [
      ["They moved from farms to cities", null],
      ["They moved from the coast to the mountains", "Ports grew quickly."],
      ["They stopped moving at all", "Migration increased."],
      ["They moved from cities to farms", "The movement was mostly the other way."],
    ],
    "B",
    "Factories needed workers, and farms needed fewer of them.",
    "Where were the new jobs?",
  ),
  question(
    "empire",
    1,
    "medium",
    "How did industrialization contribute to colonialism?",
    [
      ["Factory owners wanted fewer customers", "They wanted more."],
      ["Colonies had more machines than Europe", "They had fewer."],
      ["Industry needed raw materials and new markets", null],
      ["European workers refused to buy cloth", "They bought a great deal."],
    ],
    "A",
    "Britain took cotton from India and Egypt and sold finished cloth back to its colonies.",
    "What does a factory need at each end?",
  ),
  question(
    "society",
    1,
    "medium",
    "Which change in class structure came with the Industrial Revolution?",
    [
      ["The end of all differences in wealth", "Differences often grew."],
      [
        "The rise of the first kings and queens",
        "They had existed for thousands of years.",
      ],
      ["The return of most workers to farming", "The share of farm workers fell."],
      ["The growth of an urban working class", null],
    ],
    "C",
    "A middle class of owners, managers, and clerks grew as well.",
    "What new type of worker filled the cities?",
  ),
  question(
    "began",
    3,
    "medium",
    "What does the table suggest about the spread of industry?",
    [
      ["Britain was never the leading producer", "It led in 1850 by a wide margin."],
      ["It began in Britain, and others later caught up", null],
      ["Industry spread to Britain from the United States", "It was the reverse."],
      ["Coal output fell in all three countries", "It rose in all three."],
    ],
    "D",
    "In 1900, the United States passed Britain, and Germany was close behind.",
    "Which country was first, and which had grown the most by 1900?",
    output,
  ),
  question(
    "empire",
    5,
    "hard",
    "In 1750, India was a leading maker of cotton cloth. By 1850, it mostly sold raw cotton and bought British cloth. What does this change demonstrate?",
    [
      [
        "India had run out of people who could weave",
        "Weavers lost their work rather than their skill.",
      ],
      ["Cotton grows better in Britain than in India", "It does not grow there at all."],
      ["A colony could lose its industry to its ruler", null],
      ["Machines had no effect on the price of cloth", "They made it much cheaper."],
    ],
    "A",
    "Cheap factory cloth and colonial policy hurt India’s weavers. India became a supplier of raw materials.",
    "What did India sell in each year? Who gained?",
  ),
  question(
    "society",
    2,
    "hard",
    "Industrialization improved the standard of living in the long run. Why do geographers also call its effects uneven?",
    [
      ["Some places and groups gained far more than others", null],
      [
        "It had almost no effect on countries outside Britain",
        "It had effects around the world.",
      ],
      ["It raised wages only for farmers", "Industrial wages rose in time as well."],
      ["It made every region equally rich", "This would be even."],
    ],
    "C",
    "Factory cities in Europe grew rich. Many colonies, and many workers in the early factories, did not.",
    "Who gained, and who did not?",
  ),
]);
