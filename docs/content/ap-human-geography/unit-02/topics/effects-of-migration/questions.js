import { bank as build, question, stimulus, table } from "../../../kit.js";

const village = stimulus(
  table(
    "One village before and after many people moved abroad (made up for practice)",
    ["Measure", "1995", "2020"],
    [
      ["Population", "4,200", "2,100"],
      ["Percent aged 20–40", "31", "11"],
      ["Children in school", "860", "140"],
      ["Homes with money from relatives abroad (%)", "4", "62"],
    ],
  ),
);

export const bank = build("2.12", [
  question(
    "two-places",
    1,
    "easy",
    "What are remittances?",
    [
      [
        "Taxes that migrants pay to the new country",
        "This money remains in the destination.",
      ],
      ["Laws that limit the number of migrants", "These are immigration policies."],
      ["Money that migrants send home", null],
      ["Neighborhoods where many migrants live", "These are ethnic enclaves."],
    ],
    "A",
    "They flow from the destination back to the origin.",
    "Follow the money: who sends it, and where?",
  ),
  question(
    "two-places",
    1,
    "easy",
    "A country loses many of its engineers to jobs abroad. What is this called?",
    [
      ["Brain drain", null],
      ["Chain migration", "This concerns following family or friends."],
      ["Natural decrease", "This is having more deaths than births."],
      ["Transhumance", "This concerns herders and animals."],
    ],
    "B",
    "Educated people, and what was spent on training them, leave the country.",
    "Who is leaving, and what do they know?",
  ),
  question(
    "three-kinds",
    1,
    "easy",
    "Which is a cultural effect of migration on a destination?",
    [
      ["Rents rise in the center of the city.", "This is economic."],
      ["A new party promises stricter border controls.", "This is political."],
      ["Farms find more workers for the harvest.", "This is economic."],
      ["New festivals and foods appear in the city.", null],
    ],
    "B",
    "Festivals and foods are part of culture.",
    "Match the effect to the word in the question.",
  ),
  question(
    "two-places",
    3,
    "medium",
    "Which effect of migration on the village do the data show most clearly?",
    [
      [
        "The village has gained a great many young workers from abroad.",
        "The share of people aged 20 to 40 fell.",
      ],
      ["The village has lost young adults and gained remittances.", null],
      [
        "The village has grown richer and larger since 1995.",
        "Its population fell by half.",
      ],
      [
        "The village has more children than its school can hold.",
        "The number in school fell from 860 to 140.",
      ],
    ],
    "C",
    "The share aged 20 to 40 fell from 31 to 11 percent, and most homes now receive money from abroad.",
    "Identify one loss and one gain.",
    village,
  ),
  question(
    "write-it",
    3,
    "medium",
    "Why did the number of children in school fall by more than the total population did?",
    [
      ["The school began to charge a fee.", "The table does not mention a fee."],
      [
        "Older people in the village have no interest in schools.",
        "This does not explain how many children there are.",
      ],
      ["People of the age to have children were the ones who left.", null],
      [
        "Children were counted in 1995 but not in 2020.",
        "The table gives a number for both years.",
      ],
    ],
    "A",
    "When young adults leave, they take their children along, or they have them somewhere else.",
    "Compare who left with who has children.",
    village,
  ),
  question(
    "three-kinds",
    1,
    "medium",
    "How does an ethnic enclave help new migrants?",
    [
      ["It keeps them from ever leaving the neighborhood.", "Many move out over time."],
      ["It removes the need for them to have a visa.", "Visas are set by national law."],
      [
        "It gives them the right to vote on the day they arrive.",
        "Voting depends on citizenship.",
      ],
      ["It offers jobs, housing, and a shared language.", null],
    ],
    "A",
    "Newcomers can find help from people who have made the same move.",
    "Consider what a person needs in the first month.",
  ),
  question(
    "write-it",
    5,
    "hard",
    "Remittances raise a country’s total income, but some of its villages are emptying. Which of the following statements best explains how both can be true?",
    [
      [
        "Effects can differ by scale: the nation gains money while a village loses people.",
        null,
      ],
      [
        "One of the two statements must be incorrect, since migration has a single effect.",
        "It has many effects.",
      ],
      [
        "Remittances are sent only to the capital and never reach any of the villages.",
        "Much of the money goes to families in villages.",
      ],
      [
        "Villages always become empty when the income of a country begins to increase.",
        "This is not always the case, and it does not mention migration.",
      ],
    ],
    "B",
    "At the national scale, the money adds up. At the local scale, the loss of young people is felt.",
    "Say which scale each fact belongs to.",
  ),
  question(
    "write-it",
    1,
    "hard",
    "Which response best explains a geographic effect of migration on a place of origin?",
    [
      [
        "Many people in the place of origin miss their relatives very much.",
        "This is a feeling rather than a change in the place.",
      ],
      [
        "Money from abroad paid for new houses, so the village spread along the main road.",
        null,
      ],
      [
        "The city to which they moved now has more shops and places of worship.",
        "This concerns the destination.",
      ],
      [
        "Migration has economic, political, and cultural effects on both of the places.",
        "This is too general to earn the point.",
      ],
    ],
    "C",
    "It names the cause, the place, and what changed in it.",
    "Check that the answer is about the origin.",
  ),
]);
