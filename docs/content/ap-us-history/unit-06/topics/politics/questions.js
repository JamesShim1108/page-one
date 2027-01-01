// Original practice questions for Topic 6.13. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.omahaPlatform };

export const bank = topicBank("6.13", [
  mc(
    "q01",
    "two-parties",
    "5.A",
    "On which issue did Republicans and Democrats differ most clearly during the Gilded Age?",
    1,
    "The level of the tariff",
    [
      ["The use of patronage to reward supporters", "Both parties used it."],
      ["The right of business to own private property", "Both parties supported it."],
      ["The need to win close national elections", "Both parties shared this need."],
    ],
    "Republicans wanted high tariffs to protect industry, and most Democrats wanted lower ones.",
    "The “patronage” choice is plausible because reformers argued about it, but the dispute ran inside both parties.",
    { r: "comparison", kc: ["KC-6.3.II.A"] },
  ),
  mc(
    "q02",
    "machines",
    "1.B",
    "Political machines won the support of many immigrants because they",
    0,
    "provided jobs and help that city governments did not",
    [
      ["refused to take money from businesses", "Machines took bribes and fees."],
      [
        "wanted to limit immigration to the cities",
        "Immigrant votes were a source of their power.",
      ],
      ["ran the city without any corruption", "Graft was common."],
    ],
    "A boss could offer work, coal, or a place to live in return for votes.",
    "The “without corruption” choice is plausible because bosses claimed to serve the people, but their methods were often corrupt.",
    { kc: ["KC-6.2.I.D"] },
  ),
  mc(
    "q03",
    "two-parties",
    "5.B",
    "The Pendleton Act of 1883 was a direct response to",
    2,
    "the murder of a president by a man who wanted a government job",
    [
      [
        "the defeat of William Jennings Bryan in 1896",
        "The act came thirteen years earlier.",
      ],
      [
        "a strike by workers on the nation’s railroads",
        "The act was about federal jobs.",
      ],
      [
        "the discovery of fraud in the building of a railroad across the West",
        "Such a scandal did occur, but it did not lead to this act.",
      ],
    ],
    "The killing of James Garfield turned public opinion against the spoils system.",
    "The “fraud” choice is plausible because corruption was a wider concern, but the act dealt with how jobs were filled.",
    { r: "causation", kc: ["KC-6.3.II.A"] },
  ),
  mc(
    "q04",
    "populists",
    "1.B",
    "Why did many farmers support the free coinage of silver?",
    3,
    "They expected more money in use to raise crop prices",
    [
      [
        "They owned most of the silver mines",
        "Mine owners did support silver, but few farmers owned mines.",
      ],
      [
        "They wanted the value of each dollar that they owed to rise",
        "They wanted the opposite.",
      ],
      ["They hoped to pay higher tariffs", "Most of them opposed high tariffs."],
    ],
    "Higher prices would make fixed debts easier to pay.",
    "The “value” choice is plausible because it is about the money supply, but a dollar that rose in value made debts harder to pay.",
  ),
  mc(
    "q05",
    "populists",
    "5.B",
    "Which of the following best explains the defeat of Bryan in 1896?",
    1,
    "He failed to win the votes of the industrial Northeast and Midwest",
    [
      [
        "He failed to win the votes of farmers in the South and on the Great Plains",
        "These were his strongest regions.",
      ],
      [
        "He refused to speak in public during the campaign",
        "He gave hundreds of speeches.",
      ],
      ["He had supported the gold standard", "He attacked it."],
    ],
    "Many workers feared higher prices and trusted the tariff to protect their jobs.",
    "The “South and the Plains” choice is plausible because it names regions that mattered, but he carried most of them.",
    { r: "causation" },
  ),
  mc(
    "q06",
    "populists",
    "3.B",
    "Which evidence best supports the claim that the Populists had a lasting influence?",
    0,
    "An income tax and the direct election of senators later became amendments",
    [
      ["The People’s Party won the presidency in 1896", "It did not."],
      ["The federal government bought the railroads in 1900", "This did not happen."],
      ["The People’s Party was formed in Omaha in 1892", "This shows only how it began."],
    ],
    "The Sixteenth and Seventeenth Amendments were added in 1913.",
    "The “railroads” choice is plausible because it was a demand in the platform, but it never became law.",
  ),
  mc(
    "q07",
    "machines",
    "2.A",
    "George Washington Plunkitt of Tammany Hall called it “honest graft” to buy land where he knew that the city would build. This phrase shows that he",
    2,
    "saw nothing wrong with using office for personal profit",
    [
      ["wanted to end corruption in the city", "He was defending his own conduct."],
      [
        "believed that city officials should not be allowed to own land",
        "He bought land himself.",
      ],
      ["had never held a public office", "He had been a state senator."],
    ],
    "He drew a line between stealing and taking an opportunity, and he put himself on the good side of it.",
    "The “end corruption” choice is plausible because he did criticize outright theft, but he did so to excuse his own profits.",
    { kc: ["KC-6.2.I.D"] },
  ),
  mc(
    "q08",
    "two-parties",
    "4.A",
    "The Republican habit of “waving the bloody shirt” is best understood in the context of",
    3,
    "lasting divisions from the Civil War",
    [
      ["the strikes of textile workers", "The phrase was not about labor."],
      ["the war with Spain in 1898", "The phrase was used long before."],
      ["the reform of the slaughterhouses in Chicago", "This came after 1900."],
    ],
    "Republicans reminded Northern voters that Democrats had been the party of secession.",
    "The “war with Spain” choice is plausible because it is about a war, but the memory was of the 1860s.",
    { kc: ["KC-6.3.II.A"] },
  ),
  mc(
    "t01",
    "populists",
    "3.A",
    "Which of the following claims is best supported by the excerpt?",
    1,
    "The authors believed that the economic system took wealth from those who produced it",
    [
      [
        "The authors believed that the two major parties had already solved the problems of farmers",
        "They accuse both parties of doing nothing.",
      ],
      [
        "The authors believed that newspapers were giving the public a fair picture",
        "They say that newspapers were paid or silenced.",
      ],
      [
        "The authors believed that workers were free to form unions",
        "They say that workers were denied this right.",
      ],
    ],
    "They write that “the fruits of the toil of millions are boldly stolen” to build fortunes for a few.",
    "The “two major parties” choice is plausible because the parties are named in the excerpt, but the authors attack them.",
    T,
  ),
  mc(
    "t02",
    "populists",
    "2.B",
    "The authors most likely mentioned “the urban workmen” in order to",
    0,
    "win the support of city workers for a party led by farmers",
    [
      [
        "show that city workers were the cause of farmers’ problems",
        "They present workers as fellow victims.",
      ],
      ["persuade farmers to move to the cities for work", "They do not suggest this."],
      [
        "praise the factory owners who had raised wages",
        "They say that wages were beaten down.",
      ],
    ],
    "A new party needed more votes than farmers alone could give.",
    "The “cause” choice is plausible because farmers and workers did have different interests, but the platform tries to unite them.",
    T,
  ),
  mc(
    "t03",
    "populists",
    "5.B",
    "Which of the following developments most directly led to the views in the excerpt?",
    2,
    "Falling crop prices and rising debts among farmers",
    [
      ["The defeat of Spain and the taking of new territory", "This came in 1898."],
      [
        "The end of the national debate over the money supply",
        "The debate was at its height.",
      ],
      [
        "A sharp fall in the number of large corporations",
        "Large corporations were growing.",
      ],
    ],
    "Hard times on the farm after 1870 turned the Alliances into a political party.",
    "The “money supply” choice is plausible because money was a main concern of the authors, but the debate had not ended.",
    { ...T, r: "causation" },
  ),
]);
