import { bank as build, question, stimulus, table } from "../../../kit.js";

const colds = stimulus(
  table(
    "Volunteers who were given drops containing a cold virus (data made up for practice)",
    ["Reported stress during the past year", "Number of volunteers", "Developed a cold"],
    [
      ["Low", "120", "27%"],
      ["Medium", "130", "36%"],
      ["High", "110", "47%"],
    ],
  ),
);

export const bank = build("5.1", [
  question(
    "coping",
    1,
    "easy",
    "Ravi is worried about a class project, so he makes a list of tasks and starts on the first one. Which coping strategy is he using?",
    [
      [
        "Emotion-focused coping",
        "He is working on the project rather than on his feelings.",
      ],
      ["Problem-focused coping", null],
      ["Tend-and-befriend", "He is not caring for others or looking for company."],
      ["The alarm stage", "This is a reaction of the body rather than a way of coping."],
    ],
    "A",
    "He deals with the cause of the stress by working on it.",
    "Determine what the action is aimed at. A list of tasks is aimed at the project.",
  ),
  question(
    "stress",
    1,
    "easy",
    "A singer feels nervous energy before a concert, and it helps her perform well. Of which concept is this an example?",
    [
      ["Distress", "Distress harms and does not help."],
      ["An adverse childhood experience", "This is a serious stressor early in life."],
      ["Exhaustion", "This is the last stage of long-lasting stress."],
      ["Eustress", null],
    ],
    "A",
    "Eustress is stress that motivates and improves performance.",
    "“Eu-” means good.",
  ),
  question(
    "reactions",
    1,
    "easy",
    "In which stage of the general adaptation syndrome is a person most likely to become ill?",
    [
      ["Exhaustion", null],
      ["Alarm", "The body has just begun to respond."],
      ["Resistance", "The body is using its resources but has not run out."],
      ["Recovery", "This is not one of the three stages."],
    ],
    "C",
    "After stress has gone on for a long time, the body’s resources are used up.",
    "In resistance the body is still coping. In exhaustion it no longer can.",
  ),
  question(
    "coping",
    1,
    "medium",
    "After her grandfather’s death, Nora cannot change what happened. She talks with friends about her sadness and listens to calm music. Which of the following statements is most accurate?",
    [
      [
        "She is using problem-focused coping, because talking solves the problem.",
        "The loss cannot be solved.",
      ],
      [
        "She is in the alarm stage, because she is talking with friends.",
        "The alarm stage is a sudden response of the body.",
      ],
      [
        "She is using emotion-focused coping, which suits a stressor that cannot be changed.",
        null,
      ],
      [
        "She is showing eustress, because music is pleasant.",
        "A loss is not a stressor that motivates.",
      ],
    ],
    "A",
    "She works on her feelings. When the stressor cannot be removed, this can be the more helpful way.",
    "Match the type of coping with how much control the person has.",
  ),
  question(
    "stress",
    3,
    "medium",
    "Based on the table, which of the following conclusions is best supported?",
    [
      [
        "Stress causes colds, because the high-stress group had the most.",
        "Stress was reported rather than assigned, so cause is not shown.",
      ],
      ["People with more stress were more likely to develop a cold.", null],
      [
        "Low stress protects a person completely from colds.",
        "27% of the low-stress group developed a cold.",
      ],
      ["Most volunteers with high stress developed a cold.", "47% is less than half."],
    ],
    "A",
    "The percent rises from 27% to 36% to 47% as reported stress rises.",
    "All of them received the virus, but their stress was not controlled by the researchers. Therefore, this is a relationship.",
    colds,
  ),
  question(
    "reactions",
    1,
    "medium",
    "A new nurse works long shifts for months. At first she felt alert and worked fast. Lately she is always tired and has had three infections. Which change does this illustrate?",
    [
      [
        "From alarm to eustress",
        "Eustress is a helpful type of stress rather than a stage.",
      ],
      ["From exhaustion to alarm", "Alarm comes first."],
      [
        "From tend-and-befriend to fight-or-flight",
        "The information provided does not show caring for others as a response to stress.",
      ],
      ["From resistance to exhaustion", null],
    ],
    "B",
    "She kept going for a long time, and then her resources ran out. Frequent illness is a sign of exhaustion.",
    "Use the order alarm, resistance, exhaustion, and place the illness in the last stage.",
  ),
  question(
    "reactions",
    1,
    "medium",
    "During a power failure, Ms. Lopez checks on her older neighbors and invites them to sit together. Which idea does her behavior show best?",
    [
      ["The tend-and-befriend response", null],
      [
        "The fight-flight-freeze response",
        "She does not attack, escape, or become still.",
      ],
      ["The exhaustion stage", "She has energy to help others."],
      ["An adverse childhood experience", "This is a serious stressor in childhood."],
    ],
    "B",
    "Under stress, she cares for others and brings them together.",
    "Tend means care for. Befriend means look for company.",
  ),
  question(
    "coping",
    2,
    "medium",
    "A researcher believes that problem-focused coping lowers stress when people have control over a stressor. Which design would test this best?",
    [
      [
        "Ask adults which type of coping they prefer to use.",
        "A preference does not show an effect on stress.",
      ],
      [
        "Observe one student who uses problem-focused coping for a semester.",
        "One case cannot show a general effect.",
      ],
      [
        "Randomly assign people to learn one type of coping for a task that they can control, and measure their stress.",
        null,
      ],
      [
        "Compare the stress of people who chose different types of coping in past years.",
        "People who choose different kinds may differ in other ways as well.",
      ],
    ],
    "D",
    "Random assignment makes the groups alike, so a difference in stress can be linked to the type of coping.",
    "The claim is about an effect, so it needs an experiment.",
  ),
  question(
    "stress",
    1,
    "hard",
    "A counselor says, “A high number of adverse childhood experiences means that a child will be ill as an adult.” What is the best correction?",
    [
      ["ACEs have no relationship with health later in life.", "Research finds a link."],
      ["ACEs raise the risk, but other factors, such as support, also matter.", null],
      [
        "ACEs affect mental health but never physical health.",
        "They are linked with both.",
      ],
      [
        "ACEs matter only if they happen after the age of 18.",
        "They are defined as experiences before 18.",
      ],
    ],
    "C",
    "A higher risk is not a certain result. Caring adults and good support lower the risk.",
    "Watch for words such as “will” and “means that.” The evidence is about risk.",
  ),
  question(
    "stress",
    4,
    "hard",
    "A company claims that its quiet room lowers workers’ blood pressure. Which evidence would best support the claim?",
    [
      [
        "Workers say that they enjoy using the quiet room.",
        "Enjoyment is not a measure of blood pressure.",
      ],
      [
        "Workers who use the room are younger than those who do not.",
        "This offers another explanation for any difference.",
      ],
      [
        "Blood pressure in the company is lower than the national average.",
        "It may have been lower before the room was built.",
      ],
      [
        "Workers assigned at random to use it had a greater drop in blood pressure than others.",
        null,
      ],
    ],
    "C",
    "Random assignment and a comparison group rule out other explanations, such as age.",
    "Look for the same outcome as in the claim, and for a fair comparison.",
  ),
]);
