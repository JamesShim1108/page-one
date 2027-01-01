import { bank as build, question, quote } from "../../../kit.js";

const blackGideon = quote(
  "[A]ny person haled into court, who is too poor to hire a lawyer, cannot be assured a fair trial unless counsel is provided for him.",
  "Justice Hugo Black, for the Court, Gideon v. Wainwright (1963)",
);

export const bank = build("3.8", [
  question(
    "gideon",
    2,
    "easy",
    "What did Gideon v. Wainwright require states to do?",
    [
      ["Read warnings before questioning anyone", "This is the Miranda rule."],
      ["Give a lawyer to people who cannot afford one", null],
      ["Throw out evidence from illegal searches", "This is the exclusionary rule."],
      [
        "Hold every trial within thirty days",
        "The Sixth Amendment says “speedy” but gives no number.",
      ],
    ],
    "A",
    "The rule covers people who are charged with serious crimes.",
    "What did Gideon ask the judge for?",
  ),
  question(
    "two-rules",
    1,
    "easy",
    "Police search a garage without a warrant or any recognized exception and find stolen goods. Which rule could exclude the goods as evidence at trial?",
    [
      ["The exclusionary rule", null],
      ["The Miranda rule", "This concerns questions rather than searches."],
      ["The rule of four", "This is how the Supreme Court takes cases."],
      ["The public safety exception", "This lets police ask urgent questions."],
    ],
    "B",
    "Evidence from an illegal search may not be used.",
    "Is this about words or things?",
  ),
  question(
    "fair-steps",
    1,
    "easy",
    "What does procedural due process require?",
    [
      [
        "That every trial end in the same result",
        "Fair steps can lead to different results.",
      ],
      ["That laws never limit anyone’s freedom", "Laws may, if the steps are fair."],
      ["That victims choose the punishment", "Judges and juries do this."],
      ["That the government use fair methods", null],
    ],
    "B",
    "It is about how the government acts.",
    "“Procedure” means the way that something is done.",
  ),
  question(
    "gideon",
    4,
    "medium",
    "What is Justice Black’s main point?",
    [
      [
        "People with low incomes commit fewer crimes than wealthy people.",
        "He does not address who commits crimes.",
      ],
      [
        "Lawyers should not charge their clients money.",
        "He speaks of people who cannot pay.",
      ],
      ["Fairness in court should not depend on wealth.", null],
      [
        "Judges should help people who have no lawyer to make their case.",
        "He says that a lawyer must be provided.",
      ],
    ],
    "D",
    "If only the rich have lawyers, only the rich can be sure of a fair trial.",
    "What stands between the poor person and a fair trial?",
    blackGideon,
  ),
  question(
    "two-rules",
    1,
    "medium",
    "An officer chases a man into a store and handcuffs him. She asks, “Where did you throw the gun?” He points to a shelf. No warnings were given. Why might his answer still be used?",
    [
      ["The man was not in custody.", "He was in handcuffs."],
      ["Pointing is not speech.", "His answer still gave information."],
      [
        "The store was private property.",
        "This does not decide whether warnings were needed.",
      ],
      ["A hidden gun was a danger to the public.", null],
    ],
    "A",
    "This is the public safety exception, from New York v. Quarles (1984).",
    "Why could she not wait?",
  ),
  question(
    "fair-steps",
    1,
    "medium",
    "Which amendments bar the taking of liberty “without due process of law”?",
    [
      ["The First and the Second", "Neither has these words."],
      ["The Fifth and the Fourteenth", null],
      ["The Fourth and the Eighth", "They concern searches and punishments."],
      ["The Sixth and the Seventh", "They concern trials and juries."],
    ],
    "D",
    "The Fifth limits the national government, and the Fourteenth limits the states.",
    "One is for the nation, and one is for the states.",
  ),
  question(
    "gideon",
    2,
    "hard",
    "A state refuses to give a lawyer to a poor man facing six months in jail for a small crime. His case cites Gideon. How could the state try to distinguish it?",
    [
      ["Gideon applies only in the state of Florida.", "The ruling binds every state."],
      ["Gideon was about a serious crime, and this is a minor one.", null],
      [
        "Gideon was found guilty, and this man has not been tried.",
        "The right concerns having a lawyer at the trial.",
      ],
      [
        "Gideon relied on the First Amendment, and this man relies on the Sixth.",
        "Gideon relied on the Sixth, through the Fourteenth.",
      ],
    ],
    "C",
    "The state would point to a difference in the facts. (In 1972, the Court rejected this argument when a person is actually sent to jail.)",
    "Compare the crimes and what each man could lose.",
  ),
  question(
    "two-rules",
    5,
    "hard",
    "Which of the following statements gives the strongest reason to keep the exclusionary rule?",
    [
      ["It takes away the reason to search illegally.", null],
      [
        "It makes trials shorter, since there is less evidence to hear.",
        "Saving time is not its purpose.",
      ],
      [
        "It punishes officers by making them pay a fine to the court.",
        "It affects the evidence rather than the officer’s pay.",
      ],
      [
        "It makes certain that no one who is guilty of a serious crime goes free.",
        "Critics say the reverse.",
      ],
    ],
    "D",
    "If the evidence cannot be used, police gain nothing by breaking the rule.",
    "What would police do if there were no cost to an illegal search?",
  ),
]);
