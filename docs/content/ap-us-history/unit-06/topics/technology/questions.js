// Original practice questions for Topic 6.5.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("6.5", [
  mc(
    "q01",
    "steel-and-power",
    "1.A",
    "The Bessemer process was important because it",
    0,
    "made steel cheap enough to use in rails and buildings",
    [
      ["replaced coal as the main fuel in factories", "Coal use grew."],
      ["let factories run without any workers", "Steel works employed thousands."],
      ["allowed voices to be sent over long distances", "This was the telephone."],
    ],
    "Air blown through molten iron burned off impurities quickly and at low cost.",
    "The “coal” choice is plausible because it is about industry and energy, but steel mills used more coal than ever.",
  ),
  mc(
    "q02",
    "systems",
    "1.B",
    "Edison’s Pearl Street station is significant because it",
    2,
    "supplied power to many customers from one place",
    [
      ["was the first factory to use interchangeable parts", "This idea was much older."],
      ["was owned and run by the federal government", "It was a private business."],
      [
        "ended the use of steam engines in the United States",
        "Steam engines turned its generators.",
      ],
    ],
    "It showed that electricity could be sold as a service across a city.",
    "The “steam engines” choice is plausible because electric motors later replaced many of them, but the station itself ran on steam.",
  ),
  mc(
    "q03",
    "steel-and-power",
    "5.B",
    "Which of the following was an effect of the refrigerated railroad car?",
    1,
    "Large packing companies in Chicago could sell fresh meat across the country",
    [
      [
        "Local butchers in the East gained control of the national meat trade",
        "They lost business to the large packers.",
      ],
      [
        "Ranchers no longer needed railroads to move their cattle",
        "Cattle still traveled by rail to Chicago.",
      ],
      ["Meat became more expensive for families in Eastern cities", "It became cheaper."],
    ],
    "Dressed beef took up less space than live cattle and remained fresh on the way.",
    "The “local butchers” choice is plausible because they were affected, but the change hurt them.",
    { r: "causation" },
  ),
  mc(
    "q04",
    "compare",
    "5.A",
    "Which is a similarity between the technology of the market revolution and that of the period from 1865 to 1898?",
    3,
    "Both reduced the power of many skilled craft workers",
    [
      [
        "Both depended mainly on electricity",
        "Electricity spread only in the later period.",
      ],
      [
        "Both were developed by federal laboratories",
        "Private inventors and companies developed them.",
      ],
      [
        "Both led most Americans to leave farming within a few years",
        "Most Americans still lived in rural areas in 1890.",
      ],
    ],
    "In each period, machines and divided labor did work that had taken years to learn.",
    "The “leave farming” choice is plausible because each period drew people into other work, but the shift was slow.",
    { r: "comparison" },
  ),
  mc(
    "q05",
    "steel-and-power",
    "4.A",
    "The growth of Pittsburgh as a center of steel is best understood in the context of",
    0,
    "nearby coal and railroads that brought in iron ore",
    [
      [
        "a federal law that placed all steel mills in one state",
        "There was no such law.",
      ],
      [
        "the discovery of gold in western Pennsylvania",
        "Coal and oil were the important resources there.",
      ],
      [
        "the decline of railroad building after 1870",
        "Railroad building grew and used much of the steel.",
      ],
    ],
    "The ore came by ship and by rail from Lake Superior.",
    "The “railroad building” choice is plausible because rails were a main use of steel, but building did not decline.",
  ),
  mc(
    "q06",
    "systems",
    "5.B",
    "Electric light most directly changed factory work by",
    1,
    "allowing longer hours and night shifts",
    [
      ["ending the need for managers", "Factories hired more managers."],
      [
        "forcing factories to move beside rivers",
        "Electric power freed factories from rivers.",
      ],
      ["giving workers control of their own hours", "Employers set the hours."],
    ],
    "A factory no longer had to stop when the sun went down.",
    "The “own hours” choice is plausible because it is about time, but the power to set the hours stayed with the owners.",
    { r: "causation" },
  ),
  mc(
    "q07",
    "compare",
    "3.B",
    "Which evidence best supports the claim that communication technology helped businesses to grow larger?",
    2,
    "Offices in New York could direct factories in other states by telegraph and telephone",
    [
      [
        "Patents were given to many inventors who never sold a product",
        "This does not concern the size of businesses.",
      ],
      [
        "The first telephones were sold mostly in cities",
        "This shows where they were used rather than what they did.",
      ],
      [
        "Newspapers printed stories about new inventions",
        "This shows interest rather than an effect on business.",
      ],
    ],
    "Managers could follow prices and orders over long distances.",
    "The “sold in cities” choice is plausible because it is about the telephone, but it does not link it with the growth of firms.",
  ),
  mc(
    "q08",
    "systems",
    "1.B",
    "Why did industrial research laboratories become important in this period?",
    3,
    "Companies saw that steady invention could bring steady profits",
    [
      [
        "The government ordered each large company to open its own laboratory",
        "Companies did so by themselves.",
      ],
      [
        "Universities refused to teach science to their students",
        "New universities taught science and engineering.",
      ],
      ["Patents were no longer given to single inventors", "They still were."],
    ],
    "Edison’s laboratory made invention into an organized business.",
    "The “government” choice is plausible because the patent system did encourage invention, but it did not require laboratories.",
  ),
]);
