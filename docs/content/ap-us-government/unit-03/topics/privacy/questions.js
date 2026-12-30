import { bank as build, question } from "../../../kit.js";

export const bank = build("3.9", [
  question(
    "where-from",
    2,
    "easy",
    "In which case did the Court first find a constitutional right to privacy?",
    [
      ["Gideon v. Wainwright", "This concerns the right to a lawyer."],
      ["Roe v. Wade", "This extended the right in 1973."],
      ["Griswold v. Connecticut", null],
      ["McDonald v. Chicago", "This concerns the Second Amendment."],
    ],
    "B",
    "It struck down a ban on birth control in 1965.",
    "Which case about private life came first?",
  ),
  question(
    "roe-dobbs",
    2,
    "easy",
    "What did the Court decide in Dobbs v. Jackson Women’s Health Organization?",
    [
      ["That abortion is illegal in every state", "Each state may make its own law."],
      ["That legislatures may decide abortion law", null],
      ["That the right to privacy includes abortion", "This was Roe."],
      ["That Congress may never pass a law about health", "The case did not say this."],
    ],
    "A",
    "It held that the Constitution gives no right to abortion, and it overturned Roe.",
    "After Dobbs, who decides?",
  ),
  question(
    "two-kinds",
    1,
    "easy",
    "What question does substantive due process ask?",
    [
      ["May the government limit this choice at all?", null],
      ["Did the trial follow the right steps?", "This is procedural."],
      ["Did the state spend its money wisely?", "This is a question of policy."],
      ["Was the law passed by both houses?", "This concerns how laws are made."],
    ],
    "B",
    "It looks at the substance of a law and not only at how it is carried out.",
    "“Substance” is what a thing is made of.",
  ),
  question(
    "where-from",
    1,
    "medium",
    "Which amendment best supports the argument that people have rights that are not named?",
    [
      [
        "The Third",
        "It helps to suggest privacy at home, but it does not speak of other rights.",
      ],
      ["The Sixth", "It lists rights at a trial."],
      ["The Tenth", "It concerns powers rather than rights."],
      ["The Ninth", null],
    ],
    "C",
    "It says that listing some rights does not deny others.",
    "Recall Topic 3.1.",
  ),
  question(
    "two-kinds",
    1,
    "medium",
    "A state bans all private schools. Parents sue. Which of the following claims fits best?",
    [
      [
        "Procedural due process, because the parents had no lawyer",
        "Nothing says that they lacked one.",
      ],
      [
        "The establishment clause, because some schools are public",
        "The state is not promoting a religion.",
      ],
      [
        "Substantive due process, because the state may not make this choice for parents",
        null,
      ],
      [
        "The exclusionary rule, because the state has kept children out of schools that they wanted",
        "This rule concerns evidence.",
      ],
    ],
    "D",
    "In Pierce v. Society of Sisters (1925), the Court protected the choice of parents to use private schools.",
    "Is the complaint about how, or about whether?",
  ),
  question(
    "roe-dobbs",
    2,
    "medium",
    "How did the majority in Dobbs differ from the majority in Roe?",
    [
      ["It looked for a right that is rooted in the nation’s history.", null],
      [
        "It said that privacy is named in the First Amendment.",
        "No amendment names privacy.",
      ],
      [
        "It said that states have no power over medicine.",
        "It gave the question to the states.",
      ],
      [
        "It relied on the equal protection clause.",
        "It relied on its reading of “liberty” in the due process clause.",
      ],
    ],
    "D",
    "Because it did not find such a history for abortion, it held that the Constitution does not protect it.",
    "What test did Dobbs use for rights that are not listed?",
  ),
  question(
    "where-from",
    5,
    "hard",
    "A judge says, “If a right is not in the text or in our history, the people should protect it by passing laws.” Which case would this judge most likely criticize?",
    [
      [
        "Marbury v. Madison, for creating the Supreme Court",
        "The Constitution created the Court.",
      ],
      ["Griswold v. Connecticut, for finding an unnamed right", null],
      [
        "Dobbs v. Jackson, for leaving a question to the states",
        "This judge would probably approve.",
      ],
      [
        "Gideon v. Wainwright, for giving a poor man a lawyer",
        "The right to counsel is in the text of the Sixth Amendment.",
      ],
    ],
    "C",
    "Griswold relied on what other amendments imply, because no amendment names privacy.",
    "Which case rests on a right that the text does not name?",
  ),
  question(
    "roe-dobbs",
    1,
    "hard",
    "Two states border each other. After Dobbs, one bans most abortions, and the other protects them by law. Which idea does this best illustrate?",
    [
      [
        "Judicial review, because courts have struck down both laws",
        "Neither law has been struck down in this example.",
      ],
      [
        "Selective incorporation, because a right now binds both states",
        "Dobbs removed a right that had bound the states.",
      ],
      [
        "Separation of powers, because the president disagrees with Congress",
        "Neither one is in the example.",
      ],
      ["Federalism, because states may choose different policies", null],
    ],
    "B",
    "When the Constitution does not settle a question, states can reach different answers.",
    "Why can neighbors have opposite laws?",
  ),
]);
