// Original practice questions for Topic 8.9. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.johnsonGreatSociety };

export const bank = topicBank("8.9", [
  mc(
    "q01",
    "the-program",
    "1.A",
    "Medicare, created in 1965, provides",
    2,
    "health insurance for older Americans",
    [
      ["loans for small farms", "This was the work of other programs."],
      ["free college for every veteran", "The G.I. Bill had paid for veterans."],
      [
        "a guaranteed yearly income for all families with children",
        "Such a plan was discussed but never passed.",
      ],
    ],
    "Medicaid, passed in the same year, covers many people with low incomes.",
    "The “yearly income” choice is plausible because it was debated a few years later, but it did not become law.",
    { kc: ["KC-8.2.III.B.i"] },
  ),
  mc(
    "q02",
    "the-program",
    "1.B",
    "Which of the following statements best describes the thinking behind the Great Society?",
    0,
    "A rich nation could use government to end poverty and discrimination",
    [
      [
        "The nation was too poor to help those in need",
        "The 1960s were years of growth.",
      ],
      [
        "Poverty would go away if government did nothing",
        "This was the view of critics.",
      ],
      [
        "The federal government should give all of its duties back to the states and the churches",
        "It took on more duties.",
      ],
    ],
    "President Johnson hoped to finish what the New Deal had begun.",
    "The “did nothing” choice is plausible because it was also a theory about poverty, but it was the opposite one.",
    { kc: ["KC-8.2.III.A"] },
  ),
  mc(
    "q03",
    "the-program",
    "5.A",
    "The Great Society differed from the New Deal mainly because it",
    3,
    "was launched during good times and not during a depression",
    [
      ["used the federal government to help people", "Both did this."],
      ["was opposed by conservatives", "So was the New Deal."],
      [
        "was carried out by a Democratic president who had a large majority in both houses of Congress",
        "This was true of both.",
      ],
    ],
    "Johnson spoke of the poverty that was left in the middle of plenty.",
    "The “used the federal government” choice is plausible because it is the heart of both programs, but the question asks for a difference.",
    { r: "comparison", kc: ["KC-8.2.III.B.i"] },
  ),
  mc(
    "q04",
    "immigration-1965",
    "1.A",
    "The Immigration and Nationality Act of 1965",
    1,
    "ended the quotas based on national origin",
    [
      ["closed the nation to all immigrants", "Immigration rose after it."],
      ["favored people from northern Europe", "The older system had done so."],
      [
        "limited immigration to people who already had a college degree and spoke English",
        "Family ties counted most.",
      ],
    ],
    "It gave preference to relatives of people already here and to workers with needed skills.",
    "The “college degree” choice is plausible because skills did count, but they were only one way to enter.",
    { lo: "K", kc: ["KC-8.3.I.C"] },
  ),
  mc(
    "q05",
    "immigration-1965",
    "5.B",
    "Which of the following was a major effect of the 1965 law that its supporters had not expected?",
    2,
    "Most new immigrants came from Asia and Latin America",
    [
      ["Most new immigrants came from Germany", "The share from Europe fell."],
      [
        "The number of immigrants fell to almost nothing",
        "Immigration went up after 1965.",
      ],
      ["The nation soon went back to the quotas of 1924", "They were not brought back."],
    ],
    "Family members could sponsor others, and so new communities grew quickly.",
    "The “Germany” choice is plausible because supporters did think that Europeans would use the new system most, but this did not happen.",
    { r: "causation", lo: "K", kc: ["KC-8.3.I.C"] },
  ),
  mc(
    "q06",
    "limits",
    "5.B",
    "Which of the following did the most to weaken support for the Great Society?",
    0,
    "The cost of the war in Vietnam and a reaction against federal programs",
    [
      ["A sudden fall in the number of older Americans", "Their number was rising."],
      ["A ruling by the Supreme Court that ended Medicare", "There was no such ruling."],
      [
        "The end of poverty in every state by 1968, which made the programs seem useless",
        "Poverty fell but did not end.",
      ],
    ],
    "Johnson tried to pay for both “guns and butter,” and prices began to rise.",
    "The “end of poverty” choice is plausible because the poverty rate did fall a good deal, but millions were still poor.",
    { r: "causation", kc: ["KC-8.2.II.C"] },
  ),
  mc(
    "q07",
    "limits",
    "3.B",
    "Which evidence would best support the claim that the Great Society had lasting effects?",
    3,
    "Medicare still covers tens of millions of people today",
    [
      [
        "Johnson won the election of 1964 by a wide margin",
        "This came before most of the laws.",
      ],
      ["Some programs were cut in the 1980s", "This would support the opposite claim."],
      [
        "Many members of Congress gave long speeches about the bills in the spring of 1965",
        "Speeches are not effects.",
      ],
    ],
    "A program that is still in use after sixty years is strong evidence of a lasting effect.",
    "The “election” choice is plausible because the victory made the laws possible, but it is a cause rather than an effect.",
    { kc: ["KC-8.2.II.C"] },
  ),
  mc(
    "q08",
    "immigration-1965",
    "4.B",
    "The passage of the 1965 immigration law is best understood in the context of",
    1,
    "the civil rights movement, which had made laws based on race or origin harder to defend",
    [
      ["the Red Scare of 1919", "This had helped to bring in the quotas."],
      [
        "a great shortage of workers during World War II",
        "This had led to the Bracero Program.",
      ],
      [
        "the closing of the frontier in 1890, which had left no more land for newcomers",
        "This was long before.",
      ],
    ],
    "It came in the same two years as the Civil Rights Act and the Voting Rights Act.",
    "The “World War II” choice is plausible because the war did begin to change views on immigration, but the law came twenty years later.",
    { lo: "K", kc: ["KC-8.3.I.C"] },
  ),
  mc(
    "t01",
    "the-program",
    "3.A",
    "In the excerpt, Johnson argues that a great society should be judged by",
    2,
    "the quality of its people’s lives and not only by its wealth",
    [
      ["the size of its army and navy", "He does not mention them."],
      [
        "the number of goods that its factories can make",
        "He sets quality above quantity.",
      ],
      [
        "its success in returning to the simple life of the past, before cities and industry",
        "He looks to the future.",
      ],
    ],
    "He wants people to be “more concerned with the quality of their goals than the quantity of their goods.”",
    "The “number of goods” choice is plausible because he does mention abundance, but he treats it as a base rather than as the goal.",
    { ...T, kc: ["KC-8.2.III.B.i"] },
  ),
  mc(
    "t02",
    "the-program",
    "5.B",
    "Which law most directly carried out a goal that is stated in the excerpt?",
    1,
    "The Civil Rights Act of 1964",
    [
      [
        "The National Security Act of 1947",
        "This established the CIA and the Defense Department.",
      ],
      ["The Neutrality Act of 1935", "This was about foreign wars."],
      [
        "The Taft-Hartley Act, which limited the power of labor unions after World War II",
        "This was in 1947, and it was not a goal of his.",
      ],
    ],
    "He calls for “an end to poverty and racial injustice.”",
    "The “National Security” choice is plausible because it was also a large federal law of the postwar years, but it dealt with defense.",
    { ...T, r: "causation", kc: ["KC-8.2.III.B.i"] },
  ),
  mc(
    "t03",
    "limits",
    "5.A",
    "Which of the following would have been most likely to disagree with the view of government in the excerpt?",
    0,
    "Barry Goldwater, the Republican candidate in 1964",
    [
      [
        "Franklin Roosevelt, who had led the New Deal",
        "Johnson admired him and used his methods.",
      ],
      [
        "Michael Harrington, who wrote about poverty",
        "He wanted the government to do more.",
      ],
      [
        "Supporters of the civil rights movement who had marched on Washington in 1963",
        "They had asked for federal action.",
      ],
    ],
    "Goldwater argued that federal programs took away freedom and should be cut.",
    "The “Harrington” choice is plausible because he did criticize the program, but for doing too little.",
    { ...T, r: "comparison", kc: ["KC-8.2.III.A"] },
  ),
]);
