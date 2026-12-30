import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const d = stimulus(excerpts.draftBees);
const r = stimulus(excerpts.draftRepair);

export const bank = build("5.3", [
  question(
    "relations",
    6,
    "easy",
    "Which transition shows that the next idea is a result?",
    [
      ["“in the same way”", "This shows a likeness."],
      ["“consequently”", null],
      ["“however”", "This shows a contrast."],
      ["“for instance”", "This introduces an example."],
    ],
    "A",
    "“Consequently” means “as a result.”",
    "Put each word into this sentence: “The bridge washed out. ____, the school closed for a week.”",
  ),
  question(
    "relations",
    6,
    "easy",
    "A writer gives a reason to build a park and then gives a second, stronger reason. Which transition fits best before the second one?",
    [
      ["“nevertheless”", "This would set the reasons against each other."],
      ["“in other words”", "This would mean that the second only repeats the first."],
      ["“in the same way”", "This would say that the reasons are alike."],
      ["“more important”", null],
    ],
    "A",
    "It tells the reader two things: that another reason is coming, and that it matters more.",
    "The transition has to say both “another” and “stronger.”",
  ),
  question(
    "evidence",
    6,
    "easy",
    "What can a transition such as “according to a 2019 survey of nurses” do?",
    [
      ["Introduce a piece of evidence and say where it comes from", null],
      ["Take the place of commentary", "The writer still has to explain the evidence."],
      [
        "Show that the writer disagrees with what the nurses said",
        "It gives no opinion.",
      ],
      ["Prove that the survey is right", "A phrase cannot prove this."],
    ],
    "D",
    "Transitions do not only join ideas. They can also bring in evidence and tell the reader how to take it.",
    "Determine what the reader knows after the phrase that was not known before it.",
  ),
  question(
    "relations",
    5,
    "medium",
    "In sentence 3, what does “But” tell the reader?",
    [
      [
        "That sentence 3 gives another example of the same idea",
        "The two ideas pull apart.",
      ],
      [
        "That the writer has finished with bees and turned to honey",
        "The subject is still the decline of bees.",
      ],
      ["That what people assume in sentence 2 is not the whole story", null],
      ["That the writer does not like bees", "No such feeling is shown."],
    ],
    "A",
    "Sentence 2 blames one cause. “But” warns the reader that this answer is too simple.",
    "Read sentences 2 and 3 with “but” taken out. What do you lose?",
    d,
  ),
  question(
    "relations",
    5,
    "medium",
    "What is the relationship between sentences 4 and 5?",
    [
      ["Sentence 5 disagrees with sentence 4.", "It goes further in the same direction."],
      ["Sentence 5 defines a word in sentence 4.", "No word is defined."],
      [
        "Sentence 5 tells the reader where the study was published.",
        "No source is given.",
      ],
      ["Sentence 5 says what follows if sentence 4 is true.", null],
    ],
    "A",
    "“If so” takes the finding in sentence 4 and turns it toward a plan of action.",
    "Consider the first two words of sentence 5.",
    d,
  ),
  question(
    "whole",
    6,
    "medium",
    "Which transition would best begin sentence 3?",
    [
      ["“Similarly,”", "The two sentences do not describe like things."],
      ["“Yet”", null],
      ["“For this reason,”", "The obstacle is not caused by what people want."],
      ["“First,”", "Nothing has been counted."],
    ],
    "A",
    "Sentence 2 says that people want to repair things. Sentence 3 says that something stands in their way.",
    "Decide first how the two sentences are related, and choose the word second.",
    r,
  ),
  question(
    "whole",
    6,
    "medium",
    "The next paragraph of the essay will present the view of a company that opposes the law. Which sentence would best open it?",
    [
      [
        "In addition, there are many companies.",
        "“In addition” promises more of the same.",
      ],
      [
        "In conclusion, for all of the reasons that I have given in this essay, the law should pass.",
        "The essay is not over.",
      ],
      [
        "The companies that make these machines have a serious answer to this, and it deserves a hearing.",
        null,
      ],
      ["Companies are bad.", "This is a judgment rather than a link."],
    ],
    "A",
    "“This” points back to the paragraph before, and “answer” tells the reader that the other side comes next.",
    "A whole sentence can be a transition. Identify one that faces both ways.",
    r,
  ),
  question(
    "evidence",
    6,
    "medium",
    "The writer wants to add a quotation from a beekeeper after sentence 4. Which is the best way to lead into it?",
    [
      [
        "“Ana Reyes, who has kept bees beside one such orchard for thirty years, has watched it happen:”",
        null,
      ],
      [
        "“A beekeeper, who knows a great deal about bees, once said something about this that I would like to quote:”",
        "This does not say why it matters.",
      ],
      [
        "“It is a well-known fact, as anyone who has ever stood in an orchard will tell you, that”",
        "A quotation is one person’s view.",
      ],
      ["“Quote:”", "This gives the reader no help."],
    ],
    "B",
    "It names the speaker, gives a reason to trust her, and ties her words to the idea that came just before.",
    "The reader wants to know who is speaking, and why this person.",
    d,
  ),
  question(
    "relations",
    5,
    "hard",
    "A student says, “This writer uses transitions well because there are so many of them.” What is the flaw in this comment?",
    [
      ["There are no transitions in the draft.", "There are several."],
      [
        "It counts the transitions and does not say what relationship any of them shows.",
        null,
      ],
      [
        "Good writers never use transitions, since the ideas should be clear without them.",
        "Good writers use them often.",
      ],
      [
        "Transitions belong only at the beginning of a paragraph.",
        "They can appear anywhere.",
      ],
    ],
    "C",
    "A paragraph can be full of “however” and “moreover” and still make no sense. What matters is whether each one is true.",
    "Determine what an exam reader would learn about the argument from the student’s sentence.",
    d,
  ),
  question(
    "whole",
    6,
    "hard",
    "A writer uses “moreover” before an idea that contradicts the one before it. What is the most likely effect on a reader?",
    [
      [
        "The reader will not notice, since transitions are only decoration.",
        "Transitions guide the reader.",
      ],
      [
        "The reader will stop trusting the evidence and go to look for its source.",
        "The problem is the link rather than the evidence.",
      ],
      [
        "The reader will be more persuaded, since the word sounds formal.",
        "A formal word in the wrong place does harm.",
      ],
      [
        "The reader will expect support, meet a contradiction, and have to go back.",
        null,
      ],
    ],
    "A",
    "A transition is a promise about what comes next. A false one costs the reader time and costs the writer trust.",
    "Consider a road sign that points the wrong way.",
    r,
  ),
]);
