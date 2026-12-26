// Original Page One lesson for CED Topic 9.4.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("9.4", {
  summary:
    "In 1980, few homes had a computer. By 2020, most people carried one in a pocket. The new economy made some people very rich and left others where they were.",
  minutes: 8,
  goals: [
    "Explain how digital technology changed work and daily life.",
    "Explain why factory jobs and unions declined.",
    "Explain the growth of inequality.",
  ],
  bigIdea:
    "Computers and global trade raised productivity and cut prices. The gains went mostly to people at the top, while pay for many workers hardly grew.",
  context:
    "Pair each gain with a cost. Cheap goods and lost factory jobs are two sides of the same change.",
  sections: [
    section(
      "digital",
      "The digital turn",
      ["WXT", "SOC"],
      [
        order(
          "From lab to pocket",
          "Put the steps in order.",
          [
            "The government pays for a network that links a few research computers.",
            "Personal computers reach offices and homes.",
            "The World Wide Web opens to the public.",
            "Companies such as Google and Amazon are founded.",
            "The iPhone goes on sale.",
          ],
          "The steps run from 1969 to 2007. The first one was a Cold War project.",
        ),
        "The internet made it cheap to share information and to run a business in many countries at once. By 2020, about nine in ten adults were online. People could learn, shop, organize, and find friends from home. They also met new problems: the loss of privacy, false stories that spread fast, and a few companies with great power.",
      ],
      "Networks changed how people worked, bought, and talked.",
    ),
    section(
      "work",
      "Work without factories",
      ["WXT"],
      [
        table(
          "Then and now",
          ["Measure", "About 1980", "About 2020"],
          [
            ["Jobs in manufacturing", "19 million", "12 million"],
            ["Workers in a union", "About one in five", "About one in ten"],
          ],
        ),
        "Two causes worked together. Robots and computers let factories make more with fewer people. And companies moved production to places with lower wages. Towns that had depended on one steel mill or car plant lost their center. New jobs in health care, restaurants, and stores often paid less and had no union.",
      ],
      "Machines and competition cut factory jobs, and unions shrank.",
    ),
    section(
      "trade",
      "Free trade",
      ["WXT", "WOR"],
      [
        "Leaders of both parties supported freer trade in the 1990s. NAFTA, which joined the United States, Canada, and Mexico, took effect in 1994. China joined the World Trade Organization in 2001. Prices for clothes, toys, and televisions fell. So did jobs in the places that had made them.",
        sort(
          "Who gained, and who lost?",
          "Decide whether each group mostly gained or lost from freer trade.",
          ["Mostly gained", "Mostly lost"],
          [
            ["Families who buy low-priced clothes.", 0, "Imports kept prices down."],
            ["Furniture workers in North Carolina.", 1, "Many plants closed after 2000."],
            ["Farmers who sell corn to Mexico.", 0, "Exports of grain rose."],
            [
              "A town whose only factory moves abroad.",
              1,
              "Stores and schools suffered as well.",
            ],
          ],
        ),
      ],
      "Freer trade spread its gains widely and its losses unevenly.",
    ),
    section(
      "gap",
      "The gap",
      ["WXT", "SOC"],
      [
        "From 1945 to 1973, incomes at the top, middle, and bottom grew at about the same speed. After that, they moved apart. For a typical worker, pay adjusted for prices rose very little for decades. The share of all income that went to the top 1 percent about doubled.",
        [
          "Adjusted for prices",
          "If pay goes up by 3 percent and prices go up by 3 percent, a worker is no better off. When you see a graph of wages, look for the words “adjusted for inflation” or “real.”",
        ],
      ],
      "Growth went on, and it was shared less evenly.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Two Gilded Ages?",
      body: "Some writers call the years since 1980 a second Gilded Age. In the first, Carnegie and Rockefeller built fortunes while many workers lived in tenements.",
      transferQuestion:
        "What is one good reason for the comparison, and one reason to be careful with it?",
      feedback:
        "In both periods, new technology created huge companies, and wealth gathered at the top. The difference is that modern Americans have Social Security, a minimum wage, and rules on food and safety that did not exist in 1890. The comparison is useful if you say where it stops.",
      links: [
        {
          topicId: "apush-6-6",
          sectionId: "integration",
          label: "Review the rise of industrial capitalism",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-9"],
});
