import { bank as build, question, stimulus, table } from "../../../kit.js";

const states = stimulus(
  table(
    "Two imaginary states in a system like the one from the Great Compromise",
    ["State", "Population", "House seats", "Senate seats"],
    [
      ["East", "9,000,000", "12", "2"],
      ["West", "1,500,000", "2", "2"],
    ],
  ),
);

export const bank = build("1.5", [
  question(
    "the-bargains",
    1,
    "easy",
    "What did the Great (Connecticut) Compromise create?",
    [
      [
        "A Congress with one house and with one vote for each state",
        "This was Congress under the Articles.",
      ],
      [
        "A Supreme Court with nine justices",
        "The number of justices is set by law, and it was not part of this deal.",
      ],
      ["A House based on population and a Senate with equal seats", null],
      ["A president chosen by the state governors", "Presidents are chosen by electors."],
    ],
    "A",
    "Large states gained from the House, and small states gained from the Senate.",
    "The word “compromise” is a clue that each side got something.",
  ),
  question(
    "amending",
    1,
    "easy",
    "What share of the states must ratify an amendment?",
    [
      ["Three-fourths", null],
      [
        "Two-thirds",
        "This is the share of each house that is needed to propose an amendment.",
      ],
      ["More than half", "The bar is higher than a simple majority."],
      ["All of them", "This was the rule under the Articles."],
    ],
    "B",
    "Two-thirds proposes, and three-fourths ratifies.",
    "The second step has the higher bar.",
  ),
  question(
    "the-bargains",
    1,
    "easy",
    "What promise helped to win over people who feared the new national government?",
    [
      [
        "A promise to end the slave trade at once",
        "Congress could not ban it before 1808.",
      ],
      ["A promise to give each state its own army", "This was not part of the bargain."],
      [
        "A promise to let voters choose the president directly",
        "The Electoral College was used instead.",
      ],
      ["A promise to add a list of individual rights", null],
    ],
    "C",
    "The Bill of Rights was ratified in 1791.",
    "The fear was about liberty, so the promise was about rights.",
  ),
  question(
    "the-bargains",
    3,
    "medium",
    "Which of the following statements about the table is correct?",
    [
      [
        "West has more people for each senator than East does.",
        "West has 750,000 for each senator, and East has 4,500,000.",
      ],
      ["East has 6 times the people and 6 times the House seats of West.", null],
      [
        "East has 6 times as many members in both houses as West.",
        "The two states are equal in the Senate.",
      ],
      [
        "West has a larger share of House seats than its share of population.",
        "West has 1 in 7 of the people and 1 in 7 of the seats.",
      ],
    ],
    "C",
    "9,000,000 ÷ 1,500,000 = 6, and 12 ÷ 2 = 6. House seats follow population.",
    "Check the House and the Senate one at a time.",
    states,
  ),
  question(
    "the-bargains",
    1,
    "medium",
    "How did the Three-Fifths Compromise affect national politics before the Civil War?",
    [
      [
        "It gave enslaved people three-fifths of a vote in elections.",
        "Enslaved people had no vote.",
      ],
      [
        "It reduced the number of House seats held by Southern states.",
        "Counting more people gave them more seats than counting none.",
      ],
      ["It gave states with slavery more House seats and more electoral votes.", null],
      [
        "It set a date for ending slavery in every state.",
        "It had to do with counting and did not end slavery.",
      ],
    ],
    "A",
    "House seats and electoral votes both depend on the count.",
    "The compromise was about representation. It gave no rights to the people who were counted.",
  ),
  question(
    "amending",
    1,
    "medium",
    "Both houses of Congress pass a proposed amendment by a two-thirds vote, and 36 of the 50 states ratify it. What happens?",
    [
      [
        "It becomes part of the Constitution, because two-thirds of the states agree.",
        "Two-thirds is the share for proposing.",
      ],
      [
        "It becomes part of the Constitution if the president signs it.",
        "The president has no formal role.",
      ],
      ["It goes back to Congress for a second vote.", "There is no such step."],
      ["It does not become part of the Constitution, because it needs 38 states.", null],
    ],
    "A",
    "Three-fourths of 50 is 37.5, so 38 states are needed.",
    "Work out three-fourths before you decide.",
  ),
  question(
    "unfinished",
    1,
    "hard",
    "After 2001, Congress gave agencies more power to collect information about phone calls. Critics said that this went too far. Which lasting constitutional question does this debate show?",
    [
      ["How to balance government power and individual liberty", null],
      [
        "How to balance the power of large states and small states",
        "The Great Compromise dealt with this.",
      ],
      [
        "How to choose electors for the president",
        "The debate is unrelated to elections.",
      ],
      [
        "How to divide seats in the House of Representatives",
        "The debate concerns privacy and security.",
      ],
    ],
    "B",
    "One side stresses safety, and the other stresses freedom from government power.",
    "Name what each side wants to protect.",
  ),
  question(
    "amending",
    5,
    "hard",
    "Which reasoning best supports the claim that Article V fits the framers’ view of democracy?",
    [
      [
        "It lets a bare majority of voters change the Constitution at any time.",
        "Voters do not vote directly on amendments, and the bar is higher than a majority.",
      ],
      [
        "It requires broad agreement, so that one passing majority cannot rewrite the rules.",
        null,
      ],
      [
        "It gives the president the final word on every change.",
        "The president has no formal role.",
      ],
      [
        "It makes change impossible, so that the first plan would last forever.",
        "The Constitution has been amended 27 times.",
      ],
    ],
    "D",
    "A high bar protects against a sudden majority, which was one of Madison’s worries.",
    "“Hard” is not the same as “impossible.”",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "unfinished",
    1,
    "medium",
    "Congress passes a law that sets testing standards for public schools in every state. Some governors object. Which two things are being weighed?",
    [
      ["National standards and state control", null],
      [
        "National security and individual liberty",
        "These are weighed in the debate over surveillance.",
      ],
      [
        "Majority rule and minority rights in Congress",
        "The dispute is between levels of government.",
      ],
      ["Large states and small states", "This was a dispute about seats in Congress."],
    ],
    "B",
    "The Constitution did not settle how far the national government may go in matters that states have long controlled, such as schools.",
    "Name the two levels of government in the story.",
    { bookOnly: true },
  ),
]);
