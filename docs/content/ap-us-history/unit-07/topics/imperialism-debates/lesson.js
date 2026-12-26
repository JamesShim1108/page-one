// Original Page One lesson for CED Topic 7.2.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.2", {
  summary:
    "Should a nation born in a revolt against an empire have an empire of its own? Americans argued about it for years, and both sides quoted the past.",
  minutes: 9,
  goals: [
    "Explain the arguments for overseas expansion.",
    "Explain the arguments against it.",
    "Compare the two sides, including what they shared.",
  ],
  bigIdea:
    "Imperialists spoke of markets, rivals, and a “civilizing” mission. Anti-imperialists spoke of self-government and isolation. Both sides used racial ideas.",
  context:
    "Exam questions on this topic often give you a speech or a cartoon. First decide which side it is on, and then look for the kind of reason it gives.",
  sections: [
    section(
      "case-for-empire",
      "The case for empire",
      ["WOR", "WXT"],
      [
        table(
          "Four reasons to expand",
          ["Reason", "What supporters said"],
          [
            ["Markets", "Factories and farms make more than Americans can buy"],
            [
              "Rivals",
              "Britain, France, and Germany are taking colonies, and the United States will be left behind",
            ],
            ["The frontier", "The West has filled up, so energy must go somewhere else"],
            [
              "Race and religion",
              "Anglo-Saxons have a duty to spread their culture and faith",
            ],
          ],
        ),
        "Alfred Thayer Mahan, a naval officer, gave the argument a plan. A trading nation needs merchant ships, a strong navy to protect them, and bases where ships can take on coal. The islands of the Pacific were useful for this last reason.",
        "The fourth reason used a false idea, that some races were fit to rule others. It was widely believed at the time, and it was taught as science.",
      ],
      "Supporters wanted markets, bases, and influence, and claimed a racial duty.",
    ),
    section(
      "case-against",
      "The case against",
      ["WOR", "NAT"],
      [
        "The Anti-Imperialist League was founded in 1898. Its members were an odd group. Among them were the steelmaker Andrew Carnegie, the labor leader Samuel Gompers, the writer Mark Twain, and former president Grover Cleveland.",
        "Their strongest argument was the Declaration of Independence. If governments need the consent of the governed, how could Americans rule millions of Filipinos who had not agreed to it?",
        [
          "Not all of them believed in equality",
          "Some opponents feared competition from low-paid workers. Some did not want people of another race to become citizens. You can oppose an empire for generous reasons or for selfish ones.",
        ],
      ],
      "Opponents used self-government, isolation, and sometimes racism.",
    ),
    section(
      "compare",
      "Who said it?",
      ["WOR"],
      [
        sort(
          "For or against?",
          "Decide which side would be more likely to make each argument.",
          ["Imperialist", "Anti-imperialist"],
          [
            [
              "“We need coaling stations for our ships on the way to China.”",
              0,
              "This is Mahan’s argument.",
            ],
            [
              "“Governments get their just powers from the consent of the governed.”",
              1,
              "The League quoted the Declaration.",
            ],
            [
              "“Washington warned us to stay out of foreign quarrels.”",
              1,
              "They used the tradition of isolation.",
            ],
            [
              "“Our factories will close if we cannot sell overseas.”",
              0,
              "The panic of 1893 made this fear real.",
            ],
            [
              "“A republic cannot rule colonies and stay a republic.”",
              1,
              "They feared a large army and a loss of liberty at home.",
            ],
          ],
        ),
        "On the exam, the best comparison names something the two sides shared as well. Both cared about the nation’s character, and both had members who thought of nonwhite peoples as inferior.",
      ],
      "Compare reasons, and not only positions.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "An old argument in a new place",
      body: "In the 1840s, Americans had argued over the annexation of Texas and the war with Mexico. Supporters spoke of destiny. Critics such as Thoreau spoke of injustice.",
      transferQuestion:
        "In what way was the debate of the 1890s different from the debate of the 1840s?",
      feedback:
        "The new lands were overseas and thickly settled, and few people expected them to become states. In the 1840s, the hardest question was whether slavery would spread. In the 1890s, it was whether a republic could rule people without giving them a voice.",
      links: [
        {
          topicId: "apush-5-2",
          sectionId: "manifest-destiny-and-annexation",
          label: "Review Manifest Destiny",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "anti-imperialist-1899"],
});
