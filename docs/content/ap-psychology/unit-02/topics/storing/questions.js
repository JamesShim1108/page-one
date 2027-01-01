import { bank as build, question, stimulus, table } from "../../../kit.js";

const self = stimulus(
  table(
    "Invented data for practice: 75 students randomly assigned to one way of studying 24 adjectives",
    ["Task for each word", "Average number of words recalled"],
    [
      ["Repeat the word five times", "7.2"],
      ["Think of a word that means the same", "12.5"],
      ["Decide whether the word describes you", "16.1"],
    ],
  ),
);

export const bank = build("2.5", [
  question(
    "rehearsal",
    1,
    "easy",
    "Nora repeats a door code to herself until she reaches the door. An hour later she cannot remember it. What did she use?",
    [
      ["Maintenance rehearsal", null],
      ["Elaborative rehearsal", "She did not connect the code with anything meaningful."],
      ["The method of loci", "She did not tie the digits to places."],
      ["Distributed practice", "She practiced in one short period."],
    ],
    "B",
    "Maintenance rehearsal keeps information in mind for the moment but does little for long-term memory.",
    "Repeating maintains. Connecting elaborates.",
  ),
  question(
    "when-storage-fails",
    1,
    "easy",
    "After a head injury, Victor cannot remember anything that happened in the month before it. He has no trouble forming new memories. Which condition does he have?",
    [
      [
        "Anterograde amnesia",
        "He would have trouble forming new memories after the injury.",
      ],
      [
        "Infantile amnesia",
        "This is the loss of memories from the first few years of life.",
      ],
      [
        "Alzheimer’s disease",
        "This develops gradually and is not caused by a single injury.",
      ],
      ["Retrograde amnesia", null],
    ],
    "A",
    "Retrograde amnesia is the loss of memories from before the injury.",
    "Retro means back. He lost what came before.",
  ),
  question(
    "duration-and-capacity",
    1,
    "medium",
    "Which comparison of memory stores is correct?",
    [
      [
        "Sensory memory lasts longer than short-term memory does.",
        "Sensory memory lasts from a fraction of a second to a few seconds.",
      ],
      [
        "Short-term memory holds more than long-term memory does.",
        "Long-term memory has no known limit.",
      ],
      ["Long-term memory has no known limit, but short-term memory does.", null],
      [
        "Working memory and long-term memory hold about the same amount.",
        "Working memory handles only a few chunks at a time.",
      ],
    ],
    "A",
    "Short-term memory holds about seven items or fewer. No one has found the limit of long-term memory.",
    "Sensory memory takes in a great deal but loses it almost at once.",
  ),
  question(
    "rehearsal",
    1,
    "medium",
    "Which student is using elaborative rehearsal?",
    [
      [
        "One who copies the definition of each term three times",
        "Copying repeats the words without adding meaning.",
      ],
      ["One who explains how each term applies to her own family", null],
      [
        "One who reads the glossary aloud from start to finish",
        "Reading aloud is repetition.",
      ],
      [
        "One who highlights every term in the chapter",
        "Highlighting marks the words but does not connect them with anything.",
      ],
    ],
    "A",
    "Relating terms to her own life gives them meaning and links them with what she already knows.",
    "Determine whether the student is adding a connection or only going over the words.",
  ),
  question(
    "when-storage-fails",
    1,
    "medium",
    "Most adults cannot remember events from when they were one or two years old. What is this called?",
    [
      ["Infantile amnesia", null],
      ["Retrograde amnesia", "This follows an injury or illness."],
      ["Source amnesia", "This is forgetting where information came from."],
      [
        "Encoding specificity",
        "This concerns cues that match the conditions of learning.",
      ],
    ],
    "B",
    "Infantile amnesia is normal and is linked to the development of the brain and of language.",
    "No one was injured. This happens to nearly everyone.",
  ),
  question(
    "rehearsal",
    3,
    "medium",
    "What do the results in the table show?",
    [
      [
        "Repeating a word five times is the best way to remember it",
        "The repetition group recalled the fewest words.",
      ],
      [
        "Students recalled every word that described them",
        "The average was 16.1 of 24 words.",
      ],
      [
        "Thinking about meaning and thinking about oneself had the same effect",
        "The averages differ by 3.6 words.",
      ],
      ["Relating words to oneself led to the best recall of the three tasks", null],
    ],
    "C",
    "The self-reference group averaged 16.1 words, more than either of the other groups.",
    "Both meaningful tasks beat repetition, but the self-related one did best.",
    self,
  ),
  question(
    "rehearsal",
    2,
    "hard",
    "A critic says that the students who judged whether words described them may simply have had better memories. Which feature of the study answers this criticism best?",
    [
      [
        "The number of words was the same for all students.",
        "This controls the difficulty of the task rather than the ability of the students.",
      ],
      ["The students were randomly assigned to the tasks.", null],
      [
        "The researchers counted the words that each student recalled.",
        "This is how memory was measured.",
      ],
      [
        "The words were adjectives that could describe a person.",
        "This made the task possible but does not balance the groups.",
      ],
    ],
    "A",
    "Random assignment spreads students with good and poor memories across the groups, so a difference in ability is an unlikely explanation.",
    "The criticism is about who was in each group, so look for the step that formed the groups.",
    self,
  ),
  question(
    "when-storage-fails",
    1,
    "medium",
    "After an operation that removed most of his hippocampus, the patient H.M. improved at a mirror-tracing task over several days but did not remember having done it. What does this demonstrate?",
    [
      [
        "He had retrograde amnesia for all of his childhood",
        "He kept many memories from childhood, and the task tested new learning.",
      ],
      [
        "His short-term memory lasted for several days",
        "Short-term memory lasts for seconds.",
      ],
      ["He could still form procedural memories but not new episodic ones", null],
      [
        "His hippocampus had grown back after the operation",
        "It did not grow back, and he never regained the ability to form new explicit memories.",
      ],
    ],
    "A",
    "His skill improved, so procedural learning was stored. He had no memory of the practice sessions themselves.",
    "Two types of memory are involved: what he could do and what he could tell you.",
  ),
  question(
    "when-storage-fails",
    4,
    "hard",
    "Researchers find that a woman with highly superior autobiographical memory has some brain structures that differ in size from those of other people. Which of the following conclusions is best supported?",
    [
      ["Brain differences may be related to her memory.", null],
      [
        "Her brain structures caused her unusual memory.",
        "The differences could also result from years of using memory in this way.",
      ],
      [
        "Anyone with these brain structures will have the same unusual ability.",
        "One case cannot support a claim about everyone.",
      ],
      [
        "Autobiographical memory is unrelated to the brain.",
        "The finding suggests that there is a connection.",
      ],
    ],
    "B",
    "A case study can suggest a relationship. It cannot show which came first or that the pattern is true of others.",
    "“May be related” matches the evidence. “Caused” goes beyond it.",
  ),
  question(
    "rehearsal",
    1,
    "hard",
    "Two students study the same term for the same time. Ivy repeats its definition. Leo writes an example from a movie that he loves. A week later, who is more likely to remember it, and why?",
    [
      [
        "Ivy, because repeating keeps the definition in short-term memory",
        "Short-term memory does not last a week.",
      ],
      [
        "Neither, because they studied for the same amount of time",
        "What they did with the time also matters.",
      ],
      [
        "Ivy, because using fewer words puts less strain on sensory memory",
        "Sensory memory has no part in recall after a week.",
      ],
      ["Leo, because he linked the term with something that is meaningful to him", null],
    ],
    "B",
    "Leo used elaborative rehearsal, which leads to better long-term storage than maintenance rehearsal does.",
    "Equal time does not mean equal processing.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "duration-and-capacity",
    1,
    "medium",
    "A student hears a 12-digit number once, cannot rehearse it, and remembers only the first few digits a moment later. Which limit does this show?",
    [
      ["The short life of long-term memory", "Long-term memory can last a lifetime."],
      [
        "The small capacity of sensory memory",
        "Sensory memory holds a great deal, but only for a moment.",
      ],
      [
        "The limit of 12 items in working memory",
        "Working memory holds only a few chunks.",
      ],
      ["The small capacity of short-term memory", null],
    ],
    "A",
    "Short-term memory holds about 7 items, and fewer without chunking or rehearsal.",
    "Ask which store holds items for seconds and has room for only a few.",
    { bookOnly: true },
  ),
]);
