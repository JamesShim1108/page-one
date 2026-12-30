// Original Page One lesson for CED Topic 8.5.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.5", {
  summary:
    "How mass culture encouraged conformity after 1945, and how artists, writers, and young people challenged it.",
  minutes: 7,
  goals: [
    "Explain why mass culture became more uniform after 1945.",
    "Explain who challenged it, and how.",
    "Use a stereotype of the 1950s carefully.",
  ],
  bigIdea:
    "Television, suburbs, and national brands made American life more alike in the 1950s. Writers, artists, and young people pushed back, and their challenge grew into the culture of the 1960s.",
  context:
    "The usual task here is to pair conformity with a challenge to it. Have one example of each ready.",
  sections: [
    section(
      "sameness",
      "The pressure to fit in",
      ["ARC", "SOC"],
      [
        "By 1960, almost nine homes in ten had a television, and most had a choice of three channels. Comedies showed white families in neat suburbs with a father at work and a mother at home. Church membership reached a new high. In 1954, Congress added the words “under God” to the Pledge of Allegiance, to set the nation apart from the Communists.",
        [
          "Check the picture against the facts",
          "The housewife in pearls was an ideal. In real life, the share of married women with paid jobs rose through the whole decade, and by 1960 it was about three in ten.",
        ],
        "Critics worried. The sociologist William Whyte wrote about the “organization man,” who gave up his own judgment to please his company. Others said that advertising was training people to want the same things.",
      ],
      "Television and suburbs spread one picture of family life.",
    ),
    section(
      "rebels",
      "People who did not fit",
      ["ARC"],
      [
        table(
          "Three challenges",
          ["Who", "What they did"],
          [
            [
              "The Beats, such as Jack Kerouac",
              "Wrote about the road, jazz, and freedom from steady jobs",
            ],
            [
              "Rock and roll, from Chuck Berry to Elvis Presley",
              "Brought Black music to white teenagers",
            ],
            [
              "Artists such as Jackson Pollock",
              "Dripped and threw paint, and broke the rules of what a picture was",
            ],
          ],
        ),
        "Rock and roll grew out of rhythm and blues, which Black musicians had played for years. Record companies often had white singers record the same songs, and these versions sold more. The music still crossed the color line, and that was part of what alarmed its critics.",
        sort(
          "Conformity or challenge?",
          "Decide what each example shows.",
          ["Conformity", "Challenge"],
          [
            [
              "A poet reads a long poem against the values of the age in a San Francisco gallery.",
              1,
              "Allen Ginsberg first read “Howl” in 1955.",
            ],
            [
              "A company tells its managers where to live and what to wear.",
              0,
              "Whyte described just this kind of pressure.",
            ],
            [
              "Teenagers of both races dance at the same concert.",
              1,
              "Some cities banned such shows.",
            ],
            [
              "Three networks show nearly the same kind of family comedy.",
              0,
              "Sponsors did not want to offend anyone.",
            ],
          ],
        ),
      ],
      "Writers, musicians, and artists refused the pattern.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Compare two decades",
      body: "In the 1920s, radio and film spread a national culture, and older people worried about jazz and the young.",
      transferQuestion: "What was alike in the 1950s, and what was different?",
      feedback:
        "Both decades had new media, prosperity, and a youth culture built on Black music that worried adults. The difference is that teenagers in the 1950s had their own money and their own market, and the Cold War made conformity look like a duty.",
      links: [
        {
          topicId: "apush-7-7",
          sectionId: "mass-culture",
          label: "Review mass culture in the 1920s",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8"],
});
