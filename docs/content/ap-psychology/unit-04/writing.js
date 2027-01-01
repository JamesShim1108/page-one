// Article Analysis Question (AAQ) practice. The study is invented and says so.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "AAQ: What the neighbors do",
    headline:
      "Analyze a study of social norms, and determine which conclusions it supports.",
    kind: "Article Analysis Question",
    prompt:
      "Read the summary of a study, and answer all six parts. This study was invented for practice. It is not a real publication.",
    blocks: [
      [
        "Introduction",
        "Many cities ask people to recycle more. The researchers wanted to know whether telling people what their neighbors do would work better than giving them facts about waste.",
      ],
      [
        "Participants",
        "The participants were 240 households in one apartment complex near a large university. Most of the residents were graduate students (mean age 27.4). Each household agreed to take part in “a study of building services.”",
      ],
      [
        "Method",
        "The households were randomly assigned to one of three groups. Each received a card on its door once a week for four weeks. The first group’s card said, “Most of your neighbors recycle every week. Join them.” The second group’s card gave facts about how recycling reduces waste. The third group’s card had only the collection schedule. The researchers weighed the recycling bin of each household every week. When the study ended, every household received a letter that explained its true purpose and offered to remove its data.",
      ],
      [
        "Results",
        "The mean weight of recycling per household per week was 4.1 kilograms in the “neighbors” group (SD = 1.0), 2.9 kilograms in the “facts” group (SD = 1.1), and 2.7 kilograms in the “schedule” group (SD = 0.9). The difference between the “neighbors” group and each of the others was statistically significant. The difference between the “facts” and “schedule” groups was not.",
      ],
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the research method used in the study.",
        points: [["Research method", "Earn the point for an experiment."]],
        answer:
          "The study is an experiment. The researchers controlled which card each household received and assigned the households at random.",
        review: ["4.3", "norms-and-influence", "Norms and influence"],
      },
      {
        id: "b",
        ask: "State the operational definition of the dependent variable.",
        points: [
          [
            "Operational definition",
            "Earn the point for the weight, in kilograms, of the recycling in a household’s bin each week.",
          ],
        ],
        answer:
          "The dependent variable is how much a household recycles. It was measured as the weight, in kilograms, of the recycling in its bin each week.",
        review: ["4.3", "norms-and-influence", "Norms and influence"],
      },
      {
        id: "c",
        ask: "Describe the meaning of the difference in the means of the “neighbors” group and the “facts” group.",
        points: [
          [
            "Meaning of the statistic",
            "Earn the point for stating that households in the “neighbors” group recycled more on average, 4.1 compared with 2.9 kilograms per week, and that this difference is unlikely to be due to chance.",
          ],
        ],
        answer:
          "On average, households that read about their neighbors recycled 4.1 kilograms per week, 1.2 kilograms more than those that read facts. The difference is statistically significant, so it is unlikely to have happened by chance.",
        review: ["4.3", "norms-and-influence", "Norms and influence"],
      },
      {
        id: "d",
        ask: "Identify at least one ethical guideline that the researchers followed.",
        points: [
          [
            "Ethical guideline",
            "Earn the point for debriefing (explaining the true purpose at the end), for letting households withdraw their data, or for obtaining agreement to take part.",
          ],
        ],
        answer:
          "The researchers debriefed the participants. At the end, every household received a letter that explained the true purpose of the study.",
        review: ["4.3", "norms-and-influence", "Ethics in studies of influence"],
      },
      {
        id: "e",
        ask: "Explain the extent to which the findings may or may not be generalizable, using specific and relevant evidence from the study.",
        points: [
          [
            "Generalizability",
            "Earn the point for a claim about who the results apply to, supported by a detail about the participants, such as their age, their being graduate students, or their living in one apartment complex.",
          ],
        ],
        answer:
          "The findings may not apply to families in houses in the country. The participants lived close together in one apartment complex, and most were graduate students, so their neighbors may have mattered more to them than neighbors do to other people.",
        review: ["4.3", "in-groups", "People in groups"],
      },
      {
        id: "f",
        ask: "Explain how at least one of the findings supports or refutes the idea of normative social influence.",
        points: [
          [
            "Uses a finding",
            "Earn the point for a specific result, such as the higher mean in the “neighbors” group or the lack of a difference between the other two groups.",
          ],
          [
            "Explains the link",
            "Earn the point for connecting the result to the definition: people go along with others in order to be accepted.",
          ],
        ],
        answer:
          "The findings support the idea. In normative social influence, people go along with a group in order to fit in and be accepted. The card about neighbors gave no reasons to recycle and only said what the group did. Those households still recycled the most, 4.1 kilograms per week, while facts did little better than a schedule.",
        review: ["4.3", "norms-and-influence", "Normative influence"],
      },
    ],
    alternate:
      "In (f), you can also argue that the result does not settle the question. Households might have copied their neighbors because they thought that the neighbors knew best, which would be informational influence.",
    errors: [
      "Writing “recycling” in part (b) without explaining how it was measured.",
      "Naming random assignment as an ethical guideline in part (d). It is part of the design.",
      "Stating in part (e) only that the sample was small. Use a detail about who the participants were.",
      "Defining normative influence in part (f) without using a number or a comparison from the results.",
    ],
  }),
];
