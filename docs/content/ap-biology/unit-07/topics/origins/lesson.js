import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.12", {
  summary:
    "Earth is 4.6 billion years old. By 3.5 billion years ago, something was alive. What happened in between?",
  minutes: 6,
  learningGoals: [
    "7.12.A Describe the scientific evidence that supports models of the origin of life on Earth.",
  ],
  bigIdea:
    "We may never know exactly how life began, but models of it can be tested, and rocks give the dates.",
  context: "This is the last lesson of the unit and the first chapter of the story.",
  sections: [
    section(
      "timeline",
      "When",
      [
        image(
          "early-life",
          "A timeline in billions of years ago. 4.6: Earth forms. 3.9: cool enough. 3.5: oldest fossils. The stretch from 3.9 to 3.5 is marked “life began?” 2.4: oxygen builds up. 0.54: many animals. Then today.",
          "Dates in the early history of life, drawn to scale. Original drawing by Page One.",
          [
            "How do we get a range of dates for the origin of life?",
            "Before about 3.9 billion years ago, Earth was too hostile. By 3.5 billion, there are fossils. Life must have begun in between.",
          ],
        ),
        "For most of this time, all life was single-celled. Animals take up only the last strip at the right.",
      ],
      "4.6 for Earth, 3.9 for conditions, and 3.5 for fossils.",
    ),
    section(
      "rna",
      "RNA first?",
      [
        "Here is a puzzle. DNA needs proteins to copy it, and proteins need DNA to code for them. Which came first? The RNA world hypothesis says: neither. RNA can store information, as DNA does, and some RNA can speed up reactions, as proteins do.",
        table(
          "Three assumptions of the RNA world hypothesis",
          ["Assumption", "In plain words"],
          [
            ["RNA was replicated", "it passed information on"],
            ["base pairing was needed", "one strand was the template for the next"],
            [
              "proteins were not the catalysts",
              "something else, probably RNA, did that work",
            ],
          ],
        ),
        "There is a clue inside every cell. The part of a ribosome that joins amino acids is made of RNA.",
      ],
      "One molecule that could do both jobs.",
    ),
    section(
      "test",
      "How to test an idea about the past",
      [
        "In 1953, Stanley Miller put water and simple gases in a sealed glass system and passed sparks through it, to stand for lightning. After a week, there were amino acids in the water. He had not made life. He had shown that some of its building blocks can form by themselves.",
        order(
          "A plausible order of events",
          "Put the stages in order.",
          [
            "Simple gases and water are present on the early Earth.",
            "Small molecules of life, such as amino acids, form.",
            "Longer molecules that can copy themselves appear.",
            "Some of them are enclosed in membranes.",
            "The first cells reproduce and evolve.",
          ],
          "Each step is a hypothesis. Some have better evidence than others.",
        ),
        sort(
          "What does it support?",
          "Decide what each piece of evidence helps to show.",
          ["When life began", "How life might have begun"],
          [
            [
              "Fossil mats made by bacteria, 3.5 billion years old",
              0,
              "They set a latest date.",
            ],
            [
              "Amino acids formed in a flask with sparks",
              1,
              "Building blocks can form without life.",
            ],
            [
              "RNA that can act as a catalyst",
              1,
              "RNA could have done the work of enzymes.",
            ],
            [
              "Signs that Earth was too hot before 3.9 billion years ago",
              0,
              "They set an earliest date.",
            ],
          ],
        ),
      ],
      "The control is the same flask with no sparks.",
    ),
  ],
  terms: {
    "RNA world hypothesis":
      "The idea that RNA was the first genetic material and also acted as a catalyst.",
    Catalyst: "A substance that speeds up a reaction without being used up.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Predict the result",
      body: "Suppose that you repeat the experiment with sparks, but you add oxygen to the gases.",
      transferQuestion:
        "Oxygen breaks down many of the molecules that form. State a prediction and a reason.",
      feedback:
        "“Fewer amino acids will be found, because oxygen reacts with them and breaks them down.” This is one reason why it matters that the early air had almost no oxygen. A prediction says what you will see, and a reason says why.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
