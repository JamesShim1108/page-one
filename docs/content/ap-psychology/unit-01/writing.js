// Article Analysis Question (AAQ) practice. The study is invented and says so.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "AAQ: Short sleep and reaction time",
    headline: "Read one study, and analyze its method, ethics, and findings.",
    kind: "Article Analysis Question",
    prompt:
      "Read the summary of a study, and answer all six parts. This study was invented for practice. It is not a real publication.",
    blocks: [
      [
        "Introduction",
        "Many people sleep less during the school week than on weekends. The researchers wanted to know whether several short nights in a row slow a person’s responses.",
      ],
      [
        "Participants",
        "The participants were 60 students at one large public university in the United States (38 women and 22 men, mean age 19.8). They volunteered in return for course credit.",
      ],
      [
        "Method",
        "Before the study began, participants read about the procedure and possible discomfort and signed a form agreeing to take part. They were told that they could leave at any time. Each participant was randomly assigned to sleep for 8 hours or for 5 hours a night in a sleep laboratory for five nights. On the sixth morning, each participant sat at a computer and pressed a key as soon as a light appeared. The computer recorded the time in milliseconds between the light and the key press for 50 trials. At the end, the researchers explained the purpose of the study and answered questions.",
      ],
      [
        "Results",
        "The mean reaction time was 262 milliseconds (SD = 24) in the 8-hour group and 318 milliseconds (SD = 41) in the 5-hour group. The difference was statistically significant.",
      ],
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the research method used in the study.",
        points: [["Research method", "Earn the point for an experiment."]],
        answer:
          "The study is an experiment. The researchers controlled how long participants slept and assigned them to groups at random.",
        review: ["1.5", "why-sleep-and-dream", "Why we sleep"],
      },
      {
        id: "b",
        ask: "State the operational definition of reaction time in the study.",
        points: [
          [
            "Operational definition",
            "Earn the point for the number of milliseconds between the appearance of the light and the key press.",
          ],
        ],
        answer:
          "Reaction time was the number of milliseconds between the moment when the light appeared and the moment when the participant pressed the key.",
        review: ["1.5", "why-sleep-and-dream", "Why we sleep"],
      },
      {
        id: "c",
        ask: "Describe what the standard deviations show about the reaction times of the two groups.",
        points: [
          [
            "Meaning of the statistic",
            "Earn the point for stating that reaction times varied more in the 5-hour group (41) than in the 8-hour group (24).",
          ],
        ],
        answer:
          "The standard deviation was 41 in the 5-hour group and 24 in the 8-hour group. Therefore, reaction times were more spread out around the mean in the group that slept less.",
        review: ["1.5", "why-sleep-and-dream", "Why we sleep"],
      },
      {
        id: "d",
        ask: "Identify at least one ethical guideline that the researchers followed.",
        points: [
          [
            "Ethical guideline",
            "Earn the point for one guideline with evidence from the study: informed consent (the signed form), the right to withdraw (they could leave at any time), or debriefing (the explanation at the end).",
          ],
        ],
        answer:
          "The researchers obtained informed consent. Participants read about the procedure and possible discomfort and signed a form before the study began.",
        review: ["1.5", "why-sleep-and-dream", "Why we sleep"],
      },
      {
        id: "e",
        ask: "Explain the extent to which the findings may or may not be generalizable, using specific and relevant evidence from the study.",
        points: [
          [
            "Generalizability",
            "Earn the point for a claim about who the results apply to, supported by a detail about the participants, such as their age or that they came from one university.",
          ],
        ],
        answer:
          "The findings may not apply to older adults or children. All of the participants were students at one university, with a mean age of 19.8, and people of other ages may respond differently to short sleep.",
        review: ["1.5", "why-sleep-and-dream", "Why we sleep"],
      },
      {
        id: "f",
        ask: "Explain how at least one of the findings supports or refutes the idea that sleep restores resources that are used up during the day.",
        points: [
          [
            "Uses a finding",
            "Earn the point for a specific result, such as the slower mean reaction time in the 5-hour group.",
          ],
          [
            "Explains the link",
            "Earn the point for connecting the result to restoration: with less sleep, the resources needed for quick responses were not fully restored.",
          ],
        ],
        answer:
          "The findings support this idea. After five nights of 5 hours, the mean reaction time was 318 milliseconds, compared with 262 milliseconds after 8 hours. If sleep restores the body and brain, then people who sleep less begin the day with fewer resources. That would explain why they were slower to respond.",
        review: ["1.5", "why-sleep-and-dream", "Why we sleep"],
      },
    ],
    alternate:
      "In (e), you can also argue that the results do generalize to a limited group, such as college students at large universities, because the participants came from that group.",
    errors: [
      "Defining reaction time as “how fast they were” in part (b). An operational definition says how it was measured.",
      "Giving a dictionary definition of standard deviation in part (c) without using the two values.",
      "Naming random assignment in part (d). It is part of the design and not an ethical guideline.",
      "Repeating a result in part (f) without explaining how it connects to restoration.",
    ],
  }),
];
