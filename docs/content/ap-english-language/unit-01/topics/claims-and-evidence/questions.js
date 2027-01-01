import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const july = stimulus(excerpts.julyArgument);
const sleep = stimulus(excerpts.draftSleep);

export const bank = build("1.2", [
  question(
    "claim-or-fact",
    3,
    "easy",
    "Which sentence is a claim that needs a defense?",
    [
      ["The library opened in 1911.", "A record can settle this."],
      ["The library has 40,000 books and 12 computers.", "Someone could count them."],
      ["The library is on Main Street.", "This can be seen on a map."],
      ["The library is the town’s most valuable building.", null],
    ],
    "B",
    "People could disagree about what “most valuable” means and about which building it is.",
    "Ask if anyone would argue with it.",
  ),
  question(
    "kinds-of-evidence",
    3,
    "easy",
    "“My grandmother planted a garden the year she turned eighty, and she says it kept her alive.” What type of evidence is this?",
    [
      ["Statistic", "There is no measured number about a group."],
      ["Anecdote", null],
      ["Expert opinion", "She is not presented as a specialist in health."],
      ["Analogy", "Nothing is compared with something unlike it."],
    ],
    "C",
    "It is a brief story about one person.",
    "One person’s story is an anecdote, even if it has a number in it.",
  ),
  question(
    "how-it-works",
    3,
    "easy",
    "What does reasoning do in an argument?",
    [
      ["It explains how the evidence supports the claim.", null],
      ["It gives the reader more facts.", "More facts are more evidence."],
      ["It tells the reader where the evidence was found.", "This is a citation."],
      ["It repeats the claim in stronger words.", "Repeating is not explaining."],
    ],
    "B",
    "Reasoning is the link between what is shown and what is claimed.",
    "Identify the sentence that answers “So what?”",
  ),
  question(
    "how-it-works",
    3,
    "medium",
    "What does Douglass use as evidence for his claim?",
    [
      [
        "Stories of people who learned to read in secret",
        "The passage does not tell such stories.",
      ],
      ["The opinions of teachers in the South", "No teacher is quoted."],
      ["Laws that slaveholders themselves have passed", null],
      ["Studies of how animals behave", "Animals appear only in the reasoning."],
    ],
    "D",
    "He points to southern statute books, which forbid teaching enslaved people to read or write.",
    "Find the thing that he says anyone could look up.",
    july,
  ),
  question(
    "how-it-works",
    3,
    "medium",
    "Why is it effective for Douglass to take his evidence from the slaveholders’ own laws?",
    [
      [
        "The laws show that slaveholders treated people kindly.",
        "The laws carry “severe fines and penalties.”",
      ],
      [
        "The laws had been written by Douglass and his friends.",
        "He says that they were enacted by slaveholders.",
      ],
      [
        "The laws were not known to anyone in the audience.",
        "He speaks as if anyone could check them.",
      ],
      ["His opponents cannot easily deny what they have written.", null],
    ],
    "A",
    "An admission from the other side is difficult to dismiss.",
    "Determine who would object to the claim, and what they could say.",
    july,
  ),
  question(
    "how-it-works",
    5,
    "medium",
    "Which sentence states the reasoning that links the laws to the claim?",
    [
      ["Animals should be protected by better laws.", "He is not arguing about animals."],
      ["No one forbids teaching a creature that is not able to learn.", null],
      [
        "Every person ought to obey the laws of the state.",
        "He is using the laws as evidence rather than defending them.",
      ],
      [
        "Reading and writing are useful skills for workers.",
        "This may be true, but it is not his point.",
      ],
    ],
    "C",
    "He asks the audience to find such a law about “the beasts of the field.” There is none, so the laws admit that the enslaved can think.",
    "Say it as a sentence with “because”: the laws matter because…",
    july,
  ),
  question(
    "kinds-of-evidence",
    3,
    "medium",
    "Which sentence of the draft uses a statistic as evidence?",
    [
      ["Sentence 1", "This is the claim."],
      ["Sentence 3", "This is a quotation from a teacher."],
      ["Sentence 2", null],
      ["Sentence 5", "This is reasoning."],
    ],
    "B",
    "It reports that 71 percent of 412 students sleep less than seven hours.",
    "Identify a number that summarizes a group.",
    sleep,
  ),
  question(
    "claim-or-fact",
    3,
    "medium",
    "Which sentence of the draft is its main claim?",
    [
      ["Sentence 1", null],
      ["Sentence 2", "This is evidence that students sleep too little."],
      ["Sentence 4", "This is a fact that does not serve the argument yet."],
      ["Sentence 5", "This is a reason, and it supports sentence 1."],
    ],
    "D",
    "Every other sentence that belongs is there to defend it.",
    "The main claim is what the writer wants the board to accept.",
    sleep,
  ),
  question(
    "kinds-of-evidence",
    3,
    "hard",
    "A school board member asks, “How do we know that students would use the extra time to sleep?” Which evidence would best answer the question?",
    [
      [
        "A quotation from another teacher who sees tired students",
        "This shows again that students are tired.",
      ],
      ["Data on sleep from a similar school that moved to a later start", null],
      [
        "The number of students who take a bus to school",
        "This concerns travel rather than sleep.",
      ],
      [
        "A doctor’s statement that teenagers need more sleep than adults",
        "This shows a need. It does not show what they would do.",
      ],
    ],
    "D",
    "It shows what students did when they had the same chance.",
    "Match the evidence to the exact doubt.",
    sleep,
  ),
  question(
    "claim-or-fact",
    3,
    "hard",
    "Which of the following statements would be the weakest claim for an essay about public libraries?",
    [
      [
        "Libraries should stop charging fines for late books.",
        "This is a clear position that someone could oppose.",
      ],
      [
        "Libraries matter more now that so much reading is online.",
        "Many people would say the opposite.",
      ],
      [
        "Libraries do more for a town than its police do.",
        "This is bold, but it can be argued.",
      ],
      ["Libraries lend books to people who want to read them.", null],
    ],
    "C",
    "No one would disagree, so there is nothing to defend.",
    "A risky claim can still be a good one. An obvious one cannot.",
  ),
]);
