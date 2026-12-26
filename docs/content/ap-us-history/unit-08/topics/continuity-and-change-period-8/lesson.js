// Original Page One lesson for CED Topic 8.15.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.15", {
  summary:
    "How much did the United States really change between 1945 and 1980? Practice an argument that has room for both answers.",
  minutes: 8,
  goals: [
    "Weigh change against continuity at home.",
    "Weigh change against continuity in foreign policy.",
    "Write a thesis on extent for Period 8.",
  ],
  bigIdea:
    "Laws, culture, and the map of the country changed a great deal. The aim of containment, gaps in wealth, and the argument over the size of government went on.",
  context:
    "Words such as “extent” and “most significant” ask for a judgment. Decide first, and then choose the evidence.",
  sections: [
    section(
      "at-home",
      "At home",
      ["SOC", "WXT"],
      [
        table(
          "The United States in 1945 and 1980",
          ["Subject", "1945", "1980"],
          [
            ["Segregation by law", "In force across the South", "Ended"],
            [
              "Black voters in Mississippi",
              "Almost none",
              "A majority of Black adults registered",
            ],
            ["Women with paid jobs", "About one in three", "About one in two"],
            ["Trust in government", "High", "Low"],
            [
              "Gap in wealth between white and Black families",
              "Very large",
              "Still very large",
            ],
          ],
        ),
        "Notice the last row. Laws can open a door in one day. They do not give a family the savings or the house that it was kept from for a century.",
      ],
      "The law changed faster than wealth and housing.",
    ),
    section(
      "abroad",
      "Abroad",
      ["WOR"],
      [
        sort(
          "Change or continuity?",
          "Decide what each fact shows about foreign policy between 1947 and 1980.",
          ["Change", "Continuity"],
          [
            [
              "The United States keeps troops in Germany for the whole period.",
              1,
              "NATO was a lasting promise.",
            ],
            [
              "The United States goes from no contact with Communist China to full relations.",
              0,
              "Full relations began in 1979.",
            ],
            [
              "Each president tries to limit Soviet influence.",
              1,
              "Containment is the thread through the whole period.",
            ],
            [
              "Congress passes a law to limit the war powers of the president.",
              0,
              "Vietnam brought this about.",
            ],
            [
              "The United States supports some governments that are not democratic.",
              1,
              "Guatemala and Chile are examples.",
            ],
          ],
        ),
      ],
      "The goal stayed, and the methods changed.",
    ),
    section(
      "thesis",
      "Writing about extent",
      ["PCE", "SOC"],
      [
        table(
          "Three tries",
          ["Thesis", "Would it earn the point?"],
          [
            [
              "“American society changed a lot between 1945 and 1980.”",
              "No. It gives no reason.",
            ],
            [
              "“There were changes in civil rights, but there were also continuities.”",
              "No. It does not say how much or why.",
            ],
            [
              "“Although segregation by law ended, the period changed rights more than it changed wealth, because federal power reached lunch counters and polls but not the housing market.”",
              "Yes. It takes a position and explains it.",
            ],
          ],
        ),
        order(
          "Check your essay",
          "Put these questions in the order in which a reader would meet the answers.",
          [
            "Does the first paragraph describe something from before 1945?",
            "Does the thesis say how much, and why?",
            "Does each body paragraph open with a claim?",
            "Does each claim have specific evidence?",
            "Does the essay deal with the other side?",
          ],
          "The points for context, thesis, evidence, and complexity come in about this order.",
        ),
      ],
      "Say how much, and say why.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Turning point?",
      body: "Some historians call 1968 the hinge of the period. In that year came the Tet Offensive, the murders of Dr. King and Robert Kennedy, protests across the world, and the election of Nixon.",
      transferQuestion:
        "What would you need to show in order to prove that a year was a turning point?",
      feedback:
        "You would need to show that things were different after it than before, and that the events of the year caused the difference. For 1968, you could compare the liberal laws of 1964 and 1965 with the cautious politics that came after. You should also admit what had begun earlier, such as the conservative movement of 1964.",
      links: [
        {
          topicId: "apush-8-14",
          sectionId: "conservatives",
          label: "Review the rise of the right",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8"],
});
