// Free-response practice in the AP Human Geography format (7 points for each question).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "Three countries, one table",
    headline: "Interpret measures of development, and explain the factors behind them.",
    kind: "One stimulus",
    prompt:
      "The table compares three countries. (The countries and the data are made up for practice.)",
    blocks: [
      table(
        "Measures of development",
        ["Measure", "Aldia", "Bereth", "Corvo"],
        [
          ["GNI per capita", "$49,000", "$11,500", "$1,300"],
          ["Workers in the primary sector", "2%", "24%", "66%"],
          ["Workers in the secondary sector", "18%", "37%", "10%"],
          ["Raw materials as a share of exports", "15%", "31%", "88%"],
          ["Gender Inequality Index", "0.04", "0.31", "0.62"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the country that is most likely in the semiperiphery.",
        points: [["Semiperiphery", "Earn the point for Bereth."]],
        answer: "Bereth is most likely in the semiperiphery.",
        review: ["7.5", "wallerstein", "Wallerstein: one system, three places"],
      },
      {
        id: "b",
        ask: "Describe what the Gender Inequality Index shows about women in Corvo compared with women in Aldia.",
        points: [
          [
            "GII",
            "Earn the point for stating that inequality is much greater in Corvo, since a higher value means more inequality.",
          ],
        ],
        answer:
          "A higher value means more inequality. Corvo’s value is 0.62 and Aldia’s is 0.04, so women in Corvo are much further from equality with men in health, power, and work.",
        review: ["7.3", "hdi", "Beyond money: HDI and GII"],
      },
      {
        id: "c",
        ask: "Explain the relationship between the share of workers in the primary sector and GNI per capita in the table.",
        points: [
          [
            "Relationship",
            "Earn the point for stating that income is lower where more people work in the primary sector, with a reason such as low prices or low output for each worker.",
          ],
        ],
        answer:
          "Countries with more workers in the primary sector have lower incomes. Farming and mining for export often bring in little for each worker, while industry and services produce goods and work of higher value.",
        review: ["7.2", "sectors", "Five sectors"],
      },
      {
        id: "d",
        ask: "Explain ONE risk that Corvo faces because of the makeup of its exports.",
        points: [
          [
            "Commodity dependence",
            "Earn the point for linking dependence on raw materials to a risk, such as a fall in price that cuts the country’s income.",
          ],
        ],
        answer:
          "Raw materials are 88 percent of its exports. If the price of its main product falls, the country will earn much less and may have to cut spending on schools and health.",
        review: ["7.5", "dependency", "Dependency: kept poor"],
      },
      {
        id: "e",
        ask: "Explain ONE limitation of using GNI per capita to describe how people live in Bereth.",
        points: [
          [
            "Limitation",
            "Earn the point for something that an average income hides, such as inequality, differences between regions, or informal work.",
          ],
        ],
        answer:
          "It is an average, so it does not show how income is shared. A few people may earn a great deal while most earn much less than $11,500.",
        review: ["7.3", "limits", "What the numbers miss"],
      },
      {
        id: "f",
        ask: "Explain how Bereth could use an export-processing zone to increase the number of jobs in industry.",
        points: [
          [
            "Export zone",
            "Earn the point for explaining that low taxes, few tariffs, or good ports attract foreign companies, which build factories and hire workers.",
          ],
        ],
        answer:
          "The government could establish an area near a port with low taxes and few tariffs. Foreign companies could make goods there at a low cost for export, so they would build factories and hire local workers.",
        review: ["7.7", "zones", "Where to"],
      },
      {
        id: "g",
        ask: "Explain the degree to which Rostow’s model would explain the differences among the three countries.",
        points: [
          [
            "Degree",
            "Earn the point for a judgment with a reason, such as that the three countries look like different stages, but that the model omits unequal trade or colonial history.",
          ],
        ],
        answer:
          "It explains them in part. Corvo looks like an early stage, Bereth like a country that is industrializing, and Aldia like the last stage. But the model does not explain why Corvo still depends on raw materials, which may be a result of colonial rule and unequal trade.",
        review: ["7.5", "rostow", "Rostow: climb the stairs"],
      },
    ],
    alternate:
      "In (e), you could write about people in the informal economy, whose work is often not recorded.",
    errors: [
      "Reading a high Gender Inequality Index as good news in (b).",
      "Describing the pattern in (c) without a reason. The verb is “explain.”",
      "Defining an export-processing zone in (f) without explaining why companies would come.",
      "Omitting a judgment in (g). “The degree to which” asks how much.",
    ],
  }),
  frq(7, 2, {
    title: "The factory moves",
    headline: "Trace the effects of a global economy on two places.",
    kind: "No stimulus",
    prompt:
      "Since the 1970s, many factories have closed in core countries, and many have opened in newly industrialized ones.",
    parts: [
      {
        id: "a",
        ask: "Define the term deindustrialization.",
        points: [
          [
            "Definition",
            "Earn the point for the loss or decline of manufacturing jobs or industry in a region.",
          ],
        ],
        answer:
          "Deindustrialization is the decline of manufacturing and of factory jobs in a region.",
        review: ["7.7", "moves", "Who moved"],
      },
      {
        id: "b",
        ask: "Describe ONE economic effect of a factory closing on the town around it.",
        points: [
          [
            "Effect on the town",
            "Earn the point for an effect, such as lost wages, closed shops, or lower tax income.",
          ],
        ],
        answer:
          "People who have lost their jobs spend less, so shops and restaurants in the town close as well.",
        review: ["7.7", "moves", "Who moved"],
      },
      {
        id: "c",
        ask: "Use Weber’s least cost theory to explain why a company might move a factory to a country that is far from its customers.",
        points: [
          [
            "Least cost",
            "Earn the point for explaining that savings on labor can be greater than the extra cost of transport.",
          ],
        ],
        answer:
          "Weber’s theory says that a firm looks for the lowest total cost. If wages in the new country are much lower, the savings on labor can be greater than the added cost of shipping.",
        review: ["7.2", "weber", "Where to put the factory"],
      },
      {
        id: "d",
        ask: "Explain how shipping containers have contributed to this change.",
        points: [
          [
            "Containers",
            "Earn the point for linking cheaper or faster movement of goods to production far from the market.",
          ],
        ],
        answer:
          "Containers can be moved quickly from ship to truck or train, so sending goods across an ocean is cheap. Companies can therefore make goods far from the people who buy them.",
        review: ["7.2", "containers", "The box that changed the map"],
      },
      {
        id: "e",
        ask: "Explain ONE positive effect of new factory jobs on women in a newly industrialized country.",
        points: [
          [
            "Positive effect on women",
            "Earn the point for an effect with a link, such as that wages give women more independence or a say at home.",
          ],
        ],
        answer:
          "Women who earn wages of their own have more say in how their families spend money, and they may marry later and keep their daughters in school.",
        review: ["7.4", "change", "What changes"],
      },
      {
        id: "f",
        ask: "Explain ONE way in which these jobs may fail to bring gender parity.",
        points: [
          [
            "Limit",
            "Earn the point for a gap that remains, such as lower pay, few women as managers, or unpaid work at home.",
          ],
        ],
        answer:
          "Women are often paid less than men and hold the lowest positions, while most managers are men. They have jobs but not equal chances.",
        review: ["7.4", "gaps", "What does not"],
      },
      {
        id: "g",
        ask: "Explain ONE way in which a government could make new industry in its country more sustainable.",
        points: [
          [
            "Sustainability",
            "Earn the point for a policy with its effect on the environment or society, such as rules on waste, renewable energy, or public transit for workers.",
          ],
        ],
        answer:
          "It could require factories to clean their water before they return it to rivers. People downstream would then have safe water to drink, and fish would survive.",
        review: ["7.8", "idea", "Three goals at once"],
      },
    ],
    alternate:
      "In (b), you could state that the town collects less in taxes and has to cut its schools or services.",
    errors: [
      "Calling every loss of jobs deindustrialization in (a). It is about manufacturing.",
      "Naming Weber in (c) without stating which cost falls and which one rises.",
      "Giving the same point for (e) and (f). One asks for a gain, and the other for a gap that remains.",
      "Writing “be more sustainable” in (g). Name a policy and what it would change.",
    ],
  }),
];
