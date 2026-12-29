import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.10", {
  summary:
    "Nine people who never face voters decide questions that voters care about. Is that a flaw or the point?",
  minutes: 5,
  learningGoals: [
    "2.10.A Explain how life tenure can lead to debate about the Supreme Court’s power.",
  ],
  bigIdea: "Life tenure frees judges from politics. It also frees them from the people.",
  context:
    "Topic 2.8 gave Hamilton’s reasons for life terms. This topic gives the argument that has followed ever since.",
  sections: [
    section(
      "tenure",
      "What life tenure allows.",
      [
        "A justice does not have to raise money, please a party, or win a vote. So the Court can make decisions that most people dislike. In 1954, many Americans opposed Brown v. Board of Education. In 1989, large majorities disliked a ruling that burning the flag is protected speech. The justices kept their jobs both times.",
        table(
          "Two sides of life tenure",
          ["Supporters say", "Critics say"],
          [
            [
              "Judges can protect people who are unpopular",
              "Judges can ignore what the public wants",
            ],
            [
              "Law should not change with each election",
              "One president’s choice can last 35 years",
            ],
            [
              "Hamilton: independence is essential to a limited constitution",
              "Unelected people should not decide major questions",
            ],
          ],
        ),
      ],
      "Life tenure makes unpopular rulings possible.",
    ),
    section(
      "debate",
      "Ideas for change.",
      [
        "Because one seat can matter for a generation, fights over nominees are fierce. Some people have proposed terms of 18 years, so that each president would name about two justices per term. Others want to change the number of justices, which has been nine since 1869 and is set by law.",
        sort(
          "Law or amendment?",
          "What would most likely be needed? Article III says that judges serve “during good behaviour.”",
          ["A law might do it", "Probably an amendment"],
          [
            [
              "Raise the number of justices from 9 to 11",
              0,
              "Congress sets the size of the Court.",
            ],
            [
              "Remove justices after 18 years",
              1,
              "This conflicts with service “during good behaviour,” although some scholars think that a law could do it.",
            ],
            [
              "Create a new district court",
              0,
              "Article III lets Congress create lower courts.",
            ],
            [
              "Have voters elect the justices",
              1,
              "The Constitution says that they are appointed.",
            ],
          ],
        ),
      ],
      "The number of justices is set by law. Life tenure is in the Constitution.",
    ),
    section(
      "legitimacy",
      "Why the Court cares what people think.",
      [
        "The Court cannot enforce its own rulings. If people stopped believing that it was fair, they might stop obeying it. This belief that it has a right to decide is called legitimacy.",
        "So even justices with life terms often move with care. They may choose a narrow ruling over a broad one, or wait to take a case until the country is ready.",
        [
          "Independent is not the same as unlimited",
          "Life tenure protects judges from being fired for a ruling. It does not protect a ruling from being checked. That is the next topic.",
        ],
      ],
      "The Court’s power rests on trust.",
    ),
  ],
  terms: {
    "Life tenure": "The right of federal judges to serve for life during good behavior.",
    Legitimacy:
      "The belief of the public that an institution has the right to make decisions.",
    "Ideological balance":
      "The mix of views, such as liberal and conservative, among the justices.",
  },
  connections: [
    {
      type: "Data",
      title: "A longer life",
      body: "A 2006 study found that justices who left the Court by 1970 had served about 15 years on average. Those who left between then and 2005 had served about 26. Other scholars answered that the change looks smaller if you divide the years in another way.",
      transferQuestion:
        "How could a critic use these numbers? How could a supporter of life tenure answer?",
      feedback:
        "A critic could say that one appointment now has power for a generation, far longer than Hamilton expected. A supporter could answer that long service gives experience and distance from politics, which is what independence was meant to protect.",
    },
  ],
  sourceIds: ["federalist", "tenure", "fiveable-2"],
});
