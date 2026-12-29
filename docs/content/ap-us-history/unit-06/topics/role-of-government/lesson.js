// Original Page One lesson for CED Topic 6.12.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.12", {
  summary:
    "The government gave land to railroads and refused seeds to hungry farmers. What did “laissez-faire” really mean?",
  minutes: 9,
  goals: [
    "Explain the argument for laissez-faire, and what the government did in practice.",
    "Explain the purpose and limits of the first federal laws to regulate business.",
    "Explain how policymakers looked for influence and markets overseas.",
  ],
  bigIdea:
    "Many leaders said that the government should stay out of the economy. In practice, it helped business a great deal and other people very little, and that gap drove the politics of the period.",
  context:
    "This is one of the most missed topics in the unit. Students often write that the government did nothing. It would be better to say whom it helped.",
  sections: [
    section(
      "laissez-faire",
      "Hands off, for whom?",
      ["PCE", "WXT"],
      [
        "Laissez-faire is a French phrase for “let it be.” Its supporters argued that competition brings growth, and that help in hard times makes a depression longer. When a drought ruined farms in Texas, Congress voted $10,000 for seeds. In 1887, President Grover Cleveland vetoed the bill. “Though the people support the Government,” he wrote, “the Government should not support the people.”",
        sort(
          "Hands off, or a helping hand?",
          "Decide what each action did.",
          ["Government helped business", "Government stayed out"],
          [
            [
              "Congress puts a high tax on foreign steel.",
              0,
              "A tariff protects American companies from rivals.",
            ],
            [
              "Congress gives railroads more than 100 million acres.",
              0,
              "This was one of the largest subsidies in the nation’s history.",
            ],
            [
              "The president vetoes seeds for farmers in a drought.",
              1,
              "Cleveland thought that aid was not the government’s job.",
            ],
            [
              "Troops are sent to end a railroad strike.",
              0,
              "Force was used on the side of the employer.",
            ],
            [
              "No federal aid is given to the jobless after the panic of 1893.",
              1,
              "Marchers led by Jacob Coxey asked for jobs and were turned away.",
            ],
          ],
        ),
      ],
      "Leaders praised laissez-faire, but tariffs, land, and troops helped business.",
    ),
    section(
      "first-regulations",
      "The first regulations",
      ["PCE", "WXT"],
      [
        table(
          "Two laws, and how well they worked",
          ["Law", "What it said", "Why it was weak"],
          [
            [
              "Interstate Commerce Act (1887)",
              "Railroad rates must be “reasonable and just,” and a commission will watch over them",
              "The commission had to go to court, and it usually lost",
            ],
            [
              "Sherman Antitrust Act (1890)",
              "Combinations “in restraint of trade” are illegal",
              "The words were vague, and in E. C. Knight (1895) the Court read them narrowly",
            ],
          ],
        ),
        order(
          "How the first commission came about",
          "Put the steps in order.",
          [
            "Farmers complain of unfair railroad rates.",
            "States pass Granger laws to limit rates.",
            "The Supreme Court rules that states cannot regulate trade between states.",
            "Congress creates the Interstate Commerce Commission.",
          ],
          "The Court closed one door in the Wabash case of 1886, and reformers went to Washington.",
        ),
        [
          "Weak, but important",
          "The two laws did little at first. They did set a principle: the national government may regulate private business. Reformers after 1900 built on it.",
        ],
      ],
      "Two weak laws set a strong precedent.",
    ),
    section(
      "overseas",
      "Looking overseas",
      ["WOR", "WXT"],
      [
        table(
          "Steps toward the Pacific and Latin America",
          ["Year", "Event"],
          [
            ["1867", "The United States buys Alaska from Russia for $7.2 million"],
            ["1889", "A conference in Washington seeks closer trade with Latin America"],
            [
              "1893",
              "American planters, with help from Marines, overthrow Queen Liliuokalani of Hawaii",
            ],
            ["1898", "Congress annexes Hawaii during the war with Spain"],
          ],
        ),
        "Policymakers wanted markets for American goods, coal stations for ships, and influence. This was government action on a large scale, and few of the supporters of laissez-faire objected.",
        "The debate over empire is the first subject of Period 7. For now, note the cause: an economy that made more than it could sell.",
      ],
      "Foreign policy followed the search for markets.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Continuity in an old argument",
      body: "In the 1790s, Alexander Hamilton wanted the government to help manufacturers, and Thomas Jefferson objected. In the 1830s, Andrew Jackson fought the national bank.",
      transferQuestion:
        "In what way were the debates of the Gilded Age a continuity? What had changed?",
      feedback:
        "The question of whether the government should favor business was an old one. What had changed was the size of business. Corporations now crossed state lines and were richer than many states, so people who had once feared a strong national government began to ask for its help.",
      links: [
        {
          topicId: "apush-6-13",
          sectionId: "populists",
          label: "Go to the Populists",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "cleveland-1887"],
});
