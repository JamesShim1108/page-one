import { bank as build, question, stimulus, table } from "../../../kit.js";

const glucose = stimulus(
  table(
    "Blood glucose after a sweet drink, in mg/dL (data made up for practice)",
    ["Time (min)", "Person A", "Person B"],
    [
      ["0", "90", "130"],
      ["30", "142", "215"],
      ["60", "118", "248"],
      ["120", "91", "232"],
    ],
  ),
);

export const bank = build("4.4", [
  question(
    "negative",
    1,
    "easy",
    "What does negative feedback do?",
    [
      [
        "It makes a change grow until something stops it.",
        "This describes positive feedback.",
      ],
      ["It harms the organism.", "The word concerns direction rather than harm."],
      ["It opposes a change and brings a system back.", null],
      ["It stops every signal in the body.", "It is itself carried out by signals."],
    ],
    "A",
    "The response reduces the stimulus, so conditions return toward the set point.",
    "“Negative” means that the response points the other way.",
  ),
  question(
    "positive",
    1,
    "easy",
    "Which is an example of positive feedback?",
    [
      ["Ripe fruit releases a gas that ripens more fruit.", null],
      [
        "Sweat cools the body of a runner on a hot summer day.",
        "The response opposes the rise in temperature.",
      ],
      ["Insulin lowers high blood sugar.", "The response opposes the rise."],
      ["Shivering warms the body in the cold.", "The response opposes the fall."],
    ],
    "B",
    "Ripening produces ethylene, and ethylene causes more ripening. The change feeds itself.",
    "In three of these, things go back to normal. In one, they run on.",
  ),
  question(
    "negative",
    1,
    "easy",
    "Blood glucose falls below the set point. Which hormone does the pancreas release?",
    [
      ["Insulin", "It would lower the level further."],
      ["Oxytocin", "It acts in labor and nursing."],
      ["Ethylene", "This is a plant signal."],
      ["Glucagon", null],
    ],
    "A",
    "Glucagon makes the liver put glucose into the blood, so the level rises again.",
    "Two hormones control blood glucose. Choose the one that pushes up.",
  ),
  question(
    "negative",
    5,
    "medium",
    "What do the data suggest about person A?",
    [
      [
        "Person A made no insulin after the drink.",
        "Then the level would have remained high.",
      ],
      ["Person A’s blood glucose returned to where it began.", null],
      ["Person A’s blood glucose never changed.", "It rose to 142 before it fell."],
      [
        "Person A had not taken the sweet drink that the table names.",
        "The rise at 30 minutes shows that the sugar was absorbed.",
      ],
    ],
    "A",
    "It rose from 90 to 142 and was back at 91 after two hours, as negative feedback would lead you to expect.",
    "Compare the first and the last value in the column.",
    glucose,
  ),
  question(
    "negative",
    6,
    "medium",
    "Person B’s cells do not respond well to insulin. How do the data support this?",
    [
      [
        "The level is lower than person A’s at every time.",
        "It is higher at every time.",
      ],
      ["The level falls quickly after 30 minutes.", "It is still rising at 60 minutes."],
      [
        "The level starts at the same value as person A’s.",
        "It starts at 130 rather than at 90.",
      ],
      ["The level rises further and remains high for two hours.", null],
    ],
    "B",
    "Insulin should make cells take in glucose. If they do not respond, the glucose remains in the blood, and the level is still 232 at 120 minutes.",
    "Determine what the blood would look like if the “push down” did not work.",
    glucose,
  ),
  question(
    "tell",
    6,
    "medium",
    "When the hormone cortisol reaches a high level, it stops the brain from releasing the signal that causes cortisol to be made. What type of feedback is this, and why?",
    [
      [
        "Positive, because the level of cortisol went up",
        "The kind depends on what the response does to the change.",
      ],
      [
        "Positive, because the brain is part of the loop",
        "Both types of loop can include the brain.",
      ],
      ["Negative, because the response reduces the change", null],
      [
        "Negative, because cortisol is a hormone that does harm",
        "The word does not address harm.",
      ],
    ],
    "A",
    "A high level leads to less being made, so the level falls. The response opposes the change.",
    "Follow the loop once around. Does cortisol end up higher or lower?",
  ),
  question(
    "positive",
    1,
    "medium",
    "Why is positive feedback rarely used to keep conditions steady?",
    [
      ["It moves a system further from its set point.", null],
      ["It works too slowly to matter to an organism.", "It can be very fast."],
      [
        "It is found only in plants and never in animals.",
        "Labor and blood clotting are animal examples.",
      ],
      [
        "It can happen only one time in the life of a cell.",
        "It can begin again whenever it is triggered.",
      ],
    ],
    "D",
    "Each turn makes the change larger. That suits an event that must be finished, such as a birth.",
    "Imagine a heater that turns itself up whenever the room becomes warmer.",
  ),
  question(
    "tell",
    6,
    "hard",
    "A chemical blocks the receptors for glucagon in the liver. A person who has taken it does not eat for a day. Predict the effect and justify it.",
    [
      [
        "Blood glucose will rise too high, because insulin will not be released.",
        "The chemical does not act on insulin.",
      ],
      [
        "Blood glucose will remain at the set point, because glucagon is still made.",
        "It is made, but the liver cannot receive it.",
      ],
      [
        "Blood glucose will rise, because the liver will break down more glycogen.",
        "This is what would happen if the receptors worked.",
      ],
      [
        "Blood glucose will fall too low, because the liver will not release glucose.",
        null,
      ],
    ],
    "B",
    "Without food, the level drops. The normal correction is glucagon, but the liver cannot detect it. The loop is broken at the receptor.",
    "Making a signal is not enough. Something must receive it.",
  ),
]);
