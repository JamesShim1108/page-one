// Original Page One lesson for CED Topic 6.6.
import { image, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.6", {
  summary:
    "Carnegie owned the mines, the ships, and the mills. Rockefeller owned the competition. How a few companies came to control whole industries.",
  minutes: 10,
  goals: [
    "Explain vertical and horizontal integration, trusts, and holding companies.",
    "Explain how management, marketing, and finance helped businesses to grow.",
    "Explain why businesses looked for markets and resources in other parts of the world.",
  ],
  bigIdea:
    "Businesses grew by controlling costs and competitors. The result was more goods at lower prices, and also great wealth and power in very few hands.",
  context:
    "Know the two kinds of integration cold. Then go further: the exam often asks for an effect of consolidation, or for how someone at the time justified it or attacked it.",
  sections: [
    section(
      "integration",
      "Two ways to grow",
      ["WXT"],
      [
        table(
          "Vertical and horizontal integration",
          ["Question", "Vertical", "Horizontal"],
          [
            [
              "What does the company buy?",
              "Each step of making one product",
              "Its rivals, who make the same product",
            ],
            ["Best example", "Andrew Carnegie, steel", "John D. Rockefeller, oil"],
            ["Goal", "Lower costs", "Less competition"],
            ["Picture it as", "A ladder", "A row of shops with one owner"],
          ],
        ),
        sort(
          "Vertical or horizontal?",
          "Decide which way the company is growing.",
          ["Vertical", "Horizontal"],
          [
            ["A steel company buys iron mines.", 0, "It now controls its raw material."],
            ["An oil refiner buys twenty other refiners.", 1, "It now has fewer rivals."],
            [
              "A meat packer buys refrigerated railroad cars and warehouses.",
              0,
              "It controls transport and sales.",
            ],
            [
              "A sugar refiner joins with seventeen others under one board.",
              1,
              "This was the sugar trust.",
            ],
          ],
        ),
        "Rockefeller also won secret rebates: railroads gave him back part of the freight charge, because he shipped so much. By about 1880, Standard Oil refined around 90 percent of the nation’s oil.",
      ],
      "Vertical means each step. Horizontal means each rival.",
    ),
    section(
      "trusts",
      "Trusts, managers, and mail order",
      ["WXT", "PCE"],
      [
        image(
          "bosses-of-the-senate",
          "A cartoon of the Senate. Giant men with money bags for bodies stand behind the small senators. The bags are labeled Steel Beam Trust, Copper Trust, Standard Oil Trust, Sugar Trust, and others. A door high in the gallery marked Peoples’ Entrance is closed, and a wide door on the right is marked Entrance for Monopolists.",
          "Joseph Keppler, “The Bosses of the Senate,” Puck, January 23, 1889.",
          [
            "Compare the sizes of the figures, and find the two doors. What is Keppler’s claim?",
            "The trusts are larger than the senators, and the public’s door is shut. He claims that big business, and not the people, controls the Senate.",
          ],
        ),
        "Owners of rival companies gave their stock to a small group of trustees, who ran all of the companies as one. This was a trust. When states and Congress attacked trusts, lawyers turned to holding companies, which own the stock of other companies. In the 1890s, bankers such as J. P. Morgan used them to reorganize railroads that had failed.",
        table(
          "Other tools of big business",
          ["Tool", "Example"],
          [
            [
              "Layers of managers",
              "Railroads, the first firms too large for one owner to watch",
            ],
            [
              "National marketing",
              "Brand names, department stores, and the Sears catalog",
            ],
            ["Selling stock", "Thousands of investors could own part of a company"],
            ["A large workforce", "Immigrants, migrants from farms, women, and children"],
          ],
        ),
      ],
      "New forms of ownership and management let companies grow to national size.",
    ),
    section(
      "defending-and-expanding",
      "Defending wealth, and looking abroad",
      ["SOC", "WOR"],
      [
        "In 1889, Carnegie wrote that competition “is best for the race, because it insures the survival of the fittest in every department.” He accepted great inequality as the price of progress. He also said that a rich man should give his fortune away while he lived. His critics answered that workers had helped to make the money and were not asked how it should be spent.",
        "By the 1890s, factories and farms made more than Americans could buy, or so many business leaders believed. They looked for customers in China and Latin America, for sugar in Hawaii and Cuba, and for minerals in Mexico. Topic 6.12 shows how the government came to share this view.",
        [
          "Robber baron or captain of industry?",
          "Both labels appear in textbooks. On the exam, use the evidence and not the label: prices of steel and oil fell, and so did the number of competitors and the bargaining power of workers.",
        ],
      ],
      "Some defended concentrated wealth as natural, and companies looked for markets overseas.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Topic 6.12",
      title: "Is bigness a crime?",
      body: "The Sherman Antitrust Act (1890) banned contracts and combinations “in restraint of trade.” In United States v. E. C. Knight Co. (1895), the Supreme Court ruled that it did not apply to a sugar company that controlled about 98 percent of refining, because making a product was not commerce.",
      transferQuestion: "What does this case show about federal power over business?",
      feedback:
        "A law on paper had little force when the courts read it narrowly. The act was used more often against unions than against manufacturers in its first ten years. This changed after 1900.",
      links: [
        {
          topicId: "apush-6-12",
          sectionId: "first-regulations",
          label: "Go to the first regulations",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "carnegie-1889"],
});
