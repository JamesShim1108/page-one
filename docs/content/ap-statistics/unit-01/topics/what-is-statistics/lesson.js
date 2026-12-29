import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary: "What a statistical study is, and what makes a question worth asking of data.",
  minutes: 6,
  learningGoals: [
    "1.1.A Identify components within a statistical study.",
    "1.1.B Determine an investigative question within a statistical study.",
  ],
  bigIdea:
    "You can almost never measure everyone. So you measure some, and you use them to answer a question about all.",
  context:
    "This is the first topic of the course. Its four words, population, sample, data, and context, are in every question after it.",
  sections: [
    section(
      "population-and-sample",
      "All of them, or some of them.",
      [
        "The population is every person or thing that you want to know about. Its size is written N. The sample is the part that you actually collect data from, and its size is n.",
        table(
          "One study, four parts",
          ["Part", "Example"],
          [
            [
              "Investigative question",
              "How long do students at Lee High School usually sleep?",
            ],
            ["Population", "All 1,400 students at the school (N = 1,400)"],
            ["Sample", "The 60 students who were asked (n = 60)"],
            ["Data", "The 60 sleep times"],
          ],
        ),
        "One piece of information is a datum. Many together are a data set. People use a sample when the population is too large to measure, or when measuring would destroy it, as when a factory tests how long batteries last.",
      ],
      "Population: who you want to know about. Sample: who you measured.",
    ),
    section(
      "good-questions",
      "A question that data can answer.",
      [
        "An investigative question has a clear purpose, and you can collect data to answer it. It expects the answers to vary. “How old is my teacher?” has one answer and needs no statistics. “How old are teachers in this state?” does.",
        sort(
          "Is it an investigative question?",
          "Ask if data that vary would be needed to answer it.",
          ["Yes", "Not yet"],
          [
            [
              "How much do ninth graders at this school spend on lunch each week?",
              0,
              "Amounts vary, and you could ask.",
            ],
            [
              "How many days are in October?",
              1,
              "There is one answer, and no data are needed.",
            ],
            ["Is music good?", 1, "Nothing here says what to measure or about whom."],
            [
              "Do tomato plants grow taller with this fertilizer than without it?",
              0,
              "Heights vary, and you could measure them.",
            ],
            ["What time does the library close today?", 1, "You can look it up."],
          ],
        ),
        [
          "Decide on the question first",
          "Choose the question before you see the data, and do not change it to fit what you find. If you hunt through results for something surprising, you will find it by chance alone.",
        ],
      ],
      "A clear purpose, answers that vary, and data that you could collect.",
    ),
    section(
      "context",
      "Say it in context.",
      [
        "“In context” means that your answer names the real people or things, the variable, and the units. “The average was 7.1” is not in context. “The 60 students in the sample slept an average of 7.1 hours a night” is.",
        order(
          "Plan a study",
          "Put the steps in order.",
          [
            "Write the investigative question",
            "Decide whom to measure and how",
            "Collect the data",
            "Make graphs and calculate summaries",
            "Answer the question in context",
          ],
          "This is the whole course in five steps. The four practices on the exam follow the same path.",
        ),
      ],
      "Name the group, the variable, and the units, every time.",
    ),
  ],
  terms: {
    Population: "All of the items or individuals of interest. Its size is N.",
    Sample: "The part of the population that data are collected from. Its size is n.",
    Datum: "One piece of information about one item or individual.",
    "Data set": "A collection of data.",
    "Investigative question":
      "A question with a clear purpose that can be answered by collecting and analyzing data.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Context earns points",
      body: "On free-response questions, a correct number without context often loses the point. Get into the habit now. Reread each answer and ask if a stranger could tell what the study was about.",
      transferQuestion: "Improve this answer: “The sample had a higher value.”",
      feedback:
        "One improvement: “The 40 students who ate breakfast scored higher on the quiz, on average, than the 40 who did not.” It names the groups and the variable.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
