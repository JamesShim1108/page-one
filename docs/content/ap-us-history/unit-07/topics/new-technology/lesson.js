// Original Page One lesson for CED Topic 7.7.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.7", {
  summary:
    "In 1922, about sixty thousand homes had a radio. Seven years later, ten million did. What happens to a country when everyone starts to hear the same thing?",
  minutes: 8,
  goals: [
    "Explain how mass production changed prices and daily life.",
    "Explain how radio and film spread a national culture.",
    "Name groups who did not share in the prosperity.",
  ],
  bigIdea:
    "New ways of making and selling goods turned luxuries into everyday things. Cars and radios tied the country together, though the good times did not reach everyone.",
  context:
    "A common question gives a table or an advertisement. Say what it shows, and then ask who is missing from it.",
  sections: [
    section(
      "assembly-line",
      "The assembly line",
      ["WXT"],
      [
        "In 1913, Henry Ford’s engineers tried something new: they moved the car past the workers. The time needed to put together a chassis fell from more than twelve hours to about an hour and a half. The price of a Model T fell from $850 in 1908 to less than $300 in the 1920s.",
        table(
          "Cars and radios",
          ["Year", "Registered cars", "Homes with a radio"],
          [
            ["1922", "10,704,000", "60,000"],
            ["1925", "17,481,000", "2,750,000"],
            ["1927", "20,193,000", "6,750,000"],
            ["1929", "23,121,000", "10,250,000"],
          ],
        ),
        "One industry pulled up many others. Cars needed steel, glass, rubber, oil, and roads. They also needed gas stations, motels, and traffic lights. Families could live farther from work, and suburbs grew.",
        [
          "Buy now, pay later",
          "Companies let customers pay by the month. By the end of the decade, most cars were bought on credit. Advertising taught people what to want.",
        ],
      ],
      "Mass production and credit put cars and appliances within reach.",
    ),
    section(
      "mass-culture",
      "Everyone hears the same song",
      ["ARC", "WXT"],
      [
        sort(
          "National or regional?",
          "Mass media did two things at once. Decide which one each example shows best.",
          ["Spread one national culture", "Made regional cultures better known"],
          [
            [
              "Millions of people see the same Charlie Chaplin film.",
              0,
              "Film stars were known in every state.",
            ],
            [
              "A Nashville station sends country music to distant states.",
              1,
              "The Grand Ole Opry began in 1925.",
            ],
            [
              "The same soap is advertised from Maine to California.",
              0,
              "National brands took the place of local ones.",
            ],
            [
              "Record companies sell the blues of Mississippi to listeners in New York.",
              1,
              "Southern music found a new audience.",
            ],
            [
              "Fans everywhere follow Babe Ruth by radio.",
              0,
              "Sports heroes became national figures.",
            ],
          ],
        ),
        "By the end of the decade, about 80 million movie tickets were sold each week. In 1927, The Jazz Singer brought sound to feature films.",
      ],
      "Radio and film made a shared culture, and they carried local ones farther.",
    ),
    section(
      "limits",
      "Who was left out?",
      ["WXT", "SOC"],
      [
        "Farmers had borrowed to grow more food during the war. When Europe’s farms recovered, crop prices fell, and the debts stayed. Coal miners and textile workers also had a poor decade. Most Black Southerners were still sharecroppers.",
        [
          "Read an advertisement twice",
          "First ask what it says about the product. Then ask what it says about the buyers that the company imagined. The second answer is usually the better evidence about the period.",
        ],
        "Even in 1929, before the crash, a large share of families earned too little to save. Factories could make more than these families could buy. Remember this when you reach Topic 7.9.",
      ],
      "Farmers, miners, and many Southerners were left behind.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Compare two revolutions",
      body: "In the market revolution of the early 1800s, canals and the telegraph joined distant places. In the 1920s, cars and radio did so.",
      transferQuestion:
        "What is one likeness between the two changes, and one difference?",
      feedback:
        "Both moved people, goods, or news faster and tied regions into larger markets. The difference is who used the new tools. Canals and telegraph lines mainly served business. Cars and radios were bought by families, so they changed private life much more directly.",
      links: [
        {
          topicId: "apush-4-5",
          sectionId: "market-revolution",
          label: "Review the market revolution",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "historical-statistics"],
});
