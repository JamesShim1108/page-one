import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.9", {
  summary: "Learning by watching, by sudden insight, and without showing it yet.",
  minutes: 8,
  learningGoals: [
    "3.9.A Explain how social learning applies to behavior and mental processes.",
    "3.9.B Explain how cognitive factors in learning apply to behavior and mental processes.",
  ],
  bigIdea:
    "People and other animals can learn without being rewarded or punished themselves. Watching and thinking are enough.",
  context:
    "Conditioning explains a great deal, but not everything. This topic covers learning that needs no consequence of your own.",
  sections: [
    section(
      "observational-learning",
      "Learning by watching.",
      [
        "In observational learning, a person watches a model and then copies the behavior. In one well-known set of studies, children watched an adult hit an inflatable doll. When they were later left with the doll, many of them hit it too, often in the same ways.",
        "Watching also teaches us about consequences. In vicarious conditioning, you learn from what happens to someone else. If your sister is praised for clearing the table, you may start to clear it. If a classmate is scolded for texting, you may put your phone away.",
        [
          "Who gets copied?",
          "People are more likely to copy a model who is similar to them. A new swimmer may learn more from watching another beginner succeed than from watching a champion.",
        ],
      ],
      "A model shows the behavior. The model’s consequences show whether it is worth copying.",
    ),
    section(
      "cognitive-learning",
      "Insight and latent learning.",
      [
        "Insight learning is the sudden appearance of a solution, without trial and error, a reward, or a model. You stare at a puzzle, look away, and then the answer is simply there.",
        "Latent learning is learning that does not show until there is a reason to use it. In a classic kind of study, rats explore a maze for days with no food. When food is finally placed at the end, they run to it with few errors almost at once. They had been learning the maze all along.",
        graph(
          "Errors in a maze (invented data for practice)",
          "Two falling lines. The group that always gets food falls steadily from 10 errors to 2. The group with no food until day 6 stays near 8 errors until then, and drops to 2 by day 8.",
          [0, 12],
          [0, 12],
          {
            ticks: { x: 2, y: 2 },
            axisLabels: { x: "day", y: "errors" },
            curves: [
              {
                through: [
                  [1, 10],
                  [3, 7],
                  [5, 5],
                  [7, 3.4],
                  [9, 2.4],
                  [11, 2],
                ],
                label: "always fed",
                labelAt: 5,
                labelPosition: "sw",
              },
              {
                through: [
                  [1, 10],
                  [3, 9],
                  [5, 8.4],
                  [6, 8.2],
                  [7, 4],
                  [8, 2],
                  [11, 1.8],
                ],
                color: 2,
                label: "fed from day 6",
                labelAt: 5,
                labelPosition: "ne",
              },
            ],
          },
        ),
        "The rats had formed a cognitive map, a mental picture of the maze. You have one of your school. You may never have walked from the gym to the library in the shortest way, but you could.",
        sort(
          "Which kind of learning?",
          "Match each example with the kind of learning that it shows.",
          ["Observational", "Insight", "Latent"],
          [
            [
              "A child ties her shoes after watching her cousin do it.",
              0,
              "She copies a model.",
            ],
            [
              "While washing the dishes, Al suddenly sees how to solve a riddle.",
              1,
              "The answer appears all at once.",
            ],
            [
              "Bo rides the bus for weeks. When he first has to drive the route, he knows the way.",
              2,
              "He learned the route before he had a reason to use it.",
            ],
            [
              "A boy stops teasing the cat after he sees it scratch his friend.",
              0,
              "He learns from what happened to someone else.",
            ],
          ],
        ),
        table(
          "Four ways to learn",
          ["Kind of learning", "What you need"],
          [
            ["Classical conditioning", "Two stimuli that occur together"],
            ["Operant conditioning", "A consequence for your own behavior"],
            ["Observational learning", "A model to watch"],
            ["Latent and insight learning", "Experience or thought, with no reward"],
          ],
        ),
      ],
      "Latent means hidden. The learning is there before the behavior shows it.",
    ),
  ],
  terms: {
    "Observational learning": "Learning by watching other people.",
    Model: "A person whose behavior is watched and copied.",
    "Vicarious conditioning":
      "Learning from the consequences that happen to someone else.",
    "Insight learning": "The sudden appearance of a solution without trial and error.",
    "Latent learning": "Learning that is not shown until there is a reason to use it.",
    "Cognitive map": "A mental picture of a place.",
  },
  connections: [
    {
      type: "Learn better",
      title: "Watch someone work, and then do it yourself",
      body: "A worked example is a model. Studying one before you try a new kind of problem saves time and frustration. Watching is not enough by itself, though. After an example, cover it and solve a similar problem alone.",
      transferQuestion:
        "Why might a video by another student help more than one by an expert?",
      feedback:
        "People are more likely to learn from models who seem similar to them, and another student may show the steps that an expert skips.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
