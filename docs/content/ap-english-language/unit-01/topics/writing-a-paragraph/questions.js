import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const garden = stimulus(excerpts.draftGarden);
const sleep = stimulus(excerpts.draftSleep);

export const bank = build("1.3", [
  question(
    "shape",
    4,
    "easy",
    "Which part is most often missing from a weak paragraph?",
    [
      [
        "Evidence, such as a fact or a quotation",
        "Many weak paragraphs have plenty of evidence.",
      ],
      ["A sentence that explains what the evidence shows", null],
      [
        "The name of the writer, the class, and the date",
        "This does not belong in a paragraph.",
      ],
      [
        "A second quotation from the same source",
        "More evidence will not help if none of it is explained.",
      ],
    ],
    "A",
    "Many writers stop after the evidence and leave the reader to guess the point.",
    "Determine what comes after the quotation.",
  ),
  question(
    "weave",
    4,
    "easy",
    "Which sentence uses a quotation correctly?",
    [
      [
        "The coach is proud. “We never gave up.”",
        "The quotation stands alone, with nothing to join it to the sentence.",
      ],
      ["The coach was proud that her team “never gave up.”", null],
      [
        "The coach said that “We never gave up” proud.",
        "The words do not fit together as a sentence.",
      ],
      [
        "“We never gave up” is a quotation that comes from the coach.",
        "It announces the quotation and does not use it.",
      ],
    ],
    "D",
    "The quoted words are part of the writer’s own sentence.",
    "Read it aloud without the quotation marks. It should still be a sentence.",
  ),
  question(
    "weave",
    4,
    "easy",
    "What is a paraphrase?",
    [
      ["One idea from a source, restated in your own words", null],
      ["The exact words of a source, in quotation marks", "This is a quotation."],
      ["The main point of a long source, given in one sentence", "This is a summary."],
      ["Your own opinion about a source", "This is commentary."],
    ],
    "C",
    "A paraphrase keeps the idea and changes the words.",
    "A summary makes a long text short. A paraphrase remains about the same length.",
  ),
  question(
    "revise",
    4,
    "medium",
    "The writer wants to begin with a sentence that states the claim of the paragraph. Which is best?",
    [
      ["Many cities have empty lots.", "This is a fact that no one would dispute."],
      [
        "Have you ever walked down Fifth Street on a hot summer afternoon?",
        "This may interest a reader, but it states no position.",
      ],
      ["I am going to write about a garden.", "This announces a topic."],
      ["The city should turn the lot on Fifth Street into a garden.", null],
    ],
    "B",
    "It tells the council what the writer wants it to do.",
    "A claim takes a position that the rest of the paragraph can defend.",
    garden,
  ),
  question(
    "revise",
    6,
    "medium",
    "Which sentence should the writer cut?",
    [
      ["Sentence 3", "This introduces the example."],
      ["Sentence 4", "This is the strongest evidence in the paragraph."],
      ["Sentence 5", null],
      ["Sentence 6", "This shows why the neighborhood needs fresh food."],
    ],
    "D",
    "The history of gardens is unrelated to the needs of Fifth Street.",
    "Ask of each sentence, “Would the council miss it?”",
    garden,
  ),
  question(
    "revise",
    4,
    "medium",
    "The writer wants to add a sentence after sentence 4 that explains why the evidence matters. Which is best?",
    [
      [
        "The volunteers had to buy seeds, soil, and tools with their own money.",
        "This adds a fact and no reason. It may even hurt the case.",
      ],
      ["A garden on an empty lot can feed the people who live beside it.", null],
      ["The garden on Oak Avenue also had some flowers.", "This is another detail."],
      ["August is one of the hottest months of the year.", "This is off the subject."],
    ],
    "A",
    "It turns the 34 families into a reason to act on Fifth Street.",
    "Identify reasoning, and not one more fact.",
    garden,
  ),
  question(
    "revise",
    4,
    "medium",
    "Sentence 4 does not yet help the argument. Which revision would link it to the claim?",
    [
      [
        "Some students also have jobs after school, such as in stores.",
        "This adds a detail but no link to sleep.",
      ],
      [
        "Some students, but not all of them, also have jobs after school.",
        "This is more exact, but it still does no work.",
      ],
      [
        "Some students have jobs, and I think that this is good for them.",
        "This changes the subject.",
      ],
      [
        "Some students work until late, so an early bell costs them even more sleep.",
        null,
      ],
    ],
    "A",
    "It explains why the jobs matter to the question of when school should start.",
    "Identify the word that shows a cause, such as “so” or “because.”",
    sleep,
  ),
  question(
    "weave",
    4,
    "medium",
    "In sentence 3, why does the writer include the words “who teaches first period”?",
    [
      ["To show that Ms. Ortiz has seen the problem herself", null],
      [
        "To show that Ms. Ortiz agrees with the school board",
        "The sentence does not say what the board thinks.",
      ],
      ["To make the sentence longer and more formal", "Length is not a purpose."],
      ["To explain what time the school day should begin", "Sentence 1 does that."],
    ],
    "C",
    "It tells the reader why her words are worth hearing.",
    "Determine what the reader would wonder if the words were missing.",
    sleep,
  ),
  question(
    "shape",
    6,
    "hard",
    "Which sentence would make the best ending for the paragraph about school hours?",
    [
      [
        "In conclusion, sleep is a very important part of life.",
        "This is so broad that it could end any paragraph on sleep.",
      ],
      [
        "Ms. Ortiz has been a teacher for eleven years.",
        "This is a new fact rather than a conclusion.",
      ],
      ["A board that wants students to learn should let them wake up first.", null],
      [
        "There are many other problems with our school schedule and lunch hour.",
        "This starts a new subject.",
      ],
    ],
    "A",
    "It returns to the claim and ties it to something that the board already wants.",
    "Think about the audience: what does a school board care about?",
    sleep,
  ),
  question(
    "shape",
    4,
    "hard",
    "Claim: “Douglass uses the slaveholders’ own words against them.” Evidence: He says that southern laws forbid teaching enslaved people to read. Which sentence adds the best commentary?",
    [
      [
        "This quotation shows how Douglass uses evidence in his speech.",
        "It repeats that there is evidence and explains nothing.",
      ],
      [
        "By quoting laws that they wrote, he leaves his opponents no way to deny it.",
        null,
      ],
      [
        "Many other states also had laws at that time that were harsh and unfair.",
        "This adds a fact and leaves the claim behind.",
      ],
      [
        "I agree with Douglass, because everyone has a right to read.",
        "This gives an opinion rather than an explanation of how the speech works.",
      ],
    ],
    "A",
    "It says how the evidence works on the people who disagree.",
    "Commentary answers “How does this prove the claim?”",
  ),
]);
