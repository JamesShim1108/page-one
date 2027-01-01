import { bank as build, question } from "../../../kit.js";

export const bank = build("3.7", [
  question(
    "before",
    1,
    "easy",
    "What does selective incorporation do?",
    [
      [
        "It lets businesses form corporations in any state.",
        "The word is the same, but the meaning is not.",
      ],
      [
        "It allows states to choose which federal laws to follow.",
        "The supremacy clause bars this.",
      ],
      ["It applies parts of the Bill of Rights to the states.", null],
      [
        "It adds new amendments to the Constitution.",
        "Only the amendment process can do this.",
      ],
    ],
    "B",
    "The Court has done this one right at a time.",
    "“Selective” means a few at a time. “Incorporate” means include.",
  ),
  question(
    "before",
    1,
    "easy",
    "Which clause does the Court use to apply rights to the states?",
    [
      ["The due process clause of the Fourteenth Amendment", null],
      [
        "The supremacy clause of Article VI",
        "It puts federal law above state law but does not incorporate rights.",
      ],
      [
        "The commerce clause of Article I",
        "It gives Congress power over trade among states.",
      ],
      [
        "The establishment clause of the First Amendment",
        "It is one of the rights that has been incorporated.",
      ],
    ],
    "B",
    "It says that no state shall take away liberty “without due process of law.”",
    "Which one speaks directly to states about liberty?",
  ),
  question(
    "one-at-a-time",
    2,
    "easy",
    "Which right did Gideon v. Wainwright apply to the states?",
    [
      ["Freedom of speech", "This was Gitlow."],
      ["The right to a lawyer", null],
      ["The right to bear arms", "This was McDonald."],
      ["The right to privacy", "This was Griswold."],
    ],
    "A",
    "Florida had to give a lawyer to a man who could not pay for one.",
    "Gideon stood trial alone.",
  ),
  question(
    "one-at-a-time",
    1,
    "medium",
    "In which case would a lawyer rely on selective incorporation?",
    [
      [
        "The Army opens a soldier’s mail.",
        "The Army is part of the national government.",
      ],
      [
        "Congress bans a political party.",
        "The First Amendment limits Congress directly.",
      ],
      [
        "A federal judge refuses to allow a jury.",
        "The Sixth Amendment limits federal courts directly.",
      ],
      ["A town arrests a man for a sign in his yard.", null],
    ],
    "C",
    "A town is part of a state, so freedom of speech reaches it through the Fourteenth Amendment.",
    "Which one is not the national government?",
  ),
  question(
    "why-it-matters",
    1,
    "medium",
    "How has selective incorporation affected federalism?",
    [
      ["It has given states more freedom to limit rights.", "It has given them less."],
      ["It has limited states and given federal courts more say over them.", null],
      [
        "It has ended the powers that the Tenth Amendment leaves to states.",
        "States keep many powers.",
      ],
      [
        "It has had no effect, because rights belong to people and not to states.",
        "It decides which government must respect those rights.",
      ],
    ],
    "C",
    "Federal courts can strike down state and local laws that break incorporated rights.",
    "Who gained power, and who lost it?",
  ),
  question(
    "before",
    1,
    "medium",
    "Before the 1900s, a state punished a newspaper for its opinions. Why could the paper not rely on the First Amendment in court?",
    [
      [
        "The First Amendment was not yet part of the Constitution.",
        "It was ratified in 1791.",
      ],
      [
        "Newspapers were not protected until the 1970s.",
        "The press is named in the First Amendment.",
      ],
      ["The Bill of Rights was held to limit only the national government.", null],
      [
        "State courts were not allowed to hear cases about newspapers at that time.",
        "They could hear them under state law.",
      ],
    ],
    "A",
    "The Court said this in 1833. Freedom of speech was first applied to the states in 1925.",
    "Whom did “Congress shall make no law” bind?",
  ),
  question(
    "why-it-matters",
    5,
    "hard",
    "Which critic of selective incorporation makes an argument based on federalism?",
    [
      [
        "“It protects too few of the rights in the Bill of Rights.”",
        "This asks for more incorporation.",
      ],
      [
        "“It has not stopped every unfair trial.”",
        "This concerns results rather than who should decide.",
      ],
      [
        "“It relies on an amendment that was ratified after a war.”",
        "This concerns history rather than dividing power.",
      ],
      ["“It takes choices away from the people of each state.”", null],
    ],
    "A",
    "Federalism is about which level of government decides. This critic wants states to decide.",
    "Identify the claim about who should choose.",
  ),
  question(
    "one-at-a-time",
    2,
    "hard",
    "The Court is asked for the first time to apply a certain right to the states. Based on McDonald, what will it ask?",
    [
      ["Is the right fundamental to the nation’s idea of liberty?", null],
      ["Is the right popular with most voters today?", "Polls do not decide this."],
      [
        "Has every state already put the right in its own constitution?",
        "This may be useful evidence, but it is not the test.",
      ],
      [
        "Would the right have been approved by the people who wrote the Articles of Confederation?",
        "The test looks to American history and liberty rather than to the Articles.",
      ],
    ],
    "C",
    "In McDonald, the Court asked if keeping arms for self-defense is fundamental and deeply rooted in the nation’s history.",
    "What type of right is worth protecting everywhere?",
  ),
]);
