import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.10", {
  summary:
    "How observational studies and experiments differ, and what conclusions each supports.",
  minutes: 9,
  learningGoals: [
    "1.10.A Identify the components of an investigative question.",
    "1.10.B Identify a census.",
    "1.10.C Identify an experiment.",
    "1.10.D Identify an observational study.",
    "1.10.E Justify generalizing the results of a study to a population.",
  ],
  bigIdea:
    "How the data were collected decides what you may claim. No calculation can fix a claim that the design does not allow.",
  context:
    "The first half of the unit described data. The second half asks where the data came from. These four topics are worth a lot of points, and there is very little arithmetic in them.",
  sections: [
    section(
      "watch-or-assign",
      "Observational study or experiment?",
      [
        "In an experiment, the researcher decides who gets which treatment. In an observational study, the researcher only records what people or things already do. Look for the word “assigned.”",
        table(
          "Kinds of studies",
          ["Study", "What happens"],
          [
            ["Experiment", "Treatments are assigned to the units"],
            ["Survey", "People answer the same set of questions"],
            ["Retrospective", "Units are chosen now, and data come from their past"],
            ["Prospective", "Units are chosen now and followed into the future"],
            ["Census", "Every member of the population is measured"],
          ],
        ),
        sort(
          "Which kind of study?",
          "Look for who decides on the treatment.",
          ["Experiment", "Observational study"],
          [
            [
              "Doctors flip a coin to decide who gets the new medicine.",
              0,
              "The treatment is assigned.",
            ],
            [
              "Researchers compare the health of people who chose to run with that of people who did not.",
              1,
              "The people chose for themselves.",
            ],
            [
              "A school asks 200 students about their sleep.",
              1,
              "This is a survey. Nothing is assigned.",
            ],
            [
              "A farmer picks 10 fields at random to get a new fertilizer and 10 to get the old one.",
              0,
              "The farmer assigned the treatments.",
            ],
            [
              "Scientists look at old hospital records.",
              1,
              "This is a retrospective study.",
            ],
          ],
        ),
      ],
      "Assigned: experiment. Only recorded: observational study.",
    ),
    section(
      "words",
      "The parts of an experiment.",
      [
        "The experimental units are what receive the treatments. People are often called subjects or participants. The explanatory variable, or factor, is what the researcher changes, and its values are the levels. The response variable is what is measured afterward.",
        table(
          "An experiment on plants",
          ["Part", "Example"],
          [
            ["Experimental units", "60 bean plants"],
            ["Explanatory variable (factor)", "Amount of water"],
            ["Levels, which are the treatments", "50 mL, 100 mL, and 150 mL a day"],
            ["Response variable", "Height after 4 weeks"],
          ],
        ),
        "With two factors, each treatment is a combination. Three amounts of water and two kinds of light make 3 × 2 = 6 treatments.",
      ],
      "Units get treatments. The response is measured after.",
    ),
    section(
      "confounding",
      "Why watching cannot prove cause.",
      [
        "Suppose that people who drink more coffee have more heart trouble. Coffee might be the cause. But people who drink more coffee may also smoke more, and smoking harms the heart. You cannot tell the two apart. Smoking is a confounding variable.",
        [
          "Name both links",
          "A confounding variable must be related to the explanatory variable and to the response. On the exam, explain each link: heavy coffee drinkers may be more likely to smoke, and smoking raises the risk of heart trouble.",
        ],
      ],
      "Confounding: linked to the explanatory variable and to the response.",
    ),
    section(
      "scope",
      "What may you claim?",
      [
        table(
          "Two questions, two permissions",
          ["If there was…", "You may…"],
          [
            [
              "Random selection from a population",
              "Apply the results to that population",
            ],
            [
              "Random assignment to treatments",
              "Say that the treatment caused the difference",
            ],
          ],
        ),
        "The two are separate. A study can have both, one, or neither. If the units were volunteers, the results apply only to people like them.",
        "A full investigative question has three parts. It names the variables. It says what will be estimated or compared. And it says to whom the answer will apply. “For adults in this city, does a daily text message increase the mean number of steps, compared with no message?” has all three.",
      ],
      "Selection lets you generalize. Assignment lets you say “caused.”",
    ),
  ],
  terms: {
    Experiment: "A study in which the researcher assigns treatments to units.",
    "Observational study":
      "A study in which the researcher records data without assigning treatments.",
    Census: "A study that collects data from every member of the population.",
    "Explanatory variable":
      "The variable that may explain a change in the response. In an experiment, it is also called a factor.",
    "Response variable": "The variable that is measured to see the effect.",
    Treatment: "A condition that is assigned to experimental units.",
    "Confounding variable":
      "A variable that is related to both the explanatory variable and the response, so that their effects cannot be told apart.",
    "Random selection": "Using chance to choose units from a population.",
    "Random assignment": "Using chance to decide which unit gets which treatment.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Read a health headline",
      body: "“People who eat breakfast are thinner.” Before you change your breakfast, ask if anyone was assigned to eat it. If not, people who eat breakfast may also sleep more, exercise more, or have more regular lives.",
      transferQuestion:
        "Name a confounding variable for breakfast and weight, and give both links.",
      feedback:
        "One example is exercise. People who exercise in the morning may be more likely to eat breakfast, and exercise also affects weight.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
