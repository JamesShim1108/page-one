// Free-response practice in the AP Environmental Science format (Question 3: analyze a
// problem and propose a solution, with calculations). Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "Two countries, two futures",
    headline:
      "Interpret population data, perform the calculations, and propose a solution.",
    kind: "Analyze a problem, with calculations",
    prompt:
      "The table compares two countries that have about the same area. Assume that no one moves into or out of either country.",
    blocks: [
      table(
        "Population data (hypothetical data)",
        ["Measure", "Country F", "Country G"],
        [
          ["Population", "12 million", "12 million"],
          ["Births per 1,000 per year", "36", "9"],
          ["Deaths per 1,000 per year", "8", "11"],
          ["Total fertility rate", "4.7", "1.4"],
          ["Infant deaths per 1,000 births", "48", "3"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the stage of the demographic transition that best describes country F.",
        points: [
          [
            "Stage",
            "Earn the point for stage 2, the transitional stage. (Its birth rate is still high, and its death rate has fallen.)",
          ],
        ],
        answer: "Country F is in stage 2, the transitional stage.",
        review: ["3.9", "using-the-model", "Placing a country in the model"],
      },
      {
        id: "a2",
        ask: "Describe the shape of the age structure diagram that you would expect for country G.",
        points: [
          [
            "Shape",
            "Earn the point for a base that is narrower than the middle, or a base that is narrow compared with the older groups.",
          ],
        ],
        answer:
          "Its base would be narrower than its middle, because few children are being born compared with the number of adults.",
        review: ["3.6", "read-the-shape", "Reading the shape"],
      },
      {
        id: "b1",
        ask: "Calculate the annual growth rate of country F, as a percent. Show your work.",
        points: [
          ["Setup", "Earn the point for (36 − 8)/1,000 × 100%, or (36 − 8) ÷ 10."],
          ["Answer", "Earn the point for 2.8% per year."],
        ],
        answer: "(36 − 8) ÷ 1,000 × 100% = 2.8% per year.",
        review: ["3.8", "growth-rate", "Growth rate"],
      },
      {
        id: "b2",
        ask: "Calculate the doubling time of the population of country F. Show your work.",
        points: [
          [
            "Doubling time",
            "Earn the point for 70 ÷ 2.8 = 25 years, or an answer consistent with part (b) (i).",
          ],
        ],
        answer: "70 ÷ 2.8 = 25 years.",
        review: ["3.8", "rule-of-70", "The rule of 70"],
      },
      {
        id: "b3",
        ask: "Calculate the population of country F 50 years from now if the growth rate does not change. Show your work.",
        points: [
          [
            "Future population",
            "Earn the point for two doublings: 12 million × 2 × 2 = 48 million.",
          ],
        ],
        answer: "50 ÷ 25 = 2 doublings, and 12 million × 2 × 2 = 48 million.",
        review: ["3.8", "rule-of-70", "The rule of 70"],
      },
      {
        id: "c",
        ask: "Explain how the infant mortality rate in country F could contribute to its high total fertility rate.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that where many babies die, parents have more children so that some will survive.",
          ],
        ],
        answer:
          "Because many babies die in their first year, parents may choose to have more children so that some will live to adulthood. This raises the average number of children per woman.",
        review: ["3.7", "what-changes-it", "What changes TFR"],
      },
      {
        id: "d",
        ask: "Propose a realistic solution that the government of country F could use to slow population growth, and explain how it would work.",
        points: [
          [
            "Solution",
            "Earn the point for a specific action, such as free secondary school for girls, or clinics that offer family planning and care for babies.",
          ],
          [
            "How it works",
            "Earn the point for a link to fertility, such as later first births and fewer reproductive years in which to have children.",
          ],
        ],
        answer:
          "The government could make secondary school free for girls and help families with the cost of books and travel. Women who remain in school longer usually start work and have their first child later. This leaves fewer years for having children, so the total fertility rate falls.",
        review: ["3.7", "what-changes-it", "What changes TFR"],
      },
      {
        id: "e",
        ask: "Describe one environmental problem that could result from rapid population growth in country F.",
        points: [
          [
            "Environmental problem",
            "Earn the point for a specific problem linked to growth, such as clearing forests for farms, using groundwater faster than it refills, or more untreated sewage in rivers.",
          ],
        ],
        answer:
          "More people need more food, so forests may be cleared for farmland. This destroys habitat and causes soil to erode.",
        review: ["3.8", "limits-on-people", "Limits on human populations"],
      },
    ],
    alternate:
      "In (b) (iii), you can also apply the growth rate each year: 12 million × (1.028)⁵⁰ ≈ 47.7 million. The rule of 70 is an estimate, so either answer is reasonable if the work is shown.",
    errors: [
      "Dividing 70 by 0.028 to obtain 2,500 years.",
      "Writing 28% as the growth rate. The rates are per 1,000 people and not per 100.",
      "Adding 100% for 50 years in part (b) (iii). Growth builds on itself, so there are two doublings.",
      "Proposing to “educate people” in part (d) without stating who, how, or why it would lower fertility.",
    ],
  }),
];
