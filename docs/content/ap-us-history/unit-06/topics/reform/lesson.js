// Original Page One lesson for CED Topic 6.11.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.11", {
  summary:
    "A minister, a novelist, a printer in San Francisco, and a million women with a pledge card each had a plan to fix the Gilded Age.",
  minutes: 8,
  goals: [
    "Compare the main critics of industrial capitalism and their plans.",
    "Explain how women used voluntary groups to seek reform and greater equality.",
    "Use a source’s purpose and audience to explain its argument.",
  ],
  bigIdea:
    "Critics agreed that something was wrong with an economy that made so much wealth and left so many people poor. They disagreed about what to put in its place.",
  context:
    "When you name a reformer, name the idea too. “Edward Bellamy” alone earns nothing. “Bellamy imagined a nation that owned all industry and shared its products equally” is evidence.",
  sections: [
    section(
      "critics",
      "Four plans",
      ["SOC", "WXT", "ARC"],
      [
        table(
          "Critics of industrial capitalism",
          ["Critic", "Problem", "Plan"],
          [
            [
              "Henry George, Progress and Poverty (1879)",
              "Landowners grow rich as cities grow, without working",
              "One tax, on the value of land",
            ],
            [
              "Edward Bellamy, Looking Backward (1888)",
              "Competition wastes work and divides people",
              "The nation owns all industry and shares its products",
            ],
            [
              "Social Gospel ministers, such as Washington Gladden",
              "Employers treat labor as a thing to buy",
              "Apply Christian teaching to wages, housing, and factories",
            ],
            [
              "Socialists, such as Eugene Debs",
              "Owners take what workers make",
              "Workers own industry and win power through elections",
            ],
          ],
        ),
        sort(
          "Whose idea is it?",
          "Match each sentence with a critic.",
          ["George", "Bellamy", "Social Gospel"],
          [
            [
              "A man wakes up in the year 2000 and finds no poverty.",
              1,
              "This is the plot of Looking Backward.",
            ],
            [
              "Tax the land, and drop all other taxes.",
              0,
              "It was called the single tax.",
            ],
            [
              "A church that ignores the slums has failed.",
              2,
              "Salvation was for society as well as for the soul.",
            ],
            [
              "Why does poverty grow along with progress?",
              0,
              "He called this “the great enigma of our times.”",
            ],
            [
              "Every citizen receives an equal share of what the nation makes.",
              1,
              "In his future, there are no wages.",
            ],
          ],
        ),
      ],
      "Tax land, own industry together, apply the gospel, or vote in socialism.",
    ),
    section(
      "women-reformers",
      "Women organize",
      ["SOC", "PCE"],
      [
        "Without the vote in most states, women built power through organizations. The Woman’s Christian Temperance Union became the largest. Under Frances Willard, it moved from a pledge against alcohol to a wide program that included prison reform, labor laws, and the vote. Its motto was “Do everything.”",
        table(
          "Paths to reform",
          ["Group or person", "Aim"],
          [
            [
              "National American Woman Suffrage Association (1890)",
              "Win the vote, state by state and by amendment",
            ],
            ["Florence Kelley", "End child labor and limit hours in Illinois factories"],
            [
              "National Association of Colored Women (1896), led by Mary Church Terrell",
              "Schools, child care, and an end to lynching",
            ],
            ["Settlement house workers", "Better housing, schools, and health"],
          ],
        ),
        [
          "Look at who is missing",
          "White suffrage groups often turned Black women away or asked them to stay in the background in order to please Southern members. This is one reason that Black women formed their own clubs.",
        ],
      ],
      "Clubs, temperance, and settlement work gave women a public voice before they had the vote.",
    ),
    section(
      "reading-reform",
      "Read a reformer",
      ["ARC", "SOC"],
      [
        "In the first chapter of Looking Backward, Bellamy compares society to a huge coach. Most people pull it with a rope, along a hard road. A few ride on top, enjoy the view, and worry only about losing their seats.",
        table(
          "Take the comparison apart",
          ["In the story", "In the Gilded Age"],
          [
            ["People at the rope", "Workers"],
            ["Riders on top", "Those who live on wealth"],
            ["The driver, named Hunger", "The need to earn a living"],
            ["A sudden jolt", "A panic or a depression"],
            ["A seat left to a child", "Inherited wealth"],
          ],
        ),
        "Notice the choice of form. A novel could reach people who would never read a book on economics. It sold hundreds of thousands of copies, and readers formed clubs to carry out its ideas.",
      ],
      "Ask who the source was for, and why it took the form that it did.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "One problem, two answers",
      body: "Andrew Carnegie and Washington Gladden both thought that the gap between rich and poor was dangerous. Carnegie wanted the rich to give their money away. Gladden wanted employers to share profits with their workers.",
      transferQuestion: "What is the deepest difference between the two plans?",
      feedback:
        "Carnegie’s plan leaves the system alone and trusts the rich to correct it afterward. Gladden’s plan changes how the money is divided in the first place. Naming the shared concern and then the difference makes a strong comparison.",
      links: [
        {
          topicId: "apush-6-6",
          sectionId: "defending-and-expanding",
          label: "Review Carnegie’s argument",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "bellamy-1888", "george-1879"],
});
