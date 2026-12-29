import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.8", {
  summary:
    "How consequences make a behavior more or less likely, and why timing matters.",
  minutes: 13,
  learningGoals: [
    "3.8.A Explain how operant conditioning applies to behavior and mental processes.",
  ],
  bigIdea:
    "Behavior depends on what happens after it. Reinforcement makes a behavior more likely, and punishment makes it less likely.",
  context:
    "In classical conditioning, a signal comes before an automatic response. In operant conditioning, a consequence comes after something that a person or animal does.",
  sections: [
    section(
      "consequences",
      "Two questions sort every consequence.",
      [
        "The Law of Effect says that behaviors with good results are more likely to be repeated, and behaviors with bad results are less likely.",
        "Ask two questions. Does the behavior increase or decrease? An increase means reinforcement, and a decrease means punishment. Is something added or taken away? Added is positive, and taken away is negative.",
        table(
          "Four kinds of consequences",
          [
            "Effect",
            "Something is added (positive)",
            "Something is taken away (negative)",
          ],
          [
            [
              "Behavior increases (reinforcement)",
              "A dog gets a treat for sitting, and it sits more",
              "A seat belt alarm stops when you buckle up, and you buckle up more",
            ],
            [
              "Behavior decreases (punishment)",
              "A driver gets a ticket, and speeds less",
              "A teenager loses the car keys, and comes home late less",
            ],
          ],
        ),
        [
          "Positive does not mean good",
          "Think of a plus sign and a minus sign. Negative reinforcement is not punishment. It makes a behavior more likely by taking away something unpleasant.",
        ],
        sort(
          "Which consequence?",
          "Ask the two questions about each example.",
          [
            "Positive reinforcement",
            "Negative reinforcement",
            "Positive punishment",
            "Negative punishment",
          ],
          [
            [
              "Taking aspirin ends Joe’s headache, so he takes it sooner next time.",
              1,
              "The pain is taken away, and the behavior increases.",
            ],
            [
              "Ada’s screen time is cut after she skips chores, and she skips fewer.",
              3,
              "Screen time is taken away, and skipping decreases.",
            ],
            [
              "A class earns a sticker for each quiet minute, and gets quieter.",
              0,
              "A sticker is added, and quiet increases.",
            ],
            [
              "Ben touches a hot pan, is burned, and does not touch it again.",
              2,
              "Pain is added, and touching decreases.",
            ],
          ],
        ),
      ],
      "Increase or decrease tells you reinforcement or punishment. Added or taken away tells you positive or negative.",
    ),
    section(
      "reinforcers-and-shaping",
      "Kinds of reinforcers, and shaping.",
      [
        "A primary reinforcer meets a basic need, such as food or warmth. A secondary reinforcer has value because it was linked with something else. Money, grades, and praise are examples.",
        "Learners can also discriminate and generalize. A child may tell jokes only to the aunt who laughs, which is discrimination. A child who is praised for saying “please” at home may start saying it at school, which is generalization.",
        "Shaping builds a new behavior by rewarding successive approximations, steps that get closer and closer to the goal. To teach a dog to roll over, reward it for lying down, then for turning on its side, and then for the full roll.",
        "Biology sets limits. In instinctive drift, a trained animal slips back into its natural behavior. Raccoons that were taught to drop coins in a box began to rub the coins together, as they rub food.",
      ],
      "Shaping rewards small steps. Instinctive drift shows that biology has limits.",
    ),
    section(
      "schedules",
      "When to reinforce.",
      [
        "Continuous reinforcement rewards every correct response. Learning is quick, but the behavior stops quickly when the rewards stop. Partial reinforcement rewards only some responses. Learning is slower, but the behavior lasts much longer.",
        table(
          "Partial schedules",
          ["Schedule", "When the reward comes", "Pattern of responses"],
          [
            [
              "Fixed ratio",
              "After a set number of responses, such as a free drink after 10 purchases",
              "High, with a short pause after the reward",
            ],
            [
              "Variable ratio",
              "After a changing number of responses, as on a slot machine",
              "High and steady",
            ],
            [
              "Fixed interval",
              "For the first response after a set time, such as a quiz every Friday",
              "Slow, and then fast as the time comes near",
            ],
            [
              "Variable interval",
              "For the first response after a changing time, such as checking for a text message",
              "Slow and steady",
            ],
          ],
        ),
        {
          type: "graph",
          caption:
            "Total responses over time on four schedules (invented data for practice)",
          alt: "Four rising lines. Variable ratio is the steepest and is straight. Fixed ratio is almost as steep, with small steps. Variable interval is lower and straight. Fixed interval rises in scallops, flat after each reward and steep before the next.",
          window: { x: [0, 13], y: [0, 100] },
          axisLabels: { x: "minutes", y: "responses" },
          ticks: { x: 3, y: 20 },
          height: 360,
          curves: [
            {
              through: [
                [0, 0],
                [10, 95],
              ],
              label: "VR",
              labelAt: 10,
              labelPosition: "e",
            },
            {
              through: [
                [0, 0],
                [1.6, 18],
                [2.4, 19],
                [4, 37],
                [4.8, 38],
                [6.4, 56],
                [7.2, 57],
                [8.8, 75],
                [9.6, 76],
              ],
              color: 2,
              label: "FR",
              labelAt: 9.6,
              labelPosition: "e",
            },
            {
              through: [
                [0, 0],
                [12, 48],
              ],
              color: 4,
              label: "VI",
              labelAt: 12,
              labelPosition: "n",
            },
            {
              through: [
                [0, 0],
                [2, 1],
                [3, 4],
                [4, 11],
                [6, 12],
                [7, 15],
                [8, 22],
                [10, 23],
                [11, 26],
                [12, 33],
              ],
              color: 3,
              label: "FI",
              labelAt: 12,
              labelPosition: "s",
            },
          ],
        },
        "In the graph, the letters stand for the schedules: VR is variable ratio, FR is fixed ratio, VI is variable interval, and FI is fixed interval. A steeper line means faster responding.",
        [
          "Count or clock?",
          "Ratio schedules count responses. Interval schedules watch the clock. Fixed means that you can predict the reward, and variable means that you cannot.",
        ],
      ],
      "Ratio schedules give faster responding. Variable schedules give steadier responding.",
    ),
    section(
      "strange-results",
      "When learning goes wrong.",
      [
        "Superstitious behavior is reinforced by chance. A player wears red socks and wins, and then wears them to every game. The socks did not cause the win, but wearing them was followed by something good.",
        "Learned helplessness is giving up after bad events that you cannot control. A student who fails several times whatever he does may stop trying, even when a new class gives him a real chance.",
      ],
      "Superstitions come from chance rewards. Helplessness comes from a lack of control.",
    ),
  ],
  terms: {
    "Operant conditioning":
      "Learning in which consequences make a behavior more or less likely.",
    "Law of Effect": "The rule that rewarded behaviors are more likely to be repeated.",
    "Positive reinforcement":
      "Adding something pleasant, which makes a behavior more likely.",
    "Negative reinforcement":
      "Taking away something unpleasant, which makes a behavior more likely.",
    "Positive punishment":
      "Adding something unpleasant, which makes a behavior less likely.",
    "Negative punishment":
      "Taking away something pleasant, which makes a behavior less likely.",
    "Primary reinforcer": "A reinforcer that meets a basic need, such as food.",
    "Secondary reinforcer":
      "A reinforcer that gets its value from being linked with something else.",
    Shaping: "Rewarding steps that get closer and closer to a goal behavior.",
    "Instinctive drift": "The return of a trained animal to its natural behavior.",
    "Continuous reinforcement": "Rewarding every correct response.",
    "Partial reinforcement": "Rewarding only some responses.",
    "Superstitious behavior": "A behavior that was reinforced by chance.",
    "Learned helplessness": "Giving up after bad events that could not be controlled.",
  },
  connections: [
    {
      type: "Compare",
      title: "Classical or operant?",
      body: "Ask what the learner does. In classical conditioning, the response is automatic, such as drooling or fear, and the signal comes first. In operant conditioning, the learner acts, and the consequence comes after.",
      transferQuestion:
        "A dog drools when it sees its leash. It also brings the leash to its owner, because this leads to a walk. Which is which?",
      feedback:
        "Drooling is an automatic response to a signal, so it is classical. Bringing the leash is an action with a consequence, so it is operant.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
