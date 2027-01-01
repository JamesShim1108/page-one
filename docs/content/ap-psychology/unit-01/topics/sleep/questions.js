import { bank as build, question } from "../../../kit.js";

const napTable = {
  stimulusBlocks: [
    {
      type: "table",
      caption:
        "Invented data for practice: 80 students randomly assigned to nap or stay awake after learning 40 words",
      columns: ["Group", "Average words recalled later"],
      rows: [
        ["Nap for 90 minutes", "27"],
        ["Stay awake and rest", "21"],
      ],
    },
  ],
};

export const bank = build("1.5", [
  question(
    "stages",
    1,
    "easy",
    "During which stage of sleep do most vivid dreams occur?",
    [
      [
        "NREM stage 1",
        "Brief sensations such as falling can occur here, but not most vivid dreams.",
      ],
      [
        "NREM stage 2",
        "This stage takes up the most time but is not known for vivid dreams.",
      ],
      ["NREM stage 3", "This is the deepest sleep, linked to sleepwalking."],
      ["REM", null],
    ],
    "A",
    "Vivid dreams happen mostly in REM, when brain activity looks much like it does when awake.",
    "A falling feeling at sleep onset is a hypnagogic sensation, not a full dream.",
  ),
  question(
    "consciousness-and-rhythm",
    1,
    "easy",
    "Priya flies from Chicago to Tokyo and lies awake at midnight for several days. Which idea best explains her trouble?",
    [
      ["Her circadian rhythm is still set to Chicago time", null],
      [
        "She is having REM rebound from the flight",
        "REM rebound is extra REM sleep after loss, not lying awake at night.",
      ],
      ["She has developed narcolepsy", "Narcolepsy involves sudden attacks of sleep."],
      [
        "Her brain has stopped making melatonin",
        "Her body still makes melatonin, but on its old schedule.",
      ],
    ],
    "D",
    "Jet lag occurs when the body clock has not adjusted to a new time zone.",
    "The clock is mistimed, not broken.",
  ),
  question(
    "why-sleep-and-dream",
    1,
    "medium",
    "Which of the following statements best describes the activation-synthesis theory of dreaming?",
    [
      [
        "Dreams help the brain store what was learned that day",
        "This describes the consolidation theory.",
      ],
      [
        "Dreams replace energy that was used during the day",
        "This is closer to the restoration view of sleep.",
      ],
      ["Dreams are the cortex's attempt to make sense of random brain activity", null],
      [
        "Dreams prepare the body to respond to real threats",
        "This is a different idea rather than the activation-synthesis theory.",
      ],
    ],
    "A",
    "Activation is the random signals from the brain stem. Synthesis is the cortex building a story from them.",
    "Look for random signals turned into a story, not for memory storage.",
  ),
  question(
    "stages",
    1,
    "medium",
    "Marcus sleeps only three hours for several nights. When he finally sleeps a full night, a larger share than usual is spent in REM. This is an example of",
    [
      ["REM sleep behavior disorder", "That disorder involves acting out dreams."],
      ["REM rebound", null],
      ["hypnagogic sensation", "These are brief sensations as sleep begins."],
      [
        "a shift in circadian rhythm",
        "A shifted clock changes when he sleeps, not the share of REM after loss.",
      ],
    ],
    "A",
    "After losing REM sleep, the brain spends extra time in REM at the next chance.",
    "“REM” appears in both terms. Rebound is a normal response to lost sleep, and the disorder is not.",
  ),
  question(
    "disorders",
    1,
    "medium",
    "Coach Lee feels exhausted although he sleeps nine hours. His wife says that he stops breathing and gasps many times each night. Which disorder is most consistent with this description?",
    [
      [
        "Insomnia",
        "He falls asleep and remains in bed for nine hours; the problem is broken breathing.",
      ],
      ["Narcolepsy", "There is no sign of sudden sleep attacks during the day."],
      ["Sleep apnea", null],
      ["Somnambulism", "He does not walk in his sleep."],
    ],
    "B",
    "Repeated pauses in breathing cause brief awakenings, so sleep is broken even when it lasts many hours.",
    "Both can cause daytime tiredness. Pauses in breathing point to sleep apnea.",
  ),
  question(
    "why-sleep-and-dream",
    3,
    "medium",
    "Which of the following claims do the data in the table best support?",
    [
      ["Sleep after learning improved recall in this study", null],
      [
        "Every student who napped recalled more than every student who did not",
        "Group averages do not describe every student.",
      ],
      [
        "Staying awake erases memories permanently",
        "The awake group still recalled 21 words on average.",
      ],
      [
        "Dreams about the words caused the higher recall",
        "The study did not measure dreams.",
      ],
    ],
    "B",
    "Students were randomly assigned, and the nap group recalled more on average, which fits memory consolidation.",
    "Stay with what was measured: average recall in two groups.",
    napTable,
  ),
  question(
    "disorders",
    1,
    "hard",
    "Nora sleepwalks, usually within the first two hours of falling asleep. Which explanation is most appropriate?",
    [
      [
        "Her muscles are not paralyzed during REM sleep",
        "This describes REM sleep behavior disorder, and long REM periods come near morning.",
      ],
      ["Sleepwalking occurs in stage 3, which is most common early in the night", null],
      [
        "Her stage 1 sleep lasts much longer than it does for most other people",
        "Sleepwalking is not linked to light stage 1 sleep.",
      ],
      [
        "She is acting out the vivid dreams that begin as soon as she falls asleep",
        "Vivid dreams come mostly in REM, and sleepwalking is usually not dream acting.",
      ],
    ],
    "A",
    "Deep NREM sleep is concentrated early in the night, and that is when sleepwalking usually occurs.",
    "Moving during REM and walking during stage 3 are two different disorders.",
  ),
  question(
    "stages",
    3,
    "hard",
    "An EEG record shows brain waves that look nearly awake, while other sensors show darting eyes and very little muscle activity. What stage is this, and why is it called paradoxical?",
    [
      [
        "Stage 3, because the brain is quiet while the body moves",
        "Stage 3 shows slow waves, and the muscles are not nearly paralyzed.",
      ],
      [
        "Stage 1, because the sleeper feels both awake and asleep",
        "Stage 1 is light sleep and does not have this set of signs.",
      ],
      [
        "REM, because the body moves while the brain rests",
        "This reverses the pattern: the brain is active, and the body is still.",
      ],
      ["REM, because the brain is active while the body is still", null],
    ],
    "C",
    "REM pairs an active brain with a nearly paralyzed body, which seems contradictory.",
    "Check which part is active and which part is still.",
  ),
  question(
    "consciousness-and-rhythm",
    4,
    "hard",
    "A hospital wants evidence that changing shifts every few days harms nurses' attention. Which finding would best support the claim?",
    [
      [
        "Nurses say that they prefer working during the day",
        "A preference does not show an effect on attention.",
      ],
      [
        "Nurses on all schedules make some mistakes",
        "Without a comparison, this does not address changing shifts.",
      ],
      [
        "Nurses randomly assigned to changing shifts score lower on attention tests than nurses on steady shifts",
        null,
      ],
      [
        "Nurses who work changing shifts tend to be younger than those who work steady shifts",
        "This suggests a possible confounding variable, not an effect.",
      ],
    ],
    "B",
    "Random assignment and a direct measure of attention allow a cause-and-effect conclusion.",
    "The evidence must compare schedules and measure attention itself.",
  ),
  question(
    "why-sleep-and-dream",
    2,
    "hard",
    "A psychologist wants to test whether REM sleep in particular helps memory. Which design is best?",
    [
      [
        "Wake one group during REM and another group equally often during NREM, then test memory",
        null,
      ],
      [
        "Compare the grades of students who say they dream often and those who say they do not",
        "Self-reports about dreams are weak measures, and groups may differ in other ways.",
      ],
      [
        "Keep one group awake all night and let the other group sleep normally",
        "This tests the loss of all sleep, not REM in particular.",
      ],
      [
        "Ask one person to keep a detailed diary of dreams for a year",
        "A single case cannot isolate the effect of REM.",
      ],
    ],
    "C",
    "Both groups are awakened equally often, so a difference in memory can be linked to losing REM.",
    "To isolate REM, both groups must lose the same amount of sleep in different stages.",
  ),
]);
