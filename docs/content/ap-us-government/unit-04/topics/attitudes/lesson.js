import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "Most Americans say that they believe in the same few ideas. They disagree about what those ideas ask the government to do.",
  minutes: 8,
  learningGoals: [
    "4.1.A Explain the relationship between core values of U.S. citizens and attitudes about the role of government.",
  ],
  bigIdea:
    "Two people can share a value and still want opposite policies, because they read the value in different ways.",
  context:
    "Adam Smith’s The Wealth of Nations became a required document in fall 2026. You may use it as evidence in the argument essay.",
  sections: [
    section(
      "four-values",
      "Four core values.",
      [
        "Political culture is the set of beliefs about government that people in a country share. The AP course names four core values in the United States.",
        table(
          "The four values",
          ["Value", "What it means"],
          [
            ["Individualism", "People should be free to shape their own lives."],
            [
              "Equality of opportunity",
              "Everyone should have a fair chance to compete. It does not promise the same result.",
            ],
            [
              "Free enterprise",
              "Buyers and sellers, and not the government, should make most economic choices.",
            ],
            [
              "Rule of law",
              "Everyone must follow the law, and leaders are not above it.",
            ],
          ],
        ),
        sort(
          "Which value is it?",
          "Match each statement with the value that it shows best.",
          ["Individualism", "Equality of opportunity", "Free enterprise", "Rule of law"],
          [
            [
              "“A governor who takes a bribe should face the same court as anyone else.”",
              3,
              "No one is above the law.",
            ],
            [
              "“Prices should be set by what people will pay, and not by an agency.”",
              2,
              "The market, and not the state, makes the choice.",
            ],
            [
              "“Every child should be able to attend a good school, rich or poor.”",
              1,
              "It asks for a fair start.",
            ],
            [
              "“How I live is my own business, as long as I harm no one.”",
              0,
              "It puts the person’s own choice first.",
            ],
            [
              "“The job should be open to all who can do it.”",
              1,
              "Everyone may compete, though only one is hired.",
            ],
          ],
        ),
      ],
      "Individualism, equality of opportunity, free enterprise, rule of law.",
    ),
    section(
      "same-value",
      "One value, two readings.",
      [
        "Here is what most students miss. The values do not belong to one party. Each side uses the same words and draws a different conclusion.",
        table(
          "How two people might read each value",
          ["Value", "This calls for less government", "This calls for more government"],
          [
            [
              "Individualism",
              "Let people keep what they earn and make their own choices.",
              "Help people with the basics, so that they are free to make real choices.",
            ],
            [
              "Equality of opportunity",
              "Remove unfair laws, and then let people compete.",
              "Fund schools and stop discrimination, so that the competition is fair.",
            ],
            [
              "Free enterprise",
              "Rules raise costs and slow new businesses.",
              "Some rules keep big firms from shutting out small ones.",
            ],
            [
              "Rule of law",
              "Agencies should not stretch their power beyond what the law says.",
              "The government must enforce the law equally, even against the powerful.",
            ],
          ],
        ),
        [
          "Opportunity is not outcome",
          "A race in which all runners start at the same line has equality of opportunity. A race in which all runners must finish together has equality of outcome. The core value is the first one.",
        ],
      ],
      "People share the value and argue about what it requires.",
    ),
    section(
      "smith",
      "Adam Smith and free enterprise.",
      [
        "Adam Smith was a Scottish thinker who published The Wealth of Nations in 1776. He asked how a country becomes rich when no one is in charge of the whole economy.",
        [
          "Adam Smith, The Wealth of Nations (1776)",
          "“It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.”",
        ],
        table(
          "Smith’s main ideas",
          ["Idea", "In plain words"],
          [
            ["Self-interest", "The baker bakes to earn a living. You still get bread."],
            ["Competition", "If one baker charges too much, buyers go to another."],
            [
              "Invisible hand",
              "People who seek their own gain are often led to help others, though this was not their aim.",
            ],
            [
              "Limited regulation",
              "Money and work tend to go where they are most useful, without orders from the government.",
            ],
          ],
        ),
        [
          "Smith did not want zero government",
          "He gave the government three duties: to defend the country, to protect people from injustice, and to build public works that no private person could profit from. He also warned that business owners often plot together to raise prices.",
        ],
      ],
      "Self-interest and competition can serve the public, with a small list of duties for the government.",
    ),
  ],
  terms: {
    "Political culture": "The beliefs about government that people in a country share.",
    Individualism: "The belief that people should be free to shape their own lives.",
    "Equality of opportunity":
      "The belief that everyone should have a fair chance to compete, without a promise of equal results.",
    "Free enterprise":
      "An economic system in which private people and businesses make most choices, with limited government rules.",
    "Rule of law": "The principle that everyone, leaders included, must obey the law.",
    "Invisible hand":
      "Adam Smith’s phrase for the way that people who seek their own gain can end up helping society.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Two readings of one word",
      body: "Two candidates debate a bill to give free community college to every high school graduate. Both say that they believe in equality of opportunity. One supports the bill, and the other opposes it.",
      transferQuestion: "How could both be telling the truth?",
      feedback:
        "The first may say that a fair chance needs an education that everyone can afford, so the government should pay for it. The second may say that the chance is open now, and that taxing some people to pay for others is unfair to those who pay. They share a value and disagree about the role of government that it calls for.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "wealth-of-nations"],
});
