import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.6", {
  summary: "Why we do what we do, from getting a glass of water to climbing a mountain.",
  minutes: 12,
  learningGoals: [
    "4.6.A Explain how theories about motivation apply to behavior and mental processes.",
    "4.6.B Explain how eating and belongingness motivate behavior and mental processes.",
  ],
  bigIdea:
    "No single theory explains all motivation. Some behavior fills a need, some looks for excitement, and some is done for its own sake.",
  context:
    "Traits describe what people are usually like. Motivation asks what moves them to act right now.",
  sections: [
    section(
      "push-and-pull",
      "Needs that push, rewards that pull.",
      [
        "Drive-reduction theory says that a need, such as a lack of water, creates an uncomfortable drive, such as thirst. We act to reduce the drive and return the body to balance, or homeostasis.",
        order(
          "Follow the drive",
          "Put the steps in order, from the need to the balance.",
          [
            "The body lacks water, which is a need",
            "The need creates a drive, thirst",
            "The drive pushes the person to act: to find a drink",
            "Drinking removes the need",
            "The drive fades, and the body is in balance again",
          ],
          "A need is in the body. A drive is the feeling that it creates.",
        ),
        "Incentive theory looks outside the body. Rewards pull us toward an action. You may eat cake after a large dinner, with no hunger at all, because it looks good.",
        "Many nonhuman animals have instincts, complex behaviors that are not learned and that are the same in the whole species, as when a spider spins a web. Humans do not seem to have instincts of this kind.",
      ],
      "Drives push from inside. Incentives pull from outside.",
    ),
    section(
      "arousal",
      "Not too calm, not too excited.",
      [
        "Arousal theory says that each person looks for a certain level of alertness. When we are bored we look for excitement, and when we are overwhelmed we look for quiet.",
        "The Yerkes-Dodson law links arousal to performance. Performance is best at a middle level. For a hard task, the best level is lower than for an easy one.",
        graph(
          "The Yerkes-Dodson law (a general sketch and not data)",
          "Two curves shaped like hills. The curve for a hard task has its peak at a lower level of arousal than the curve for an easy task. In both, performance is poor when arousal is very low or very high.",
          [0, 10],
          [0, 10],
          {
            tickLabels: false,
            grid: false,
            axisLabels: { x: "arousal", y: "performance" },
            functions: [
              {
                expr: "8e^(-((x - 3.4)^2)/3.4)",
                label: "hard task",
                labelAt: 2.2,
                labelPosition: "nw",
              },
              {
                expr: "8.6e^(-((x - 6.4)^2)/3.8)",
                label: "easy task",
                labelAt: 7.7,
                labelPosition: "ne",
                color: 2,
                dashed: true,
              },
            ],
          },
        ),
        "Some people need more stimulation than others. Sensation-seeking theory describes four parts of this: looking for new experiences, looking for thrills or adventure, acting without holding back (disinhibition), and becoming bored easily (boredom susceptibility).",
      ],
      "Middle arousal is best, and hard tasks need less of it.",
    ),
    section(
      "self-determination",
      "For its own sake, or for a reward.",
      [
        "Self-determination theory separates two kinds of motivation. Intrinsic motivation comes from the activity itself: you read because you enjoy the story. Extrinsic motivation comes from outside: you read to earn a grade or to avoid a scolding.",
        [
          "Rewards can backfire",
          "If people are paid for something that they already enjoy, they may enjoy it less when the pay stops. The reason for doing it has moved from inside to outside.",
        ],
        table(
          "Lewin’s motivational conflicts",
          ["Conflict", "The choice", "Example"],
          [
            [
              "Approach-approach",
              "Two good options",
              "Two colleges that you love both accept you",
            ],
            [
              "Avoidance-avoidance",
              "Two bad options",
              "Do the dishes or clean the bathroom",
            ],
            [
              "Approach-avoidance",
              "One option with a good side and a bad side",
              "A great job that is far from your friends",
            ],
          ],
        ),
        sort(
          "Which conflict is it?",
          "Count the options, and decide whether each is good or bad.",
          ["Approach-approach", "Avoidance-avoidance", "Approach-avoidance"],
          [
            ["Pizza or tacos, and you like both", 0, "There are two good options."],
            [
              "Tell your mother about the broken lamp, or let her find it",
              1,
              "Both options are unpleasant.",
            ],
            [
              "You want to try out for the play, but you are afraid of the stage",
              2,
              "One goal both attracts and frightens you.",
            ],
            ["Study all weekend, or fail the test", 1, "Neither one is attractive."],
          ],
        ),
      ],
      "Intrinsic: from the activity. Extrinsic: from what comes after it.",
    ),
    section(
      "eating-and-belonging",
      "Hunger, and the need to belong.",
      [
        "Eating is motivated by the body and by the mind. Ghrelin is a hormone that increases hunger. Leptin is a hormone that signals that the body has enough. The hypothalamus responds to these signals and works with the pituitary gland to keep a balance.",
        "Hormones are only part of the story. The sight of food, the time of day, and a gathering of friends can all lead us to eat when the body does not need it.",
        "People also have a strong need to belong. We work to join groups and to keep our relationships, and being left out hurts.",
        [
          "A memory aid",
          "Ghrelin makes your stomach growl. Leptin lets you leave the table.",
        ],
      ],
      "Ghrelin: hungry. Leptin: full. The situation matters too.",
    ),
  ],
  terms: {
    "Drive-reduction theory":
      "The idea that a need creates an uncomfortable drive, which pushes us to act until balance returns.",
    Homeostasis: "A steady, balanced state inside the body.",
    "Incentive theory": "The idea that outside rewards pull us toward an action.",
    Instinct: "A complex, unlearned behavior that is the same throughout a species.",
    "Arousal theory":
      "The idea that people act to keep a comfortable level of alertness.",
    "Yerkes-Dodson law":
      "Performance is best at a middle level of arousal, which is lower for hard tasks.",
    "Intrinsic motivation": "Doing something because the activity itself is rewarding.",
    "Extrinsic motivation":
      "Doing something for an outside reward or to avoid a punishment.",
    "Self-determination theory":
      "A theory that separates intrinsic from extrinsic motivation and stresses choice, skill, and connection.",
    "Motivational conflict": "Being pulled between options, as described by Kurt Lewin.",
    "Sensation-seeking theory":
      "The idea that people differ in how much they need new, varied, and intense experiences.",
    Ghrelin: "A hormone that increases hunger.",
    Leptin: "A hormone that signals fullness.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One behavior, several theories",
      body: "The exam may ask you to explain the same behavior with two theories. Use the language of each. For a runner: “to earn a medal” (extrinsic motivation), “because the run itself feels good” (intrinsic motivation), “to wake up on a dull day” (arousal theory).",
      transferQuestion:
        "Explain why a person drinks lemonade, once with drive-reduction theory and once with incentive theory.",
      feedback:
        "Drive reduction: a lack of water creates thirst, and drinking reduces it. Incentive: the cold, sweet drink looks good, so the person wants it even without being thirsty.",
    },
  ],
  sourceIds: ["fiveable-unit-4", "albert-unit-4"],
});
