import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.8", {
  summary:
    "Before the state can take away your freedom, it has to play fair at every step.",
  minutes: 7,
  learningGoals: [
    "3.8.A Explain the extent to which the government is limited by procedural due process from infringing upon individual rights.",
  ],
  bigIdea: "Procedural due process asks one question: was the method fair?",
  context:
    "The required case is Gideon v. Wainwright (1963). Miranda and Mapp are the names behind two rules that you also need.",
  sections: [
    section(
      "fair-steps",
      "Fair steps.",
      [
        "The Fifth Amendment says that the national government may not take “life, liberty, or property, without due process of law.” The Fourteenth says the same to the states. Procedural due process means that the government has to use fair, regular methods and may not act on a whim.",
        order(
          "One person, five protections",
          "Put these in the order in which a person would meet them.",
          [
            "Police need probable cause to search",
            "Police give warnings before they question someone in custody",
            "A lawyer is given to a person who cannot pay",
            "An impartial jury hears the case in public",
            "The punishment may not be cruel and unusual",
          ],
          "The amendments are the Fourth, Fifth, Sixth, Sixth, and Eighth.",
        ),
      ],
      "Fourth, Fifth, Sixth, Eighth: search, questions, trial, punishment.",
    ),
    section(
      "gideon",
      "Gideon v. Wainwright.",
      [
        "In 1961, Clarence Earl Gideon was charged with breaking into a pool hall in Florida. He could not afford a lawyer and asked the judge for one. Florida gave lawyers only in cases that could end in death. Gideon defended himself, lost, and wrote to the Supreme Court in pencil from prison.",
        table(
          "The case in four lines",
          ["Part", "Gideon v. Wainwright (1963) · required"],
          [
            [
              "Question",
              "Must a state give a lawyer to a poor person who is charged with a serious crime?",
            ],
            ["Ruling", "Yes, by a vote of 9–0"],
            [
              "Reason",
              "A fair trial needs a lawyer. The Sixth Amendment applies to states through the Fourteenth.",
            ],
            [
              "Result",
              "Gideon got a new trial with a lawyer, and he was found not guilty",
            ],
          ],
        ),
      ],
      "No money, no matter: the state must provide a lawyer.",
    ),
    section(
      "two-rules",
      "Two rules for the police.",
      [
        table(
          "Do not mix them up",
          ["Compare", "Miranda rule", "Exclusionary rule"],
          [
            ["Case", "Miranda v. Arizona (1966)", "Mapp v. Ohio (1961), for the states"],
            ["About", "Questions", "Searches"],
            ["Amendment", "Fifth", "Fourth"],
            [
              "Says",
              "Warn people in custody of their rights before questioning them",
              "Evidence that was seized illegally may not be used at trial",
            ],
            [
              "Exception",
              "Public safety, such as “Where is the gun?”",
              "Some honest mistakes by police",
            ],
          ],
        ),
        sort(
          "Which rule?",
          "Choose the rule that each problem raises.",
          ["Miranda", "Exclusionary"],
          [
            [
              "A man in a cell confesses. Nobody told him that he could stay silent.",
              0,
              "He was in custody and was not warned.",
            ],
            [
              "Officers break into a flat with no warrant and find stolen rings.",
              1,
              "The search was illegal.",
            ],
            [
              "A woman is questioned for hours and is never told about a lawyer.",
              0,
              "The warnings include the right to a lawyer.",
            ],
            [
              "Police read through a phone with no warrant and find a map.",
              1,
              "Riley says that they needed a warrant.",
            ],
          ],
        ),
      ],
      "Miranda: words. Exclusionary: things.",
    ),
  ],
  terms: {
    "Procedural due process":
      "The rule that the government must use fair methods before it takes away life, liberty, or property.",
    "Gideon v. Wainwright":
      "The 1963 case that requires states to give a lawyer to poor people charged with serious crimes.",
    "Miranda rule":
      "The rule that police must warn people in custody of their rights before questioning them.",
    "Exclusionary rule":
      "The rule that illegally seized evidence may not be used at trial.",
    "Public safety exception":
      "The rule that police may ask urgent questions about danger before they give warnings.",
  },
  connections: [
    {
      type: "Debate",
      title: "Should a guilty person go free?",
      body: "Under the exclusionary rule, a person who committed a crime may go free because the police broke the rules. Critics say that society pays for an officer’s mistake.",
      transferQuestion:
        "What is the best answer to this criticism, and what is its weakness?",
      feedback:
        "The answer is that without the rule, police would have little reason to respect the Fourth Amendment, and innocent people would be searched too. Its weakness is that the cost falls on victims and not on the officer. For this reason, the Court has allowed some exceptions for honest mistakes.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
