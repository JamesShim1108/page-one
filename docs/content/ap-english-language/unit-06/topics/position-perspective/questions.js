import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const v = stimulus(excerpts.voicesBell);

export const bank = build("6.1", [
  question(
    "same",
    3,
    "easy",
    "What is the difference between a position and a perspective?",
    [
      [
        "A position is a fact, and a perspective is only a feeling.",
        "Both can be defended with reasons.",
      ],
      [
        "A position is what someone thinks; a perspective is where they see it from.",
        null,
      ],
      [
        "A position belongs to a writer, and a perspective belongs to the reader.",
        "Every writer has both.",
      ],
      [
        "There is no difference, and the exam uses the two words for the same thing.",
        "The course treats them as different ideas.",
      ],
    ],
    "C",
    "Two people can hold the same position for different reasons, because their work, interests, and experience differ.",
    "Ask two questions: “What do they want?” and “Who are they?”",
  ),
  question(
    "same",
    3,
    "easy",
    "What do the driver and the doctor have in common?",
    [
      [
        "They both work for the school district.",
        "Neither one is said to work for the district.",
      ],
      [
        "They both think that the change would cost almost nothing.",
        "The driver names a serious cost.",
      ],
      [
        "They both have proof that grades would go up in the first year.",
        "Neither one mentions grades.",
      ],
      ["They both think that a later start would help students to get more sleep.", null],
    ],
    "A",
    "Each says so in the first sentence. After that, their perspectives take them to different places.",
    "Compare only their first sentences.",
    v,
  ),
  question(
    "weigh",
    3,
    "easy",
    "Which speaker gives evidence that comes from a study?",
    [
      ["The doctor, who has followed 400 students for two years", null],
      [
        "The coach, who says that no serious person supports the plan",
        "This is a claim about other people, with no evidence.",
      ],
      [
        "The driver, who says that nine more drivers would be needed",
        "This is an estimate from his work.",
      ],
      [
        "All three speakers, since each one works with students every day",
        "Experience is not the same as a study.",
      ],
    ],
    "D",
    "Only the doctor describes a study: 400 students, followed for two years.",
    "Identify a number of students and a length of time.",
    v,
  ),
  question(
    "weigh",
    3,
    "medium",
    "Why might the driver be a good source on this subject, even though he is not an expert on sleep?",
    [
      [
        "He is probably older than the other two and so has seen more changes.",
        "His age is not given.",
      ],
      [
        "He has no interest at all in what the board decides, so he must be fair.",
        "The decision would change his working day.",
      ],
      ["He knows how the change would affect the roads and the buses.", null],
      [
        "He agrees with the doctor, and two people who agree are usually right.",
        "Agreement does not prove a claim.",
      ],
    ],
    "A",
    "A source is useful for the part of the question that it can see. The driver sees the traffic.",
    "What does he know that the doctor does not?",
    v,
  ),
  question(
    "limits",
    3,
    "medium",
    "Which sentence shows the strongest sign of bias?",
    [
      ["“We would need nine more drivers.”", "This is a cost that someone could check."],
      [
        "“A later start would help students to sleep.”",
        "This is a claim that evidence can support.",
      ],
      [
        "“It did not look at students who have jobs after school.”",
        "This admits a limit, which is a sign of fairness.",
      ],
      ["“No serious person supports it.”", null],
    ],
    "C",
    "The coach refuses to consider that anyone could honestly disagree. How far a source considers other positions indicates how biased it is.",
    "Which speaker leaves no room for anyone else?",
    v,
  ),
  question(
    "limits",
    3,
    "medium",
    "The doctor says that the study “did not look at students who have jobs after school.” What is the effect of this sentence?",
    [
      [
        "It proves that the study was done badly and that its results should be thrown out.",
        "Every study has limits.",
      ],
      [
        "It makes the doctor more believable, since she shows where her evidence stops.",
        null,
      ],
      [
        "It changes her position, so that she is now against a later start for everyone.",
        "She has not taken back her claim.",
      ],
      [
        "It suggests that students who have jobs after school do not need as much sleep.",
        "She says only that they were not studied.",
      ],
    ],
    "A",
    "Careful sources name their own limits. A reader who sees this trusts the rest of what they say.",
    "Would a source that wanted to fool you have told you this?",
    v,
  ),
  question(
    "same",
    3,
    "medium",
    "A student writes, “The driver is against a later start.” What is wrong with this?",
    [
      [
        "Nothing is wrong with it, because he talks mainly about problems.",
        "He also says that the change would help.",
      ],
      [
        "It is wrong because drivers may not give opinions in public.",
        "The passage says nothing of the kind.",
      ],
      [
        "It turns a cost that he names into a position that he never states anywhere.",
        null,
      ],
      [
        "It is wrong because the driver never mentions a later start.",
        "He speaks directly of a later start.",
      ],
    ],
    "D",
    "He says that the plan would help and that it would be hard to carry out. Many people hold views like this, and they are the easiest ones to misreport.",
    "Does he ever say what the board should do?",
    v,
  ),
  question(
    "weigh",
    4,
    "medium",
    "A writer is developing an argument about whether a town should ban leaf blowers. Which source would add the most to a paragraph on health?",
    [
      ["A hospital’s study of the hearing of forty gardeners who use leaf blowers", null],
      [
        "An online comment that six thousand people have liked",
        "Many likes do not make a claim true.",
      ],
      [
        "A company that sells leaf blowers and says on its boxes that they are perfectly safe",
        "It has a reason to say so and gives no evidence.",
      ],
      [
        "A famous actor who says that the noise ruins his mornings",
        "This concerns comfort rather than health.",
      ],
    ],
    "C",
    "It is about health, comes from people who know how to measure it, and studies those who use the machines most.",
    "Match the source with the claim that it must support.",
  ),
  question(
    "limits",
    4,
    "hard",
    "A writer wants to use the doctor’s study in an essay that argues for a later start time. Which sentence best addresses the study’s limitations?",
    [
      [
        "“A study proves that every student in the country needs a later start.”",
        "The study followed 400 students and left some out.",
      ],
      [
        "“Students slept longer, and though the study left out those with jobs, they may need the hour most.”",
        null,
      ],
      [
        "“A study of 400 students supports a later start, and nothing more needs to be said about it.”",
        "The missing group is hidden from the reader.",
      ],
      [
        "“A study says that a later start helps, but it is probably wrong, like most studies.”",
        "This discards good evidence.",
      ],
    ],
    "D",
    "It names the gap and then thinks about it. This is what it means to account for a limitation.",
    "Which sentence tells the truth about the gap and still moves forward?",
    v,
  ),
  question(
    "same",
    4,
    "hard",
    "Two scientists both want a river dam removed. One studies salmon, and the other studies floods. How could a writer best use both?",
    [
      ["Quote only the one who has won more prizes.", "This wastes a second view."],
      [
        "Say that they agree, and leave out their reasons.",
        "The reasons are what makes them useful.",
      ],
      [
        "Present them as opponents, because they work in different fields and use different methods.",
        "They hold the same position.",
      ],
      [
        "Show that two people with very different concerns reach the same conclusion.",
        null,
      ],
    ],
    "C",
    "When people with different interests agree, the agreement itself is evidence.",
    "What does it mean when two people who care about different things want the same result?",
  ),
]);
