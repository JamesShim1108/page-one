import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.8", {
  summary:
    "How the sodium-potassium pump and other proteins use ATP to move solutes against their gradients.",
  minutes: 6,
  learningGoals: [
    "2.8.A Describe the processes that allow ions and other molecules to move across membranes.",
  ],
  bigIdea:
    "A cell spends ATP to build a gradient, and then it spends the gradient to do work.",
  context: "You know that active transport goes uphill. This topic shows the machine.",
  sections: [
    section(
      "pump",
      "The sodium–potassium pump.",
      [
        "The Na⁺/K⁺ pump is a protein in the membranes of animal cells. For each ATP, it moves three sodium ions out and two potassium ions in. Both go up their gradients.",
        order(
          "One turn of the pump",
          "Put the steps in order.",
          [
            "Three Na⁺ from inside the cell attach to the pump",
            "ATP gives the pump a phosphate, and the pump changes shape",
            "The three Na⁺ are released outside",
            "Two K⁺ from outside attach, and the phosphate leaves",
            "The pump returns to its first shape and releases the K⁺ inside",
          ],
          "The change in shape is what moves the ions. ATP pays for it.",
        ),
        "Count the charges: three positives go out, and only two come in. So each turn makes the inside a little more negative. The pump helps to keep up the membrane potential.",
      ],
      "3 Na⁺ out, 2 K⁺ in, 1 ATP.",
    ),
    section(
      "gradient-power",
      "Spending the gradient.",
      [
        "An electrochemical gradient has two parts: a difference in concentration and a difference in charge. Sodium wants to come back in for both reasons. There is less of it inside, and the inside is negative.",
        "Some proteins use this. They let sodium flow in and use its energy to pull in glucose, even up the glucose gradient. No ATP is used at that step, but ATP built the gradient. If the pump stops, this stops soon after.",
        table(
          "Compare",
          ["Process", "Gradient", "Direct source of energy"],
          [
            ["Facilitated diffusion", "Down", "None from the cell"],
            ["Na⁺/K⁺ pump", "Up", "ATP"],
            [
              "Glucose pulled in with Na⁺",
              "Glucose goes up, and Na⁺ goes down",
              "The sodium gradient",
            ],
          ],
        ),
      ],
      "ATP builds the gradient, and the gradient does the work.",
    ),
    section(
      "spot-it",
      "How to spot it in data.",
      [
        sort(
          "Does this show active transport?",
          "Decide if each result is evidence for it.",
          ["Evidence for", "Not evidence"],
          [
            [
              "The substance becomes 30 times more concentrated inside than outside.",
              0,
              "It moved up its gradient.",
            ],
            [
              "Uptake stops when a poison blocks the making of ATP.",
              0,
              "It depends on energy.",
            ],
            [
              "The substance crosses through a protein.",
              1,
              "Facilitated diffusion uses proteins too.",
            ],
            [
              "Uptake is faster when the outside concentration is higher.",
              1,
              "This is true of diffusion as well.",
            ],
          ],
        ),
        [
          "The two signs",
          "Look for movement up a gradient, or for a need for energy. A protein by itself proves neither.",
        ],
      ],
      "Up the gradient, or stopped by losing ATP.",
    ),
  ],
  terms: {
    "Sodium–potassium pump":
      "A membrane protein that uses ATP to move three Na⁺ out of a cell and two K⁺ in.",
    "Electrochemical gradient":
      "A difference in both concentration and charge across a membrane.",
    ATPase: "An enzyme that breaks down ATP and releases energy.",
    "Transport protein": "A protein that moves substances across a membrane.",
  },
  connections: [
    {
      type: "Body",
      title: "The cost of being ready",
      body: "Your brain is about 2 percent of your weight and uses about 20 percent of your energy, even when you rest. A large part of that goes to running sodium–potassium pumps in nerve cells.",
      transferQuestion: "Why would a nerve cell need so many pumps?",
      feedback:
        "A nerve signal lets sodium rush in and potassium rush out. The pumps have to restore the gradients so that the next signal can be sent.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
