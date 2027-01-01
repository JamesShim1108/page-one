import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "How negative feedback maintains homeostasis and positive feedback amplifies a response.",
  minutes: 8,
  learningGoals: [
    "4.4.A Explain how positive and negative feedback helps maintain homeostasis.",
  ],
  bigIdea:
    "Compare the response with the change that started it. If the response pushes back, the feedback is negative. If it pushes the same way, the feedback is positive.",
  context:
    "“Negative” does not mean bad, and “positive” does not mean good. The words are about direction.",
  sections: [
    section(
      "negative",
      "Negative feedback: push back.",
      [
        "Your body keeps many things nearly steady: temperature, water, blood sugar. This is called homeostasis. Each one has a set point, the value that the body aims for. When something moves away from it, a response moves it back.",
        graph(
          "Blood glucose after a meal (a typical pattern, drawn for practice)",
          "A curve that starts at 90 milligrams per deciliter, rises to about 140 at 45 minutes after a meal, falls back past 90 to about 82 at 150 minutes, and returns to 90 by 210 minutes. A dashed line marks the set point at 90.",
          [-10, 230],
          [60, 160],
          {
            ticks: { x: 60, y: 20 },
            axisLabels: { x: "minutes", y: "mg/dL" },
            curves: [
              {
                through: [
                  [0, 90],
                  [20, 118],
                  [45, 140],
                  [80, 118],
                  [115, 92],
                  [150, 82],
                  [185, 88],
                  [215, 90],
                ],
              },
            ],
            segments: [{ from: [-10, 90], to: [230, 90], dashed: true, color: 2 }],
            points: [
              { mark: false, at: [52, 146], label: "insulin acts", position: "e" },
              { mark: false, at: [150, 76], label: "glucagon acts", position: "s" },
            ],
          },
        ),
        "After you eat, blood glucose rises. The pancreas releases insulin, and cells take in glucose, so the level falls. If it falls too low, the pancreas releases glucagon, and the liver puts glucose back. One hormone pushes down, and the other pushes up. Both are negative feedback, because each one opposes the change that set it off.",
      ],
      "The response reduces the stimulus.",
    ),
    section(
      "positive",
      "Positive feedback: pile on.",
      [
        "Sometimes the body needs something to happen completely and then end. In positive feedback, the response makes the stimulus stronger, and that makes the response stronger again.",
        order(
          "A baby is coming",
          "Put one turn of the loop in order.",
          [
            "The baby’s head presses on the cervix.",
            "Nerves carry the news to the brain.",
            "The brain releases more oxytocin into the blood.",
            "The uterus contracts harder.",
            "The head presses still harder, and the loop begins again.",
          ],
          "Each turn is stronger than the last. It ends when the baby is born and nothing presses any longer.",
        ),
        "Fruit does the same. A ripe apple releases ethylene gas. Ethylene makes apples ripen, and as they ripen, they release more ethylene. This is why one ripe apple can hurry along a whole box.",
      ],
      "The response increases the stimulus until some event ends it.",
    ),
    section(
      "tell",
      "How to tell which one it is.",
      [
        "Do not judge by whether something goes up or down. Judge by whether the response opposes the change or adds to it.",
        table(
          "Same question, both loops",
          ["Question", "Sweating on a hot day", "Labor"],
          [
            [
              "What changes first?",
              "Body temperature rises",
              "Pressure on the cervix rises",
            ],
            ["What is the response?", "Sweat cools the skin", "Stronger contractions"],
            ["Which way does it push?", "Back down", "Further up"],
            ["So the feedback is", "negative", "positive"],
          ],
        ),
        sort(
          "Negative or positive?",
          "Compare the response with the change that started it.",
          ["Negative feedback", "Positive feedback"],
          [
            [
              "Body temperature falls, and the muscles shiver and make heat.",
              0,
              "Heat opposes the fall.",
            ],
            [
              "A baby nurses, which releases a hormone that lets out more milk, and the baby goes on nursing.",
              1,
              "The response keeps the stimulus going.",
            ],
            [
              "Blood calcium drops, and a hormone moves calcium out of bone.",
              0,
              "The level goes back up.",
            ],
            [
              "Platelets at a cut release chemicals that attract more platelets.",
              1,
              "Each one that arrives calls for more.",
            ],
            [
              "The level of a hormone gets high, and it stops the gland that makes it.",
              0,
              "It limits itself.",
            ],
          ],
        ),
      ],
      "Opposes the change: negative. Adds to it: positive.",
    ),
  ],
  terms: {
    Homeostasis: "The keeping of steady conditions inside an organism.",
    "Set point":
      "The value, such as a body temperature of 37 °C, that a system returns to.",
    "Negative feedback":
      "A loop in which the response reduces the stimulus that caused it.",
    "Positive feedback":
      "A loop in which the response increases the stimulus that caused it.",
    Insulin: "A hormone that lowers blood glucose.",
    Glucagon: "A hormone that raises blood glucose.",
  },
  connections: [
    {
      type: "Everyday",
      title: "The microphone that screams",
      body: "A microphone is placed too near its own speaker. A small sound goes in, comes out louder, goes in again, and in a second everybody in the room has their hands over their ears.",
      transferQuestion:
        "Which kind of feedback is this? What would the other kind sound like, if a sound engineer built it?",
      feedback:
        "It is positive, because each turn makes the sound louder. Negative feedback would be a device that turns the volume down when the sound gets loud and up when it gets quiet. Many music players have one.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
