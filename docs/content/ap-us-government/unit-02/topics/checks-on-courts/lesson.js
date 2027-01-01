import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.11", {
  summary: "How other branches and the public can limit the power of the Supreme Court.",
  minutes: 7,
  learningGoals: [
    "2.11.A Explain how the exercise of judicial review can lead to debate about the Supreme Court’s power.",
    "2.11.B Explain how other branches in the government can limit the Supreme Court’s power.",
  ],
  bigIdea:
    "A ruling is not the end of an argument. It moves the argument to another branch.",
  context:
    "This is the topic that Fiveable students miss most in Unit 2. Learn five checks, and learn how each one works.",
  sections: [
    section(
      "activism-restraint",
      "Activism and restraint.",
      [
        "How far should judges go? There are two broad answers.",
        table(
          "Two views of a judge’s job",
          ["Question", "Activism", "Restraint"],
          [
            [
              "What should courts do?",
              "Strike down laws or overturn precedent when rights or the Constitution require it",
              "Leave decisions to elected branches unless a law clearly breaks the Constitution",
            ],
            ["Precedent", "Can be set aside", "Should usually stand"],
            [
              "Worry",
              "Injustice that no one else will fix",
              "Judges who act like lawmakers",
            ],
          ],
        ),
        [
          "Not a party label",
          "Activism is not “liberal,” and restraint is not “conservative.” Judges of either kind can strike down laws. Ask what the court did, and not who liked it.",
        ],
        sort(
          "Activism or restraint?",
          "Judge by how the court sees its role.",
          ["Activism", "Restraint"],
          [
            [
              "“This law may be foolish, but voters can change it. We will not.”",
              1,
              "It leaves the choice to the elected branches.",
            ],
            [
              "“We overturn a rule that has stood for sixty years.”",
              0,
              "It is willing to set precedent aside.",
            ],
            [
              "“No other branch will protect these people, so we must.”",
              0,
              "It sees a duty to act.",
            ],
            [
              "“We decide only the question before us and follow our past cases.”",
              1,
              "It stays within present limits.",
            ],
          ],
        ),
      ],
      "Activism acts. Restraint defers.",
    ),
    section(
      "five-checks",
      "Five ways to limit the Court.",
      [
        table(
          "Who can do what",
          ["Check", "How it works", "Example"],
          [
            [
              "New law",
              "Congress changes the statute that the Court interpreted",
              "The Lilly Ledbetter Fair Pay Act (2009)",
            ],
            [
              "Amendment",
              "Changes the Constitution itself",
              "The Sixteenth Amendment allowed an income tax",
            ],
            [
              "Appointments",
              "New justices shift the balance",
              "Each president who fills a seat",
            ],
            [
              "Slow enforcement",
              "A president or state delays or resists",
              "Schools that did not integrate for years after Brown",
            ],
            [
              "Jurisdiction",
              "Congress takes away certain appeals",
              "Used in 1868, and rarely since",
            ],
          ],
        ),
        [
          "Which one fits?",
          "If the Court read a law in a way that Congress dislikes, Congress can rewrite the law. If the Court ruled that the Constitution forbids something, a new law will not help. It takes an amendment, or a Court that changes its mind.",
        ],
      ],
      "A statute can be rewritten. The Constitution must be amended.",
    ),
    section(
      "court-packing",
      "A check that failed.",
      [
        "In the 1930s, the Court struck down several New Deal laws. Franklin Roosevelt asked Congress in 1937 to let him add up to six justices. Even many Democrats thought that this went too far, and the plan failed.",
        "But at about the same time, the Court began to uphold New Deal laws, and within a few years Roosevelt had filled most of its seats in the ordinary way. The plan lost, and the pressure may have worked. Historians still debate how much.",
      ],
      "The size of the Court can be changed by law, and trying has a political cost.",
    ),
  ],
  terms: {
    "Judicial activism":
      "The view that courts may overturn precedents or strike down laws when the Constitution or rights require it.",
    "Judicial restraint":
      "The view that courts should defer to the elected branches unless a law clearly breaks the Constitution.",
    "Court-packing": "Adding justices to a court in order to change how it rules.",
    "Jurisdiction stripping": "Removing a court’s power to hear a type of case.",
    "Constitutional amendment": "A formal change to the text of the Constitution.",
  },
  connections: [
    {
      type: "Trace it",
      title: "The income tax",
      body: "In 1895, the Supreme Court struck down a federal income tax. The Constitution, it said, did not allow one of that kind. Congress could not pass the same law again. So supporters worked for an amendment, and the Sixteenth was ratified in 1913.",
      transferQuestion: "Why did they not simply wait for a new law to be upheld?",
      feedback:
        "They could have hoped that a later Court would change its mind, but that was uncertain. An amendment settled the question, because the Court cannot strike down part of the Constitution.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
