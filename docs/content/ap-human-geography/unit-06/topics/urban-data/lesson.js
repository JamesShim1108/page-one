import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.9", {
  summary:
    "The census can tell you that 400 families left a neighborhood. It cannot tell you what they said on the last evening.",
  minutes: 5,
  learningGoals: [
    "IMP-6.E Explain how qualitative and quantitative data are used to show the causes and effects of geographic change within urban areas.",
  ],
  bigIdea:
    "Numbers show what changed and how much. Stories and field notes help to show why, and how it felt.",
  context:
    "You met these two kinds of data in Unit 1. Here, you use them to study a changing city.",
  sections: [
    section(
      "kinds",
      "Two kinds of evidence",
      [
        sort(
          "Number or narrative?",
          "Sort each source.",
          ["Quantitative", "Qualitative"],
          [
            ["The population of each census tract", 0, "It is a count."],
            ["An interview with a shop owner", 1, "It gives her view in her words."],
            ["Average rent for each year since 2005", 0, "It is a measurement."],
            [
              "A field worker’s notes on how a park is used",
              1,
              "They describe what was seen.",
            ],
            ["The share of trips made by bus", 0, "It is a percent."],
            [
              "Photographs of the same corner in 1990 and today",
              1,
              "They show and do not count.",
            ],
          ],
        ),
      ],
      "Count it, or describe it.",
    ),
    section(
      "census",
      "Read a changing neighborhood",
      [
        table(
          "One census tract (made up for practice)",
          ["Measure", "2010", "2020"],
          [
            ["Typical income", "$41,000", "$74,000"],
            ["Typical rent", "$780", "$1,690"],
            ["Adults with a college degree", "19%", "52%"],
            ["Residents of 20 years or more", "48%", "21%"],
          ],
        ),
        "Read all four rows before you decide. Income, rent, and education rose together, and long-time residents became fewer. The likely story is gentrification.",
        "Notice what the table does not say. We do not know whether the older residents were forced out or sold their homes happily for a good price. For this, you would have to ask them.",
        [
          "Mind the scale",
          "An average for a county can hide a poor neighborhood beside a rich one. Smaller units, such as census tracts, show more.",
        ],
      ],
      "Look for rows that move together.",
    ),
    section(
      "together",
      "Use both",
      [
        "A good study often starts with numbers to find where change is happening. Then it sends someone there to listen. Check who was asked. A survey about buses that is given at a golf club will not hear from most of the people who ride them.",
      ],
      "Numbers for where, voices for why.",
    ),
  ],
  terms: {
    "Quantitative data": "Information in the form of numbers, such as census counts.",
    "Qualitative data":
      "Information in the form of words or images, such as interviews and field notes.",
    "Census tract":
      "A small area for which the census reports data, usually with about 4,000 people.",
    "Field study": "Research done by observing people and places directly.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Which data, and why?",
      body: "A city wants to know whether a new park has helped the neighborhood around it.",
      transferQuestion:
        "Name one piece of quantitative data and one of qualitative data, and say what each would show.",
      feedback:
        "Quantitative: a count of park visitors, or home prices before and after, which would show how much has changed. Qualitative: interviews with neighbors, which would show whether they feel safer or fear higher rents. Say what each one shows, and not only what it is.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
