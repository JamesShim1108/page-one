import { bank as build, question, quote } from "../../../kit.js";

const blackEngel = quote(
  "[I]t is no part of the business of government to compose official prayers for any group of the American people to recite as a part of a religious program carried on by government.",
  "Justice Hugo Black, for the Court, Engel v. Vitale (1962)",
);

export const bank = build("3.2", [
  question(
    "two-clauses",
    1,
    "easy",
    "What does the establishment clause do?",
    [
      ["It keeps the government from favoring a religion.", null],
      [
        "It lets each state choose an official church for its people.",
        "States are bound by the clause as well.",
      ],
      [
        "It protects people who practice their religion.",
        "This is the work of the free exercise clause.",
      ],
      [
        "It requires public schools to teach about religion.",
        "Schools may teach about religion, but no clause requires it.",
      ],
    ],
    "C",
    "“Establishment” means setting up a religion or giving it official support.",
    "“Establish” means set up.",
  ),
  question(
    "required-cases",
    2,
    "easy",
    "What did the Court decide in Engel v. Vitale?",
    [
      ["Students may never pray at a public school.", "They may pray on their own."],
      [
        "Amish children may leave school after eighth grade.",
        "This is Wisconsin v. Yoder.",
      ],
      ["Public schools may not sponsor a prayer.", null],
      [
        "Religious schools may not receive any public money.",
        "The case was about a prayer in public schools.",
      ],
    ],
    "A",
    "New York’s prayer was written by the state, so it broke the establishment clause.",
    "Who wrote the prayer?",
  ),
  question(
    "required-cases",
    2,
    "easy",
    "Which clause did the Amish families rely on in Wisconsin v. Yoder?",
    [
      ["The establishment clause", "Wisconsin was not promoting a religion."],
      ["The free exercise clause", null],
      [
        "The equal protection clause",
        "They did not base their case on unequal treatment.",
      ],
      ["The commerce clause", "This is a power of Congress over trade."],
    ],
    "A",
    "They said that the law forced them to act against their religion.",
    "Was the state promoting religion, or getting in its way?",
  ),
  question(
    "required-cases",
    4,
    "medium",
    "Which argument is Justice Black making?",
    [
      [
        "Prayer has no value in public life.",
        "He does not judge prayer. He judges who may write it.",
      ],
      [
        "Only a church may decide who can pray.",
        "He speaks of government rather than of churches.",
      ],
      [
        "The government should write better prayers.",
        "He says that it should write none.",
      ],
      ["Writing prayers is outside the government’s role.", null],
    ],
    "A",
    "“No part of the business of government” means that the state may not do this at all.",
    "Consider the words “business of government.”",
    blackEngel,
  ),
  question(
    "limits",
    1,
    "medium",
    "A man says that his religion requires him to have three wives. State law allows one. What would the Court most likely say?",
    [
      ["The state may enforce its law, because conduct can be limited.", null],
      [
        "The state must make an exception for every sincere belief.",
        "Yoder made an exception for one group on strong facts. It did not promise one to everyone.",
      ],
      [
        "The state has established a religion by passing the law.",
        "The law applies to everyone and supports no religion.",
      ],
      [
        "The state may punish him for holding the belief.",
        "Beliefs themselves are fully protected.",
      ],
    ],
    "B",
    "The Court has upheld bans on polygamy. People are free to believe, but not always free to act on the belief.",
    "Separate what he believes from what he does.",
  ),
  question(
    "two-clauses",
    1,
    "medium",
    "A public school lets every club use a room after class except a Bible club. The club sues. Which of the following claims is strongest?",
    [
      [
        "The school is establishing a religion by letting clubs meet.",
        "It has shut the religious club out.",
      ],
      ["The school is burdening the students’ exercise of religion.", null],
      [
        "The school is violating the students’ right to bear arms.",
        "This is unrelated to the case.",
      ],
      [
        "The school has broken the ruling in Engel by allowing prayer.",
        "In Engel, the state wrote the prayer. Here students would lead their own meeting.",
      ],
    ],
    "D",
    "The club is treated worse because it is religious, so free exercise, along with free speech, is on its side.",
    "Is the school helping religion or shutting it out?",
  ),
  question(
    "required-cases",
    2,
    "hard",
    "A town requires all children to be vaccinated before school. A family objects on religious grounds and cites Yoder. How could the town best distinguish Yoder?",
    [
      [
        "Yoder was about the establishment clause, and this is about free exercise.",
        "Yoder was about free exercise.",
      ],
      [
        "Yoder was decided by a state court and does not bind the town.",
        "The U.S. Supreme Court decided it.",
      ],
      ["In Yoder, missing two years of school put no one else’s health at risk.", null],
      [
        "In Yoder, the family lost its case, so the town should win here.",
        "The Amish families won.",
      ],
    ],
    "A",
    "The Court in Yoder saw little harm to others. A disease can spread, so the public interest is stronger.",
    "What did the state lose in Yoder, and what could be lost here?",
  ),
  question(
    "limits",
    5,
    "hard",
    "Which of the following statements best shows the tension between the two religion clauses?",
    [
      [
        "Religion has no place in public life, so both clauses limit churches.",
        "The clauses limit the government rather than churches.",
      ],
      [
        "One clause protects belief in God, and the other protects people who have no religion.",
        "Both clauses protect people of every religion and of none.",
      ],
      [
        "The establishment clause applies to schools, and the free exercise clause applies only at home.",
        "Both can apply in either place.",
      ],
      [
        "Helping people to practice religion can look like support for it, and avoiding support can look like a burden.",
        null,
      ],
    ],
    "B",
    "A step that satisfies one clause can raise a question under the other.",
    "Consider a coach who prays on a public school’s field.",
  ),
]);
