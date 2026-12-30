import { bank as build, question, quote } from "../../../kit.js";

const smithInterest = quote(
  "It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.",
  "Adam Smith, The Wealth of Nations (1776)",
);
const smithTrade = quote(
  "People of the same trade seldom meet together, even for merriment and diversion, but the conversation ends in a conspiracy against the public, or in some contrivance to raise prices.",
  "Adam Smith, The Wealth of Nations (1776)",
);

export const bank = build("4.1", [
  question(
    "four-values",
    1,
    "easy",
    "Which of the following statements best shows a belief in the rule of law?",
    [
      [
        "Shops should be free to choose their own prices and hours.",
        "This is free enterprise.",
      ],
      ["A senator who steals should be tried like others.", null],
      ["Each person should decide how to live.", "This is individualism."],
      [
        "All students should have a fair chance at college.",
        "This is equality of opportunity.",
      ],
    ],
    "D",
    "Under the rule of law, leaders must obey the same laws as other people.",
    "Identify law that binds the powerful.",
  ),
  question(
    "same-value",
    1,
    "easy",
    "Which policy goal fits equality of opportunity but not equality of outcome?",
    [
      [
        "Paying all workers the same wage",
        "Equal pay for all evens the finish rather than the start.",
      ],
      ["Giving every family the same size of house", "This makes results the same."],
      ["Letting everyone take the same test for a job", null],
      [
        "Making sure that every business earns the same yearly profit",
        "This makes results the same.",
      ],
    ],
    "A",
    "The test gives each person a chance, and it does not promise the job.",
    "Determine whether the policy evens the start or the finish.",
  ),
  question(
    "smith",
    4,
    "medium",
    "What is Smith’s point in this sentence?",
    [
      ["Sellers serve us because it also benefits them.", null],
      [
        "Sellers should give food to the poor without charge.",
        "He says that we do not depend on their kindness.",
      ],
      [
        "Sellers cannot be trusted, so the state should run their shops.",
        "He argues for private trade.",
      ],
      [
        "Sellers care more about their customers than about money.",
        "He says the reverse.",
      ],
    ],
    "D",
    "Self-interest leads the baker to make bread that other people want.",
    "Benevolence means kindness. Notice what Smith puts in its place.",
    smithInterest,
  ),
  question(
    "smith",
    4,
    "medium",
    "Which policy could a person support most directly with this passage?",
    [
      [
        "A tax cut for large companies that promise to hire more workers",
        "The passage is not about taxes.",
      ],
      [
        "A law that lets one large company buy all the rivals that it has",
        "This would make it easier to raise prices.",
      ],
      [
        "A rule that ends all public roads and schools",
        "The passage says nothing against public works.",
      ],
      ["A law against secret deals to raise prices", null],
    ],
    "A",
    "Smith warns that sellers who should compete may plan together against buyers.",
    "Determine who is harmed in the passage, and by what.",
    smithTrade,
  ),
  question(
    "same-value",
    1,
    "medium",
    "Two voters both value individualism. One opposes a national health insurance plan, and the other supports it. What best explains this?",
    [
      [
        "One of them must not understand what the word means, since a shared value leads to shared views.",
        "Both can understand it and still disagree.",
      ],
      [
        "Core values have no effect on what people think about policy, so the match is only a chance.",
        "Each uses the value to reach a view.",
      ],
      [
        "They read it differently: one stresses freedom from rules, and one the means to choose.",
        null,
      ],
      [
        "Individualism belongs to only one political party, and the other voter is borrowing the word.",
        "People in both parties claim it.",
      ],
    ],
    "A",
    "People share core values and interpret them in different ways, which leads to different views of the government’s role.",
    "The question says that both hold the value. Identify a reason that keeps this true.",
  ),
  question(
    "smith",
    1,
    "medium",
    "Which task did Adam Smith think that the government should do?",
    [
      [
        "Set the price of bread and of other goods that people need",
        "He expected competition to do this.",
      ],
      [
        "Choose a job for each worker",
        "He thought that people should choose for themselves.",
      ],
      [
        "Protect home industries with high tariffs",
        "He argued against such protection in most cases.",
      ],
      ["Build public works that no private owner would pay for", null],
    ],
    "C",
    "Smith listed defense, justice, and certain public works as duties of the government.",
    "Consider a road or a bridge that helps everyone and earns its builder nothing.",
  ),
  question(
    "same-value",
    5,
    "hard",
    "A student claims, “Free enterprise is best protected when the government does nothing.” Which evidence would best support an opposing view?",
    [
      [
        "The First Amendment protects the freedom of speech and of the press.",
        "This is not about markets.",
      ],
      ["When rival firms agree on prices, buyers lose the benefit of competition.", null],
      [
        "Many people start a business because they hope to earn a profit.",
        "This is a reason to start a business, and it does not test the claim.",
      ],
      [
        "Business owners often say that rules raise their costs and slow them down.",
        "This supports the claim.",
      ],
    ],
    "D",
    "If firms can destroy competition, then a government that stops them is protecting free enterprise.",
    "Identify a case in which doing nothing would harm the market itself.",
  ),
  question(
    "four-values",
    1,
    "hard",
    "A state requires 1,000 hours of training before a person may braid hair for pay. A group sues and claims that the rule prevents low-income workers from entering the trade. Which two values does the group use most directly?",
    [
      ["Free enterprise and equality of opportunity", null],
      [
        "Rule of law and equality of outcome",
        "The group does not ask for equal results.",
      ],
      ["Rule of law and national security", "Security is not part of the case."],
      [
        "Equality of outcome and majority rule",
        "The group asks for a chance, not a result or a vote.",
      ],
    ],
    "B",
    "The group says that a government rule blocks trade, and that it takes away a fair chance to compete.",
    "The group wants a chance to work, not a promise of success.",
  ),
]);
