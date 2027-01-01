import { bank as build, question, stimulus, table } from "../../../kit.js";

const school = stimulus(
  table(
    "Women in one country (made up for practice)",
    ["Highest level of school", "Average age at marriage", "Average number of children"],
    [
      ["None", "17", "5.8"],
      ["Primary", "19", "4.4"],
      ["Secondary", "23", "2.6"],
      ["College", "27", "1.7"],
    ],
  ),
);

export const bank = build("2.8", [
  question(
    "fertility",
    1,
    "easy",
    "How does more education for girls usually affect a country’s fertility rate?",
    [
      ["It raises it.", "In almost every region, the reverse is true."],
      [
        "It has no effect on it.",
        "The link is one of the strongest in population studies.",
      ],
      ["It lowers it.", null],
      [
        "It lowers it only in wealthy countries.",
        "The pattern holds in poor countries as well.",
      ],
    ],
    "D",
    "Women with more schooling tend to marry later and have fewer children.",
    "Consider what a girl does in the years that she spends in school.",
  ),
  question(
    "mortality",
    1,
    "easy",
    "Which change would most directly lower the number of women who die in childbirth?",
    [
      ["A trained midwife in each village", null],
      [
        "A payment to families with three children",
        "This would raise the number of births.",
      ],
      ["A law that lowers the age of marriage", "Early pregnancy raises the risk."],
      [
        "A new highway between two large cities",
        "This helps only a few of those at risk.",
      ],
    ],
    "D",
    "Skilled help at birth is one of the best protections for mothers and babies.",
    "Identify direct medical care.",
  ),
  question(
    "migration",
    1,
    "easy",
    "According to Ravenstein, how far do most migrants move?",
    [
      ["To another continent", "He found that long moves were less common."],
      ["To the capital of another country", "This is not what he found for most people."],
      ["To the coldest region nearby", "Climate was not part of his laws."],
      ["A short distance", null],
    ],
    "A",
    "Short moves are cheaper and easier, and people know more about nearby places.",
    "Remember distance decay.",
  ),
  question(
    "fertility",
    3,
    "medium",
    "Which of the following conclusions do the data best support?",
    [
      [
        "College causes women to dislike children.",
        "The table shows how many children women have rather than what they feel.",
      ],
      ["Women with more schooling marry later and have fewer children.", null],
      [
        "Women who marry at 23 always have exactly 2.6 children.",
        "These are averages for groups.",
      ],
      [
        "The country’s fertility rate is falling.",
        "The table compares groups at one time and shows no change.",
      ],
    ],
    "D",
    "Both patterns run through all four rows.",
    "Choose the claim that says no more than the table does.",
    school,
  ),
  question(
    "fertility",
    3,
    "medium",
    "Which reason best links the second column to the third?",
    [
      [
        "Women who marry young are paid to have children.",
        "The table does not address payments.",
      ],
      [
        "Women who marry late have usually had a larger number of children already.",
        "The third column shows that they have fewer.",
      ],
      ["Women who marry late have fewer years in which to have children.", null],
      [
        "Women who marry young live much longer than other women do.",
        "The table gives no data on how long they live.",
      ],
    ],
    "A",
    "A woman who marries at 17 has about ten more years for births than one who marries at 27.",
    "Count the years from marriage to about 45.",
    school,
  ),
  question(
    "fertility",
    1,
    "medium",
    "Why might a woman with a professional career have fewer children than a woman who works on a family farm?",
    [
      ["Time away from her job costs her income.", null],
      [
        "Women with jobs are not allowed to have children.",
        "This is not generally true.",
      ],
      [
        "Children are more useful to her at work.",
        "Children help on farms rather than in offices.",
      ],
      [
        "Her job makes it harder to learn about birth control.",
        "It is more likely to make this easier.",
      ],
    ],
    "B",
    "On a farm, she can work near her children, and they soon help. In a city job, each child costs time and money.",
    "Compare what a child costs and gives in each setting.",
  ),
  question(
    "migration",
    1,
    "hard",
    "Many women from the Philippines now work abroad as nurses. How does this compare with Ravenstein’s laws?",
    [
      [
        "It confirms his law that women move abroad more than men.",
        "He said that men moved abroad more.",
      ],
      [
        "It confirms his law that no one migrates for work.",
        "He thought that economic reasons were the most common.",
      ],
      [
        "It is unrelated to his laws, which were about animals.",
        "They were about people in Britain.",
      ],
      ["It goes against his law that men move abroad more than women.", null],
    ],
    "A",
    "Women’s roles have changed, and jobs such as nursing draw women across borders.",
    "First recall what he said. Then ask if the case fits.",
  ),
  question(
    "mortality",
    3,
    "hard",
    "In one region, there are 118 boys for every 100 girls at age five. What is the most likely explanation?",
    [
      [
        "Boys and girls are always born in this ratio.",
        "The usual ratio at birth is about 105.",
      ],
      ["Families value sons more, and girls get less care or are never born.", null],
      [
        "Girls in the region have moved abroad to find work.",
        "Children of five do not migrate for jobs on their own.",
      ],
      [
        "Women in the region live longer than men do.",
        "This affects the oldest ages rather than the youngest.",
      ],
    ],
    "A",
    "A ratio so far above 105 points to a social cause, such as a strong preference for sons.",
    "Compare the number with the natural ratio at birth.",
  ),
]);
