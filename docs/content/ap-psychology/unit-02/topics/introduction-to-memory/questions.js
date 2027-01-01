import { bank as build, question, stimulus, table } from "../../../kit.js";

const levels = stimulus(
  table(
    "Invented data for practice: 60 students each answered one type of question about 40 words, then took a surprise memory test",
    ["Question about each word", "Average percent of words recognized"],
    [
      ["Is it in capital letters?", "18%"],
      ["Does it rhyme with a given word?", "50%"],
      ["Does it fit in a given sentence?", "79%"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "types",
    1,
    "easy",
    "Rosa remembers blowing out the candles at her tenth birthday party. Which type of memory is this?",
    [
      ["Semantic", "Semantic memory holds general facts, such as what a birthday is."],
      ["Procedural", "Procedural memory is for skills."],
      ["Prospective", "Prospective memory is for things that you plan to do."],
      ["Episodic", null],
    ],
    "A",
    "Episodic memory holds events from your own life.",
    "Both are explicit. Episodic memories happened to you at a time and place.",
  ),
  question(
    "types",
    1,
    "easy",
    "Which of the following is an example of implicit memory?",
    [
      [
        "Naming the capital of Texas",
        "This is a fact that you can state, so it is semantic and explicit.",
      ],
      [
        "Describing your last vacation",
        "This is an event that you can describe, so it is episodic and explicit.",
      ],
      ["Keeping your balance on a bicycle", null],
      ["Listing the planets in order", "This is general knowledge that you can state."],
    ],
    "D",
    "Riding a bicycle is a skill that shows in what you do and is difficult to explain in words.",
    "If you can say it, it is explicit. If you can only show it, it is implicit.",
  ),
  question(
    "working-memory-and-levels",
    1,
    "medium",
    "Ari repeats a street address under his breath as he walks to the door. Which part of working memory is he using most?",
    [
      [
        "Visuospatial sketchpad",
        "He would use this if he pictured the address on a map.",
      ],
      ["Phonological loop", null],
      [
        "Central executive",
        "This directs attention. The repeating is done by another part.",
      ],
      [
        "Iconic memory",
        "This is a very brief sensory memory for images and is not a part of working memory.",
      ],
    ],
    "C",
    "The phonological loop holds information in the form of sounds and refreshes it by repetition.",
    "The central executive coordinates. The loop does the repeating.",
  ),
  question(
    "multi-store",
    1,
    "medium",
    "A friend speaks to Maya while she is reading. Maya asks “What?” but then realizes what was said before the friend repeats it. Which type of memory made this possible?",
    [
      ["Echoic memory", null],
      ["Iconic memory", "This holds images rather than sounds."],
      ["Prospective memory", "This is for things to be done in the future."],
      ["Semantic memory", "This holds facts in long-term memory."],
    ],
    "B",
    "Echoic memory keeps sounds for a few seconds, long enough for Maya to return to what she heard.",
    "Both are sensory memories. Echo is for sound, and icon is for images.",
  ),
  question(
    "biology",
    1,
    "medium",
    "Which of the following statements best describes long-term potentiation?",
    [
      [
        "The brain grows new lobes as a person learns",
        "Learning changes connections between neurons rather than the number of lobes.",
      ],
      [
        "A neuron sends its signal in both directions at once",
        "Signals cross a synapse from one neuron to the next.",
      ],
      [
        "Information is held for a few seconds before it fades",
        "This describes sensory or short-term memory.",
      ],
      ["Synapses that are used repeatedly become stronger", null],
    ],
    "C",
    "Repeated activation makes the receiving neuron respond more strongly, which is thought to be a basis of learning.",
    "The word “long-term” is about a lasting change in a synapse rather than about how long one signal lasts.",
  ),
  question(
    "working-memory-and-levels",
    3,
    "medium",
    "Which model of memory do the results in the table support most directly?",
    [
      [
        "The working memory model",
        "The table does not test the parts of working memory.",
      ],
      [
        "The multi-store model",
        "The table does not compare sensory, short-term, and long-term stores.",
      ],
      ["The levels of processing model", null],
      [
        "Long-term potentiation",
        "This is a change in synapses, and the study measured only memory for words.",
      ],
    ],
    "B",
    "Memory improved as the questions moved from appearance to sound to meaning, that is, from shallow to deep processing.",
    "All of the models describe memory, but only one predicts a difference based on the type of question.",
    levels,
  ),
  question(
    "working-memory-and-levels",
    2,
    "hard",
    "The students in the study did not know that there would be a memory test. Why did the researchers design it that way?",
    [
      ["To keep students from using their own strategies to memorize every word", null],
      [
        "To make sure that the students in the study had been chosen at random",
        "How students were told about the test is unrelated to how they were chosen.",
      ],
      [
        "To make the memory test easier for all three groups",
        "A surprise test is not easier.",
      ],
      [
        "To avoid having to tell the students about the study afterward",
        "Omitting information makes a debriefing more important.",
      ],
    ],
    "D",
    "If students expected a test, they might think about meaning in every group, and the types of question would no longer differ in depth.",
    "The surprise controls how students process the words. Ethics still requires telling them afterward.",
    levels,
  ),
  question(
    "multi-store",
    1,
    "medium",
    "According to the multi-store model, what must happen for information in sensory memory to reach short-term memory?",
    [
      [
        "It must be rehearsed several times",
        "Rehearsal keeps information in short-term memory.",
      ],
      ["It must be attended to", null],
      [
        "It must be linked to a personal event",
        "This can help with long-term storage, but it is not needed at this step.",
      ],
      [
        "It must be retrieved from long-term memory",
        "Retrieval moves information in the other direction.",
      ],
    ],
    "A",
    "Attention selects a small part of what the senses detect. The rest fades within seconds.",
    "Rehearsal comes later. It works on information that is already in short-term memory.",
  ),
  question(
    "types",
    4,
    "hard",
    "A patient cannot remember any event from the past year, but he learned to play a new song on the piano during that year and still plays it well. Which of the following claims does this evidence support best?",
    [
      [
        "Procedural memories are always stronger than episodic memories are.",
        "One patient cannot show that this is always true.",
      ],
      [
        "The patient is pretending to have forgotten the past year.",
        "The evidence fits a known pattern and gives no sign of pretending.",
      ],
      [
        "Episodic and semantic memory depend on exactly the same processes.",
        "The case does not compare these two types.",
      ],
      ["Explicit and implicit memory use partly different systems.", null],
    ],
    "A",
    "He can form procedural memories but not episodic ones. If one can fail while the other works, they must be at least partly separate.",
    "The evidence shows that the types can come apart. It does not show that one is always stronger.",
  ),
  question(
    "working-memory-and-levels",
    1,
    "hard",
    "Mei can sketch a floor plan while she recites a poem, but she struggles to write a text message while she recites it. Which explanation fits the working memory model?",
    [
      [
        "Sketching is procedural, and procedural tasks need no attention.",
        "Drawing a floor plan takes attention, and the model explains the difference by its parts.",
      ],
      [
        "The visuospatial sketchpad can hold far more than the phonological loop can.",
        "The issue is whether two tasks share a part rather than which part is larger.",
      ],
      [
        "Writing and reciting both use the phonological loop, but sketching uses the visuospatial sketchpad.",
        null,
      ],
      [
        "Reciting a poem uses iconic memory, which writing also depends on.",
        "Iconic memory is a brief sensory store for images.",
      ],
    ],
    "B",
    "Two tasks that need the same part interfere with each other. Tasks that use different parts can be done together more easily.",
    "Identify the shared part. The model predicts trouble when two tasks need the same one.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "biology",
    1,
    "medium",
    "A student practices a piano passage every day. According to research on long-term potentiation, what changes in the brain?",
    [
      [
        "New lobes form in the cortex to hold the memory.",
        "The lobes do not change. The connections between neurons do.",
      ],
      ["Synapses used in the practice respond more strongly to the same signal.", null],
      [
        "Neurons in the passage’s pathway fire only once and then rest for the remainder of the day.",
        "Repeated firing, not rest, strengthens the synapse.",
      ],
      [
        "The hippocampus stores the skill as an explicit memory.",
        "A practiced skill is procedural, and the cerebellum helps with it.",
      ],
    ],
    "A",
    "Long-term potentiation is the strengthening of a synapse through repeated use.",
    "Look at the connection between neurons, not at a whole structure.",
    { bookOnly: true },
  ),
]);
