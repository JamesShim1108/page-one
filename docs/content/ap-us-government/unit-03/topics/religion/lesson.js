import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "The government may not push religion on you, and it may not push you out of yours.",
  minutes: 7,
  learningGoals: [
    "3.2.A Explain the extent to which the Supreme Court’s interpretation of the First Amendment reflects a commitment to religious liberty.",
  ],
  bigIdea:
    "One amendment, two clauses. They usually work together, and sometimes they pull apart.",
  context:
    "Both required cases on religion are here, and both took place in or around schools.",
  sections: [
    section(
      "two-clauses",
      "Two clauses.",
      [
        "The First Amendment begins, “Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.”",
        image(
          "religion-clauses",
          "Two panels. On the left, the establishment clause: the government may not favor or run a religion. Its case is Engel v. Vitale, 1962. On the right, the free exercise clause: the government may not stop people from practicing a religion. Its case is Wisconsin v. Yoder, 1972.",
          "Establishment limits what government promotes. Free exercise limits what it forbids.",
          [
            "A public school pays a minister to lead prayers. Which clause is at issue?",
            "Establishment. The school is promoting religion. If the school had instead punished a student for praying alone at lunch, the issue would be free exercise.",
          ],
        ),
        sort(
          "Which clause?",
          "Choose the clause that each case raises.",
          ["Establishment", "Free exercise"],
          [
            [
              "A state writes a prayer for its classrooms.",
              0,
              "The government is promoting religion.",
            ],
            [
              "A city fines a family for lighting candles at a religious meal at home.",
              1,
              "The government is punishing a practice.",
            ],
            [
              "A county declares one church its official church.",
              0,
              "This is establishment in the plainest sense.",
            ],
            [
              "A prison refuses to let an inmate keep a holy book.",
              1,
              "The government is stopping a practice.",
            ],
          ],
        ),
      ],
      "Promote it: establishment. Punish it: free exercise.",
    ),
    section(
      "required-cases",
      "Two required cases.",
      [
        table(
          "Know the facts, the clause, and the ruling",
          ["Part", "Engel v. Vitale (1962)", "Wisconsin v. Yoder (1972)"],
          [
            [
              "Facts",
              "New York wrote a short prayer for public schools. Students could stay silent.",
              "Amish parents stopped sending their children to school after eighth grade. State law required it until 16.",
            ],
            ["Clause", "Establishment", "Free exercise"],
            [
              "Ruling",
              "Public schools may not sponsor a prayer, even if it is voluntary",
              "The state could not force Amish children to attend past eighth grade",
            ],
            [
              "Why",
              "Writing prayers is no part of the government’s business",
              "The families’ long-held faith outweighed two more years of school",
            ],
          ],
        ),
        [
          "What Engel did not say",
          "It did not ban prayer in schools. Students may pray on their own. The school may not write, lead, or sponsor the prayer.",
        ],
      ],
      "Engel: the school may not lead a prayer. Yoder: the state may have to make an exception.",
    ),
    section(
      "limits",
      "Belief and conduct.",
      [
        "You may believe anything. What you do because of a belief can be limited. The Court has let states ban polygamy and has let a state apply its drug laws to peyote used in a religious ceremony.",
        "How strict should courts be? For years, many cases used the test from Lemon v. Kurtzman (1971), which asked if a law had a secular purpose. In Kennedy v. Bremerton School District (2022), the Court set that test aside and looked to history and tradition instead. It ruled for a public school coach who prayed on the field after games. The tension between the two clauses has not gone away.",
      ],
      "Belief is protected fully. Conduct is protected often, but not always.",
    ),
  ],
  terms: {
    "Establishment clause":
      "The part of the First Amendment that keeps the government from favoring or running a religion.",
    "Free exercise clause":
      "The part of the First Amendment that protects the practice of religion.",
    "Engel v. Vitale": "The 1962 case that barred public schools from sponsoring prayer.",
    "Wisconsin v. Yoder":
      "The 1972 case that let Amish families end formal schooling after eighth grade.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "When the clauses collide",
      body: "A public school wants to give a student club that prays together the same use of empty classrooms that the chess club has.",
      transferQuestion: "How could each clause be used, and by which side?",
      feedback:
        "Someone against the plan might use the establishment clause and say that the school is supporting religion. Someone for it might use free exercise, along with free speech, and say that shutting out only the religious club would be unfair. The equal treatment of all clubs helps the second side, since the school favors no one.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
