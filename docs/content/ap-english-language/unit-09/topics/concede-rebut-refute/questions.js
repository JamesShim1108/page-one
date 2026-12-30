import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const eye = stimulus(excerpts.darwinEye);
const milk = stimulus(excerpts.paineMilk);

export const bank = build("9.1", [
  question(
    "name",
    3,
    "easy",
    "What does a writer do when she concedes a point?",
    [
      [
        "She proves with evidence that the point is completely wrong.",
        "This is to refute it.",
      ],
      ["She accepts that all or part of it is right.", null],
      [
        "She leaves the point out, so that no reader will think about it.",
        "This is to ignore it.",
      ],
      [
        "She says the point again in a way that makes it sound foolish.",
        "This is unfair to the other side.",
      ],
    ],
    "A",
    "To concede is to give something up on purpose. Writers do it to be honest, and because it makes the rest of the argument easier to trust.",
    "Consider the word “concession.” What is being given away?",
  ),
  question(
    "name",
    3,
    "easy",
    "Which argument does Paine report in his first sentence?",
    [
      [
        "that America should have a king and a parliament of its own",
        "This is not the claim that he reports.",
      ],
      [
        "that children should be given meat as well as milk",
        "This is part of his own comparison.",
      ],
      [
        "that Britain has always treated the colonies with great cruelty",
        "Those he is answering say the opposite.",
      ],
      ["that America did well under Britain and so must stay with Britain", null],
    ],
    "A",
    "“I have heard it asserted by some” indicates that this is not his own view. He states it clearly before he attacks it.",
    "Whose opinion comes after “asserted by some”?",
    milk,
  ),
  question(
    "name",
    3,
    "easy",
    "“The bridge would create jobs, as its supporters say. But the same money spent on repairs would create twice as many.” Which two moves does the writer make?",
    [
      ["She concedes the claim and then rebuts it.", null],
      [
        "She changes her thesis and then gives up the argument.",
        "She does not give it up.",
      ],
      [
        "She insults the supporters and then asks them for money.",
        "Nothing here is an insult.",
      ],
      [
        "She refutes the claim and then repeats it more strongly.",
        "She accepts the claim first.",
      ],
    ],
    "D",
    "She grants the jobs and then offers another way of looking at them.",
    "What does each of the two sentences do to the supporters’ claim?",
  ),
  question(
    "credit",
    3,
    "medium",
    "Why does Darwin begin by saying that his own idea “seems, I freely confess, absurd in the highest possible degree”?",
    [
      [
        "He has lost confidence in his theory and wants to warn the reader.",
        "He goes on to defend it.",
      ],
      [
        "He thinks that the eye is too simple to be worth explaining.",
        "He lists its “inimitable contrivances.”",
      ],
      [
        "He states the doubt that readers already have, so that they will trust him to answer it.",
        null,
      ],
      [
        "He is quoting another scientist whom he is about to make fun of.",
        "The confession is his own.",
      ],
    ],
    "A",
    "A reader who has just thought, “But the eye!” finds that the author has thought so as well. Now they can look at the problem together.",
    "What is the reader thinking at this moment?",
    eye,
  ),
  question(
    "name",
    3,
    "medium",
    "Which word marks the turn from the concession to the answer?",
    [
      ["“To,” at the beginning of the first sentence", "This opens the concession."],
      [
        "“seems,” in the middle of the first sentence",
        "This hints at doubt but does not turn the argument.",
      ],
      [
        "“if,” which comes several times in the second sentence",
        "This lists conditions after the turn has been made.",
      ],
      ["“Yet,” at the beginning of the second sentence", null],
    ],
    "C",
    "“Yet reason tells me.” The imagination says one thing, and reason says another.",
    "Where does he stop confessing and begin to argue?",
    eye,
  ),
  question(
    "credit",
    3,
    "medium",
    "How does Paine’s comparison with a child who has “thrived upon milk” answer the argument?",
    [
      [
        "It proves that Britain gave the colonies food when they were young and hungry.",
        "The milk is a comparison.",
      ],
      ["It shows that what helped at one stage may not be right for the next one.", null],
      [
        "It suggests that the colonists have been behaving like spoiled children.",
        "He is not blaming the colonists.",
      ],
      [
        "It admits that America will always need the help of an older country.",
        "He argues against this.",
      ],
    ],
    "A",
    "He grants, for the moment, that the milk was good. The mistake is to think that it must therefore be good forever.",
    "What happens to every child who thrives on milk?",
    milk,
  ),
  question(
    "credit",
    3,
    "medium",
    "After the comparison, Paine writes, “But even this is admitting more than is true.” What is he doing?",
    [
      [
        "He is apologizing for having compared a country with a child.",
        "He does not apologize.",
      ],
      [
        "He is agreeing at last with the people whom he has been arguing against.",
        "He moves further away from them.",
      ],
      [
        "He is taking back something that he had granted only for the sake of argument.",
        null,
      ],
      [
        "He is asking the reader to decide which of the two sides is right.",
        "He gives his own answer “roundly.”",
      ],
    ],
    "A",
    "First he shows that the argument fails even if its facts are right. Then he says that the facts are not right, either.",
    "What had he admitted a moment ago?",
    milk,
  ),
  question(
    "choose",
    4,
    "medium",
    "A writer argues for a later start to the school day. A critic correctly observes that sports would then end after dark. What is the writer’s best response?",
    [
      ["Grant it, and explain why sleep matters more or how lights could help.", null],
      [
        "Leave the point out, because it does not help the writer’s side of the question.",
        "Many readers will think of it themselves.",
      ],
      [
        "Change the thesis, because an argument with one weakness has already failed.",
        "Most good positions have costs.",
      ],
      [
        "Say that it is not true, and hope that nobody will check when the sun sets.",
        "A false denial costs you the reader’s trust.",
      ],
    ],
    "D",
    "When a critic is right about a fact, concede the fact and argue about what it is worth.",
    "Can a writer win by denying something that everyone can see?",
  ),
  question(
    "credit",
    3,
    "hard",
    "Darwin says that the difficulty is “insuperable by our imagination” but “can hardly be considered real.” What distinction is he making?",
    [
      [
        "between scientists, who have imagination, and other people, who have none",
        "He says “our imagination” and includes himself.",
      ],
      ["between what is hard to picture and what is in fact impossible", null],
      [
        "between eyes, which are real, and theories, which exist only in books",
        "Both the eye and the theory are his subject.",
      ],
      [
        "between the past, which we can only imagine, and the present, which we can see",
        "This is not the contrast that he draws.",
      ],
    ],
    "C",
    "He concedes the feeling and rebuts the conclusion. We cannot picture it, he says, but this is a fact about us rather than about the eye.",
    "If you cannot imagine something, does this show that it cannot happen?",
    eye,
  ),
  question(
    "choose",
    4,
    "hard",
    "Which paragraph answers this objection best? “Free buses would cost the city too much.”",
    [
      [
        "“Some say that free buses would cost too much. However, they are wrong, and buses are very good for the environment.”",
        "It changes the subject and does not answer.",
      ],
      [
        "“Only people who hate the poor would say that free buses cost too much, and nobody should listen to them.”",
        "This attacks the critics rather than their claim.",
      ],
      [
        "“It is true that free buses would cost too much, and it is hard to know what the city should do about it.”",
        "This gives the argument away.",
      ],
      [
        "“Free buses would cost two million dollars a year. The city now spends three million on parking that they would replace.”",
        null,
      ],
    ],
    "C",
    "It accepts the cost, names it, and then puts it beside a larger one. The reader can check both.",
    "Which one makes the critic’s own subject, money, work for the other side?",
  ),
]);
