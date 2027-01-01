// Original practice questions for Topic 6.2. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.wheatTable };

export const bank = topicBank("6.2", [
  mc(
    "q01",
    "opening-the-west",
    "1.A",
    "Which of the following best describes the role of the federal government in the settlement of the West?",
    1,
    "It gave land to settlers and to railroad companies",
    [
      [
        "It built and owned the railroads that crossed the continent",
        "Private companies built and owned them, with public help.",
      ],
      [
        "It stopped settlers from moving onto the Great Plains",
        "It encouraged them to move there.",
      ],
      [
        "It sold western land only to former soldiers",
        "The Homestead Act was open to many others.",
      ],
    ],
    "The Homestead Act and the Pacific Railway Acts transferred huge areas of public land.",
    "The “built and owned” choice is plausible because the government paid part of the cost, but the companies owned the lines.",
    { kc: ["KC-6.2.II.A"] },
  ),
  mc(
    "q02",
    "machines-and-prices",
    "5.B",
    "Which of the following best explains why the price of wheat fell in the late 1800s?",
    3,
    "New machinery and new farmland around the world raised the supply",
    [
      [
        "City families in the East stopped buying bread made from wheat",
        "The population of cities grew, and so did demand.",
      ],
      [
        "Railroads refused to carry wheat to Eastern markets",
        "Carrying wheat was a major business for them.",
      ],
      [
        "Congress set a low price for wheat in order to help workers in the cities",
        "Prices were set by the market.",
      ],
    ],
    "Output grew faster than demand, so each bushel sold for less.",
    "The “city families” choice is plausible because a fall in demand can also lower a price, but demand was growing.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "farmers-organize",
    "1.B",
    "The primary purpose of the cooperatives that the Grange set up was to",
    0,
    "help farmers to buy supplies and sell crops at better prices",
    [
      [
        "raise money to buy the railroads from their owners",
        "Government ownership was a later Populist demand.",
      ],
      [
        "teach immigrants the English language",
        "This was the work of schools and settlement houses.",
      ],
      [
        "move farm families to factory jobs in the cities",
        "The Grange tried to help people to stay on farms.",
      ],
    ],
    "By acting together, members could avoid middlemen and share the cost of storage.",
    "The “buy the railroads” choice is plausible because farmers did complain about railroads, but cooperatives were about stores and grain elevators.",
    { kc: ["KC-6.1.III.B"] },
  ),
  mc(
    "q04",
    "farmers-organize",
    "4.A",
    "The Granger laws of the 1870s are best understood in the context of",
    2,
    "farmers’ dependence on railroads that had few competitors",
    [
      [
        "workers’ demands for an eight-hour day in the steel mills",
        "This was a cause of labor unions.",
      ],
      [
        "a shortage of railroads in the states of the Midwest",
        "Railroads were spreading quickly there.",
      ],
      [
        "the refusal of farmers to use machines",
        "Farmers bought machines in large numbers.",
      ],
    ],
    "States such as Illinois limited what railroads and grain elevators could charge.",
    "The “shortage” choice is plausible because farmers did depend on railroads, but the complaint was about rates rather than about a lack of track.",
    { kc: ["KC-6.1.III.B"] },
  ),
  mc(
    "q05",
    "opening-the-west",
    "5.B",
    "Which of the following was an effect of the completion of railroads across the continent?",
    2,
    "Western farms, ranches, and mines could sell to national markets",
    [
      [
        "Western farms became less dependent on Eastern buyers",
        "They became more dependent on them.",
      ],
      [
        "Most boomtowns lasted for decades because the railroads refused to leave",
        "Many boomtowns emptied when the minerals ran out.",
      ],
      ["The number of settlers on the Great Plains fell sharply", "It rose."],
    ],
    "Goods could cross the country in days, so the West became part of one large market.",
    "The “less dependent” choice is plausible because it is about Eastern buyers, but railroads tied the regions more closely.",
    { r: "causation", kc: ["KC-6.1.I.A"] },
  ),
  mc(
    "q06",
    "machines-and-prices",
    "1.B",
    "Falling crop prices were especially hard on farmers who had borrowed money because",
    1,
    "they had to sell more crops to repay the same debt",
    [
      [
        "banks raised the amount of each loan when prices fell",
        "The amount that they owed did not change.",
      ],
      [
        "the government required them to pay their debts in wheat",
        "Debts were paid in money.",
      ],
      [
        "falling prices made their land and machines worth more",
        "Land values often fell as well.",
      ],
    ],
    "A debt is a fixed number of dollars, and each bushel brought in fewer of them.",
    "The “banks” choice is plausible because it also links loans with prices, but the size of the debt remained the same while income fell.",
  ),
  mc(
    "q07",
    "farmers-organize",
    "5.A",
    "How did the Farmers’ Alliances of the 1880s differ from the early Grange?",
    3,
    "They were more openly involved in politics",
    [
      [
        "They were the first groups to bring farmers together",
        "The Grange came earlier.",
      ],
      [
        "They were opposed to the use of cooperatives",
        "They established cooperatives of their own.",
      ],
      ["They were made up mostly of factory workers", "Their members were farmers."],
    ],
    "The Alliances backed candidates and helped to create the People’s Party.",
    "The “first groups” choice is plausible because the Alliances were larger, but the Grange was founded in 1867.",
    { r: "comparison", kc: ["KC-6.1.III.B"] },
  ),
  mc(
    "q08",
    "opening-the-west",
    "3.B",
    "Which evidence best supports the argument that the West was not settled by individuals alone?",
    0,
    "Railroads received more than 100 million acres of public land",
    [
      ["Many homesteaders built houses out of sod", "This shows individual effort."],
      [
        "Prospectors rushed to the Black Hills in the 1870s",
        "This shows individuals who acted for themselves.",
      ],
      [
        "Cattle drives lasted for two or three months",
        "This describes the work rather than who made it possible.",
      ],
    ],
    "It shows that the government and large companies had a central part.",
    "The “Black Hills” choice is plausible because many people took part in the rush, but each came on his or her own.",
    { kc: ["KC-6.1.I.A"] },
  ),
  mc(
    "t01",
    "machines-and-prices",
    "3.A",
    "Which of the following is best supported by the data in the table?",
    1,
    "Farmers harvested more wheat in 1895 than in 1870 but earned less for each bushel",
    [
      [
        "Farmers harvested less wheat in 1895 than in 1870, and its price rose",
        "Both parts are the reverse of what the table shows.",
      ],
      [
        "The price of wheat fell in each year between 1870 and 1895",
        "The table shows only some years and cannot prove this.",
      ],
      [
        "Most farmers left the Great Plains between 1890 and 1895",
        "The table has no figures on farmers.",
      ],
    ],
    "The harvest went from 254 to 542 million bushels, and the price fell from $1.04 to $0.51.",
    "The “each year” choice is plausible because the price fell over the entire period, but the table omits the years in between.",
    T,
  ),
  mc(
    "t02",
    "farmers-organize",
    "5.B",
    "The trend in prices shown in the table contributed most directly to which of the following?",
    2,
    "The growth of the Farmers’ Alliances",
    [
      [
        "The passage of the Homestead Act",
        "This law was passed in 1862, before the trend.",
      ],
      [
        "The founding of the American Federation of Labor",
        "This was a group of craft unions.",
      ],
      ["The end of the use of machines on farms", "The use of machines increased."],
    ],
    "Farmers whose income fell joined together to demand help with credit, rates, and money.",
    "The “Homestead Act” choice is plausible because it brought more farmers to the Plains, but it came before the fall in prices.",
    { ...T, r: "causation", kc: ["KC-6.1.III.B"] },
  ),
  mc(
    "t03",
    "machines-and-prices",
    "4.B",
    "Which development of the period best explains the change in the size of the harvest?",
    0,
    "The spread of reapers, steel plows, and railroads onto the Plains",
    [
      [
        "The return of soldiers to farms after the war with Spain",
        "This war was in 1898, after the last year in the table.",
      ],
      [
        "The decision of Southern planters to stop growing cotton",
        "Cotton remained the main crop of the South.",
      ],
      ["Laws that required each farmer to grow wheat", "There were no such laws."],
    ],
    "Machines let one family farm more land, and railroads carried the grain to market.",
    "The “soldiers” choice is plausible because returning soldiers can add workers, but it is from the wrong time.",
    T,
  ),
]);
