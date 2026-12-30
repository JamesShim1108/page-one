// Free-response practice in the AP Human Geography format (7 points for each question).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "Two countries, two maps of cities",
    headline: "Use population data to explain how cities are sized and spaced.",
    kind: "Two stimuli",
    prompt:
      "The first table gives the populations of the four largest cities in two countries. The second describes three services in one region of Dorina. (The countries and the data are made up for practice.)",
    blocks: [
      table(
        "The four largest cities, in millions",
        ["Rank", "Dorina", "Kelmar"],
        [
          ["1st", "8.0", "9.6"],
          ["2nd", "4.1", "1.4"],
          ["3rd", "2.6", "1.1"],
          ["4th", "2.0", "0.9"],
        ],
      ),
      table(
        "Three services in one region of Dorina",
        ["Service", "Number of places that have it", "People needed to support it"],
        [
          ["Grocery store", "64", "1,500"],
          ["Movie theater", "9", "20,000"],
          ["Children’s hospital", "1", "600,000"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the country in the first table that has a primate city.",
        points: [["Country", "Earn the point for Kelmar."]],
        answer: "Kelmar has a primate city.",
        review: ["6.4", "sizes", "How large? Two patterns"],
      },
      {
        id: "b",
        ask: "Describe how well the cities of Dorina fit the rank-size rule. Use data from the table.",
        points: [
          [
            "Rank-size",
            "Earn the point for stating that they fit closely, with a comparison such as 4.1 million for the second city, when the rule predicts 4.0.",
          ],
        ],
        answer:
          "They fit closely. The rule predicts that the second city will have half as many people as the first, or 4.0 million, and it has 4.1 million. The fourth should have 2.0 million, and it does.",
        review: ["6.4", "sizes", "How large? Two patterns"],
      },
      {
        id: "c",
        ask: "Explain ONE way in which a primate city can slow the development of other regions in a country.",
        points: [
          [
            "Primate city",
            "Earn the point for explaining that investment, services, or skilled workers gather in the primate city, so other regions have less.",
          ],
        ],
        answer:
          "Companies and government offices gather in the primate city, so young, skilled people move there to find work. Other regions lose workers and investment and fall behind.",
        review: ["6.4", "sizes", "How large? Two patterns"],
      },
      {
        id: "d",
        ask: "Define the term threshold as it is used in central place theory.",
        points: [
          [
            "Threshold",
            "Earn the point for the number of people needed to support a business or service.",
          ],
        ],
        answer:
          "It is the smallest number of people that a business or service needs in order to remain open.",
        review: ["6.4", "places", "How far apart? Central places"],
      },
      {
        id: "e",
        ask: "Explain why there are more grocery stores than children’s hospitals in the second table. Use the term range or threshold.",
        points: [
          [
            "Number of services",
            "Earn the point for linking a low threshold or a short range to many grocery stores, or a high threshold or long range to few hospitals.",
          ],
        ],
        answer:
          "A grocery store has a low threshold, so 1,500 people can support one, and there is room for many. A children’s hospital needs 600,000 people, so the region can support only one.",
        review: ["6.4", "places", "How far apart? Central places"],
      },
      {
        id: "f",
        ask: "Explain how the gravity model could be used to predict travel between the two largest cities of Dorina.",
        points: [
          [
            "Gravity model",
            "Earn the point for stating that travel is likely to be heavy because both cities are large, and heavier still if they are close together.",
          ],
        ],
        answer:
          "The model says that interaction rises with size and falls with distance. Both cities are large, so many people will travel between them, above all if they are close together.",
        review: ["6.4", "gravity", "How much contact? The gravity model"],
      },
      {
        id: "g",
        ask: "Explain ONE limitation of central place theory in explaining where real towns are found.",
        points: [
          [
            "Limitation",
            "Earn the point for something that the theory omits, such as rivers, mountains, highways, history, or online shopping.",
          ],
        ],
        answer:
          "The theory assumes a flat plain with the same conditions everywhere. Real towns grow along rivers, coasts, and highways, so they are not evenly spaced.",
        review: ["6.4", "places", "How far apart? Central places"],
      },
    ],
    alternate:
      "In (g), you could state that people now buy many goods online, so distance matters less than it did in 1933.",
    errors: [
      "Giving no numbers in (b), though the question asks for data.",
      "Confusing threshold and range. Threshold is counted in people, and range is measured as a distance.",
      "Writing “primate cities are bad” in (c) without stating what other regions lose.",
      "Omitting one half of the gravity model. It uses both size and distance.",
    ],
  }),
  frq(6, 2, {
    title: "Who gets to stay?",
    headline: "Explain how policies and markets change neighborhoods.",
    kind: "No stimulus",
    prompt:
      "Neighborhoods in cities change as people, money, and policies move through them.",
    parts: [
      {
        id: "a",
        ask: "Define the term gentrification.",
        points: [
          [
            "Definition",
            "Earn the point for the arrival of wealthier people in a lower-income area, with rising costs or displacement.",
          ],
        ],
        answer:
          "Gentrification is the process in which wealthier people move into a lower-income neighborhood, so that buildings are improved and the cost of living there increases.",
        review: ["6.10", "renewal", "When money comes back"],
      },
      {
        id: "b",
        ask: "Describe ONE way in which redlining affected neighborhoods in cities of the United States.",
        points: [
          [
            "Redlining",
            "Earn the point for stating that residents were refused loans, so they could not buy or repair homes, or investment fell.",
          ],
        ],
        answer:
          "Banks refused to lend money for homes in areas marked in red, many of them Black neighborhoods. People there could not buy or repair houses, and the buildings lost value.",
        review: ["6.10", "housing", "Kept out, and pushed out"],
      },
      {
        id: "c",
        ask: "Explain ONE positive effect of gentrification on a neighborhood.",
        points: [
          [
            "Positive effect",
            "Earn the point for an effect with a link, such as that new investment repairs buildings or raises tax money for services.",
          ],
        ],
        answer:
          "New residents and businesses spend money in the area, so empty buildings are repaired and the city collects more taxes for services.",
        review: ["6.10", "renewal", "When money comes back"],
      },
      {
        id: "d",
        ask: "Explain ONE negative effect of gentrification on long-time residents.",
        points: [
          [
            "Negative effect",
            "Earn the point for an effect with a link, such as that higher rents or taxes force people to leave.",
          ],
        ],
        answer:
          "As demand grows, rents rise. Families who cannot pay have to leave and may lose their contact with friends, schools, and jobs.",
        review: ["6.10", "renewal", "When money comes back"],
      },
      {
        id: "e",
        ask: "Explain how inclusionary zoning could reduce the effect that you explained in part (d).",
        points: [
          [
            "Inclusionary zoning",
            "Earn the point for explaining that some new homes must be offered at lower prices, so that lower-income residents can stay.",
          ],
        ],
        answer:
          "The city would require builders to offer some of the new homes at lower prices. Some long-time residents could then remain in the neighborhood.",
        review: ["6.10", "renewal", "When money comes back"],
      },
      {
        id: "f",
        ask: "Describe ONE challenge that people in squatter settlements often face.",
        points: [
          [
            "Challenge",
            "Earn the point for one challenge, such as no legal title, a lack of clean water or sewers, or dangerous land.",
          ],
        ],
        answer:
          "They do not have a legal title to the land, so the government could remove them at any time.",
        review: ["6.10", "informal", "Homes without a title"],
      },
      {
        id: "g",
        ask: "Explain how the fragmentation of government can make it harder to solve a problem in a metropolitan area.",
        points: [
          [
            "Fragmentation",
            "Earn the point for linking the division of power among many governments to a problem that crosses their borders.",
          ],
        ],
        answer:
          "A river may run through six towns, each with its own government and budget. If one of them refuses to stop polluting it, the others cannot force it to, and the river remains dirty.",
        review: ["6.10", "government", "Too many governments"],
      },
    ],
    alternate:
      "In (f), you could write about steep or flood-prone land, or about the high price of water that is sold from trucks.",
    errors: [
      "Confusing redlining with blockbusting in (b).",
      "Giving only an opinion of gentrification in (c) or (d), with no effect on people or places.",
      "Defining inclusionary zoning in (e) without explaining how it would help residents.",
      "Writing in (g) that there are “too many rules” without naming a problem that crosses borders.",
    ],
  }),
];
