import { bank as build, question, stimulus, table } from "../../../kit.js";

const crash = stimulus(
  table(
    "Invented data for practice: 150 people watched the same film of a car accident and were randomly assigned one version of a question",
    ["Question", "Average speed estimate (mph)"],
    [
      ["“How fast were the cars going when they bumped?”", "31"],
      ["“How fast were the cars going when they collided?”", "38"],
      ["“How fast were the cars going when they smashed?”", "42"],
    ],
  ),
);

export const bank = build("2.7", [
  question(
    "why-retrieval-fails",
    1,
    "easy",
    "Tara moved in June. In August, she still mistakenly gives people her old address. Which concept explains this?",
    [
      [
        "Retroactive interference",
        "New information would have to block the old. Here the old address blocks the new one.",
      ],
      [
        "Encoding failure",
        "She has learned the new address, but the old one interferes.",
      ],
      ["Source amnesia", "She is not confused about where she learned something."],
      ["Proactive interference", null],
    ],
    "A",
    "Old information, her former address, blocks the recall of new information.",
    "Name what was lost. The new address is lost, so the interference is proactive.",
  ),
  question(
    "forgetting-curve",
    1,
    "easy",
    "According to Ebbinghaus’s forgetting curve, when does most forgetting happen?",
    [
      ["Soon after learning", null],
      ["At a steady rate for years", "The curve is steep at first and then levels off."],
      ["Only after several months", "Much of the loss comes within the first day."],
      ["Just before a test", "The curve depends on the time since learning."],
    ],
    "B",
    "The loss is rapid at first and then slows, so what remains tends to stay.",
    "A straight line would mean a steady rate. The curve is not a straight line.",
  ),
  question(
    "why-retrieval-fails",
    1,
    "medium",
    "Hana has looked at her watch thousands of times, but she cannot say whether its numbers are Roman numerals. Which explanation is most accurate?",
    [
      ["Repression", "Nothing about a watch is distressing."],
      ["Retroactive interference", "No new information has replaced the old."],
      ["Encoding failure", null],
      [
        "The tip-of-the-tongue phenomenon",
        "She does not feel that she knows the answer and is about to say it.",
      ],
    ],
    "D",
    "She never paid attention to the numerals, so the detail was never stored.",
    "If it never got in, no cue can bring it back.",
  ),
  question(
    "false-memories",
    1,
    "medium",
    "Joel tells a story about his cousin’s fishing trip. He is certain that his cousin told it to him, but he actually saw it in a movie. Which concept does this illustrate?",
    [
      ["Imagination inflation", "He did not become confident by imagining the event."],
      ["Source amnesia", null],
      [
        "Anterograde amnesia",
        "This is the inability to form new memories after an injury.",
      ],
      ["Proactive interference", "Old learning is not blocking something new."],
    ],
    "A",
    "He remembers the information but is incorrect about where it came from.",
    "The story is remembered well. Only its source is lost.",
  ),
  question(
    "why-retrieval-fails",
    1,
    "medium",
    "After learning to drive a car with a manual transmission, Sofia tries to recall the steps for her old automatic car and keeps reaching for the clutch. Which concept best explains her errors?",
    [
      ["Retroactive interference", null],
      [
        "Proactive interference",
        "The old skill would have to interfere with the new one.",
      ],
      ["Encoding failure", "She learned the old steps well."],
      [
        "The misinformation effect",
        "No one gave her misleading information after an event.",
      ],
    ],
    "B",
    "New learning, the manual car, interferes with old learning, the automatic one.",
    "The old skill is what suffers, so the interference reaches back.",
  ),
  question(
    "false-memories",
    3,
    "medium",
    "Which of the following conclusions do the results in the table support?",
    [
      [
        "The cars in the three films were traveling at different speeds.",
        "Everyone watched the same film.",
      ],
      [
        "People who heard “smashed” had better memories than the others did.",
        "The table does not show which estimate was most accurate.",
      ],
      [
        "People cannot make any useful judgment about the speed of a car.",
        "The estimates varied with the wording, but that does not make them useless.",
      ],
      ["The wording of a question can change what people report about an event.", null],
    ],
    "B",
    "Only the verb differed, and the average estimates ranged from 31 to 42 miles per hour.",
    "A higher number is not a better memory. It shows the effect of the word.",
    crash,
  ),
  question(
    "false-memories",
    2,
    "hard",
    "What is the independent variable in the study shown in the table?",
    [
      [
        "The estimate of the cars’ speed",
        "This is what the researchers measured, so it is the dependent variable.",
      ],
      [
        "The film of the accident",
        "The film was the same for everyone, so it did not vary.",
      ],
      ["The verb used in the question", null],
      ["The number of people who took part", "This is the size of the sample."],
    ],
    "A",
    "The researchers changed the verb from group to group and measured its effect on the estimates.",
    "Determine what differed between the groups before anything was measured.",
    crash,
  ),
  question(
    "why-retrieval-fails",
    1,
    "medium",
    "According to psychodynamic theorists, why might a person have no memory of a distressing event?",
    [
      ["The event occurred too recently to be stored", "Recent events can be stored."],
      ["The memory was pushed out of awareness to protect the ego", null],
      [
        "The person was given false information about the event",
        "This describes the misinformation effect.",
      ],
      [
        "The person learned something similar soon afterward",
        "This describes retroactive interference.",
      ],
    ],
    "D",
    "This is repression, a defense that keeps distressing memories out of awareness. Many researchers question how often it happens.",
    "The key words are “distressing” and “protect.” Interference is unrelated to emotion.",
  ),
  question(
    "false-memories",
    4,
    "hard",
    "A lawyer argues that a witness must be correct because she is completely certain. Which evidence best challenges this argument?",
    [
      [
        "Studies in which people were confident about details that had been suggested to them after the event",
        null,
      ],
      [
        "Studies in which people forgot lists of nonsense syllables within a few days",
        "This shows that people forget and does not concern confidence.",
      ],
      [
        "Studies in which people remembered more words when they learned them in groups",
        "This concerns chunking or organization.",
      ],
      [
        "Studies in which people with amnesia learned new physical skills",
        "This concerns procedural memory.",
      ],
    ],
    "B",
    "The misinformation effect shows that people can be sure of details that never happened, so confidence does not prove accuracy.",
    "The lawyer’s claim links confidence with accuracy. The best evidence separates the two.",
  ),
  question(
    "false-memories",
    1,
    "hard",
    "Participants who spent a minute picturing themselves getting lost in a store as children later became more confident that it had really happened. Which concept does this illustrate?",
    [
      [
        "Repression",
        "They came to believe in an event. They did not push one out of awareness.",
      ],
      ["The forgetting curve", "Nothing was measured over time to show loss."],
      ["Source amnesia for a real event", "The event may never have happened."],
      ["Imagination inflation", null],
    ],
    "C",
    "Imagining an event makes it feel more familiar, and people can take that feeling as a sign that it is a memory.",
    "The confidence came from picturing the event rather than from confusing two sources.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "forgetting-curve",
    2,
    "medium",
    "Two students learn the same list on Monday. One recalls it from memory on Tuesday and again on Friday. The other does not look at it again. What should happen by the next week?",
    [
      [
        "The first student forgets more, because recall wears out the memory.",
        "Recalling the list strengthens the memory.",
      ],
      [
        "The second student forgets nothing until the week is over.",
        "Most forgetting happens soon after learning.",
      ],
      [
        "The first student forgets more slowly, because each review flattens the curve.",
        null,
      ],
      [
        "Both forget the same amount, because time alone decides forgetting.",
        "Reviews slow the forgetting that follows them.",
      ],
    ],
    "D",
    "Each review, especially one that makes you retrieve, slows the forgetting that follows.",
    "Think about what a review does to the shape of the curve.",
    { bookOnly: true },
  ),
]);
