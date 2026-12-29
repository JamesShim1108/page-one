// Original Page One lesson for CED Topic 9.2.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("9.2", {
  summary:
    "“Government is not the solution to our problem,” said the new president in 1981. “Government is the problem.” How much did it shrink?",
  minutes: 9,
  goals: [
    "Explain the aims and the main policies of the Reagan years.",
    "Explain why the government did not get much smaller.",
    "Explain what the “culture wars” were about.",
  ],
  bigIdea:
    "Conservatives won lower taxes, fewer rules on business, and a change in the terms of debate. They had less success in cutting programs that voters liked.",
  context:
    "The CED makes two points: what conservatives achieved, and what stopped them. A strong answer uses both.",
  sections: [
    section(
      "reagan",
      "The Reagan program",
      ["PCE", "WXT"],
      [
        table(
          "What Reagan did",
          ["Area", "Action"],
          [
            [
              "Taxes",
              "The top income tax rate fell from 70 percent to 28 percent by 1988",
            ],
            [
              "Rules",
              "Banks, airlines, and other industries were freed from some federal rules, a change that had begun under Carter",
            ],
            [
              "Labor",
              "He dismissed more than 11,000 air traffic controllers who went on strike",
            ],
            ["Defense", "Spending rose sharply"],
            [
              "Courts",
              "He named three justices to the Supreme Court, among them Sandra Day O’Connor, the first woman",
            ],
          ],
        ),
        "The theory was called supply-side economics. Lower taxes would lead people to invest, growth would follow, and the government would collect enough. After a deep recession in 1981 and 1982, growth did return, and inflation fell. But tax cuts and defense spending together almost tripled the federal debt.",
      ],
      "Taxes and rules were cut, defense grew, and so did the debt.",
    ),
    section(
      "limits-of-cuts",
      "Why it did not shrink",
      ["PCE"],
      [
        "Almost half of federal spending outside defense went to Social Security and Medicare. Older voters of both parties defended them. Reagan cut programs for the poor, which had fewer defenders, and in 1983 he signed a law that raised payroll taxes to save Social Security.",
        sort(
          "Smaller government or larger?",
          "Decide which way each action moved the federal government.",
          ["Smaller role", "Larger role"],
          [
            [
              "A law of 1996 limits how long a family can receive welfare.",
              0,
              "President Clinton signed it.",
            ],
            [
              "Medicare begins to pay for prescription drugs in 2003.",
              1,
              "President George W. Bush, a Republican, signed the law.",
            ],
            [
              "Congress loosens the rules on banks in 1999.",
              0,
              "Some people blame this for part of the crisis of 2008.",
            ],
            [
              "The Affordable Care Act widens health insurance in 2010.",
              1,
              "It was the largest such law since 1965.",
            ],
          ],
        ),
        "Notice who signed what. The debate over government did not always follow party lines.",
      ],
      "Popular programs survived, and both parties added new ones.",
    ),
    section(
      "culture",
      "The culture wars",
      ["ARC", "SOC"],
      [
        "Religious conservatives, who had helped to elect Reagan, wanted more than tax cuts. They wanted limits on abortion, prayer in schools, and support for what they called traditional families. Others defended the changes of the 1960s and 1970s. The two sides fought over art, textbooks, and television.",
        "Gay rights became a central question. In the 1980s, AIDS killed tens of thousands of Americans, many of them gay men, and activists said that the government was too slow to act. Attitudes then changed quickly. In 2015, in Obergefell v. Hodges, the Supreme Court ruled that same-sex couples have a right to marry.",
      ],
      "Americans argued over family, faith, and identity.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Compare two presidents",
      body: "In 1964, Lyndon Johnson asked the government to end poverty. In 1981, Ronald Reagan said that government was the problem.",
      transferQuestion:
        "What had happened in between that made Reagan’s message persuasive?",
      feedback:
        "Vietnam and Watergate had destroyed trust. Inflation had made people feel that they were paying more for less. Factories had closed. The message was not new, since Goldwater had offered it in 1964 and lost badly. The country that heard it had changed.",
      links: [
        { topicId: "apush-8-14", sectionId: "trust", label: "Review the end of trust" },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-9", "reagan-1981"],
});
