import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "Strategies for encoding information into memory, and the effects of spacing and serial position.",
  minutes: 11,
  learningGoals: [
    "2.4.A Explain how different encoding processes work to get information into memory.",
  ],
  bigIdea:
    "How you take information in decides how well you can get it out. Meaning, organization, and spacing all help.",
  context:
    "Topic 2.3 said that semantic processing lasts longer than shallow processing. This topic turns that idea into strategies.",
  sections: [
    section(
      "make-it-meaningful",
      "Attach, group, and organize.",
      [
        "Encoding is getting information into memory. A mnemonic device helps by tying new material to something easy to remember. An acronym such as HOMES for the Great Lakes is one kind.",
        "The method of loci uses places. Imagine walking through your home, and picture one item from your list in each spot. To recall the list, take the walk again.",
        "Chunking is grouping items into meaningful units. The letters F-B-I-N-A-S-A-C-I-A are ten items, but FBI, NASA, and CIA are three.",
        "Categories and hierarchies also help. A list of 40 animals is easier to learn when it is sorted into birds, fish, and mammals than when it is in random order.",
        sort(
          "Which strategy?",
          "Name the encoding strategy in each case.",
          ["Method of loci", "Chunking", "Hierarchy or categories", "Acronym"],
          [
            [
              "Kai remembers a phone number as 512, 555, and 0148.",
              1,
              "Ten digits become three groups.",
            ],
            [
              "Mia pictures each step of her speech in a different room of her school.",
              0,
              "She ties items to places along a familiar path.",
            ],
            [
              "Theo puts his vocabulary words under the headings “brain,” “sleep,” and “senses.”",
              2,
              "Related items are stored under a heading.",
            ],
            [
              "Lin uses PEMDAS to remember the order of operations.",
              3,
              "Each letter stands for one item.",
            ],
          ],
        ),
      ],
      "Tie new information to places, letters, groups, or headings that mean something to you.",
    ),
    section(
      "spacing",
      "Spread practice out.",
      [
        "Massed practice, or cramming, puts all of the study into one session. Distributed practice divides the same amount of time over several days.",
        "The spacing effect is the finding that distributed practice usually produces better long-term memory. One reason is that each session after a delay makes you work to bring the information back. Another is that memories are consolidated between sessions, partly during sleep.",
        [
          "Why cramming feels as if it works",
          "Right after a long session, the material is easy to bring to mind. That ease fades quickly. Judge a study method by what you remember days later.",
        ],
        [
          "Try it on this course",
          "Take a quick check today, and let My review bring the questions back over the next few weeks. That is distributed practice.",
        ],
      ],
      "The same number of minutes teaches more when it is spread over days.",
    ),
    section(
      "serial-position",
      "Position in a list matters.",
      [
        "The serial position effect is the tendency to remember the first and last items in a list better than those in the middle.",
        {
          type: "graph",
          caption: "The serial position effect (hypothetical data)",
          alt: "A U-shaped curve. Recall is about 80% for the first item in a 15-item list, falls to about 30% in the middle, and rises to about 90% for the last item.",
          window: { x: [0, 16], y: [0, 100] },
          axisLabels: { x: "position", y: "% recalled" },
          ticks: { x: 3, y: 20 },
          curves: [
            {
              through: [
                [1, 80],
                [3, 55],
                [5, 38],
                [8, 30],
                [11, 34],
                [13, 60],
                [15, 90],
              ],
            },
          ],
          points: [
            { at: [1, 80], label: "primacy", position: "e" },
            { at: [15, 90], label: "recency", position: "w" },
          ],
        },
        "The primacy effect is good recall of the first items. They get the most rehearsal, so many reach long-term memory. The recency effect is good recall of the last items, which are still in short-term memory.",
        table(
          "What a delay does",
          ["Recall is tested", "First items", "Last items"],
          [
            ["Immediately", "Remembered well", "Remembered well"],
            ["After a filled delay", "Remembered well", "Advantage is lost"],
          ],
        ),
        "A delay removes the recency effect because the last items have faded from short-term memory. The first items were already stored.",
      ],
      "Primacy comes from long-term memory, and recency comes from short-term memory.",
    ),
  ],
  terms: {
    Encoding: "Getting information into memory.",
    "Mnemonic device":
      "A memory aid that ties new material to something easy to remember.",
    "Method of loci": "A mnemonic that places items along a familiar route.",
    Chunking: "Grouping items into larger, meaningful units.",
    "Spacing effect":
      "Better long-term memory from practice that is spread out over time.",
    "Massed practice": "Studying in one long session; cramming.",
    "Distributed practice": "Studying in several sessions over time.",
    "Serial position effect":
      "Better recall for items at the beginning and end of a list.",
    "Primacy effect": "Better recall for the first items in a list.",
    "Recency effect": "Better recall for the last items in a list.",
  },
  connections: [
    {
      type: "Research skill",
      title: "Design a fair test of spacing",
      body: "To test the spacing effect, both groups must study for the same total time, and the final test must come at the same delay after the last session. Otherwise extra study or a shorter wait could explain the result.",
      transferQuestion:
        "In a study of the spacing effect, what are the independent variable and the dependent variable?",
      feedback:
        "The independent variable is the schedule, massed or distributed. The dependent variable is the score on a later test.",
    },
  ],
  sourceIds: ["fiveable-unit-2", "albert-unit-2"],
});
