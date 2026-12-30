import { bank as build, question } from "../../../kit.js";

export const bank = build("3.10", [
  question(
    "the-clause",
    1,
    "easy",
    "Which amendment contains the equal protection clause?",
    [
      ["The Fourteenth", null],
      ["The First", "It covers speech, press, and religion."],
      ["The Thirteenth", "It ended slavery."],
      ["The Nineteenth", "It gave women the right to vote."],
    ],
    "C",
    "It says that no state shall deny “the equal protection of the laws.”",
    "It is the same amendment that is used for incorporation.",
  ),
  question(
    "letter",
    4,
    "easy",
    "To whom was King’s “Letter from a Birmingham Jail” a reply?",
    [
      ["The justices of the Supreme Court", "They had not criticized him."],
      ["The president of the United States", "He addresses other readers."],
      ["Clergymen who criticized the protests", null],
      ["Students who wanted to end the protests", "Students were among the marchers."],
    ],
    "D",
    "They had called the protests “unwise and untimely.”",
    "He writes to them as fellow members of the clergy.",
  ),
  question(
    "letter",
    4,
    "easy",
    "According to King, how should a person break an unjust law?",
    [
      ["Secretly, so as to avoid arrest", "He says that it must be done openly."],
      ["Openly, and ready to accept the penalty", null],
      ["Only after an election has been lost", "He does not make this a condition."],
      ["With force, if nothing else has worked", "He defends nonviolence."],
    ],
    "A",
    "In his view, this shows the highest respect for law.",
    "King wrote the letter in jail.",
  ),
  question(
    "the-clause",
    1,
    "medium",
    "Why could many different movements use the same clause?",
    [
      ["It names each group that it protects.", "It names no group."],
      ["It was rewritten each time a new group asked.", "Its words have not changed."],
      [
        "It applies only to groups that have won elections.",
        "It protects groups that often lose them.",
      ],
      ["It protects “any person,” with no list of groups.", null],
    ],
    "A",
    "The words are broad, so people who were not in the minds of its authors could still claim them.",
    "Whom does the text say that it protects?",
  ),
  question(
    "groups",
    1,
    "medium",
    "A group that wants stricter limits on abortion and a group that wants fewer both work to elect judges and lawmakers. What does this demonstrate?",
    [
      ["Movements on opposite sides can use the same methods.", null],
      [
        "Only one of the two groups can be called a movement.",
        "Both are organized efforts to change law.",
      ],
      [
        "Social movements can succeed only in the courts.",
        "They are also working through elections.",
      ],
      [
        "The Constitution takes the side of both groups.",
        "The example concerns methods rather than what the Constitution says.",
      ],
    ],
    "D",
    "Both the pro-life and the pro-choice movements have used elections, laws, and lawsuits.",
    "Compare what they do, not what they want.",
  ),
  question(
    "letter",
    5,
    "medium",
    "Which of the following claims would the letter best support in an Argument Essay?",
    [
      [
        "Voting is the only fair way to bring about change.",
        "King defends action outside elections.",
      ],
      [
        "Courts should decide all questions about rights.",
        "He does not leave the matter to courts.",
      ],
      ["Peaceful protest can move a government to act.", null],
      [
        "Citizens should obey every law until it is changed by their representatives.",
        "He says that there is a duty to disobey unjust laws.",
      ],
    ],
    "A",
    "King says that direct action creates a crisis that a community can no longer ignore.",
    "What is the purpose of direct action in his view?",
  ),
  question(
    "the-clause",
    2,
    "hard",
    "In Reed v. Reed (1971), Idaho law preferred men over women to manage a dead relative’s property. The Court struck it down. Which reasoning fits?",
    [
      ["The state had favored a religion over others.", "No religion is involved."],
      [
        "The state had treated people differently for a reason that did not relate to ability.",
        null,
      ],
      [
        "The state had stopped a newspaper from printing a story.",
        "This is prior restraint.",
      ],
      [
        "The state had no power to make any laws about the property of its own residents.",
        "States have this power, but they must use it equally.",
      ],
    ],
    "D",
    "It was the first time that the Court used the equal protection clause to strike down a law because it discriminated by sex.",
    "Who was preferred, and why?",
  ),
  question(
    "groups",
    1,
    "hard",
    "Which sequence best shows how a constitutional promise can motivate a movement?",
    [
      [
        "A court rules, a movement ends, and the promise is removed from the Constitution.",
        "Amendments are not removed by rulings.",
      ],
      [
        "A law is passed, people forget about it, and a movement asks for the same law again.",
        "This does not involve a constitutional promise.",
      ],
      [
        "A leader is elected, a party grows, and a new state joins the Union.",
        "Nothing here concerns a promise of rights.",
      ],
      ["The text promises equality, people see it denied, and they organize.", null],
    ],
    "B",
    "King and others did not ask the nation to accept a new idea. They asked it to keep its word.",
    "Start with the text, and then look for a gap.",
  ),
]);
