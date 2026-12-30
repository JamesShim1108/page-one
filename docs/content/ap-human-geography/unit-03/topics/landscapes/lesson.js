import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary: "How cultural landscapes reflect beliefs, identities, and land use.",
  minutes: 7,
  learningGoals: [
    "PSO-3.B Describe the characteristics of cultural landscapes.",
    "PSO-3.C Explain how landscape features and land and resource use reflect cultural beliefs and identities.",
  ],
  bigIdea:
    "Start with something that you can see. Then name the people and the belief behind it.",
  context:
    "Students miss about 27 percent of practice questions on this topic. Most of them describe the scene and forget to explain it.",
  sections: [
    section(
      "what-you-see",
      "What people leave on the land.",
      [
        "A cultural landscape is the visible mark of people on a place. It includes farms and factories, churches and temples, signs, fences, street plans, and the names of towns.",
        table(
          "Read the clue",
          ["You see", "It may tell you"],
          [
            ["Signs in Spanish and English", "Two groups live or trade here"],
            ["A mosque with a minaret", "Muslims live here now, or once did"],
            ["Long, thin fields that reach a river", "French settlers divided this land"],
            ["A town called San Antonio", "Spanish-speaking Catholics named it"],
          ],
        ),
        [
          "Architecture, old and new",
          "Traditional buildings use local materials and suit the climate, such as thick earth walls in a desert. Postmodern buildings mix styles and could stand in many cities.",
        ],
      ],
      "Describe it, and then explain who and why.",
    ),
    section(
      "layers",
      "One place, many layers.",
      [
        image(
          "sequent-occupance",
          "Four layers of the same place, from bottom to top: an ancient people’s mound and river name, a Spanish mission and plaza, a railroad town with brick factories, and today’s city with towers, where the old factory has become homes.",
          "Each group leaves something that the next one uses, changes, or builds over.",
          [
            "Which parts of the lower layers can still be seen in the top one?",
            "The river keeps its first name. The plaza is still the center of town. The old factory has become apartments. This is sequent occupance: groups follow one another and each leaves a mark.",
          ],
        ),
        "Mexico City is a famous case. The Spanish built their cathedral beside the ruins of the main Aztec temple and used stones from it. Both can be seen today, a few steps apart.",
      ],
      "Sequent occupance: people come and go, and the marks stay.",
    ),
    section(
      "beliefs",
      "Beliefs in the land.",
      [
        sort(
          "What does it reflect?",
          "Choose the main influence on each landscape.",
          ["Religion", "Ethnicity", "Gender"],
          [
            ["A river where pilgrims come to bathe", 0, "The place is sacred."],
            [
              "A block with red gates, tea shops, and signs in Chinese",
              1,
              "It is an ethnic enclave.",
            ],
            [
              "A park bench area where only men gather to play cards",
              2,
              "Custom decides who uses the space.",
            ],
            [
              "A hilltop covered with grave markers that all face one city",
              0,
              "Muslim graves are set so that the dead face Mecca.",
            ],
          ],
        ),
        "Beliefs also shape how land is used and who may use it. Indigenous peoples in many countries have gone to court to protect land that is sacred to them from mines, roads, and pipelines. In such a dispute, one group sees a resource, and another sees a holy place.",
      ],
      "The same hill can be a mine to one group and a shrine to another.",
    ),
  ],
  terms: {
    "Cultural landscape": "The visible mark that people leave on a place.",
    "Sequent occupance":
      "The way that groups follow one another in a place and each leave marks on it.",
    Toponym: "The name of a place.",
    "Ethnic enclave":
      "A neighborhood where one ethnic group is concentrated and keeps many of its customs.",
    "Traditional architecture":
      "Buildings made with local materials and methods that suit the climate and customs.",
    "Postmodern architecture":
      "Buildings that mix styles and shapes and break with plain modern design.",
  },
  connections: [
    {
      type: "Field work",
      title: "Read your own street",
      body: "Stand on a corner near your home or school, or look at one on a map with street views.",
      transferQuestion:
        "Name one feature, the group that made it, and what it shows about them.",
      feedback:
        "A strong answer goes from sight to cause: “The street is called Mill Road, though there is no mill. The name comes from the workers’ town of the 1800s, when the river powered a factory.” A weak answer stops at “there are some old buildings.”",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
