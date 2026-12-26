// Original Page One lesson for CED Topic 8.11.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.11", {
  summary:
    "Grape boycotts, sit-ins at Alcatraz, a riot at a bar in New York: in the late 1960s, many groups picked up the tools of the Black freedom movement.",
  minutes: 8,
  goals: [
    "Explain what women’s groups won and what they did not.",
    "Explain the goals and methods of Latino and American Indian activists.",
    "Explain how the movement for LGBTQ rights grew.",
  ],
  bigIdea:
    "The Black civil rights movement gave others a model. Women, Latinos, American Indians, Asian Americans, and gay and lesbian Americans demanded equality in law and respect for who they were.",
  context:
    "Name the method as well as the group. Boycott, lawsuit, sit-in, or law: the exam often asks how movements were alike.",
  sections: [
    section(
      "women",
      "The women’s movement",
      ["SOC", "PCE"],
      [
        "In 1963, Betty Friedan wrote about “the problem that has no name,” the unhappiness of educated women who were expected to live only for home and family. Three years later, she and others founded the National Organization for Women, which fought for equal pay and jobs. Working-class women and women of color often had a different problem: they had always worked, for low pay.",
        table(
          "Won and lost",
          ["Issue", "Result by 1982"],
          [
            ["Job discrimination", "Banned by the Civil Rights Act of 1964"],
            ["Schools and sports", "Title IX (1972) banned discrimination by sex"],
            [
              "Equal Rights Amendment",
              "Passed by Congress in 1972, and stopped three states short",
            ],
            [
              "Abortion",
              "Protected by the Supreme Court in Roe v. Wade (1973), until the Court overturned it in 2022",
            ],
          ],
        ),
        "Phyllis Schlafly led the campaign against the ERA. She argued that it would take away protections that wives and mothers had, and she organized women to say so in state after state.",
      ],
      "Women won new laws, and other women organized against further change.",
    ),
    section(
      "latino-and-indian",
      "Farmworkers and nations",
      ["SOC", "PCE"],
      [
        "In the fields of California, Cesar Chavez and Dolores Huerta built the United Farm Workers. They joined a strike that Filipino workers had begun in 1965, and they asked the whole country not to buy grapes. By 1970, the growers had signed contracts. In cities, young people took up the word “Chicano” with pride and walked out of schools that ignored their history.",
        "In the 1950s, the federal government had tried to end the legal status of many American Indian tribes. Activists fought back. In 1969, a group took over the empty prison island of Alcatraz and stayed for nineteen months. In 1973, members of the American Indian Movement held the village of Wounded Knee for seventy-one days. Congress dropped the old policy, and a law of 1975 let tribes run their own schools and health services.",
        sort(
          "Which movement?",
          "Match each action with a group.",
          ["Farmworkers", "American Indians", "Women"],
          [
            [
              "Shoppers are asked not to buy grapes.",
              0,
              "About 17 million Americans took part.",
            ],
            [
              "Activists offer to buy Alcatraz for glass beads and red cloth.",
              1,
              "It was a joke with a point about how land had been taken.",
            ],
            [
              "Readers discuss “the problem that has no name.”",
              2,
              "Friedan’s book sold more than a million copies in its first years.",
            ],
            [
              "A union marches three hundred miles to the state capital.",
              0,
              "Farmworkers walked from Delano to Sacramento in 1966.",
            ],
            [
              "Tribes gain the right to run their own schools.",
              1,
              "The law dates from 1975.",
            ],
          ],
        ),
        "Asian Americans organized too. Students in California joined a long strike in 1968 that led to the first programs in ethnic studies, and Japanese Americans began to ask for an apology for the camps of World War II.",
      ],
      "Boycotts, occupations, and pride were shared tools.",
    ),
    section(
      "lgbtq",
      "After Stonewall",
      ["SOC", "PCE"],
      [
        "Small groups had worked quietly for the rights of gay men and lesbians since the 1950s. On a June night in 1969, police raided the Stonewall Inn, a gay bar in New York, as they often did. This time, the customers fought back, and crowds filled the streets for several nights. A year later, the first Pride marches were held. In 1973, the American Psychiatric Association stopped listing homosexuality as a mental illness.",
      ],
      "Stonewall turned a quiet movement into a public one.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Alike and different",
      body: "The Montgomery boycott asked riders to stay off the buses. The farmworkers asked shoppers to leave grapes on the shelf.",
      transferQuestion: "What is one difference between these two boycotts that matters?",
      feedback:
        "In Montgomery, the people who were treated unfairly were also the customers, so they could put on the pressure themselves. Farmworkers were few and poor, and so they needed shoppers in distant cities to act for them. This made publicity and allies even more important.",
      links: [
        {
          topicId: "apush-8-10",
          sectionId: "direct-action",
          label: "Review direct action",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8"],
});
