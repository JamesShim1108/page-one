// Original Page One lesson for CED Topic 6.10.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.10", {
  summary:
    "Big companies needed clerks and managers, and the clerks needed something to do on Saturday. The rise of the office, the college, and the amusement park.",
  minutes: 7,
  goals: [
    "Explain why a distinctive middle class grew in this period.",
    "Explain how women’s work and education changed.",
    "Explain the growth of leisure and of the Gospel of Wealth.",
  ],
  bigIdea:
    "Large corporations created a new kind of worker who earned a salary, wore a clean collar, and had free time and money to spend.",
  context:
    "This topic is short, but it is useful evidence. It lets you show that industry changed daily life for people who never entered a factory.",
  sections: [
    section(
      "white-collar",
      "The white-collar worker",
      ["SOC", "WXT"],
      [
        "A railroad with 30,000 workers needed people to keep records, plan routes, and manage other people. These employees worked in offices and earned salaries. Teachers, engineers, and sales staff joined them. They could often afford a home on a streetcar line at the edge of the city.",
        table(
          "Women’s work in transition",
          ["Before 1870", "By 1900"],
          [
            [
              "Most office clerks were men",
              "Women were a large share of clerks and most of the typists",
            ],
            [
              "Few women had been to college",
              "Women’s colleges and state universities taught thousands",
            ],
            [
              "Most women who earned wages were servants",
              "Service was still the largest group, but shops and offices were growing",
            ],
          ],
        ),
        [
          "Two limits",
          "Office jobs went mainly to white women born in the United States. And women were paid less than men and were usually expected to leave when they married.",
        ],
      ],
      "Corporations needed managers and clerks, and women filled many of the new office jobs.",
    ),
    section(
      "education",
      "New schools, new chances",
      ["SOC"],
      [
        "High schools spread through the cities. The Morrill Act of 1862 had given land to states for colleges that taught farming and engineering, and a second act in 1890 brought money to Black colleges as well. Vassar, Smith, and Bryn Mawr offered women a full college education. Fisk, Howard, and Spelman trained Black teachers, ministers, and doctors.",
        sort(
          "Who paid for it?",
          "Many colleges depended on large gifts or on public land.",
          ["Public land or money", "Private gifts"],
          [
            [
              "Land-grant colleges such as Iowa State",
              0,
              "The Morrill Act gave the land.",
            ],
            ["The University of Chicago", 1, "Rockefeller gave millions."],
            ["Stanford University", 1, "A railroad fortune paid for it."],
            ["Public high schools in the cities", 0, "Local taxes paid for them."],
          ],
        ),
        "Wealthy donors pointed to the Gospel of Wealth: the rich had a moral duty to improve society. Carnegie paid for more than 2,500 libraries.",
      ],
      "Public land grants and private fortunes both built schools.",
    ),
    section(
      "leisure",
      "Free time as a business",
      ["ARC", "SOC"],
      [
        table(
          "What people did for fun",
          ["Pastime", "Who went", "Why it was new"],
          [
            [
              "Coney Island",
              "Working and middle-class people, men and women together",
              "Cheap rides at the end of a rail line",
            ],
            ["Vaudeville", "City families", "Clean variety shows at low prices"],
            [
              "Baseball",
              "Large paying crowds",
              "Professional leagues with a fixed season",
            ],
            ["Bicycles", "Mostly the middle class", "Let women travel by themselves"],
          ],
        ),
        "Consumer culture grew with it. Department stores such as Marshall Field’s in Chicago made shopping into an outing, and advertising told people what they lacked.",
        "The new leisure was not open to everyone. After 1887, team owners shut Black players out of the major baseball leagues, and many parks and theaters were segregated. Steelworkers on twelve-hour shifts had little free time at all.",
      ],
      "Shorter hours and steady pay for some made leisure into an industry.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Topic 6.11",
      title: "From the office to the platform",
      body: "Many leaders of later reform movements were middle-class women with college degrees and some free time.",
      transferQuestion:
        "How did the growth of the middle class help reform movements to grow?",
      feedback:
        "It produced people with education, money, and time. Women who were kept out of most professions put their skills into clubs, settlement houses, temperance, and suffrage work.",
      links: [
        {
          topicId: "apush-6-11",
          sectionId: "women-reformers",
          label: "Go to women reformers",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6"],
});
