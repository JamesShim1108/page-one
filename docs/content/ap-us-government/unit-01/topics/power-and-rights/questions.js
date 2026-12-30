import { bank as build, question, quote } from "../../../kit.js";

const extend = quote(
  "Extend the sphere, and you take in a greater variety of parties and interests; you make it less probable that a majority of the whole will have a common motive to invade the rights of other citizens …",
  "James Madison, Federalist No. 10, 1787",
);

export const bank = build("1.3", [
  question(
    "federalist-10",
    4,
    "easy",
    "According to Federalist No. 10, what is a faction?",
    [
      [
        "Any group of citizens that votes in an election",
        "A faction must act against the rights of others or the common good.",
      ],
      [
        "A branch of government that checks another branch’s work",
        "Checks among branches are the subject of Federalist No. 51.",
      ],
      ["A group whose shared interest threatens the rights of others", null],
      [
        "A state that refuses to obey a national law",
        "A faction is made of citizens rather than of states.",
      ],
    ],
    "A",
    "Madison’s definition covers both small groups and majorities that act against others.",
    "The important part is what the group works against.",
  ),
  question(
    "brutus-1",
    4,
    "easy",
    "What did Brutus No. 1 fear most about the proposed Constitution?",
    [
      ["That a strong national government would absorb the power of the states", null],
      [
        "That the national government would be too weak to raise an army",
        "Brutus worried about a standing army rather than about the lack of one.",
      ],
      [
        "That the states would become too strong to control",
        "He wanted the states to keep their power.",
      ],
      [
        "That factions would never form in a large republic",
        "He worried about distance and power.",
      ],
    ],
    "B",
    "Brutus pointed to the broad clauses that would let national power grow.",
    "Weakness was the Federalists’ complaint about the Articles.",
  ),
  question(
    "side-by-side",
    1,
    "easy",
    "Which group wanted most power to stay with the states?",
    [
      ["Federalists", "They supported a stronger national government."],
      ["Loyalists", "They supported Britain during the Revolution."],
      ["Elites", "This is a word from a model of democracy."],
      ["Anti-Federalists", null],
    ],
    "A",
    "Anti-Federalists, such as Brutus, feared a powerful central government.",
    "The name can mislead you. Federalists wanted the stronger center.",
  ),
  question(
    "federalist-10",
    4,
    "medium",
    "Which of the following claims does Madison make in this passage?",
    [
      [
        "A larger republic removes the causes of faction.",
        "He says elsewhere that the causes cannot be removed. This passage concerns effects.",
      ],
      ["A larger republic makes a harmful majority less likely.", null],
      [
        "A larger republic lets each state protect its own citizens.",
        "The passage concerns a variety of interests rather than states.",
      ],
      [
        "A larger republic brings representatives closer to voters.",
        "This is closer to what Brutus wanted, and size works against it.",
      ],
    ],
    "A",
    "With more interests in the mix, it is less probable that a majority will unite to harm others.",
    "“Less probable” is about controlling an effect rather than removing a cause.",
    extend,
  ),
  question(
    "brutus-1",
    1,
    "medium",
    "Which two clauses did Brutus say would allow the national government to overpower the states?",
    [
      [
        "The Commerce Clause and the Equal Protection Clause",
        "Equal protection was added in 1868, long after Brutus wrote.",
      ],
      [
        "The Establishment Clause and the Free Exercise Clause",
        "These are in the First Amendment and are about religion.",
      ],
      ["The Necessary and Proper Clause and the Supremacy Clause", null],
      [
        "The Due Process Clause and the Full Faith and Credit Clause",
        "He did not rest his argument on these.",
      ],
    ],
    "A",
    "One lets Congress go beyond its listed powers, and the other puts national law above state law.",
    "Consider which clauses stretch national power over the states.",
  ),
  question(
    "side-by-side",
    5,
    "medium",
    "A senator argues, “Decisions about parks should be made by towns, because local officials know their own people.” Which document would best support this argument?",
    [
      ["Brutus No. 1", null],
      [
        "Federalist No. 10",
        "Madison favored a large republic with a filter between people and policy.",
      ],
      ["Federalist No. 51", "This concerns checks among the branches."],
      [
        "The Gettysburg Address",
        "This concerns equality and popular sovereignty, not local control.",
      ],
    ],
    "B",
    "Brutus argued that officials who are close to the people serve them better.",
    "Match the reason in the argument, closeness, to the author who used it.",
  ),
  question(
    "federalist-10",
    4,
    "hard",
    "Madison wrote, “Liberty is to faction what air is to fire.” Why does he use this comparison?",
    [
      [
        "To argue that liberty should be limited so that factions will die out",
        "He says that ending liberty would be worse than the disease.",
      ],
      [
        "To argue that factions are rare in a free country",
        "The comparison says that liberty feeds factions.",
      ],
      [
        "To argue that government should create factions on purpose",
        "He sees factions as a danger to be controlled.",
      ],
      ["To argue that factions come with liberty and cannot be removed", null],
    ],
    "A",
    "You would not remove all air to stop fires. In the same way, he would not remove liberty to stop factions.",
    "Finish his thought: what would happen if you took away the air?",
  ),
  question(
    "side-by-side",
    5,
    "hard",
    "Which of the following statements describes something that Madison and Brutus agreed on?",
    [
      [
        "A large republic is the best protection for citizens.",
        "Only Madison believed this.",
      ],
      ["Protecting liberty is a central purpose of government.", null],
      ["The Constitution should be ratified as it was written.", "Brutus opposed this."],
      ["The states should have no role in the new system.", "Neither one argued this."],
    ],
    "A",
    "They disagreed about the means. Both were trying to keep the people free.",
    "An essay on this topic is stronger when it names the goal that both sides shared.",
  ),
]);
