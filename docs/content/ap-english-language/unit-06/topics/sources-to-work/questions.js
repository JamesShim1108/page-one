import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const lib = stimulus(excerpts.draftLibraryThesis);

export const bank = build("6.2", [
  question(
    "combine",
    4,
    "easy",
    "What does it mean to synthesize sources?",
    [
      [
        "To list what each source says, one after another",
        "Nothing joins them to a claim of yours.",
      ],
      ["To bring them together so that they serve an argument of your own", null],
      [
        "To choose the one source that you agree with and leave out all of the others",
        "This is only quotation.",
      ],
      ["To rewrite each source in simpler words", "This is paraphrase."],
    ],
    "A",
    "In a synthesis, your claim leads. The sources come in when you need them.",
    "Who is in charge of the paragraph, you or the sources?",
  ),
  question(
    "revise",
    3,
    "easy",
    "What does sentence 1 of the new evidence show?",
    [
      ["That fewer people come to the library now", "The number has gone up."],
      [
        "That the library now has more books on its shelves",
        "The number of books is not given.",
      ],
      [
        "That people borrow more books than they used to",
        "The writer’s notes say that loans have fallen.",
      ],
      ["That more people come through the door now than ten years ago", null],
    ],
    "A",
    "Visits rose from 61,000 to 88,000. Loans and visits are two different measures.",
    "What exactly is being counted?",
    lib,
  ),
  question(
    "combine",
    4,
    "easy",
    "Which sentence credits a source clearly?",
    [
      ["“Visits rose by 44 percent, the town’s own report says (Source B).”", null],
      [
        "“It is a fact that a small library is valuable to a town, as everyone who reads knows.”",
        "No source is named.",
      ],
      [
        "“Studies have shown that small libraries are valuable to towns.”",
        "Which studies? The reader cannot check.",
      ],
      [
        "“Someone once counted the visitors, and there were a great many of them.”",
        "This is too vague to credit anyone.",
      ],
    ],
    "B",
    "It tells the reader where the number comes from and which source to look at.",
    "Which one could you look up?",
  ),
  question(
    "revise",
    4,
    "medium",
    "How should the new evidence change the writer’s thesis?",
    [
      [
        "It should not change it, because a thesis must stay the same.",
        "New evidence may call for a new thesis.",
      ],
      [
        "It should make the thesis stronger, since both numbers show that people have stopped reading.",
        "Rising visits point the other way.",
      ],
      [
        "The writer could argue that the library should stay open and be judged by more than its loans.",
        null,
      ],
      [
        "The writer should find another subject, one where all of the evidence agrees.",
        "Mixed evidence often makes the best essay.",
      ],
    ],
    "A",
    "The fall in loans is still true. The new numbers show that it is not the whole truth, so the claim has to grow.",
    "Look for a claim that fits both numbers.",
    lib,
  ),
  question(
    "revise",
    4,
    "medium",
    "A classmate advises the writer to leave out the new evidence, because it does not fit. What is the best reply?",
    [
      [
        "Good advice, since a reader who sees two sides will not know what to think.",
        "Readers can follow an argument that weighs both.",
      ],
      [
        "Good advice, as long as the writer mentions the new evidence in a note after the last paragraph.",
        "Hiding it is not honest.",
      ],
      [
        "Bad advice, because an essay should always include every fact that the writer has found.",
        "Writers must select.",
      ],
      ["Bad advice, because a reader who finds it will stop trusting the essay.", null],
    ],
    "A",
    "Evidence that does not fit is a chance to think again. Leaving it out is a risk to your credibility.",
    "Imagine that a reader already knows the number of visits.",
    lib,
  ),
  question(
    "combine",
    4,
    "medium",
    "Source A says that a new highway cut travel time by ten minutes. Source B says that twelve shops on the old road have closed. Which sentence synthesizes them?",
    [
      [
        "Source A is about time, and Source B is about shops, so they have nothing to do with each other.",
        "The same road links them.",
      ],
      [
        "The ten minutes that drivers saved were ten minutes that they no longer spent in town.",
        null,
      ],
      [
        "Source A says that travel is faster. Source B says that twelve shops on the old road have closed.",
        "This reports both and connects neither.",
      ],
      [
        "Source B is right, and Source A is wrong, because shops matter more to a town than drivers do.",
        "Both can be true.",
      ],
    ],
    "C",
    "It joins the two facts into one idea that neither source states.",
    "Which sentence could not have been written with only one of the sources?",
  ),
  question(
    "combine",
    3,
    "medium",
    "A paragraph in a synthesis essay contains four quotations and one sentence by the student. What is the most likely problem?",
    [
      [
        "There should have been six quotations, one for each source.",
        "You need only three sources, and more is not better.",
      ],
      [
        "The quotations are probably too short to be understood by the reader.",
        "Their length is not the main trouble.",
      ],
      [
        "The sources are making the argument, and the student has only introduced them.",
        null,
      ],
      [
        "The student should have used paraphrase, since quotations are not allowed.",
        "Quotations are allowed.",
      ],
    ],
    "A",
    "Quotations are evidence. Somebody must say what they add up to.",
    "Whose voice is loudest in the paragraph?",
  ),
  question(
    "revise",
    3,
    "medium",
    "Which question would help the writer most in deciding how to use sentence 2 of the new evidence?",
    [
      ["How many people were asked, and how were they chosen?", null],
      [
        "Is a survey a better kind of source than a report?",
        "It depends on the survey and the report.",
      ],
      [
        "How many words does the survey use to describe the library?",
        "This does not bear on the claim.",
      ],
      [
        "Why did the town not carry out the survey ten years ago as well?",
        "This may be interesting but does not test the result.",
      ],
    ],
    "C",
    "A result is only as good as the way in which it was gathered.",
    "What would you need to know before you trusted “four in ten”?",
    lib,
  ),
  question(
    "combine",
    4,
    "hard",
    "Three sources support a writer’s position, and a fourth raises a serious objection. Which plan would produce the strongest essay?",
    [
      [
        "Use the three that agree with you, and trust that no reader will look at the fourth.",
        "Readers of the exam have seen all of them.",
      ],
      [
        "Let the fourth source raise the hardest question about your claim, and use the other three to answer it.",
        null,
      ],
      [
        "Change your position to match the fourth source, since a problem always outweighs agreement.",
        "A problem may be answered.",
      ],
      [
        "Give the fourth source a paragraph at the end, and say that opinions differ.",
        "This does not answer the problem.",
      ],
    ],
    "A",
    "The source that disagrees with you can do more for your essay than the ones that agree. It gives you something to argue with.",
    "How could you turn your enemy into a helper?",
  ),
  question(
    "revise",
    4,
    "hard",
    "The writer’s first thesis was “Our town should close its small library, because almost nobody borrows books there any more.” Which revision uses all of the evidence in the most convincing way?",
    [
      [
        "“Our town should close its small library, although some people seem to like it for reasons of their own.”",
        "This ignores what the visits show.",
      ],
      [
        "“Our town’s small library has fewer loans, more visits, and many people who use the computers.”",
        "This is a list and takes no position.",
      ],
      [
        "“Our town should build a much larger library, with a great many more books than the old one has.”",
        "Nothing here supports more books.",
      ],
      [
        "“Our town’s small library is no longer mainly a place for books, and this is the reason to keep it.”",
        null,
      ],
    ],
    "B",
    "It turns the fact that seemed to be against the library into a reason for keeping it.",
    "Which one explains why loans fell and visits rose?",
    lib,
  ),
]);
