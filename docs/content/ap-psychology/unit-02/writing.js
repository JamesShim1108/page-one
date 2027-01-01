// Evidence-Based Question (EBQ) practice. The three studies are invented and say so.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "EBQ: The best way to study",
    headline: "Make a claim, and support it with two sources and two concepts.",
    kind: "Evidence-Based Question",
    prompt:
      "Using the sources provided, develop and justify an argument about how students can best remember what they study over the long term. These studies were invented for practice. They are not real publications.",
    blocks: [
      [
        "Source 1",
        "Researchers gave 80 high school students a passage about ocean currents. Half of the students were randomly assigned to read the passage four times. The other half read it once and then tried three times to write down what they remembered, without looking. One week later, all of the students took the same test. The mean score was 54% in the group that read again and 71% in the group that wrote from memory.",
      ],
      [
        "Source 2",
        "Researchers randomly assigned 120 college students to study 40 Swahili words in one of two ways. One group studied for 60 minutes on one day. The other group studied for 20 minutes on each of three days, two days apart. Two weeks after the last session, the first group remembered a mean of 14 words, and the second group remembered a mean of 23 words.",
      ],
      [
        "Source 3",
        "Researchers showed 64 adults a list of 30 words. Participants were randomly assigned to decide whether each word was in capital letters or whether it would fit in a given sentence. They were then asked, without warning, to write down as many words as they could. The mean was 6 words in the capital letters group and 13 words in the sentence group.",
      ],
    ],
    parts: [
      {
        id: "a",
        ask: "Propose a specific and defensible claim, based in psychological science, that responds to the question.",
        points: [
          [
            "Claim",
            "Earn the point for a claim that answers the question and can be argued, such as naming one or more ways of studying that improve long-term memory. Restating the question does not earn the point.",
          ],
        ],
        answer:
          "Students remember more over the long term when they spread out their study sessions and practice recalling the material from memory.",
        review: ["2.4", "spacing", "Spacing"],
      },
      {
        id: "b1",
        ask: "Support your claim using at least one piece of specific and relevant evidence from one of the sources. Name the source.",
        points: [
          [
            "First evidence",
            "Earn the point for a specific result from a named source that supports the claim.",
          ],
        ],
        answer:
          "In Source 1, students who wrote from memory scored a mean of 71% a week later, and students who read the passage again scored 54%.",
        review: ["2.6", "retrieval-practice", "Retrieval practice"],
      },
      {
        id: "b2",
        ask: "Explain how the evidence from part (b) (i) supports your claim, using a psychological perspective, theory, concept, or research finding learned in AP Psychology.",
        points: [
          [
            "Explains the evidence",
            "Earn the point for stating why the evidence supports the claim, and not only repeating it.",
          ],
          [
            "Applies a concept",
            "Earn the point for using a course concept correctly, such as the testing effect.",
          ],
        ],
        answer:
          "This shows the testing effect. Recalling information strengthens the memory and makes it easier to retrieve later, while reading again only makes the text feel familiar. The two groups spent time on the same passage, so the way they practiced explains the difference.",
        review: ["2.6", "retrieval-practice", "Retrieval practice"],
      },
      {
        id: "c1",
        ask: "Support your claim using an additional piece of specific and relevant evidence from a different source. Name the source.",
        points: [
          [
            "Second evidence",
            "Earn the point for a specific result from a source that you did not use in part (b).",
          ],
        ],
        answer:
          "In Source 2, students who studied on three different days remembered a mean of 23 words after two weeks. Students who studied for the same total time on one day remembered 14.",
        review: ["2.4", "spacing", "Spacing"],
      },
      {
        id: "c2",
        ask: "Explain how the evidence from part (c) (i) supports your claim, using a different psychological perspective, theory, concept, or research finding than the one you used in part (b) (ii).",
        points: [
          [
            "Explains the evidence",
            "Earn the point for stating why this evidence supports the claim.",
          ],
          [
            "Applies a different concept",
            "Earn the point for a second course concept, such as the spacing effect or levels of processing, used correctly.",
          ],
        ],
        answer:
          "This shows the spacing effect. Both groups studied for 60 minutes, so the amount of time cannot explain the result. When practice is distributed, some forgetting happens between sessions, and bringing the information back each time stores it more firmly than massed practice does.",
        review: ["2.4", "spacing", "Spacing"],
      },
    ],
    alternate:
      "Another strong claim is that students remember more when they think about meaning. Source 3 supports it through levels of processing: judging whether a word fits a sentence is deep processing, and checking for capital letters is shallow.",
    errors: [
      "Making a claim that is too broad, such as “studying helps memory.”",
      "Using the same source, or the same concept, in parts (b) and (c).",
      "Describing a study without naming its source.",
      "Naming a concept without explaining how it accounts for the result.",
    ],
  }),
];
