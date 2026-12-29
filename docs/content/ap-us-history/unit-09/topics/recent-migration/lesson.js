// Original Page One lesson for CED Topic 9.5.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("9.5", {
  summary:
    "In 1970, fewer than one person in twenty had been born abroad. By 2022, it was about one in seven, close to the share of 1910.",
  minutes: 7,
  goals: [
    "Explain why immigration grew after 1980 and where people came from.",
    "Explain the effects of migration to the South and West.",
    "Describe the debate over immigration policy.",
  ],
  bigIdea:
    "New immigrants, mostly from Latin America and Asia, supplied labor and changed American culture. Movement to the South and West shifted political power. Both set off debate.",
  context:
    "Compare this wave with the one around 1900. The numbers, the fears, and the contributions make a strong continuity argument.",
  sections: [
    section(
      "newcomers",
      "Who came, and why",
      ["MIG"],
      [
        table(
          "Foreign-born population of the United States",
          ["Year", "Number", "Share"],
          [
            ["1970", "9.6 million", "4.7 percent"],
            ["1990", "19.8 million", "7.9 percent"],
            ["2010", "40.0 million", "12.9 percent"],
            ["2022", "46.2 million", "13.9 percent"],
          ],
        ),
        sort(
          "Push or pull?",
          "Decide what each fact is.",
          ["Push", "Pull"],
          [
            [
              "Wars in El Salvador and Guatemala put families in danger.",
              0,
              "Many fled north in the 1980s.",
            ],
            [
              "Hospitals and software firms need trained workers.",
              1,
              "Many came from India, China, and the Philippines.",
            ],
            [
              "Relatives are already in the United States and can sponsor others.",
              1,
              "The law of 1965 gave them priority.",
            ],
            [
              "Farms in southern Mexico cannot compete with cheap grain.",
              0,
              "Trade agreements were one reason.",
            ],
          ],
        ),
      ],
      "War, work, and family ties brought people from Asia and Latin America.",
    ),
    section(
      "sun-belt",
      "The country tilts",
      ["MIG", "PCE"],
      [
        "Americans themselves kept moving south and west. Between 1980 and 2020, Texas gained eleven seats in the House and Florida gained nine, while New York lost eight. Immigrants settled in the same regions, and also in places that had seen few newcomers for a century, such as small towns in North Carolina and Iowa.",
        "Culture moved with people. Spanish-language radio and television reached millions, and salsa began to outsell ketchup.",
      ],
      "The South and West gained people, votes, and influence.",
    ),
    section(
      "debate",
      "The debate",
      ["PCE", "MIG"],
      [
        order(
          "Forty years of policy",
          "Put the events in order.",
          [
            "Congress gives legal status to about 2.7 million people and fines employers who hire others.",
            "California voters try to deny services to people without papers.",
            "Huge marches protest a bill to make being in the country without papers a crime.",
            "A federal program protects some people who were brought as children.",
          ],
          "The years are 1986, 1994, 2006, and 2012.",
        ),
        "Some Americans worried about wages, public services, and respect for the law. Others pointed to the work that immigrants did and to families that would be divided. By 2007, about 12 million people were living in the country without legal status. Congress has debated large reforms several times since then and has not passed one.",
      ],
      "The nation argued over borders, work, and belonging.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Then and now",
      body: "In 1910, 14.7 percent of the population had been born abroad. Nativists said that the newcomers from Italy, Poland, and Russia would never become American.",
      transferQuestion:
        "How could you use this fact in an essay on the period after 1980?",
      feedback:
        "It makes a strong continuity. In both periods, a high share of newcomers came with fear about jobs, crime, and culture. You could then point to a difference: the earlier debate ended in quotas that closed the door for forty years, and so far the later one has not.",
      links: [
        {
          topicId: "apush-7-8",
          sectionId: "quotas-1924",
          label: "Review the law of 1924",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-9", "census-foreign-born"],
});
