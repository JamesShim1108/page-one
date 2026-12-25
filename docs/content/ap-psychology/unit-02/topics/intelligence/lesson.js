import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.8", {
  summary:
    "What psychologists mean by intelligence, how they test it, and why scores need careful interpretation.",
  minutes: 15,
  learningGoals: [
    "2.8.A Explain how modern and historical theories describe intelligence.",
    "2.8.B Explain how intelligence is measured.",
    "2.8.C Explain how systemic issues relate to the quantitative and qualitative uses of intelligence assessments.",
    "2.8.D Explain how academic achievement is measured and experienced as compared to intelligence.",
  ],
  bigIdea:
    "Intelligence is a construct that people define and measure. A score is useful only if the test is sound and the interpretation is fair.",
  context:
    "Unit 2 has described how people perceive, think, and remember. This topic asks how to measure thinking, and what the numbers do and do not say.",
  sections: [
    section(
      "theories",
      "One ability or many?",
      [
        "Charles Spearman noticed that people who do well on one mental test tend to do well on others. He proposed general intelligence, or g, a single ability behind them all.",
        "Others argue for several abilities. Howard Gardner proposed multiple intelligences, such as musical, spatial, and interpersonal. Robert Sternberg proposed three: analytical, creative, and practical.",
        "The debate continues, partly because definitions differ. What counts as intelligent behavior depends on the culture and the situation.",
      ],
      "Spearman: one general ability. Gardner and Sternberg: several.",
    ),
    section(
      "measuring",
      "A good test is standardized, reliable, and valid.",
      [
        "Early tests compared mental age, the age at which a child’s performance is typical, with chronological age. IQ was mental age divided by chronological age, times 100. A child of 8 who performed like a typical 10-year-old had an IQ of 10/8 × 100 = 125.",
        "Modern tests compare each person with others of the same age. The average is set at 100. Today, IQ scores are often used to identify students for educational services.",
        table(
          "Three requirements",
          ["Requirement", "Question it answers", "How it is checked"],
          [
            [
              "Standardized",
              "Does everyone take it in the same way?",
              "The same instructions, time, and setting for all",
            ],
            [
              "Reliable",
              "Does it give consistent results?",
              "Test-retest: give it twice. Split-half: compare two halves of the test.",
            ],
            [
              "Valid",
              "Does it measure what it claims to?",
              "Construct validity: does it fit the idea? Predictive validity: does it predict what it should?",
            ],
          ],
        ),
        [
          "Reliable is not the same as valid",
          "A scale that is always 5 pounds too high is reliable, because it is consistent. It is not valid, because it is wrong.",
        ],
        sort(
          "Which quality is in question?",
          "Match each finding to the idea that it concerns.",
          ["Standardization", "Reliability", "Validity"],
          [
            [
              "People who take the test twice, a month apart, get nearly the same scores.",
              1,
              "Consistent results are evidence of reliability.",
            ],
            [
              "One school gives students 30 minutes, and another gives them 45.",
              0,
              "The conditions are not the same for everyone.",
            ],
            [
              "Scores on a test of job skills do not match how well people do the job.",
              2,
              "The test does not predict what it should.",
            ],
            [
              "Scores on the odd-numbered questions match scores on the even-numbered ones.",
              1,
              "This is split-half reliability.",
            ],
          ],
        ),
      ],
      "Reliability is consistency. Validity is accuracy. A test can have the first without the second.",
    ),
    section(
      "scores-and-society",
      "Scores reflect circumstances too.",
      [
        "Average IQ scores have risen around the world over the past century. This is the Flynn effect. Genes do not change that fast, so researchers point to better nutrition, health care, schooling, and living conditions.",
        "Scores vary much more within any group than between groups. An average says very little about one person. Poverty, discrimination, and unequal schools can lower scores.",
        "Stereotype threat is worry about confirming a negative stereotype about your group. The worry can lower performance. Stereotype lift is a boost that can come from knowing that a negative stereotype applies to a different group. Test makers try to make assessments socio-culturally responsive to reduce such inequities.",
        "Intelligence tests have also been misused. In the United States, scores were used to limit access to jobs, military ranks, schools, and immigration.",
      ],
      "Differences within groups are larger than differences between them, and environment affects scores.",
    ),
    section(
      "achievement",
      "Achievement, aptitude, and mindset.",
      [
        "An achievement test measures what you have learned, such as a final exam in chemistry. An aptitude test is meant to predict how well you will do in the future, such as a test used to select pilots for training.",
        "Carol Dweck studied beliefs about ability. People with a fixed mindset believe that intelligence cannot change much. People with a growth mindset believe that it can develop with effort and good strategies. Those with a growth mindset are more likely to keep going after a setback, and this can affect achievement. In studies, the average benefit of teaching a growth mindset has been small.",
        [
          "How to phrase it",
          "“I can’t do this” is a fixed statement. “I can’t do this yet, so what should I try next?” is a growth statement. The second one leads to a strategy.",
        ],
      ],
      "Achievement looks back at what was learned. Aptitude looks ahead.",
    ),
  ],
  terms: {
    "General intelligence (g)":
      "A single mental ability proposed to underlie performance on many tasks.",
    "Mental age": "The age at which a given level of performance is typical.",
    Standardized: "Given with the same procedures and conditions for everyone.",
    Reliability: "The consistency of a test’s results.",
    "Test-retest reliability":
      "Consistency between two administrations of the same test.",
    "Split-half reliability": "Consistency between two halves of the same test.",
    Validity: "The extent to which a test measures what it is meant to measure.",
    "Construct validity":
      "How well a test captures the idea that it is meant to measure.",
    "Predictive validity": "How well a test predicts what it should.",
    "Flynn effect": "The rise in average IQ scores over generations.",
    "Stereotype threat":
      "Worry about confirming a negative stereotype, which can lower performance.",
    "Stereotype lift":
      "A boost in performance from knowing that a negative stereotype applies to another group.",
    "Achievement test": "A test of what someone has learned.",
    "Aptitude test": "A test meant to predict future performance.",
    "Fixed mindset": "The belief that intelligence cannot change much.",
    "Growth mindset":
      "The belief that intelligence can develop with effort and good strategies.",
  },
  connections: [
    {
      type: "Argument practice",
      title: "Use the Flynn effect as evidence",
      body: "The Flynn effect supports the claim that environment affects test scores. The reasoning is that genes change too slowly to explain a large rise over a few generations.",
      transferQuestion:
        "A test gives very different scores to the same people from week to week. Can it be valid?",
      feedback:
        "No. A test that is not consistent cannot be an accurate measure. Reliability is needed for validity, but it does not guarantee it.",
    },
  ],
  sourceIds: ["fiveable-unit-2", "albert-unit-2"],
});
