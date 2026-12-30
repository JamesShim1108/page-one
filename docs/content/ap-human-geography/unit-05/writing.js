// Free-response practice in the AP Human Geography format (7 points for each question).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Rings that do not close",
    headline: "Test the von Thünen model against a real pattern.",
    kind: "One stimulus",
    prompt:
      "The table describes the land around Port Ellis, a city of 900,000 people. (The city and the data are made up for practice.)",
    blocks: [
      table(
        "Land use around Port Ellis",
        ["Distance from the city center", "Main land use", "Price of an acre"],
        [
          ["0–8 miles", "Houses, shops, and offices", "$180,000"],
          ["8–15 miles", "Greenhouses and vegetable farms", "$31,000"],
          ["15–60 miles", "Corn and wheat", "$8,500"],
          ["60–70 miles, on south-facing hills", "Vineyards", "$24,000"],
          ["Over 70 miles", "Cattle ranches", "$1,900"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the land use in the table that is the most extensive type of agriculture.",
        points: [["Extensive use", "Earn the point for cattle ranches (ranching)."]],
        answer: "Cattle ranching is the most extensive.",
        review: ["5.1", "types", "Six ways to farm"],
      },
      {
        id: "b",
        ask: "Describe the relationship between distance from the city center and the price of land in the table.",
        points: [
          [
            "Relationship",
            "Earn the point for stating that the price generally falls with distance, with evidence from the table or the exception of the vineyards.",
          ],
        ],
        answer:
          "In general, the price of land falls as distance from the center increases, from $180,000 near the center to $1,900 more than 70 miles away. The hills with vineyards are an exception.",
        review: ["5.6", "rent", "Bid-rent: what the land costs"],
      },
      {
        id: "c",
        ask: "Explain why farming 8 to 15 miles from the center is intensive.",
        points: [
          [
            "Intensive farming",
            "Earn the point for linking the high price of land to the need to earn more from each acre.",
          ],
        ],
        answer:
          "Land there costs about $31,000 an acre because it is close to the city. Farmers have to earn a great deal from each acre, so they put much labor and money into crops such as vegetables, which sell for high prices.",
        review: ["5.6", "rent", "Bid-rent: what the land costs"],
      },
      {
        id: "d",
        ask: "Describe ONE way in which the pattern in the table matches the von Thünen model.",
        points: [
          [
            "Match",
            "Earn the point for one correct match, such as vegetables near the city, grain farther out, or livestock in the outer ring.",
          ],
        ],
        answer:
          "Grain is grown farther from the city than vegetables, and livestock is raised the farthest away, as in the model.",
        review: ["5.8", "rings", "Four rings"],
      },
      {
        id: "e",
        ask: "Explain why the vineyards do not fit the model.",
        points: [
          [
            "Vineyards",
            "Earn the point for stating that grapes for wine need a certain climate or slope, while the model assumes the same land everywhere.",
          ],
        ],
        answer:
          "Wine grapes need special conditions, such as sunny, south-facing slopes. The model assumes that the land and climate are the same everywhere, so it cannot predict a crop that depends on a certain place.",
        review: ["5.8", "limits", "Where the model breaks"],
      },
      {
        id: "f",
        ask: "Explain ONE reason that there is no ring of forest near Port Ellis.",
        points: [
          [
            "No forest",
            "Earn the point for explaining that wood is no longer the main fuel, or that it can be moved cheaply by truck or train.",
          ],
        ],
        answer:
          "Wood is no longer needed every day for heat and cooking, because people use gas and electricity. Land near the city can earn more from other uses.",
        review: ["5.8", "limits", "Where the model breaks"],
      },
      {
        id: "g",
        ask: "Predict how the land 8 to 15 miles from the center will change if the population of Port Ellis doubles, and explain why.",
        points: [
          [
            "Prediction",
            "Earn the point for predicting that farms will give way to houses or shops because their buyers can bid more for the land.",
          ],
        ],
        answer:
          "Much of it will probably become suburbs. As more people need homes, builders will bid more for the land than vegetable growers can afford to pay.",
        review: ["5.11", "access", "Who gets it?"],
      },
    ],
    alternate:
      "In (f), you could state that trucks and railways now bring wood from distant forests at a low cost.",
    errors: [
      "Calling corn and wheat the most extensive in (a). Ranching uses less labor and money per acre.",
      "Giving no evidence in (b). Use a number or two.",
      "Writing “the soil is good there” in (e) without stating what the model assumes.",
      "Making a prediction in (g) with no reason.",
    ],
  }),
  frq(5, 2, {
    title: "More food, more questions",
    headline: "Evaluate the effects of new agricultural practices.",
    kind: "No stimulus",
    prompt:
      "Since the 1960s, new seeds, chemicals, and machines have changed how food is produced and sold around the world.",
    parts: [
      {
        id: "a",
        ask: "Define the term Green Revolution.",
        points: [
          [
            "Definition",
            "Earn the point for describing the spread of high-yield seeds with fertilizer, pesticides, or machines to farms in the developing world from the 1960s.",
          ],
        ],
        answer:
          "The Green Revolution was the spread of high-yield seeds, along with fertilizer, pesticides, and machines, to farms in the developing world, starting in the 1960s.",
        review: ["5.5", "package", "A package and not only a seed"],
      },
      {
        id: "b",
        ask: "Describe ONE positive effect of the Green Revolution on people in a named country.",
        points: [
          [
            "Positive effect",
            "Earn the point for an effect with a named country, such as that India grew enough grain to feed itself.",
          ],
        ],
        answer:
          "India produced much more wheat and rice, so it no longer had to import most of the grain it needed and could avoid famine.",
        review: ["5.5", "gains", "What was gained"],
      },
      {
        id: "c",
        ask: "Explain ONE negative effect of the Green Revolution on the environment.",
        points: [
          [
            "Environmental effect",
            "Earn the point for a practice linked to its effect, such as irrigation to salinization or falling groundwater, or fertilizer to polluted water.",
          ],
        ],
        answer:
          "The new crops needed a steady supply of water. Farmers pumped so much from wells that the water table fell, which threatens future harvests.",
        review: ["5.5", "costs", "What it cost"],
      },
      {
        id: "d",
        ask: "Explain why the Green Revolution had less effect in Africa south of the Sahara than in South Asia.",
        points: [
          [
            "Africa",
            "Earn the point for a reason with a link, such as that the new seeds were for wheat and rice, or that there was little irrigation or few roads.",
          ],
        ],
        answer:
          "The new seeds were mostly for wheat and rice. Many African farmers grow millet, sorghum, and cassava, so the seeds were of little use to them.",
        review: ["5.5", "costs", "What it cost"],
      },
      {
        id: "e",
        ask: "Explain how economies of scale can cause the number of small farms to fall.",
        points: [
          [
            "Economies of scale",
            "Earn the point for explaining that large farms spread the cost of machines over more output and can sell at lower prices, so small farms cannot compete.",
          ],
        ],
        answer:
          "A large farm can spread the cost of an expensive machine over many acres, so each bushel costs less to grow. It can sell at a lower price, and small farms that cannot match it go out of business.",
        review: ["5.7", "size", "Fewer farms, larger farms"],
      },
      {
        id: "f",
        ask: "Describe ONE argument against the use of genetically modified crops.",
        points: [
          [
            "Argument",
            "Earn the point for one argument, such as less biodiversity, or the dependence of farmers on a few seed companies.",
          ],
        ],
        answer:
          "If most farmers plant the same few types of seed, there is less variety, and one new disease could destroy a large part of the harvest.",
        review: ["5.11", "innovations", "How should we grow it?"],
      },
      {
        id: "g",
        ask: "Explain why hunger exists in a world that produces enough food for everyone.",
        points: [
          [
            "Hunger",
            "Earn the point for a link from poverty, war, or poor distribution to the lack of access to food.",
          ],
        ],
        answer:
          "Many people cannot afford the food that is for sale. In other places, war or poor roads keep food from reaching them. The problem is access and not the total supply.",
        review: ["5.11", "access", "Who gets it?"],
      },
    ],
    alternate:
      "In (b), Mexico, Pakistan, or the Philippines would work as well as India.",
    errors: [
      "Omitting the country in (b).",
      "Writing “it was bad for the soil” in (c) without naming the practice that caused it.",
      "Confusing the Green Revolution and organic farming.",
      "Stating in (g) that the world has too many people. The question says that there is enough food.",
    ],
  }),
];
