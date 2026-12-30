// Article Analysis Question (AAQ) practice. The study is invented and says so.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "AAQ: Praise and hard puzzles",
    headline: "Analyze a study of praise, and determine which conclusions it supports.",
    kind: "Article Analysis Question",
    prompt:
      "Read the summary of a study, and answer all six parts. This study was invented for practice. It is not a real publication.",
    blocks: [
      [
        "Introduction",
        "Teachers often praise children who do well. The researchers wanted to know whether the type of praise affects how long children keep trying when a task becomes difficult.",
      ],
      [
        "Participants",
        "The participants were 90 fourth-grade students from three public schools in one city (46 girls and 44 boys, mean age 9.6). Their parents or guardians gave written permission, and the children agreed to take part.",
      ],
      [
        "Method",
        "Each child worked alone with a researcher and solved an easy puzzle. The children were randomly assigned to one of three groups. In the first group, the researcher said, “You worked hard on that.” In the second, the researcher said, “You are smart.” In the third, the researcher said only, “You finished.” Each child was then given a puzzle that could not be solved. The researcher recorded the number of minutes that the child worked before stopping, up to 15 minutes. Afterward, the researcher told each child that the second puzzle had no solution and that no one could have finished it.",
      ],
      [
        "Results",
        "The mean time on the second puzzle was 9.8 minutes in the “worked hard” group (SD = 2.1), 6.1 minutes in the “smart” group (SD = 2.3), and 6.6 minutes in the “finished” group (SD = 2.2). The difference between the first group and each of the others was statistically significant. The difference between the second and third groups was not.",
      ],
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the research method used in the study.",
        points: [["Research method", "Earn the point for an experiment."]],
        answer:
          "The study is an experiment. The researchers controlled the type of praise and assigned the children to groups at random.",
        review: ["3.1", "two-designs", "Research designs"],
      },
      {
        id: "b",
        ask: "State the operational definition of the dependent variable.",
        points: [
          [
            "Operational definition",
            "Earn the point for the number of minutes that a child worked on the second puzzle before stopping, up to 15 minutes.",
          ],
        ],
        answer:
          "The dependent variable is how long children keep trying. It was measured as the number of minutes that a child worked on the unsolvable puzzle before stopping, up to 15 minutes.",
        review: ["3.8", "consequences", "Consequences"],
      },
      {
        id: "c",
        ask: "Describe the meaning of the statistically significant difference between the “worked hard” group and the “smart” group.",
        points: [
          [
            "Meaning of the statistic",
            "Earn the point for stating that the difference in mean time, 9.8 and 6.1 minutes, is unlikely to be due to chance alone.",
          ],
        ],
        answer:
          "Children in the “worked hard” group kept trying for a mean of 9.8 minutes, and those in the “smart” group for 6.1 minutes. A statistically significant difference is one that is unlikely to have happened by chance.",
        review: ["3.8", "consequences", "Consequences"],
      },
      {
        id: "d",
        ask: "Identify at least one ethical guideline that the researchers followed.",
        points: [
          [
            "Ethical guideline",
            "Earn the point for informed consent and assent (permission from parents, and agreement by the children) or for debriefing (telling the children that the puzzle had no solution).",
          ],
        ],
        answer:
          "The researchers debriefed the children. Afterward, they explained that the second puzzle had no solution, so no child would go home believing that he or she had failed.",
        review: ["3.1", "two-designs", "Research designs"],
      },
      {
        id: "e",
        ask: "Explain the extent to which the findings may or may not be generalizable, using specific and relevant evidence from the study.",
        points: [
          [
            "Generalizability",
            "Earn the point for a claim about who the results apply to, supported by a detail about the participants, such as their age or that they came from three schools in one city.",
          ],
        ],
        answer:
          "The findings may not apply to teenagers. The participants were in fourth grade, with a mean age of 9.6, and older students may respond to praise in a different way.",
        review: ["3.1", "two-designs", "Research designs"],
      },
      {
        id: "f",
        ask: "Explain how at least one of the findings supports or refutes the idea of positive reinforcement.",
        points: [
          [
            "Uses a finding",
            "Earn the point for a specific result, such as the longer time in the “worked hard” group or the lack of a difference between the other two groups.",
          ],
          [
            "Explains the link",
            "Earn the point for connecting the result to the definition: something pleasant is added after a behavior, and that behavior becomes more likely.",
          ],
        ],
        answer:
          "The findings support the idea when the praise is for effort. In positive reinforcement, something pleasant is added after a behavior and makes that behavior more likely. Praise for hard work followed the children’s effort, and they then worked longer, 9.8 minutes compared with 6.6 in the “finished” group. Effort was the behavior that was praised, and effort increased.",
        review: ["3.8", "consequences", "Positive reinforcement"],
      },
    ],
    alternate:
      "In (f), you can also argue that one finding refutes a simple view of praise as a reinforcer. Children who were told that they were smart did not work longer than those who were told only that they had finished.",
    errors: [
      "Calling the study a correlational study in part (a). Random assignment makes it an experiment.",
      "Writing “effort” as the operational definition in part (b) without explaining how it was measured.",
      "Stating that “significant” means large or important in part (c).",
      "Defining positive reinforcement in part (f) without using a result.",
    ],
  }),
];
