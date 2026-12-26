// Original Page One lesson for CED Topic 6.3.
import { image, order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.3", {
  summary:
    "For some, the West meant a new start. For the Lakota, the Nez Perce, and Mexican American landowners, the same years meant war, reservations, and loss, and also resistance.",
  minutes: 11,
  goals: [
    "Explain why different groups moved west and what they found there.",
    "Explain how the decline of the bison and the growth of settlement led to violent conflict.",
    "Explain how the federal government tried to end tribal sovereignty, and how American Indians responded.",
  ],
  bigIdea:
    "The settlement of the West was a contest over land. The United States won it with treaties that it broke, with the army, and with laws meant to end tribal life. Native peoples and Mexican Americans resisted in many ways, and their cultures survived.",
  context:
    "Do not write about American Indians only as victims. The exam rewards evidence of what people did: they fought, fled, went to court, held ceremonies, and kept their languages.",
  sections: [
    section(
      "migrants",
      "Who came, and why",
      ["MIG", "SOC"],
      [
        table(
          "Different Wests",
          ["Group", "Reason to move", "What many found"],
          [
            [
              "White homesteaders",
              "Land of their own",
              "Drought, debt, and long distances",
            ],
            [
              "Exodusters",
              "Safety and land, away from the South after 1877",
              "Black towns such as Nicodemus, Kansas",
            ],
            [
              "Chinese workers",
              "Mining and railroad work",
              "Low pay, violence, and a ban in 1882",
            ],
            [
              "European immigrants",
              "Cheap land advertised by railroads",
              "Farm towns that kept their languages",
            ],
            [
              "Cowboys",
              "Wages on cattle drives",
              "Hard work; many were Mexican or Black",
            ],
          ],
        ),
        "Mexican Americans were already there. In the Southwest, railroads, ranchers, and courts took land that families had held since Spanish and Mexican rule. In New Mexico, night riders called Las Gorras Blancas, the White Caps, cut the fences that closed off land once shared by a village.",
      ],
      "People came for land and work, and they moved onto land that others already held.",
    ),
    section(
      "war-for-the-plains",
      "The war for the Plains",
      ["GEO", "PCE", "MIG"],
      [
        "The peoples of the Plains depended on the bison for food, clothing, and shelter. Tens of millions lived on the Plains early in the century. Hide hunters, railroads, and the army’s approval of the slaughter reduced them to several hundred in the wild by the late 1880s.",
        order(
          "From treaty to massacre",
          "Put these events in order.",
          [
            "The Treaty of Fort Laramie sets aside the Black Hills for the Lakota (1868).",
            "Gold is found in the Black Hills, and miners pour in (1874).",
            "Lakota and Cheyenne fighters defeat Custer at the Little Bighorn (1876).",
            "The Nez Perce flee toward Canada and are stopped near the border (1877).",
            "Soldiers kill at least 150 Lakota at Wounded Knee, during the Ghost Dance (1890).",
          ],
          "Treaties failed again and again when settlers wanted something on the land, such as gold.",
        ),
        "The government moved peoples onto reservations, often on land that no one else wanted. In 1871, Congress stopped making treaties with tribes as separate nations. This was a direct attack on their sovereignty, the right to govern themselves.",
      ],
      "The end of the bison, broken treaties, and the army forced Plains peoples onto reservations.",
    ),
    section(
      "assimilation",
      "Assimilation, and what survived",
      ["SOC", "ARC", "PCE"],
      [
        image(
          "tom-torlino",
          "Two photographs of the same Navajo man. On the left he has long hair, earrings, and a necklace. On the right he has short hair and wears a suit.",
          "Tom Torlino, a Navajo student at the Carlisle Indian Industrial School in Pennsylvania, in 1882 and three years later. The school sold pictures like these.",
          [
            "Who made these pictures, and what did the school want people to believe?",
            "The school’s photographer made them. They were meant to show donors and Congress that the school could “civilize” its students. They do not show what the students thought.",
          ],
        ),
        "By the 1880s, many reformers thought that American Indians could survive only by giving up their cultures. Boarding schools cut children’s hair and punished them for speaking their languages. The Dawes Act of 1887 broke reservations into family farms and sold what was left. Between 1887 and 1934, Native peoples lost about 90 million acres.",
        sort(
          "Policy or response?",
          "Who acted?",
          ["Government policy", "Native response"],
          [
            [
              "Reservation land is divided into plots for each family.",
              0,
              "This is the Dawes Act.",
            ],
            [
              "Followers of Wovoka dance to bring back the bison and the dead.",
              1,
              "The Ghost Dance spread hope across many tribes.",
            ],
            [
              "Parents hide their children from school agents.",
              1,
              "Families tried to keep children at home.",
            ],
            [
              "Zitkála-Šá, a former student, publishes stories about the schools.",
              1,
              "She used English to criticize the system.",
            ],
            [
              "Children are sent to schools hundreds of miles from home.",
              0,
              "Distance was meant to break ties with the tribe.",
            ],
          ],
        ),
      ],
      "Schools and the Dawes Act attacked tribal life, and many people kept their cultures alive.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Two reformers, one goal?",
      body: "Helen Hunt Jackson’s A Century of Dishonor (1881) attacked the government for cheating and breaking promises. Many readers of her book then supported the Dawes Act.",
      transferQuestion:
        "How could people who were angry about the treatment of American Indians support a law that took away so much land?",
      feedback:
        "They believed that private farms and American schooling would protect Native people. They wanted to help, but they did not ask Native people what they wanted, and they shared the view that tribal life had to end. A strong essay can use this to show complexity.",
      links: [
        {
          topicId: "apush-6-2",
          sectionId: "opening-the-west",
          label: "Review who opened the West",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "zitkala-1921", "jackson-1881"],
});
