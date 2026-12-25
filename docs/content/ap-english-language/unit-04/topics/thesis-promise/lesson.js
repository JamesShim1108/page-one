import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary: "What a thesis tells the reader about the shape of the argument to come.",
  minutes: 9,
  learningGoals: [
    "3.B (CLE-1) Identify and describe the overarching thesis of an argument, and any indication it provides of the argument’s structure.",
    "4.B (CLE-1) Write a thesis statement that requires proof or defense and that may preview the structure of the argument.",
  ],
  bigIdea:
    "A thesis is a promise. If it names three things, the reader will wait for three things.",
  context:
    "Unit 2 asked whether a thesis can be defended. This topic asks what else it does: it may show the reader the route.",
  sections: [
    section(
      "preview",
      "Some theses show the route.",
      [
        "Read the first sentence of this passage, and guess what the next one will do.",
        excerpts.baconStudies,
        "The first sentence names three uses of reading: “for delight, for ornament, and for ability.” The next sentence takes them up one at a time, in the same order. So does the one after that, which warns against too much of each. Bacon has told you the plan, and he keeps to it.",
        table(
          "Two kinds of thesis",
          ["Kind", "What it does", "Example"],
          [
            [
              "Closed",
              "Names the main points",
              "Schools should start later, because tired students learn less, drive badly, and get sick.",
            ],
            [
              "Open",
              "States the position alone",
              "The school day is built for buses and not for students.",
            ],
          ],
        ),
      ],
      "A closed thesis lists the points. An open thesis leaves them for the reader to discover.",
    ),
    section(
      "choose",
      "Neither kind is better on its own.",
      [
        "A closed thesis is clear and easy to follow. It can also be stiff, and it locks you in. If you run out of time after two points, the reader will notice. An open thesis is shorter and can be more striking, but the body paragraphs have to make the route clear.",
        "On the AP Exam, either one can earn the point. A thesis does not have to list your points or your evidence. It has to take a position that needs to be defended.",
        sort(
          "Open, closed, or not a thesis?",
          "Sort these sentences about public libraries.",
          ["Open thesis", "Closed thesis", "Not a thesis"],
          [
            [
              "A library is the last room in town where nobody has to buy anything.",
              0,
              "It takes a position and lists no points.",
            ],
            [
              "Libraries deserve more money because they teach, they shelter, and they cost little.",
              1,
              "It names three reasons.",
            ],
            [
              "Our town’s library was built in 1931.",
              2,
              "This is a fact, and nobody could argue with it.",
            ],
            [
              "This essay will discuss the good and bad sides of libraries.",
              2,
              "It announces a subject and takes no position.",
            ],
            [
              "When a town cuts its library, it is telling its children what it thinks of them.",
              0,
              "It makes one claim that needs proof.",
            ],
          ],
        ),
      ],
      "Choose the kind that you can keep.",
    ),
    section(
      "keep",
      "Keep the promise.",
      [
        "If your thesis names points, use the same order and the same key words in your topic sentences. The reader will then always know where he is.",
        order(
          "From a thesis to a plan",
          "The thesis is “Schools should start later, because tired students learn less, drive badly, and get sick.” Put the topic sentences in the order that the thesis promises.",
          [
            "A student who has slept for five hours is in the room, but the lesson is not in the student.",
            "The danger begins before the first bell, on the road.",
            "And the cost does not end with the day, because a tired body cannot fight a cold.",
          ],
          "Learn, drive, get sick. The words “before the first bell” and “does not end with the day” also link each paragraph to the last.",
        ),
        [
          "If the plan changes, change the thesis",
          "Writers often find a better idea in the third paragraph. Go back and fix the promise. On the exam, leave a line or two of space after your thesis so that you can.",
        ],
      ],
      "Same points, same order, and the same key words.",
    ),
  ],
  terms: {
    "Closed thesis": "A thesis that names the main points of the argument.",
    "Open thesis": "A thesis that states a position without listing the points.",
    "Topic sentence": "The sentence that gives the main claim of a paragraph.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Reading backward",
      body: "In a reading passage, the thesis may come late, or it may never be stated in one sentence. Then use the structure to find it. Write down the point of each paragraph in five words, and ask what single idea needs all of them.",
      transferQuestion:
        "The paragraphs of an essay make these points: “the old bridge is safe,” “a new one would cost forty million dollars,” “the town loves the old one.” What is the thesis?",
      feedback:
        "Something like “The town should repair the old bridge and not replace it.” None of the paragraphs says it, and all of them are needed for it.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
