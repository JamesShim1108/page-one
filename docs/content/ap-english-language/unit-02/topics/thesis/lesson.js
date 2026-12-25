import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "One claim that all the others work for. Find it in what you read, and state it in what you write.",
  minutes: 8,
  learningGoals: [
    "3.B (CLE-1) Identify and describe the overarching thesis of an argument, and any indication it provides of the argument’s structure.",
    "4.B (CLE-1) Write a thesis statement that requires proof or defense and that may preview the structure of the argument.",
  ],
  bigIdea: "A thesis is a promise. The rest of the essay keeps it.",
  context:
    "The thesis is worth one of the six points on every essay. It is the easiest point to earn and one of the easiest to miss.",
  sections: [
    section(
      "find-it",
      "Find the thesis.",
      [
        "The thesis is the main claim of a text, the one that every other part supports. When a writer states it in a sentence, that sentence is the thesis statement. It may come first, last, or in the middle. Sometimes a writer never states it, and you have to put it into words yourself.",
        excerpts.chestertonHat,
        "The first sentence states the thesis of this part: “everything depends upon the emotional point of view.” The hat is an example. A student who writes that the essay “is about hats” has mistaken the example for the point.",
        order(
          "From smallest to largest",
          "Order these statements from the most specific detail to the most general claim.",
          [
            "People run faster in games than they do after a hat",
            "Running is not what makes chasing a hat unpleasant",
            "Chasing a hat is unpleasant only because of how we think of it",
            "Most daily annoyances depend on our point of view",
          ],
          "The last one is the thesis. Each of the others is a step toward it.",
        ),
      ],
      "Ask which claim all the others are working for.",
    ),
    section(
      "write-it",
      "Write one that needs a defense.",
      [
        sort(
          "Does it earn the point?",
          "The prompt asks if schools should give letter grades.",
          ["Earns it", "Does not earn it"],
          [
            [
              "Schools should replace letter grades with written comments, because comments tell students what to do next.",
              0,
              "It takes a side and gives a reason.",
            ],
            [
              "Schools have used letter grades for more than a hundred years.",
              1,
              "It is a fact.",
            ],
            ["There are many opinions about letter grades.", 1, "It takes no side."],
            [
              "Letter grades are flawed, but they are fairer than comments, which depend on a teacher’s mood.",
              0,
              "It weighs both and still chooses.",
            ],
            [
              "This essay will discuss whether schools should give letter grades.",
              1,
              "It announces a topic.",
            ],
          ],
        ),
        [
          "Do not only repeat the prompt",
          "If the prompt says “argue your position on letter grades,” then “I have a position on letter grades” earns nothing. Neither does the prompt with “I agree” in front of it. Say what you think and why.",
        ],
      ],
      "Take a side that a sensible person could question.",
    ),
    section(
      "preview",
      "A thesis can be a map.",
      [
        "A thesis may hint at how the essay will be built. This is allowed and often helpful, but it is not required.",
        table(
          "Three theses for one essay",
          ["Thesis", "What it previews"],
          [
            ["Boredom is worth keeping.", "Nothing yet, but it can be defended"],
            ["Boredom is worth keeping, because it makes us choose.", "One main reason"],
            [
              "Though it is unpleasant, boredom is worth keeping: it makes us choose, and it lets us think.",
              "A concession and two reasons, in that order",
            ],
          ],
        ),
        [
          "If you give a map, follow it",
          "When a thesis names two reasons, the essay should give both, in the same order. If your ideas change while you write, go back and change the thesis.",
        ],
      ],
      "The order of the thesis should be the order of the essay.",
    ),
  ],
  terms: {
    Thesis: "The main claim of an argument, which all the other claims support.",
    "Thesis statement":
      "A sentence, or a few close together, that states the thesis directly.",
    "Implied thesis": "A main claim that a writer never states but leads readers to see.",
    Preview: "A hint in the thesis about how the argument will be organized.",
    Defensible: "Able to be supported with evidence, and open to disagreement.",
  },
  connections: [
    {
      type: "Write now",
      title: "Fix three theses",
      body: "Prompt: Should cities make public transportation free? Three students wrote: (1) “Many cities have buses and trains.” (2) “Free transportation has good and bad sides.” (3) “Cities should definitely make public transportation free because it would be good.”",
      transferQuestion: "Improve the one that is closest to working.",
      feedback:
        "The third is closest, because it takes a side. Its reason is empty. One revision: “Cities should make public transportation free, because fares keep the people who need jobs most from reaching them.”",
    },
  ],
  sourceIds: ["exam", "fiveable-2", "albert-2"],
});
