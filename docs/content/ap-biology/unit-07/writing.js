// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "Light mice on a dark flow",
    headline:
      "Use Hardy–Weinberg equilibrium to determine whether a population is evolving, and explain why.",
    kind: "Long question",
    prompt:
      "A lava flow of dark rock lies in a desert of pale sand. In one species of mouse, dark fur (D) is dominant to light fur (d). Researchers counted mice with dark and light fur on the lava flow in 1980 and in 2020. They also placed clay models of dark and light mice on the dark rock and counted how many were attacked by owls. (The study and the data are made up for practice.)",
    blocks: [
      table(
        "Mice on the lava flow",
        ["Year", "Dark mice", "Light mice", "Total"],
        [
          ["1980", "255", "245", "500"],
          ["2020", "455", "45", "500"],
        ],
      ),
      table(
        "Clay models attacked in one week, on dark rock",
        ["Model", "Percent attacked ±2 SE"],
        [
          ["Dark", "11 ±3"],
          ["Light", "34 ±5"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe one condition that must be met for a population to be in Hardy–Weinberg equilibrium.",
        points: [
          [
            "Condition",
            "Earn the point for any one: a large population, no migration, no new mutations, random mating, or no natural selection.",
          ],
        ],
        answer:
          "There must be no natural selection at the gene. Every genotype must have the same chance of surviving and reproducing.",
        review: ["7.5", "conditions", "Five things that must not happen"],
      },
      {
        id: "b1",
        ask: "Calculate the frequency of the d allele in 1980 and in 2020, assuming that the genotypes in each year were in the proportions p², 2pq, and q².",
        points: [
          ["1980", "Earn the point for 0.70, from √(245 ÷ 500) = √0.49."],
          ["2020", "Earn the point for 0.30, from √(45 ÷ 500) = √0.09."],
        ],
        answer:
          "Light mice are dd, so their share is q². In 1980, q² = 245 ÷ 500 = 0.49, so q = 0.70. In 2020, q² = 45 ÷ 500 = 0.09, so q = 0.30.",
        review: ["7.5", "equation", "The two equations"],
      },
      {
        id: "b2",
        ask: "Calculate the expected number of heterozygous mice in the sample of 500 from 2020.",
        points: [
          ["Heterozygotes", "Earn the point for 210, from 2 × 0.70 × 0.30 × 500."],
        ],
        answer:
          "p = 1 − 0.30 = 0.70. 2pq = 2 × 0.70 × 0.30 = 0.42. 0.42 × 500 = 210 mice.",
        review: ["7.5", "equation", "The two equations"],
      },
      {
        id: "c1",
        ask: "State whether the population evolved between 1980 and 2020, and support your answer.",
        points: [
          [
            "Evidence",
            "Earn the point for stating that it did, because the frequency of d fell from 0.70 to 0.30.",
          ],
        ],
        answer:
          "It evolved. The frequency of the d allele fell from 0.70 to 0.30, and a change in allele frequencies over generations is evolution.",
        review: ["7.4", "flow", "Gene flow"],
      },
      {
        id: "c2",
        ask: "Describe what the clay models show about attacks on the two colors. Use the error bars.",
        points: [
          [
            "Comparison",
            "Earn the point for stating that light models were attacked more often (34% and 11%), and that the ranges 29–39 and 8–14 do not overlap, so the difference is probably real.",
          ],
        ],
        answer:
          "Light models were attacked about three times as often as dark ones, 34% to 11%. The ranges, 29 to 39 and 8 to 14, do not overlap, so the difference is probably not due to chance.",
        review: ["7.11", "bank", "Insurance"],
      },
      {
        id: "c3",
        ask: "Explain how natural selection could have caused the change between 1980 and 2020.",
        points: [
          [
            "Difference in survival",
            "Earn the point for stating that owls caught more light mice on the dark rock, so dark mice were more likely to survive and reproduce.",
          ],
          [
            "Change in the population",
            "Earn the point for stating that dark mice passed on the D allele to more offspring, so D became more common and d less common over generations.",
          ],
        ],
        answer:
          "On dark rock, light mice are easier for owls to see. More of them are eaten, so dark mice leave more offspring. The offspring inherit the D allele. Over many generations, D became more common, and d became less common.",
        review: ["7.1", "change", "How to talk about it"],
      },
      {
        id: "d",
        ask: "The population on the pale sand near the flow is mostly light, and mice often move between the two places. Predict how this movement affects the frequency of the d allele on the flow.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that gene flow keeps d more common on the flow than it would otherwise be.",
          ],
        ],
        answer:
          "Light mice that move onto the flow bring d alleles with them. This gene flow keeps the frequency of d higher than selection alone would allow.",
        review: ["7.4", "flow", "Gene flow"],
      },
    ],
    alternate:
      "In (b1), you may write the answers as 70% and 30%. In (c1), you can use the change in the share of light mice, 49% to 9%, if you link it to alleles.",
    errors: [
      "Taking the square root of the share of dark mice. It includes both DD and Dd.",
      "Writing that the mice turned dark in order to hide. Explain which mice survived.",
      "Stating that the owls caused the mutation. The D allele was already there in 1980.",
      "Reporting 34% and 11% without stating what the error bars mean.",
    ],
  }),
  frq(7, 2, {
    title: "Three lizards and a gecko",
    headline: "Construct a cladogram from a table, and use it to make a prediction.",
    kind: "Short question",
    prompt:
      "A biologist compares three species of lizard with a gecko, which is the outgroup. A plus sign means that the species has a derived trait. (The species and the traits are made up for practice.)",
    blocks: [
      table(
        "Derived traits",
        ["Species", "Throat fan", "Toe pads", "Blue tail"],
        [
          ["Gecko (outgroup)", "−", "−", "−"],
          ["Lizard X", "+", "−", "−"],
          ["Lizard Y", "+", "+", "−"],
          ["Lizard Z", "+", "+", "+"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe what a node on a cladogram represents.",
        points: [
          [
            "Node",
            "Earn the point for the most recent common ancestor of the lineages that branch from it.",
          ],
        ],
        answer:
          "A node represents the most recent common ancestor of the lineages that split there.",
        review: ["7.9", "read", "How to read one"],
      },
      {
        id: "b",
        ask: "Identify the lizard that branched off first after the gecko, and explain how you know.",
        points: [
          [
            "Lizard X",
            "Earn the point for lizard X, because it shares only the throat fan with the others, and lizards Y and Z share toe pads that it lacks.",
          ],
        ],
        answer:
          "Lizard X. All three lizards have a throat fan, but only Y and Z have toe pads. Therefore, Y and Z had a common ancestor that lizard X did not share.",
        review: ["7.9", "build", "How to build one"],
      },
      {
        id: "c",
        ask: "Predict which two species have the fewest differences in their DNA.",
        points: [["Prediction", "Earn the point for lizards Y and Z."]],
        answer: "Lizards Y and Z.",
        review: ["7.6", "sequences", "The same sentences"],
      },
      {
        id: "d",
        ask: "Justify your prediction.",
        points: [
          [
            "Justification",
            "Earn the point for stating that they share the most recent common ancestor, so there has been the least time for differences to accumulate.",
          ],
        ],
        answer:
          "Y and Z share the most recent common ancestor. Their lineages have been separate for the shortest time, so fewer mutations have had time to accumulate.",
        review: ["7.6", "sequences", "The same sentences"],
      },
    ],
    alternate:
      "In (b), you may draw the cladogram, but the explanation still has to name a shared trait.",
    errors: [
      "Stating that X branched off first because it is listed first.",
      "Explaining (d) by looks. The question is about time since a common ancestor.",
      "Calling the blue tail a shared derived trait. Only one species has it, so it does not help to group them.",
    ],
  }),
];
