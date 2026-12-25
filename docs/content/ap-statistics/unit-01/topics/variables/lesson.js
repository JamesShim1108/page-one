import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "Name what you measured, what kind it is, and whether a number describes everyone or a sample.",
  minutes: 7,
  learningGoals: [
    "1.2.A Identify observational units, variables, parameters, and statistics.",
    "1.2.B Identify types of variables.",
    "1.2.C Identify types of quantitative variables.",
  ],
  bigIdea:
    "The kind of variable decides almost everything that follows: which graph to draw, which summary to use, and, later, which test to run.",
  context: "Topic 1.1 named the study. Now you name what is inside it.",
  sections: [
    section(
      "units-and-variables",
      "Rows and columns.",
      [
        "Picture a spreadsheet. Each row is an observational unit, one person or thing that you collected data from. Each column is a variable, a characteristic that can differ from one unit to the next.",
        table(
          "Part of a data set about used cars",
          ["Car", "Color", "Doors", "Price ($)", "ZIP code"],
          [
            ["1", "Blue", "4", "8,200", "78701"],
            ["2", "White", "2", "11,450", "78745"],
            ["3", "Blue", "4", "6,900", "78701"],
          ],
        ),
        "The observational units are the cars. The variables are color, number of doors, price, and ZIP code.",
      ],
      "Units are the rows. Variables are the columns.",
    ),
    section(
      "kinds",
      "Categorical or quantitative?",
      [
        "A categorical variable puts each unit in a group, such as a color. A quantitative variable is a number that measures or counts something, and it usually has units.",
        [
          "Numbers can be labels",
          "A ZIP code is made of digits, but it is a label. Test it: would an average make sense? The average of two ZIP codes means nothing, so ZIP code is categorical.",
        ],
        "Quantitative variables come in two kinds. A discrete variable has values that you can count, with gaps between them, such as 0, 1, or 2 doors. A continuous variable can take any value in an interval, such as a weight of 3.482 kilograms.",
        sort(
          "What kind of variable?",
          "Choose the best label.",
          ["Categorical", "Quantitative, discrete", "Quantitative, continuous"],
          [
            [
              "The number of siblings a student has",
              1,
              "You count siblings, and no one has 2.4.",
            ],
            [
              "The time it takes to run a mile",
              2,
              "Time can be any value in an interval.",
            ],
            [
              "A player’s jersey number",
              0,
              "It is a label. An average would mean nothing.",
            ],
            ["Favorite subject", 0, "It puts each student in a group."],
            ["The mass of an apple", 2, "You measure it, and it can take any value."],
            ["The number of goals in a match", 1, "Goals are counted."],
          ],
        ),
      ],
      "Would an average make sense? If not, it is categorical.",
    ),
    section(
      "parameter-statistic",
      "Parameter or statistic?",
      [
        "A parameter is a number that describes a population. A statistic is a number that describes a sample. Match the first letters: population with parameter, sample with statistic.",
        table(
          "Two numbers about one school",
          ["Number", "Which one is it?"],
          [
            ["The mean age of all 1,400 students", "Parameter"],
            ["The mean age of 60 students who were asked", "Statistic"],
          ],
        ),
        "The parameter is usually unknown. The statistic is what you can calculate, and it changes from sample to sample. Units 3 and 4 are about using a statistic to say something careful about a parameter.",
      ],
      "Parameter: population. Statistic: sample.",
    ),
  ],
  terms: {
    "Observational unit": "One item or individual that data are collected from.",
    Variable: "A characteristic that can differ from one observational unit to another.",
    "Categorical variable": "A variable whose values are categories or labels.",
    "Quantitative variable": "A variable whose values are numbers that measure or count.",
    "Discrete variable": "A quantitative variable whose values can be counted.",
    "Continuous variable":
      "A quantitative variable that can take any value in an interval.",
    Parameter: "A number that describes a population.",
    Statistic: "A number that describes a sample.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "The variable chooses the graph",
      body: "In Topics 1.3 and 1.4, you will use tables, bar charts, and pie charts for categorical variables. From Topic 1.5 on, you will use histograms, dotplots, and boxplots for quantitative ones. Using the wrong one is a common mistake.",
      transferQuestion:
        "A survey records age as “under 18,” “18 to 64,” or “65 and over.” Is this variable categorical or quantitative?",
      feedback:
        "Categorical. Age itself is quantitative, but here each person is placed in one of three groups.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
