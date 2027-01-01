// Original practice questions for Topic 6.11.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("6.11", [
  mc(
    "q01",
    "critics",
    "1.B",
    "Followers of the Social Gospel believed that",
    0,
    "Christians had a duty to improve conditions in society",
    [
      [
        "Christians should avoid the large cities and their problems",
        "They worked in cities.",
      ],
      [
        "poverty was a sign that God had rejected a person",
        "They thought that society caused much poverty.",
      ],
      [
        "churches should not discuss wages or housing",
        "They thought that churches must do so.",
      ],
    ],
    "Ministers such as Washington Gladden applied religious teaching to labor and housing.",
    "The “poverty” choice is plausible because some people of the time did blame the poor, but this movement rejected that view.",
  ),
  mc(
    "q02",
    "critics",
    "1.A",
    "In Looking Backward, Edward Bellamy imagined a future in which",
    2,
    "the nation owned industry and shared goods equally",
    [
      [
        "a single tax on the value of land paid for the government",
        "This was Henry George’s plan.",
      ],
      [
        "private companies competed without any rules",
        "He blamed competition for poverty.",
      ],
      ["Americans had gone back to small farms", "His future was industrial."],
    ],
    "The novel describes Boston in the year 2000, with no poverty and no private companies.",
    "The “single tax” choice is plausible because it was another popular plan for reform, but it came from a different writer.",
  ),
  mc(
    "q03",
    "critics",
    "5.A",
    "Henry George and Edward Bellamy were similar in that both",
    3,
    "asked why poverty lasted in a time of great wealth",
    [
      [
        "argued that inequality was natural and good for society",
        "Social Darwinists made this argument.",
      ],
      ["led national unions of railroad workers", "Both were writers."],
      ["wanted to end all use of machines", "Neither one opposed machines."],
    ],
    "They offered different plans in answer to the same problem.",
    "The “unions” choice is plausible because both had support from workers, but neither led a union.",
    { r: "comparison" },
  ),
  mc(
    "q04",
    "women-reformers",
    "1.B",
    "How did the Woman’s Christian Temperance Union change under Frances Willard?",
    1,
    "It widened its goals to include suffrage and labor reform",
    [
      ["It gave up its campaign against alcohol", "It kept the campaign."],
      [
        "It limited its work to a single state",
        "It was national and then international.",
      ],
      ["It joined with the owners of breweries", "It opposed them."],
    ],
    "Willard’s motto, “Do everything,” linked the home with many public issues.",
    "The “gave up” choice is plausible because the group did add other causes, but alcohol remained central.",
    { kc: ["KC-6.3.II.B.ii"] },
  ),
  mc(
    "q05",
    "women-reformers",
    "5.B",
    "Which of the following helps to explain why Black women formed the National Association of Colored Women in 1896?",
    0,
    "They faced both racism and sexism, and white groups often excluded them",
    [
      ["They opposed the right of women to vote", "Many of them supported it."],
      ["They had been appointed by Congress to do so", "The group was voluntary."],
      [
        "They wished to end schools for Black children",
        "They worked to improve schools.",
      ],
    ],
    "Mary Church Terrell and others built an organization that spoke for their own concerns.",
    "The “vote” choice is plausible because suffrage was one of the issues of the time, but these women were often in favor of it.",
    { r: "causation", kc: ["KC-6.3.II.B.ii"] },
  ),
  mc(
    "q06",
    "reading-reform",
    "2.B",
    "Bellamy most likely presented his ideas in a novel, and not in a study of economics, in order to",
    2,
    "reach a wide audience of ordinary readers",
    [
      ["hide his ideas from the public", "He wanted them to spread."],
      [
        "please the owners of large companies",
        "He criticized the system that made them rich.",
      ],
      ["report events that had already taken place", "The novel is set in the future."],
    ],
    "A story about a man who sleeps for more than a century was easy to read and to share.",
    "The “report” choice is plausible because the title is Looking Backward, but the narrator looks back from the year 2000.",
  ),
  mc(
    "q07",
    "critics",
    "4.A",
    "The popularity of plans to replace or reform capitalism in the 1880s and 1890s is best understood in the context of",
    1,
    "strikes, depressions, and visible inequality",
    [
      [
        "a long period without any economic trouble",
        "There were panics in 1873 and 1893.",
      ],
      ["the end of industrial growth in the United States", "Industry kept growing."],
      ["a ban on books that criticized business", "Such books sold widely."],
    ],
    "Hard times made many people doubt that the system was fair.",
    "The “end of growth” choice is plausible because growth did stop during depressions, but it returned each time.",
  ),
  mc(
    "q08",
    "women-reformers",
    "3.B",
    "Which evidence best supports the claim that women influenced politics before they could vote in national elections?",
    3,
    "Florence Kelley helped to win a law that limited child labor in Illinois",
    [
      ["Vassar College opened its doors to women in 1865", "This concerns education."],
      ["Many women worked as typists in city offices", "This concerns work."],
      [
        "Women made up a large part of the paying audience at vaudeville shows in the cities",
        "This concerns leisure.",
      ],
    ],
    "It shows a change in law that a woman had helped to bring about, in 1893.",
    "The “Vassar” choice is plausible because college gave some women the skills for public work, but it is not itself political influence.",
    { kc: ["KC-6.3.II.B.ii"] },
  ),
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "reading-reform",
    sub: "2.B",
    lo: "I",
    kc: ["KC-6.3.I.C"],
    q: "In Looking Backward, Bellamy compares society to a coach that most people pull while a few ride on top. What is the purpose of this comparison?",
    right: "To show that the comfort of a few depends on the labor of many",
    at: 3,
    wrong: [
      [
        "To show that anyone who pulls hard enough can earn a seat",
        "This is the message of success stories of the time. Bellamy criticizes the system.",
      ],
      [
        "To show that better roads would help farmers",
        "The road is part of the comparison, not the subject.",
      ],
      [
        "To show that the wealthy did not notice any danger",
        "The riders do worry, but only about losing their seats.",
      ],
    ],
    why: "The workers pull, and those who live on wealth ride. The picture makes the inequality seem unfair.",
    d: "The choice about earning a seat fits the popular stories of self-made men, and Bellamy wrote against that idea.",
    near: 0,
  },
]);
