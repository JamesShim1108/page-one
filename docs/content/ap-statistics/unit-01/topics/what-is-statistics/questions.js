import { bank as build, question } from "../../../kit.js";

export const bank = build("1.1", [
  question(
    "population-and-sample",
    2,
    "easy",
    "A park has about 3,000 oak trees. A ranger measures the height of 45 of them. What is the sample?",
    [
      ["The 3,000 oak trees in the park", "This is the population."],
      ["The 45 oak trees that were measured", null],
      ["The height of an oak tree", "This is what was measured."],
      [
        "All of the trees in the park, of every kind",
        "The study concerns oak trees only.",
      ],
    ],
    "A",
    "The sample is the part of the population that gives you data.",
    "Determine which trees the ranger actually measured.",
  ),
  question(
    "population-and-sample",
    2,
    "easy",
    "Why do people usually study a sample instead of the entire population?",
    [
      [
        "The population may be too large, or it may be too difficult to measure it all.",
        null,
      ],
      [
        "A sample always gives exactly the same result as the population.",
        "A sample gives an estimate, and it can differ.",
      ],
      [
        "The population does not have any data.",
        "It does, but collecting all of it may not be practical.",
      ],
      [
        "A sample does not need an investigative question.",
        "Every study starts with a question.",
      ],
    ],
    "B",
    "Measuring everyone can cost too much, take too long, or destroy what is measured.",
    "A sample is useful because it is practical rather than because it is perfect.",
  ),
  question(
    "good-questions",
    1,
    "easy",
    "Which is an investigative question that could be answered with a statistical study?",
    [
      [
        "What is the capital of Texas, and where is it on a map?",
        "This has one answer that you can look up.",
      ],
      ["Is 91 a prime number?", "This is settled by mathematics rather than by data."],
      ["When does the next bus leave?", "This has one answer on a schedule."],
      ["How far do students at this school travel to class?", null],
    ],
    "C",
    "Distances vary from student to student, and you could collect them.",
    "Identify a question whose answers would differ from one person to the next.",
  ),
  question(
    "context",
    4,
    "medium",
    "A sample of 80 bus riders in a city waited an average of 11 minutes. Which of the following conclusions is best stated in context?",
    [
      [
        "The average was 11.",
        "This does not name the group, the variable, or the units.",
      ],
      [
        "Every bus rider in the entire city waits for exactly 11 minutes.",
        "An average does not describe each person.",
      ],
      ["The 80 riders waited an average of 11 minutes for a bus.", null],
      [
        "The sample proves that the buses are late.",
        "The information provided does not indicate when the buses were due.",
      ],
    ],
    "A",
    "It names the group, the variable, and the units, and it claims no more than the data show.",
    "Context means who, what, and in which units.",
  ),
  question(
    "good-questions",
    1,
    "medium",
    "A student wants to study screen time. Which change most improves the question “Do kids use screens too much?”",
    [
      ["Is it bad that children use screens so much?", "This still asks for an opinion."],
      ["How many hours a day do our seventh graders use a phone?", null],
      ["Why are screens so popular?", "This does not say what to measure."],
      [
        "Do you personally think that you use screens too much each day?",
        "This asks one person for an opinion.",
      ],
    ],
    "D",
    "It names a population and a variable that can be measured.",
    "A good question tells you exactly what to record and about whom.",
  ),
  question(
    "good-questions",
    1,
    "medium",
    "A researcher collects data to see if a vitamin improves memory. It does not. She then searches the data and notices that the vitamin group had fewer colds, and she reports that as the purpose of the study. What is the problem?",
    [
      ["She changed the question after she saw the results.", null],
      [
        "She should have used a sample instead of a population.",
        "Nothing says that she studied a whole population.",
      ],
      [
        "She should not have collected any data about colds.",
        "Collecting it is acceptable. The trouble is how she used it.",
      ],
      [
        "She should have kept searching for a second result.",
        "This would make the problem worse.",
      ],
    ],
    "C",
    "With enough searching, some difference will appear by chance. The question must come first.",
    "Determine what was decided before the data and what was decided after.",
  ),
  question(
    "population-and-sample",
    2,
    "hard",
    "A company wants to know how long its light bulbs last. It lights 100 bulbs until they burn out. Why would a study of the entire population make no sense here?",
    [
      [
        "The bulbs would all last for the same time.",
        "If this were true, no study would be needed, but times vary.",
      ],
      [
        "The company does not know how many bulbs it made.",
        "It could count them, and that is not the main problem.",
      ],
      [
        "A study of a population cannot answer a question.",
        "It can, when everyone can be measured.",
      ],
      ["Testing every bulb would leave none to sell.", null],
    ],
    "B",
    "The test destroys the bulb, so the company must learn from a sample.",
    "Consider what happens to a bulb once it has been tested.",
  ),
  question(
    "population-and-sample",
    2,
    "hard",
    "A school newspaper surveys 50 students from the honors classes about how much homework they complete. The article says, “Students at our school do 3 hours a night.” What is the error in this claim?",
    [
      [
        "Fifty students are not enough to calculate an average.",
        "You can find the average of 50 numbers.",
      ],
      [
        "Homework time is not something that can be measured.",
        "It can be measured in hours.",
      ],
      ["The sample came from one group and may not represent all students.", null],
      [
        "The article should have given the number of days in the school year.",
        "This would not fix the claim.",
      ],
    ],
    "A",
    "Students in honors classes may have more homework than other students, so the sample does not stand for the entire school.",
    "Compare the group that was asked with the group in the claim.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "context",
    4,
    "easy",
    "A sample of 45 pine trees in a park has a mean height of 14.2 meters. Which statement gives this result in context?",
    [
      [
        "The mean height of all the pine trees in the park is 14.2 meters.",
        "The result describes the 45 trees in the sample, not every tree in the park.",
      ],
      [
        "The mean is 14.2, and the number of values is 45.",
        "This leaves out the trees, the variable, and the units.",
      ],
      ["The mean height of the 45 pine trees in the sample is 14.2 meters.", null],
      [
        "The sample averaged 14.2 meters.",
        "This does not say what was measured or what was sampled.",
      ],
    ],
    "A",
    "A statement in context names the group, the variable, and the units.",
    "Check for three things: who or what, which variable, and which units.",
    { bookOnly: true },
  ),
]);
