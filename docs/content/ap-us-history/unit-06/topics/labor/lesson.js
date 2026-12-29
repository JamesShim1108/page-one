// Original Page One lesson for CED Topic 6.7.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.7", {
  summary:
    "Wages bought more than before, and work was dangerous, long, and unsure. Why workers organized, and why they usually lost.",
  minutes: 9,
  goals: [
    "Explain how standards of living rose while the gap between rich and poor grew.",
    "Compare the Knights of Labor with the American Federation of Labor.",
    "Explain the causes and results of the major strikes.",
  ],
  bigIdea:
    "Industrial workers fought for a share of the new wealth. Employers had more money, the courts, and often the army on their side.",
  context:
    "The Knights and the AFL are easy to mix up. Learn who could join, what each one wanted, and what happened to it.",
  sections: [
    section(
      "wages-and-work",
      "Better off, and worse off",
      ["WXT", "SOC"],
      [
        "Real wages measure what a day’s pay can buy. Because the prices of food and clothing fell, real wages rose over the period, and many families could buy goods that their parents never had. At the same time, the richest Americans pulled far ahead of everyone else.",
        table(
          "Life in an industrial job",
          ["Condition", "What it meant"],
          [
            ["Long hours", "Ten hours a day was common, and twelve in steel mills"],
            ["Danger", "No safety laws, and no pay for the injured"],
            ["Layoffs", "Millions lost work after the panics of 1873 and 1893"],
            [
              "Child labor",
              "By 1900, more than one child in six aged 10 to 15 had a job",
            ],
          ],
        ),
        [
          "Hold both facts at once",
          "“Workers got poorer” is wrong, and “everyone gained” is wrong too. The CED says that living standards improved for many while the gap between rich and poor grew.",
        ],
      ],
      "Pay bought more, but work was harsh and the gap grew.",
    ),
    section(
      "unions",
      "Two kinds of union",
      ["WXT"],
      [
        table(
          "Knights of Labor and AFL",
          ["Question", "Knights of Labor", "American Federation of Labor"],
          [
            ["Started", "1869", "1886"],
            [
              "Who could join?",
              "Almost all workers, skilled or not, including women and Black workers",
              "Mostly skilled workers, by craft",
            ],
            [
              "Goal",
              "To change the wage system, with an eight-hour day and cooperatives",
              "Better wages, hours, and conditions now",
            ],
            ["Leader", "Terence Powderly", "Samuel Gompers"],
            ["Fate", "Faded after Haymarket", "Lasted and grew"],
          ],
        ),
        sort(
          "Knights or AFL?",
          "Match each statement with a union.",
          ["Knights of Labor", "AFL"],
          [
            [
              "It wants all who work for a living in one big union.",
              0,
              "Its motto was “An injury to one is the concern of all.”",
            ],
            [
              "It joins separate unions of carpenters, cigar makers, and printers.",
              1,
              "It was a federation of craft unions.",
            ],
            [
              "Its leader asks for “more”: more pay and more free time.",
              1,
              "Gompers was practical about goals.",
            ],
            [
              "It hopes that workers will one day own the factories together.",
              0,
              "It wanted cooperatives to replace wages.",
            ],
          ],
        ),
      ],
      "The Knights were broad and wanted reform. The AFL was narrow and practical.",
    ),
    section(
      "strikes",
      "The great strikes",
      ["WXT", "PCE"],
      [
        order(
          "Four fights, in order",
          "Put these in order from first to last.",
          [
            "Railroad workers strike across the country after pay cuts, and federal troops are sent.",
            "A bomb goes off at a labor rally in Haymarket Square in Chicago.",
            "Steelworkers at Homestead fight armed Pinkerton guards.",
            "Railroad workers refuse to move Pullman cars, and a court orders them to stop.",
          ],
          "The years are 1877, 1886, 1892, and 1894. In each case, public officials ended up on the side of the employer.",
        ),
        "At Pullman, a company town near Chicago, the owner cut wages but not rents. Eugene Debs and the American Railway Union stopped much of the nation’s rail traffic to support the strikers. A federal court issued an injunction, an order to stop, and President Cleveland sent troops. Debs went to jail and came out a socialist.",
        "Haymarket hurt the Knights even though no one ever proved who had thrown the bomb. Newspapers linked unions with foreign radicals, and many members left.",
      ],
      "Pay cuts and lost control led to strikes, and government power usually ended them.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "A law turned around",
      body: "The court order against the Pullman strikers rested in part on the Sherman Antitrust Act. The judges said that a strike could be a combination in restraint of trade.",
      transferQuestion:
        "What does this use of the law suggest about the relationship between government and business in the 1890s?",
      feedback:
        "A law that was meant to limit corporations was used to stop a union. It suggests that courts saw organized workers as a greater threat than organized companies, and it helps to explain why workers wanted political change.",
      links: [
        {
          topicId: "apush-6-6",
          sectionId: "trusts",
          label: "Review trusts",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6"],
});
