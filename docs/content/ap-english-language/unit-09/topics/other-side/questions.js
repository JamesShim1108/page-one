import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const w = stimulus(excerpts.douglassAudience);
const d = stimulus(excerpts.draftBikeLane);

export const bank = build("9.2", [
  question(
    "enter",
    3,
    "easy",
    "Whose voice do we hear in the words “Would you argue more, and denounce less . . . your cause would be much more likely to succeed”?",
    [
      [
        "Douglass’s own, giving advice to other speakers",
        "He says that someone in the audience is speaking.",
      ],
      ["that of a listener whom Douglass imagines", null],
      [
        "the voice of a judge in the state of Virginia",
        "He mentions Virginia later, for another reason.",
      ],
      [
        "the voice of a man who has been held in slavery",
        "The listener speaks as an outsider to the cause.",
      ],
    ],
    "A",
    "“I fancy I hear some one of my audience say.” He gives the critic a voice, and even a polite one.",
    "Consider the words that come just before.",
    w,
  ),
  question(
    "signal",
    4,
    "easy",
    "Which phrase best tells a reader that an opposing view is coming?",
    [
      ["“For this reason,”", "This promises a result."],
      [
        "“In the same way, and for the same reasons,”",
        "This promises something similar.",
      ],
      ["“To give one example,”", "This promises an example."],
      ["“Those who disagree point out that”", null],
    ],
    "C",
    "The reader must know whose idea is speaking. If the change of voice is not marked, your critic’s view may be taken for yours.",
    "Which one introduces another person?",
  ),
  question(
    "signal",
    4,
    "easy",
    "Which transition fits best in sentence 3, before the writer answers the shop owners?",
    [
      ["“Their fear is reasonable, but it may not last.”", null],
      ["“Similarly, as they have said,”", "This would agree with them."],
      ["“For example, there are many shops.”", "This does not begin an answer."],
      [
        "“In conclusion, for this reason, our town needs a bike lane.”",
        "The argument is not over.",
      ],
    ],
    "B",
    "It grants the fear, turns with “but,” and prepares us for the evidence from Elm Falls, where the loss did not last.",
    "Read sentence 4. What happened to sales in the end?",
    d,
  ),
  question(
    "enter",
    3,
    "medium",
    "Why does Douglass let the imagined listener speak at all?",
    [
      [
        "Because he agrees that he ought to speak more gently from now on",
        "He goes on to refuse this advice.",
      ],
      [
        "Because the rules of public speaking required him to quote the audience",
        "There was no such rule.",
      ],
      [
        "Because the advice is what many in the hall are thinking, and he wants to meet it openly.",
        null,
      ],
      [
        "Because he could not think of an answer himself and hoped that someone else in the hall could",
        "He has a powerful answer.",
      ],
    ],
    "A",
    "An objection that is left unspoken remains in the room. He says it aloud and in its best form, and then he takes it apart.",
    "What would these listeners be thinking if he had not said it?",
    w,
  ),
  question(
    "enter",
    3,
    "medium",
    "How do the laws of Virginia serve Douglass’s answer?",
    [
      [
        "They show that Virginia’s laws were stricter than those of any other state.",
        "He does not compare the states.",
      ],
      [
        "They prove that enslaved people in Virginia committed very few crimes of any kind.",
        "He speaks of laws rather than of how often they were broken.",
      ],
      [
        "They show that the listener has never read the laws of his own country.",
        "He does not accuse the listener of this.",
      ],
      [
        "They make the slaveholders themselves admit that the enslaved man is a man.",
        null,
      ],
    ],
    "A",
    "We do not pass laws to punish an animal for disobedience. By making them, the slaveholders have conceded the very point that he is asked to argue.",
    "Whose words is he using as evidence, and against whom?",
    w,
  ),
  question(
    "signal",
    4,
    "medium",
    "Where would the draft be strongest if the writer added this sentence? “The shops did not lose their customers; the customers came by another road.”",
    [
      [
        "before sentence 1, as the opening of the paragraph",
        "The reader does not yet know which shops are meant.",
      ],
      ["after sentence 4, to say what the evidence means", null],
      [
        "between sentences 1 and 2, before the objection is raised",
        "The objection has not been heard yet.",
      ],
      [
        "after sentence 5, as the last words of the paragraph",
        "It would come too late, after a new point about parking.",
      ],
    ],
    "C",
    "It is commentary on what happened in Elm Falls, so it belongs immediately after the evidence.",
    "Which fact does this sentence explain?",
    d,
  ),
  question(
    "fair",
    4,
    "medium",
    "Which sentence is fairest to an opponent?",
    [
      [
        "“My opponents, as usual, have not bothered to think about this.”",
        "This insults them.",
      ],
      [
        "“My opponents say that children do not matter, which is shocking.”",
        "It is very unlikely that they say this.",
      ],
      [
        "“Parents who oppose the plan worry that their children will cross two highways.”",
        null,
      ],
      [
        "“Some people have expressed some concerns about some of the parts of the plan.”",
        "This is so vague that it hides their view.",
      ],
    ],
    "D",
    "It names the people and gives their real reason in words that they would accept.",
    "Which one would the opponents themselves sign?",
  ),
  question(
    "fair",
    4,
    "medium",
    "What is a “straw man”?",
    [
      [
        "A weak version of the other side’s view, set up because it is easy to knock down",
        null,
      ],
      [
        "A claim that is supported only by a very old source",
        "This is another type of weakness.",
      ],
      [
        "An opponent who has agreed to lose the argument on purpose",
        "No one has agreed to anything.",
      ],
      [
        "A character who speaks for the author in a work of satire",
        "This is closer to a mask.",
      ],
    ],
    "C",
    "It feels like a victory, but the real opponent is still standing, and so is every reader who knows it.",
    "What would be easier to knock over than a real person?",
  ),
  question(
    "enter",
    3,
    "hard",
    "Douglass asks, “Must I undertake to prove that the slave is a man? That point is conceded already.” How is this different from an ordinary rebuttal?",
    [
      [
        "He admits that he has no evidence and asks the listener to supply some.",
        "He has a great deal of evidence.",
      ],
      [
        "He refuses to treat the question as open, and shows that the other side has already answered it.",
        null,
      ],
      [
        "He accepts the listener’s advice and promises to argue in a calmer way.",
        "He rejects the advice.",
      ],
      [
        "He changes the subject to a different question that will be easier to win.",
        "He remains exactly on this one.",
      ],
    ],
    "A",
    "To argue the point would be to suggest that there is something to argue about. So he argues that there is not.",
    "What would he be admitting if he began to prove it?",
    w,
  ),
  question(
    "fair",
    4,
    "hard",
    "In an essay that argues for a longer school year, where is the best place for a counterargument?",
    [
      [
        "always in the last paragraph, just before the conclusion",
        "This is a habit rather than a rule.",
      ],
      [
        "always in the first paragraph, so that it will be out of the way",
        "The reader may not be ready for it.",
      ],
      [
        "nowhere, since a counterargument only gives the reader reasons to disagree",
        "The reader may have those reasons already.",
      ],
      ["wherever a reader is most likely to think of it", null],
    ],
    "A",
    "A good writer hears the “but” in the reader’s mind and answers it at that moment.",
    "When would you want your own objection to be answered?",
  ),
]);
