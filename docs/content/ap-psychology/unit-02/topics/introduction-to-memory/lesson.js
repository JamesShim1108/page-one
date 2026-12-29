import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "The kinds of memory you have, the biology behind them, and three models of how memory works.",
  minutes: 14,
  learningGoals: [
    "2.3.A Explain how the types, structures, and processes of memory work.",
  ],
  bigIdea:
    "Memory is not one thing. Different kinds of information are processed and stored in different ways, and each model of memory explains a different part of the process.",
  context:
    "Everything you have studied so far had to be remembered. The next five topics explain how that works, and they are also advice about how to study.",
  sections: [
    section(
      "types",
      "You have several kinds of long-term memory.",
      [
        "Explicit memory holds what you can describe in words. It has two parts. Episodic memory holds events from your own life, such as your last birthday. Semantic memory holds facts and general knowledge, such as the capital of France.",
        "Implicit memory shows in what you do and is hard to put into words. Procedural memory, for skills such as riding a bicycle or typing, is one type.",
        "Prospective memory is remembering to do something in the future, such as handing in a form on Friday.",
        sort(
          "Which kind of memory?",
          "Sort each example.",
          ["Episodic", "Semantic", "Procedural", "Prospective"],
          [
            [
              "Remembering how nervous you were on your first day of school",
              0,
              "This is an event from your own life.",
            ],
            [
              "Knowing that water freezes at 0°C",
              1,
              "This is a fact, with no memory of when you learned it.",
            ],
            [
              "Tying your shoes without thinking about it",
              2,
              "A skill that is easier to show than to describe.",
            ],
            [
              "Remembering to call your grandmother tonight",
              3,
              "This is something that you intend to do later.",
            ],
            [
              "Recalling what you ate for dinner last night",
              0,
              "You are recalling an episode from your life.",
            ],
          ],
        ),
      ],
      "Explicit: episodic and semantic. Implicit: procedural and others. Prospective looks ahead.",
    ),
    section(
      "biology",
      "Practice changes synapses.",
      [
        "Long-term potentiation, or LTP, is the strengthening of a synapse that is used often. After repeated activation, the receiving neuron responds more strongly to the same signal.",
        "LTP is one of the best-supported explanations of how the brain stores what you learn. It also fits everyday experience: connections that you use become easier to use.",
        "Topic 1.4 introduced the brain structures. The hippocampus is needed to form new explicit memories, and the cerebellum helps with procedural ones.",
      ],
      "Neurons that are repeatedly active together form stronger connections.",
    ),
    section(
      "multi-store",
      "The multi-store model has three stores.",
      [
        {
          type: "image",
          assetId: "psych-memory-stores",
          alt: "Three boxes, one above another, joined by arrows. Sensory memory lasts up to a few seconds and leads by attention to short-term memory, which holds a few items for about 20 to 30 seconds. Rehearsal loops back to short-term memory. Encoding leads to long-term memory, which has no known limit. Retrieval leads back to short-term memory.",
          caption: "The multi-store model, drawn by Page One.",
          look: {
            ask: "What two things have to happen for a sound that you hear to be remembered next week?",
            answer:
              "You must pay attention to it, which moves it into short-term memory, and you must encode it into long-term memory.",
          },
        },
        "Information can be lost at every step. Sensory memory holds everything the senses pick up, but only for an instant. Iconic memory is visual and lasts less than a second. Echoic memory is for sound and lasts a few seconds, which is why you can answer “What did you say?” before the person repeats it.",
        "Some encoding is automatic, such as remembering where you sat at lunch. Learning new facts usually takes effortful processing, which needs attention and practice.",
      ],
      "Sensory → short-term → long-term. Attention and encoding move information forward.",
    ),
    section(
      "working-memory-and-levels",
      "Two more models add detail.",
      [
        "The working memory model describes short-term memory as a place where you work on information and do not just hold it. It has several parts.",
        table(
          "Parts of working memory",
          ["Part", "Job"],
          [
            ["Central executive", "Directs attention and coordinates the other parts"],
            ["Phonological loop", "Holds and repeats sounds and words"],
            ["Visuospatial sketchpad", "Holds images and locations"],
          ],
        ),
        "This model explains why you can follow directions on a map while listening to music with no words, but cannot easily read while someone talks. Reading and talking both need the phonological loop.",
        "The levels of processing model says that memory depends on how deeply you process information.",
        table(
          "Shallow to deep",
          ["Level", "You pay attention to", "A question that causes it"],
          [
            ["Structural", "How it looks", "Is the word in capital letters?"],
            ["Phonemic", "How it sounds", "Does the word rhyme with “train”?"],
            ["Semantic", "What it means", "Would the word fit in this sentence?"],
          ],
        ),
      ],
      "Working memory is active and has parts. Deeper processing, for meaning, lasts longer.",
    ),
  ],
  terms: {
    "Explicit memory":
      "Memory that can be described in words, including episodic and semantic memory.",
    "Episodic memory": "Memory for events in your own life.",
    "Semantic memory": "Memory for facts and general knowledge.",
    "Implicit memory": "Memory that shows in behavior and is hard to describe.",
    "Procedural memory": "Implicit memory for how to do things.",
    "Prospective memory": "Remembering to do something in the future.",
    "Long-term potentiation":
      "The strengthening of a synapse through repeated activation.",
    "Iconic memory": "Very brief sensory memory for sights.",
    "Echoic memory": "Brief sensory memory for sounds.",
    "Central executive": "The part of working memory that directs attention.",
    "Phonological loop": "The part of working memory that holds sounds and words.",
    "Visuospatial sketchpad":
      "The part of working memory that holds images and locations.",
    "Levels of processing":
      "The idea that deeper processing, for meaning, produces longer-lasting memory.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Two models, two purposes",
      body: "The multi-store model follows information through three stores. The working memory model looks inside one of them and says that short-term memory has several parts that do different jobs.",
      transferQuestion:
        "You picture your room to count its windows. Which part of working memory are you using most?",
      feedback: "The visuospatial sketchpad, which holds images and locations.",
    },
  ],
  sourceIds: ["fiveable-unit-2", "albert-unit-2"],
});
