import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary:
    "No one is born with an opinion on taxes. Here is where political views come from.",
  minutes: 7,
  learningGoals: [
    "4.2.A Explain how cultural factors influence political attitudes and socialization.",
  ],
  bigIdea:
    "We pick up our first political views from the people around us, and we keep adjusting them for the rest of our lives.",
  context:
    "Exam questions often give you a table of young people and their parents, or a short story about one person, and ask which agent of socialization is at work.",
  sections: [
    section(
      "agents",
      "Who teaches us politics?",
      [
        "Political socialization is the way that people form their political beliefs. The people and groups that shape us are called agents of socialization.",
        table(
          "The main agents",
          ["Agent", "How it works"],
          [
            [
              "Family",
              "Usually the strongest early influence. Children hear how adults talk about leaders and news.",
            ],
            [
              "School",
              "Lessons on history and the Constitution, class votes, the Pledge of Allegiance",
            ],
            ["Peers", "Friends matter more as people become teenagers and leave home."],
            [
              "Media",
              "News, videos, and social media, which often show people more of what they already like",
            ],
            [
              "Religious and civic groups",
              "Places of worship, scouts, clubs, unions, and volunteer groups",
            ],
          ],
        ),
        sort(
          "Which agent is at work?",
          "Choose the agent that shaped the view.",
          ["Family", "School", "Peers", "Media", "Religious or civic group"],
          [
            [
              "Leo takes the same side as his grandmother, who talks about elections at dinner.",
              0,
              "He learned it at home.",
            ],
            [
              "Mei decides that voting matters after her class holds a mock election.",
              1,
              "The class taught her.",
            ],
            [
              "Sam grows interested in housing after his mosque starts a food and shelter project.",
              4,
              "The group drew him in.",
            ],
            [
              "Ana’s view of a tax plan comes from videos that an app keeps showing her.",
              3,
              "The app chose what she saw.",
            ],
            [
              "Dev changes his mind after weeks of talks with his college roommates.",
              2,
              "His friends moved him.",
            ],
          ],
        ),
      ],
      "Family, school, peers, media, and religious or civic groups.",
    ),
    section(
      "tendency",
      "A pull, not a rule.",
      [
        "Many people end up with the same party as their parents. Many others do not. Socialization makes a view more likely. It does not make it certain.",
        [
          "Write “tend to”",
          "On the exam, “Children tend to share their parents’ party” is right. “Children always vote like their parents” is wrong. The same is true for age, region, income, and religion.",
        ],
        order(
          "A life in politics",
          "Put these influences in the order in which most people meet them.",
          [
            "Parents’ talk at the kitchen table",
            "Civics lessons in middle school",
            "Roommates and a first job away from home",
            "Paying a mortgage and raising children",
          ],
          "Family comes first, which is one reason that it has such a lasting effect. But the process never stops.",
        ),
      ],
      "Say “tends to,” and never “always.”",
    ),
    section(
      "globalization",
      "Ideas cross borders.",
      [
        "American political culture grew from democratic ideals such as natural rights and popular sovereignty. It also changes as the country meets the rest of the world. This wider contact is called globalization.",
        table(
          "Influence runs both ways",
          ["Direction", "Example"],
          [
            [
              "From the world to the United States",
              "Immigrants, trade, and global news bring new foods, faiths, and views on issues such as climate and work.",
            ],
            [
              "From the United States to the world",
              "Films, music, companies, and the language of rights spread American ideas abroad.",
            ],
          ],
        ),
        image(
          "socialization",
          "A person stands in the center. Five labeled circles surround the person: family, school, peers, media, and religious and civic groups. An arrow runs from each circle to the person. The arrow from family is the thickest. A large ring around everything is labeled the wider world.",
          "The agents of socialization. The arrow from family is thicker because it usually comes first and lasts longest.",
          [
            "Which circle has likely had the most effect on you so far? Which might have more in ten years?",
            "Many students would say family now and peers or media later. There is no single right answer, but your reason should say how the agent reached you.",
          ],
        ),
      ],
      "Globalization carries ideas in and out.",
    ),
  ],
  terms: {
    "Political socialization":
      "The process by which people form their political beliefs.",
    "Agent of socialization":
      "A person or group that shapes political beliefs, such as family or school.",
    Peers: "People of about the same age or position, such as friends and classmates.",
    "Civic group": "A group that people join to serve their community or act together.",
    Globalization:
      "The growing contact among people, businesses, and ideas around the world.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "More than one cause",
      body: "Nora grew up in a home where no one voted. In high school she joined a debate club. At 19, she runs a campaign to register voters at her college.",
      transferQuestion:
        "Which agents helped to shape Nora, and what does she show about family?",
      feedback:
        "School and peers did, through a club that got her talking about issues, and perhaps a civic group at college. Her family gave her little interest in voting. She shows that family is usually a strong influence but does not decide everything.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
