import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const july = stimulus(excerpts.julyOpening);
const letter = stimulus(excerpts.douglassLetter);
const james = stimulus(excerpts.jamesTeachers);

export const bank = build("1.1", [
  question(
    "exigence-purpose",
    1,
    "easy",
    "A city announces that it will close its only public pool. The next day, a coach publishes an essay asking the city to change its mind. What is the exigence of the essay?",
    [
      [
        "The importance of swimming",
        "This is a topic rather than an event that set off the essay.",
      ],
      ["The coach’s wish to keep the pool open", "This is the purpose."],
      ["The city’s plan to close the pool", null],
      ["The readers of the newspaper", "This is an audience."],
    ],
    "B",
    "The announcement is what pushed the coach to write.",
    "Exigence comes before the writing. Purpose is what the writer wants after it.",
  ),
  question(
    "audience",
    1,
    "easy",
    "Which is the most useful description of an audience?",
    [
      ["Everyone who can read English", "This is too broad to explain any choice."],
      ["Parents who are worried about the cost of college", null],
      ["The person who wrote the text and signed it", "This is the writer."],
      [
        "The year and the place in which the text was first published",
        "This is part of the context.",
      ],
    ],
    "A",
    "It names a group and something that the group cares about.",
    "Determine which description would help you to explain a writer’s choice.",
  ),
  question(
    "read-one",
    1,
    "easy",
    "What is the occasion of the speech?",
    [
      [
        "A trial of a man who escaped from slavery",
        "“Mourn” and “stripes” describe slavery rather than a trial.",
      ],
      [
        "A meeting of members of Congress",
        "The audience is a group of citizens in Rochester.",
      ],
      [
        "A funeral for the writers of the Declaration",
        "The Declaration is mentioned as an inheritance.",
      ],
      ["A celebration of Independence Day", null],
    ],
    "C",
    "The introduction says so, and so does “this glorious anniversary.”",
    "Consider the lines above the passage before the passage itself.",
    july,
  ),
  question(
    "read-one",
    1,
    "medium",
    "Which best describes Douglass’s purpose in the passage?",
    [
      [
        "To make his listeners see that the freedom they celebrate is denied to others",
        null,
      ],
      [
        "To thank his listeners for including him in their celebration",
        "He asks why he was invited and says that he must mourn.",
      ],
      [
        "To explain how the Declaration of Independence was written and first received",
        "He names it only to ask if it applies to him.",
      ],
      [
        "To persuade his listeners that independence was a mistake",
        "He calls it a “rich inheritance.” He objects to who is left out.",
      ],
    ],
    "D",
    "“Shared by you, not by me” and “yours, not mine” drive the point home.",
    "He does not attack independence. He attacks the way it is shared.",
    july,
  ),
  question(
    "read-one",
    1,
    "medium",
    "What is the main effect of the questions that open the passage?",
    [
      [
        "They show that Douglass does not know why he was invited there.",
        "He knows. The questions make a point.",
      ],
      [
        "They ask the audience to vote on whether he should speak.",
        "Nothing suggests a vote.",
      ],
      ["They make the audience think about how odd the invitation is.", null],
      [
        "They prove that the Declaration applies to all people.",
        "They raise the doubt that it does.",
      ],
    ],
    "A",
    "He does not expect answers. The questions expose the gap between the holiday and the lives of the enslaved.",
    "A question in a speech is often a claim in disguise.",
    july,
  ),
  question(
    "exigence-purpose",
    1,
    "medium",
    "Which of the following statements best describes the exigence of the letter?",
    [
      [
        "Douglass wants to be praised for his achievements.",
        "He says that the book is not about “heroic achievements.”",
      ],
      ["A friend has urged him to write while the public judges slavery.", null],
      [
        "The enslaved people are about to go to court to win their freedom.",
        "“On trial” is a metaphor for being judged by the public.",
      ],
      [
        "The editor has refused to print the autobiography.",
        "The editor urged him to write it.",
      ],
    ],
    "C",
    "The introduction names the request, and the letter names the moment: slavery is “at the bar of public opinion.”",
    "Identify what was happening before he wrote.",
    letter,
  ),
  question(
    "audience",
    1,
    "medium",
    "What does the second paragraph suggest about some of the readers whom Douglass expects?",
    [
      [
        "They already know every fact about his life.",
        "He writes in order to give them facts.",
      ],
      [
        "They believe that slavery has already ended.",
        "He writes of a system that is still being judged.",
      ],
      [
        "They are enslaved people who have never been taught to read.",
        "The book is meant for the “public mind.”",
      ],
      ["They may believe that enslaved people are inferior.", null],
    ],
    "A",
    "He names this belief because he hopes to disprove it by writing his own book.",
    "A writer often names a belief because someone in the audience holds it.",
    letter,
  ),
  question(
    "audience",
    1,
    "hard",
    "James tells the teachers that he is “a little anxious” that they may be disappointed. Why is this a good choice for his audience?",
    [
      [
        "It lowers their expectations while showing that he takes their hopes seriously.",
        null,
      ],
      [
        "It shows that he has little respect for the work that teachers do.",
        "He says that psychology “ought certainly” to help them.",
      ],
      [
        "It persuades them that psychology has nothing to offer them.",
        "He says the opposite in the sentence before.",
      ],
      [
        "It proves that he has not prepared for the lectures.",
        "He is anxious about their hopes rather than about his preparation.",
      ],
    ],
    "C",
    "He is an expert speaking to people who expect a great deal. A gentle warning protects their trust.",
    "Determine what this audience hopes for, and what could go wrong.",
    james,
  ),
  question(
    "exigence-purpose",
    1,
    "hard",
    "Which fact in the passage best helps to explain its exigence?",
    [
      [
        "Teachers preside over “several schoolrooms” around the country.",
        "This describes the audience rather than what led to the talks.",
      ],
      ["James will speak for only a “few hours.”", "This is part of the context."],
      ["Teachers have “more and more” turned to psychologists for help.", null],
      [
        "James calls his own lectures “simple talks.”",
        "This is a modest description rather than a cause.",
      ],
    ],
    "B",
    "The growing demand from teachers is the reason that the lectures exist.",
    "Exigence answers “Why did this need to be said now?”",
    james,
  ),
  question(
    "six-parts",
    1,
    "hard",
    "A student writes, “Douglass uses rhetorical questions to make his speech more interesting.” What is the main weakness of this sentence?",
    [
      ["It names a choice that Douglass does not make.", "He does ask questions."],
      ["It ignores who was listening and what he wanted from them.", null],
      [
        "It should name more than one choice in the same sentence.",
        "One choice that is explained well is better than several that are only listed.",
      ],
      [
        "It should say if the student agrees or disagrees with Douglass.",
        "Analysis explains how a text works. Agreement is not needed.",
      ],
    ],
    "C",
    "“More interesting” could be said of any text. Analysis links the choice to this audience and purpose.",
    "Ask if the sentence could be copied into an essay about another text.",
    july,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "six-parts",
    1,
    "medium",
    "After three accidents in one month, a nurse writes to the director of a hospital to ask for more staff at night. What is the exigence of the letter?",
    [
      ["The request for more staff", "This is the purpose: what the writer wants."],
      ["The director of the hospital", "This is the audience: the person who can act."],
      ["The three accidents in one month", null],
      [
        "The nurse’s work at night",
        "This belongs to the writer. It did not set the letter off.",
      ],
    ],
    "A",
    "Exigence is the event or problem that makes someone write now.",
    "Ask what happened just before the letter that made it necessary.",
    { bookOnly: true },
  ),
]);
