// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "A signal, a drug, and a mutant",
    headline:
      "Interpret an experiment on a signaling pathway, and predict the effect of a mutation.",
    kind: "Long question",
    prompt:
      "Hormone H is a small protein. It binds to a receptor on liver cells and starts a pathway that raises the level of cAMP. cAMP switches on a kinase, and the cells then break down glycogen and release glucose. Researchers treated samples of liver cells in four ways. After 10 minutes, they measured cAMP inside the cells and glucose in the liquid around them. Drug D blocks the enzyme that makes cAMP. (The hormone, the drug, and the data are made up for practice.)",
    blocks: [
      table(
        "Results for normal liver cells",
        ["Treatment", "cAMP (units) ±2 SE", "Glucose released (units) ±2 SE"],
        [
          ["None", "4 ±1", "3 ±1"],
          ["Hormone H", "62 ±5", "48 ±4"],
          ["Drug D", "3 ±1", "3 ±1"],
          ["Hormone H and drug D", "5 ±2", "4 ±1"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Explain why the receptor for hormone H is on the surface of the cell and not inside it.",
        points: [
          [
            "Reason",
            "Earn the point for stating that a protein hormone is hydrophilic (or too large), so it cannot cross the hydrophobic inside of the membrane.",
          ],
        ],
        answer:
          "Hormone H is a protein. It is hydrophilic and large, so it cannot pass through the hydrophobic middle of the membrane. It has to be detected outside.",
        review: ["4.2", "reception", "Which door?"],
      },
      {
        id: "b1",
        ask: "Identify the treatment that serves as the control for the effect of hormone H, and explain why it is needed.",
        points: [
          ["Control", "Earn the point for the cells with no treatment."],
          [
            "Why",
            "Earn the point for stating that it shows how much cAMP and glucose there would be without the hormone, so that any increase can be linked to the hormone.",
          ],
        ],
        answer:
          "The untreated cells are the control. They show the levels of cAMP and glucose that the cells have in any case, so the rise in the second group can be attributed to hormone H.",
        review: ["4.3", "epinephrine", "Follow one all the way"],
      },
      {
        id: "b2",
        ask: "Describe the effect of hormone H on the release of glucose. Use the data.",
        points: [
          [
            "Effect with data",
            "Earn the point for stating that the hormone increased the glucose released from 3 to 48 units, and that the error bars do not overlap.",
          ],
        ],
        answer:
          "Hormone H increased the release of glucose from about 3 units to about 48. The ranges, 2 to 4 and 44 to 52, do not overlap, so the difference is likely to be real.",
        review: ["4.3", "epinephrine", "Follow one all the way"],
      },
      {
        id: "c",
        ask: "The researchers claim that cAMP is needed for hormone H to cause the release of glucose. Support the claim with evidence from the table and with reasoning.",
        points: [
          [
            "Evidence",
            "Earn the point for stating that with both the hormone and drug D, cAMP and glucose remained near the control level.",
          ],
          [
            "Reasoning",
            "Earn the point for stating that cAMP comes between the receptor and the kinase, so without it the kinase is not switched on and glycogen is not broken down.",
          ],
        ],
        answer:
          "When cells got both the hormone and drug D, cAMP remained at about 5 units, and only 4 units of glucose were released, about the same as in the control. The hormone was there and could bind to its receptor. But without cAMP, the kinase was not switched on, so the cells did not break down glycogen.",
        review: ["4.3", "broken", "Break one link"],
      },
      {
        id: "d1",
        ask: "In a mutant liver cell, the kinase is always active. Predict how much glucose this cell releases when it is given no hormone.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that it releases a large amount, about as much as a normal cell with hormone H.",
          ],
        ],
        answer:
          "It releases a large amount of glucose, near 48 units, even with no hormone.",
        review: ["4.3", "broken", "Break one link"],
      },
      {
        id: "d2",
        ask: "Predict whether drug D would lower the release of glucose from the mutant cell. Justify your prediction.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that the drug would have little or no effect.",
          ],
          [
            "Justification",
            "Earn the point for stating that the drug blocks a step that comes before the kinase, and that the mutant kinase does not need cAMP.",
          ],
        ],
        answer:
          "Drug D would have little effect. It stops the making of cAMP, which comes before the kinase. In the mutant, the kinase is active without cAMP, so the steps after it go on.",
        review: ["4.3", "broken", "Break one link"],
      },
    ],
    alternate:
      "In (a), you can also state that a steroid could have a receptor inside the cell, because it is hydrophobic, and that hormone H is not a steroid.",
    errors: [
      "Writing that hormone H enters the cell and becomes cAMP. The hormone remains outside.",
      "Giving the numbers in part (b2) without stating what they show.",
      "Repeating the claim in part (c) as if it were the reasoning. Explain what cAMP does.",
      "Stating in part (d2) that drug D works because it is a blocker. Ask where it blocks.",
    ],
  }),
  frq(4, 2, {
    title: "Cells that will not wait",
    headline: "Apply knowledge of checkpoints to explain a change in a cell.",
    kind: "Short question",
    prompt:
      "A researcher grows normal skin cells and mutant skin cells in dishes. She damages the DNA of both with ultraviolet light. The normal cells stop dividing for several hours, and then most of them divide again, while some die. The mutant cells go on dividing without a pause. (The study is made up for practice.)",
    parts: [
      {
        id: "a",
        ask: "Describe the role of a checkpoint in the cell cycle.",
        points: [
          [
            "Role",
            "Earn the point for stating that a checkpoint stops the cycle until certain conditions are met, such as DNA that is complete and not damaged.",
          ],
        ],
        answer:
          "A checkpoint stops the cell cycle until conditions are right. For example, a cell does not go into mitosis until its DNA has been copied and any damage has been repaired.",
        review: ["4.6", "checkpoints", "Three checkpoints"],
      },
      {
        id: "b",
        ask: "Explain why most of the normal cells began to divide again after several hours.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that the pause gave the cells time to repair their DNA, and that they could then pass the checkpoint.",
          ],
        ],
        answer:
          "During the pause, the cells repaired the damage. Once their DNA was in order, the checkpoint let them go on.",
        review: ["4.6", "checkpoints", "Three checkpoints"],
      },
      {
        id: "c",
        ask: "Predict how the DNA of the mutant cells will differ from the DNA of the normal cells after many divisions.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that the mutant cells will have more mutations or more damaged DNA.",
          ],
        ],
        answer: "The mutant cells will have collected many more mutations.",
        review: ["4.6", "failure", "When control is lost"],
      },
      {
        id: "d",
        ask: "Justify your prediction.",
        points: [
          [
            "Justification",
            "Earn the point for stating that the mutant cells copy and pass on damaged DNA, because they do not stop to repair it and do not undergo apoptosis.",
          ],
        ],
        answer:
          "The mutant cells do not stop at the checkpoint, so damage is copied in S and passed to both daughter cells. The cells with the worst damage are not removed by apoptosis either, so the mutations build up.",
        review: ["4.6", "failure", "When control is lost"],
      },
    ],
    alternate:
      "In (b), you can name p53 as a protein that holds the cycle while DNA is repaired. You do not have to, because the exam does not require the names of cyclins or CDKs.",
    errors: [
      "Stating that ultraviolet light “kills the checkpoint” in all of the cells. The normal cells still have it.",
      "Writing only “the mutant cells will get cancer.” Say what happens to the DNA first.",
      "Giving the same sentence for parts (c) and (d). A prediction says what, and a justification says why.",
    ],
  }),
];
