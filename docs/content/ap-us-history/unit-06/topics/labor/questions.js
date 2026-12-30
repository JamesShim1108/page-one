// Original practice questions for Topic 6.7.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("6.7", [
  mc(
    "q01",
    "wages-and-work",
    "1.B",
    "Real wages rose for many workers in the late 1800s mainly because",
    2,
    "the prices of many goods fell",
    [
      [
        "a federal law set a minimum wage",
        "The first national minimum wage came in 1938.",
      ],
      ["unions won nearly every major strike", "They lost most of them."],
      ["fewer people looked for factory work", "The industrial workforce grew."],
    ],
    "The same pay could buy more food and clothing.",
    "The “unions” choice is plausible because unions did seek higher pay, but the major strikes of the period failed.",
  ),
  mc(
    "q02",
    "unions",
    "5.A",
    "How did the Knights of Labor differ from the American Federation of Labor?",
    0,
    "The Knights admitted unskilled workers and sought broad reform",
    [
      [
        "The Knights admitted only skilled workers, organized in separate crafts",
        "This describes the AFL.",
      ],
      ["The Knights opposed the idea of an eight-hour day", "They supported it."],
      [
        "The Knights were founded by the owners of railroads",
        "Workers founded the union.",
      ],
    ],
    "The AFL organized mostly skilled workers and focused on wages, hours, and conditions.",
    "The “skilled workers” choice is plausible because it is a real difference between the two, but it is reversed.",
    { r: "comparison", kc: ["KC-6.1.II.C"] },
  ),
  mc(
    "q03",
    "strikes",
    "5.B",
    "Which of the following was an effect of the Haymarket affair of 1886?",
    3,
    "Public support for the Knights of Labor fell",
    [
      ["Congress passed a law for an eight-hour day", "No such law was passed."],
      ["The AFL joined with the Knights of Labor", "The two remained rivals."],
      ["The governor closed the factories of Chicago", "Factories remained open."],
    ],
    "Newspapers blamed unions and immigrants for the bomb, and many members left.",
    "The “eight-hour” choice is plausible because the rally was part of the movement for an eight-hour day, but the bomb set it back.",
    { r: "causation", kc: ["KC-6.1.II.C"] },
  ),
  mc(
    "q04",
    "strikes",
    "1.A",
    "During the Pullman Strike of 1894, the federal government",
    1,
    "used a court order and troops to end the strike",
    [
      [
        "forced the company to lower its rents",
        "The government did not act against the company.",
      ],
      [
        "asked the union to take control of the railroads",
        "It worked to break the union.",
      ],
      ["remained out of the conflict completely", "President Cleveland sent soldiers."],
    ],
    "Officials said that the strike blocked the mail and trade between the states.",
    "The “rents” choice is plausible because high rents were a cause of the strike, but the government did nothing about them.",
    { kc: ["KC-6.1.II.C"] },
  ),
  mc(
    "q05",
    "wages-and-work",
    "4.A",
    "The increase in child labor in the late 1800s is best understood in the context of",
    0,
    "low family incomes and machines that needed little skill",
    [
      ["laws that required children to work in factories", "No law made children work."],
      [
        "a decline in the number of immigrants who came to the cities",
        "Immigration rose.",
      ],
      [
        "the opening of free colleges for young workers",
        "Few young workers could study.",
      ],
    ],
    "Families needed the money, and employers could pay children less.",
    "The “laws” choice is plausible because a lack of laws was part of the cause, but no law required it.",
    { kc: ["KC-6.1.II.B.i"] },
  ),
  mc(
    "q06",
    "unions",
    "1.B",
    "The AFL survived longer than the Knights of Labor partly because it",
    2,
    "organized skilled workers who were hard to replace",
    [
      [
        "called for workers to take over the national government",
        "It avoided such goals.",
      ],
      ["refused to use strikes at any time", "It did use strikes."],
      [
        "accepted all workers without regard to skill",
        "This was the approach of the Knights.",
      ],
    ],
    "An employer could not quickly find new printers or cigar makers.",
    "The “accepted all” choice is plausible because size can be a strength, but unskilled workers were easy to replace during a strike.",
    { kc: ["KC-6.1.II.C"] },
  ),
  mc(
    "q07",
    "wages-and-work",
    "3.B",
    "Which evidence best supports the claim that inequality grew as the economy did?",
    3,
    "The richest families gained a much larger share of the nation’s wealth",
    [
      [
        "Many families bought ready-made clothes for the first time",
        "This shows a rise in living standards.",
      ],
      [
        "Railroads hired thousands of new workers",
        "This shows growth rather than inequality.",
      ],
      ["The price of flour fell between 1870 and 1890", "This helped most families."],
    ],
    "A rising share at the top means that the gap widened.",
    "The “ready-made clothes” choice is plausible because it is about living standards, but it does not compare the rich with others.",
  ),
  mc(
    "q08",
    "strikes",
    "5.A",
    "The strikes of 1877, 1892, and 1894 were most similar in that each",
    1,
    "began at a time of wage cuts and ended in defeat for the workers",
    [
      [
        "was led by the Knights of Labor and ended in victory",
        "Different groups led them, and all three failed.",
      ],
      ["occurred in the cotton mills of the South", "They were in railroads and steel."],
      [
        "led Congress to pass new laws to protect unions",
        "Such laws came decades later.",
      ],
    ],
    "Railroads, Carnegie Steel, and Pullman all cut pay, and troops or armed guards took part each time.",
    "The “Knights” choice is plausible because the Knights were the largest union in the 1880s, but they did not lead these strikes.",
    { r: "comparison", kc: ["KC-6.1.II.C"] },
  ),
]);
