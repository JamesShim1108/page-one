// Evidence-Based Question (EBQ) practice. The three studies are invented and say so.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "EBQ: Exercise and stress",
    headline: "Use three short studies to support a claim, with ideas from the course.",
    kind: "Evidence-Based Question",
    prompt:
      "Read the three sources. Then write an argument that answers this question: Does regular exercise help students handle stress? These studies were invented for practice. They are not real publications.",
    blocks: [
      [
        "Source 1: an experiment",
        "Researchers randomly assigned 120 first-year college students to one of two groups for eight weeks. One group took a jogging class three times a week. The other group watched films about health for the same amount of time. Before final exams, all the students filled out a stress scale from 0 (none) to 40 (extreme). The mean score was 17.2 in the jogging group and 23.6 in the film group. The difference was statistically significant.",
      ],
      [
        "Source 2: a survey",
        "A survey of 900 high school students asked how many days a week they exercise and how often they feel overwhelmed. Exercise and feeling overwhelmed had a correlation of r = −0.31. Among students who exercised with friends, the correlation was −0.42. Among students who exercised alone, it was −0.19.",
      ],
      [
        "Source 3: an experiment",
        "Researchers randomly assigned 80 adults to 30 minutes of either fast walking or quiet sitting. Afterward, each person had to give a short speech without preparation. The researchers measured heart rate. During the speech, heart rate rose by a mean of 14 beats per minute in the walking group and 26 beats per minute in the sitting group. The two groups reported equal levels of nervousness before the speech.",
      ],
    ],
    parts: [
      {
        id: "a",
        ask: "Propose a specific and defensible claim, based in psychological science, that responds to the question.",
        points: [
          [
            "Claim",
            "Earn the point for a clear position that can be defended, such as “Regular exercise helps students handle stress by lowering both how much stress they feel and how strongly the body reacts.”",
          ],
        ],
        answer:
          "Regular exercise helps students handle stress, because it lowers the stress that they feel and the strength of the body’s reaction to a stressor.",
        review: ["5.1", "coping", "Coping with stress"],
      },
      {
        id: "b1",
        ask: "Support your claim with at least one piece of specific and relevant evidence from one of the sources, and cite the source.",
        points: [
          [
            "First evidence",
            "Earn the point for a specific result with its source, such as mean stress scores of 17.2 and 23.6 in Source 1.",
          ],
        ],
        answer:
          "Before final exams, students who had jogged for eight weeks had a mean stress score of 17.2, compared with 23.6 for students who had watched films (Source 1).",
        review: ["5.1", "stress", "Stress"],
      },
      {
        id: "b2",
        ask: "Explain how this evidence supports your claim, and use a psychological perspective, theory, concept, or research finding from AP Psychology.",
        points: [
          [
            "Reasoning",
            "Earn the point for explaining why the evidence supports the claim, such as pointing out that random assignment allows a conclusion about cause.",
          ],
          [
            "Course content",
            "Earn the point for applying a correct idea from the course, such as emotion-focused coping.",
          ],
        ],
        answer:
          "The students were randomly assigned, so the lower scores can be linked to the jogging. Exercise did not remove the exams, which were the stressor. It worked as emotion-focused coping, which reduces the feelings that a stressor causes. This supports the claim that exercise helps students handle stress.",
        review: ["5.1", "coping", "Kinds of coping"],
      },
      {
        id: "c1",
        ask: "Support your claim with an additional piece of specific and relevant evidence from a different source, and cite the source.",
        points: [
          [
            "Second evidence",
            "Earn the point for a specific result from another source, such as the rise of 14 and 26 beats per minute in Source 3.",
          ],
        ],
        answer:
          "During a sudden speech, heart rate rose by 14 beats per minute in people who had just walked, but by 26 in people who had been sitting (Source 3).",
        review: ["5.1", "reactions", "Reactions to stress"],
      },
      {
        id: "c2",
        ask: "Explain how this additional evidence supports your claim, and use a different psychological perspective, theory, concept, or research finding from the one in part (b) (ii).",
        points: [
          [
            "Reasoning",
            "Earn the point for explaining how the second piece of evidence supports the claim.",
          ],
          [
            "Different course content",
            "Earn the point for applying a second, different idea, such as the alarm stage of the general adaptation syndrome or the sympathetic nervous system.",
          ],
        ],
        answer:
          "A racing heart is part of the alarm stage of the general adaptation syndrome, in which the body gets ready for fight, flight, or freeze. The walking group had a smaller rise, so their alarm response was weaker. If each stressor sets off a weaker alarm, the body is under less strain, and this is one way that exercise helps people handle stress.",
        review: ["5.1", "reactions", "The general adaptation syndrome"],
      },
    ],
    alternate:
      "You can also use Source 2. The negative correlation was stronger among students who exercised with friends, −0.42, which fits the tend-and-befriend response. Remember that a correlation does not show a cause.",
    errors: [
      "Writing a claim that only repeats the question, such as “Exercise may affect stress.”",
      "Quoting a source without explaining what it shows about the claim.",
      "Using the same concept in both explanations. The second must be different.",
      "Saying that Source 2 proves that exercise lowers stress. It is a survey.",
    ],
  }),
];
