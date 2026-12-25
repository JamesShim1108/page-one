import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary: "How sex and gender influence the way people are raised and develop.",
  minutes: 7,
  learningGoals: [
    "3.3.A Describe how sex and gender influence socialization and other aspects of development.",
  ],
  bigIdea:
    "Psychologists use sex, gender, and sexual orientation for three different things. Keeping them apart makes the research easier to read.",
  context:
    "Development happens in a culture, and cultures have expectations. This topic looks at the ones that are tied to sex and gender.",
  sections: [
    section(
      "four-terms",
      "Words that mean different things.",
      [
        table(
          "How psychologists use these terms",
          ["Term", "What it refers to"],
          [
            ["Sex", "Biological traits, such as chromosomes, hormones, and anatomy"],
            [
              "Gender",
              "The roles, behaviors, and expectations that a culture connects with being a man, a woman, or another gender",
            ],
            ["Gender identity", "A person’s own sense of their gender"],
            [
              "Sexual orientation",
              "The pattern of a person’s romantic and sexual attraction",
            ],
          ],
        ),
        "These describe different things, so knowing one does not tell you the others. Gender identity is about who a person is, and sexual orientation is about whom a person is attracted to.",
        sort(
          "Which term fits?",
          "Match each example with the term that a psychologist would use.",
          ["Sex", "Gender role", "Gender identity", "Sexual orientation"],
          [
            [
              "A chart records an infant’s chromosomes.",
              0,
              "Chromosomes are biological.",
            ],
            [
              "A town expects only women to run the bake sale.",
              1,
              "It is a cultural expectation about behavior.",
            ],
            [
              "A survey asks people how they think of their own gender.",
              2,
              "It asks about a person’s own sense of gender.",
            ],
            [
              "A survey asks which people a person is attracted to.",
              3,
              "It asks about attraction.",
            ],
          ],
        ),
      ],
      "Sex is biological, gender is cultural, identity is personal, and orientation is about attraction.",
    ),
    section(
      "socialization",
      "Learning what a culture expects.",
      [
        "A gender role is a set of behaviors that a culture expects of people because of their gender. Children learn these roles through socialization: from parents, peers, teachers, books, and media.",
        "Some of this learning comes from consequences. A child who is praised for one kind of play, or teased for another, is likely to do more of the first. Some of it comes from watching other people. You will study both kinds of learning in Topics 3.8 and 3.9.",
        "Children also build a mental category for gender, a schema, and use it to sort toys, jobs, and clothes. A schema can make them notice and remember what fits, and miss what does not.",
        [
          "Averages are not individuals",
          "Groups may differ on average and still overlap a great deal. A group average does not tell you what one person is like.",
        ],
      ],
      "Socialization teaches gender roles through consequences, models, and schemas.",
    ),
  ],
  terms: {
    Sex: "Biological traits such as chromosomes, hormones, and anatomy.",
    Gender:
      "The roles and expectations that a culture connects with being a man, a woman, or another gender.",
    "Gender identity": "A person’s own sense of their gender.",
    "Gender role":
      "A set of behaviors that a culture expects because of a person’s gender.",
    "Gender socialization":
      "Learning a culture’s expectations about gender from other people and media.",
    "Sexual orientation": "The pattern of a person’s romantic and sexual attraction.",
  },
  connections: [
    {
      type: "Research skill",
      title: "Read group differences with care",
      body: "Suppose that one group scores 52 and another 50 on a test with a standard deviation of 10. The averages differ, but most of the scores overlap.",
      transferQuestion:
        "Can you predict which of two people will score higher if you know only their groups?",
      feedback:
        "Not with much confidence. The difference between the averages is tiny compared with the spread of scores inside each group.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
