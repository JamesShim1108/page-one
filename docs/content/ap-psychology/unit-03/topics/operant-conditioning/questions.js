import { bank as build, question, stimulus, table } from "../../../kit.js";

const pigeons = stimulus(
  table(
    "Mean number of pecks after food stopped completely (data made up for practice)",
    ["Earlier schedule", "First 10 minutes", "Next 10 minutes", "Last 10 minutes"],
    [
      ["Continuous", "60", "10", "0"],
      ["Variable ratio", "210", "180", "140"],
    ],
  ),
);

export const bank = build("3.8", [
  question(
    "consequences",
    1,
    "easy",
    "A car beeps until the driver fastens the seat belt. The driver now fastens it sooner. Of which concept is this an example?",
    [
      ["Positive punishment", "The behavior increased, so it is not punishment."],
      ["Negative punishment", "The behavior increased, so it is not punishment."],
      ["Negative reinforcement", null],
      [
        "Positive reinforcement",
        "Nothing pleasant was added. The beeping was taken away.",
      ],
    ],
    "A",
    "An unpleasant sound is taken away, and fastening the belt becomes more likely.",
    "Ask first whether the behavior increased. If it did, it is reinforcement, however unpleasant the beep was.",
  ),
  question(
    "schedules",
    1,
    "easy",
    "A coffee shop gives a free drink after every ten drinks that a customer buys. Which schedule is this?",
    [
      ["Variable ratio", "The number does not change. It is always ten."],
      [
        "Fixed interval",
        "The reward depends on the number of drinks rather than on time.",
      ],
      ["Continuous", "Most purchases do not earn a reward."],
      ["Fixed ratio", null],
    ],
    "A",
    "The reward comes after a set number of responses.",
    "Count or clock? Here you count. Does the number change? It does not.",
  ),
  question(
    "consequences",
    1,
    "easy",
    "Ty argues with a referee and is sent to the bench. He argues less in later games. Of which concept is this an example?",
    [
      ["Negative punishment", null],
      ["Negative reinforcement", "Arguing decreased, so it is punishment."],
      ["Positive reinforcement", "Arguing decreased, and playing time was taken away."],
      ["Learned helplessness", "Ty can control what happens, and he has not given up."],
    ],
    "B",
    "Playing time is taken away, and arguing becomes less likely.",
    "Taken away makes it negative. The decrease makes it punishment.",
  ),
  question(
    "reinforcers-and-shaping",
    1,
    "medium",
    "To teach a parrot to ring a bell, a trainer rewards it for looking at the bell, then for touching it, and then only for ringing it. What is the trainer using?",
    [
      ["Extinction", "The trainer is building a behavior rather than ending one."],
      ["Shaping", null],
      ["Instinctive drift", "This is a return to natural behavior."],
      ["Negative reinforcement", "Nothing unpleasant is taken away."],
    ],
    "D",
    "The trainer rewards steps that get closer and closer to the goal.",
    "Look for a standard that rises. Each reward asks for slightly more than the last.",
  ),
  question(
    "schedules",
    1,
    "medium",
    "A teacher gives a quiz every Friday. Students study very little on Monday and a lot on Thursday. Which schedule produces this pattern?",
    [
      ["Fixed interval", null],
      ["Variable interval", "Quizzes on unknown days would lead to steadier studying."],
      [
        "Fixed ratio",
        "The quiz depends on the day rather than on how much students study.",
      ],
      ["Variable ratio", "The quiz does not come after a changing number of responses."],
    ],
    "B",
    "Responding speeds up as a predictable time comes near, which gives the scalloped pattern.",
    "Slow and then fast before a known deadline is the sign of a fixed interval.",
  ),
  question(
    "schedules",
    3,
    "medium",
    "Based on the table, what is the effect of partial reinforcement?",
    [
      [
        "Pigeons learn new behaviors more quickly.",
        "The table shows what happened after the food stopped.",
      ],
      [
        "Pigeons stop responding as soon as the food stops.",
        "This is closer to the continuous group.",
      ],
      ["Behavior continues longer after the food stops.", null],
      [
        "Pigeons need more food to keep pecking.",
        "They pecked more although no food came.",
      ],
    ],
    "A",
    "In the last 10 minutes, the variable ratio group still pecked 140 times, and the continuous group did not peck at all.",
    "Read what was measured: pecks after the food stopped. This is about how long behavior lasts.",
    pigeons,
  ),
  question(
    "strange-results",
    1,
    "medium",
    "A golfer taps her shoe twice, makes a long putt, and taps her shoe before every putt from then on. What does this demonstrate?",
    [
      ["Shaping", "No one is rewarding steps toward a goal."],
      ["Superstitious behavior", null],
      ["A primary reinforcer", "Making a putt does not meet a basic need."],
      ["Learned helplessness", "She has not given up."],
    ],
    "A",
    "The tapping was followed by a good result by chance, and it became more likely.",
    "Determine whether the behavior caused the result. Here it did not.",
  ),
  question(
    "reinforcers-and-shaping",
    1,
    "medium",
    "Which of the following is a primary reinforcer?",
    [
      ["A gold star", "A star has value only because of what it stands for."],
      ["Money", "Money has value because it can be exchanged for other things."],
      ["Praise from a coach", "Praise is linked with approval through learning."],
      ["Water for a thirsty runner", null],
    ],
    "B",
    "Water meets a basic need, so its value does not have to be learned.",
    "Even very strong reinforcers such as money are secondary if their value was learned.",
  ),
  question(
    "consequences",
    1,
    "hard",
    "Whenever Ivy whines in a store, her father buys her candy, and the whining stops. Over time, she whines more, and he buys candy more quickly. Which of the following statements describes both people?",
    [
      [
        "Ivy is punished, and her father is reinforced.",
        "Whining increased, so it was not punished.",
      ],
      [
        "Both are positively reinforced.",
        "The father does not gain something. He eliminates the whining.",
      ],
      ["Ivy gets positive reinforcement, and he gets negative.", null],
      [
        "Ivy is negatively reinforced, and her father is punished.",
        "Ivy receives candy, and her father’s behavior increases.",
      ],
    ],
    "B",
    "Ivy receives candy, so she whines more. Her father ends the noise by buying candy, so he does it more.",
    "Take one person at a time, and ask what that person’s behavior leads to.",
  ),
  question(
    "strange-results",
    4,
    "hard",
    "In a study, group 1 could turn off a loud noise by pressing a button. Group 2 heard the same noise but could not turn it off. Later, both groups could stop a noise by moving a lever. Which result would show learned helplessness?",
    [
      ["Group 2 tries the lever less often than group 1.", null],
      [
        "Group 1 tries the lever less often than group 2.",
        "Group 1 had control earlier, so it should keep trying.",
      ],
      [
        "Both groups move the lever at once.",
        "This would show no effect of the earlier experience.",
      ],
      [
        "Both groups say that the noise is unpleasant.",
        "This does not show that anyone gave up.",
      ],
    ],
    "B",
    "Group 2 learned that nothing it did made a difference, and so it gives up even when it now has control.",
    "The two groups heard the same noise. The only difference was control.",
  ),
]);
