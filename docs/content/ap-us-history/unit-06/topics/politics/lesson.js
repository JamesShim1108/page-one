// Original Page One lesson for CED Topic 6.13.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.13", {
  summary:
    "Four in five voters turned out, elections were decided by a hair, and the two parties agreed on more than they admitted. Then farmers started a third one.",
  minutes: 11,
  goals: [
    "Compare the Republican and Democratic parties of the Gilded Age.",
    "Explain how political machines won support, and why reformers attacked them.",
    "Explain what the Populists wanted, and why the election of 1896 mattered.",
  ],
  bigIdea:
    "The major parties fought hard over tariffs, money, and memories of the war. The deeper question of who controlled the economy was raised by outsiders.",
  context:
    "This is the most missed topic in the unit. Two things cause trouble: the money question, and the idea that Populism failed. Take both slowly.",
  sections: [
    section(
      "two-parties",
      "Two parties and the spoils",
      ["PCE", "NAT"],
      [
        table(
          "The major parties",
          ["Question", "Republicans", "Democrats"],
          [
            ["Strongest in", "The North and the Midwest", "The South and big cities"],
            [
              "Voters",
              "Protestants, Black men who could vote, veterans",
              "White Southerners, many Catholics and immigrants",
            ],
            ["Tariff", "High, to protect industry", "Lower, to help buyers and farmers"],
            [
              "Campaign theme",
              "“Waving the bloody shirt” of the Civil War",
              "Local control and white supremacy in the South",
            ],
          ],
        ),
        "Both parties rewarded their workers with government jobs. This was patronage, or the spoils system. In 1881, a man who had been refused a job shot President James Garfield. In 1883, Congress passed the Pendleton Act, which filled some federal jobs by examination.",
        [
          "An effect that no one planned",
          "Once officeholders no longer had to give part of their pay to the party, the parties turned to corporations for money.",
        ],
      ],
      "The parties differed on tariffs and region, and both ran on patronage.",
    ),
    section(
      "machines",
      "Machines and bosses",
      ["PCE", "SOC"],
      [
        "In big cities, a political machine traded services for votes. A district boss could find a job for a newcomer, pay for a funeral, or bring coal in winter. City government offered little of this. In return, the machine controlled contracts and took a share. In New York, William “Boss” Tweed of Tammany Hall stole tens of millions of dollars before he was jailed in the 1870s.",
        sort(
          "Help or harm?",
          "Sort these actions of a machine.",
          ["Why people supported it", "Why reformers attacked it"],
          [
            [
              "It finds a room for a family after a fire.",
              0,
              "Help came at once and with no questions.",
            ],
            [
              "It charges the city triple for a new courthouse.",
              1,
              "Taxpayers paid for the graft.",
            ],
            [
              "It gives jobs on the police force to Irish immigrants.",
              0,
              "Patronage opened doors to a group that others shut out.",
            ],
            [
              "Its members buy land where they know that a park will be built.",
              1,
              "George Washington Plunkitt called this “honest graft.”",
            ],
          ],
        ),
      ],
      "Machines helped the poor and robbed the city, often on the same day.",
    ),
    section(
      "populists",
      "The Populists and 1896",
      ["PCE", "WXT"],
      [
        "In 1892, farmers from the Alliances formed the People’s Party, or Populists. Their platform, written in Omaha, said that the nation had bred “two great classes—tramps and millionaires.”",
        table(
          "The Omaha Platform",
          ["Demand", "Reason", "Later"],
          [
            ["Government ownership of railroads", "To end unfair rates", "Not adopted"],
            [
              "Free coinage of silver",
              "To put more money in use and raise prices",
              "Not adopted",
            ],
            [
              "Graduated income tax",
              "The rich should pay a larger share",
              "Sixteenth Amendment, 1913",
            ],
            [
              "Direct election of senators",
              "To weaken corporate influence",
              "Seventeenth Amendment, 1913",
            ],
          ],
        ),
        "Why silver? A gold standard kept the supply of money small, and prices fell. A farmer with a fixed debt wanted prices to rise. More money in use, or inflation, would make the debt easier to pay. Bankers and many workers wanted the opposite: money that kept its value.",
        "In 1896, the Democrats took up silver and nominated William Jennings Bryan, who said that the people must not be crucified “upon a cross of gold.” The Populists backed him too. The Republican, William McKinley, ran on gold and a high tariff, and he raised far more money from business. He won the industrial Northeast and Midwest, and with them the election.",
        [
          "Did Populism fail?",
          "The party faded after 1896. Many of its ideas became law within twenty years. Say both. Its attempts to unite Black and white farmers in the South also met violence, and Southern states took the vote from most Black men soon after.",
        ],
      ],
      "Populists wanted government to act for farmers. They lost in 1896, and several of their ideas won later.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Why did city workers vote for McKinley?",
      body: "Bryan won the South and most of the West. He lost in nearly every industrial state.",
      transferQuestion:
        "Why might a factory worker have voted against the candidate who attacked big business?",
      feedback:
        "Free silver would have raised prices, including the price of food, while wages lagged behind. The tariff was said to protect factory jobs. Some employers also warned that they would close if Bryan won. Farmers and workers had different interests, even though both disliked corporate power.",
      links: [
        {
          topicId: "apush-6-2",
          sectionId: "machines-and-prices",
          label: "Review machines and prices",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "omaha-1892", "plunkitt-1905"],
});
