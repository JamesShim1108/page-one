// Original Page One lesson for CED Topic 7.4.
import { image, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.4", {
  summary:
    "Spoiled meat, city bosses, and child workers: the Progressives thought that facts, experts, and laws could fix almost anything. They did not agree on much else.",
  minutes: 11,
  goals: [
    "Describe what muckrakers and reformers wanted.",
    "Explain where Progressives disagreed.",
    "Name the main national laws and amendments.",
    "Compare conservation with preservation.",
  ],
  bigIdea:
    "Progressives shared a belief that government should act to fix the problems of industrial society. They were divided over race, immigration, and whether to trust voters or experts.",
  context:
    "Progressives were not a single party. If a question asks for a limit of the movement, segregation is usually the best place to start.",
  sections: [
    section(
      "muckrakers",
      "The people who dug up the facts",
      ["PCE", "SOC"],
      [
        table(
          "Three muckrakers",
          ["Writer", "Subject", "Result"],
          [
            [
              "Ida Tarbell",
              "How Standard Oil crushed its rivals",
              "Helped the case that broke up the trust in 1911",
            ],
            [
              "Lincoln Steffens",
              "Corruption in city governments",
              "Support for reform mayors and new city charters",
            ],
            [
              "Upton Sinclair",
              "Workers and filth in meatpacking",
              "Two federal laws on food in 1906",
            ],
          ],
        ),
        "Many reformers were women from the middle class. Settlement workers such as Jane Addams and Florence Kelley counted children in factories and collected facts on wages, and they took the numbers to lawmakers. Women could not vote in most states, so facts were their lever.",
        [
          "Sinclair missed",
          "He had wanted readers to care about the workers. They cared about the sausage. “I aimed at the public’s heart,” he said, “and by accident I hit it in the stomach.”",
        ],
      ],
      "Writers and reformers used facts to build pressure for laws.",
    ),
    section(
      "divided",
      "What they disagreed on",
      ["PCE", "SOC"],
      [
        sort(
          "Trust the voters or trust the experts?",
          "Progressives had two different cures for bad government. Sort the reforms.",
          ["More power to voters", "More power to experts"],
          [
            ["Voters can propose a law themselves.", 0, "This is the initiative."],
            [
              "A trained manager runs the city.",
              1,
              "The manager was hired and not elected.",
            ],
            [
              "Voters choose a party’s candidates in a primary.",
              0,
              "Party bosses had done this before.",
            ],
            [
              "A commission of specialists sets railroad rates.",
              1,
              "Congress gave more power to such bodies.",
            ],
            [
              "Voters can remove an official before the term ends.",
              0,
              "This is the recall.",
            ],
          ],
        ),
        "They were also divided on race. Some Southern Progressives defended Jim Crow as a reform. President Wilson’s cabinet segregated federal offices. Ida B. Wells and W. E. B. Du Bois had to build their own organizations, and Du Bois helped to found the NAACP in 1909.",
      ],
      "The movement argued over democracy, race, and immigration.",
    ),
    section(
      "national-laws",
      "New laws, new amendments",
      ["PCE", "WXT"],
      [
        table(
          "Four amendments in seven years",
          ["Amendment", "What it did", "Year"],
          [
            ["Sixteenth", "Allowed a federal income tax", "1913"],
            ["Seventeenth", "Let voters choose senators", "1913"],
            ["Eighteenth", "Banned the making and sale of alcohol", "1919"],
            ["Nineteenth", "Gave women the vote", "1920"],
          ],
        ),
        "Congress also created the Federal Reserve in 1913 to steady the banks, and in 1914 it passed the Clayton Act and set up the Federal Trade Commission to police unfair business. Theodore Roosevelt had already used the Sherman Act of 1890 against a railroad trust.",
      ],
      "Progressives changed the Constitution four times.",
    ),
    section(
      "nature",
      "Use it wisely, or leave it alone?",
      ["GEO", "PCE"],
      [
        image(
          "muir-roosevelt",
          "Two men in hats and rough clothes stand on a rocky ledge high above Yosemite Valley. The one on the left is Theodore Roosevelt. The one on the right, with a long beard, is John Muir. A waterfall and cliffs are behind them.",
          "Theodore Roosevelt and John Muir at Glacier Point, Yosemite, in 1903.",
          [
            "What might each man have wanted from this meeting?",
            "Muir wanted the president to protect Yosemite and wild land like it. Roosevelt loved the outdoors, and he also knew that a picture with Muir would show the public that he took the matter seriously.",
          ],
        ),
        "Conservationists such as Gifford Pinchot, the head of the Forest Service, wanted forests and rivers to be used carefully so that they would last. Preservationists such as John Muir wanted wild places to be left as they were. The two sides agreed on national parks. They fought over a plan to dam the Hetch Hetchy Valley, inside Yosemite National Park, to supply water to San Francisco. Congress approved the dam in 1913.",
      ],
      "Both groups wanted the government to act, for different reasons.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Were they really new?",
      body: "Reformers of the 1830s and 1840s had fought alcohol, bad prisons, and poor schools. They relied mainly on persuasion and religion.",
      transferQuestion: "What was new about the methods of the Progressives?",
      feedback:
        "They kept some goals, such as temperance, and changed the tools. They used surveys, experts, and national law. Industry had made problems too large for one town or one church to solve, so reformers turned to government.",
      links: [
        {
          topicId: "apush-4-11",
          sectionId: "voluntary-organizations-and-reform",
          label: "Review the Age of Reform",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "sinclair-1906"],
});
