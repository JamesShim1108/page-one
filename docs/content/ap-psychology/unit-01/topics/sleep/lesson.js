import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "How circadian rhythms and the stages of sleep function, theories of sleep and dreaming, and the effects of sleep disorders.",
  minutes: 13,
  learningGoals: [
    "1.5.A Explain how the sleep/wake cycle affects behavior and mental processes throughout the day and night.",
  ],
  bigIdea:
    "Sleep is an active state. The brain moves through a repeating pattern of stages, and losing part of that pattern affects memory, mood, and health.",
  context:
    "Topic 1.4 introduced the EEG. This is where it is most useful: the stages of sleep are defined partly by patterns in the brain's electrical activity.",
  sections: [
    section(
      "consciousness-and-rhythm",
      "Your body keeps a daily clock.",
      [
        "Consciousness is awareness of yourself and your surroundings. It has levels, and sleep is one of them: you are less aware, but not switched off. A parent can sleep through traffic and wake at a baby's cry.",
        "The circadian rhythm is a biological cycle of about 24 hours that affects sleepiness, body temperature, and alertness. Light helps set it. In the evening, melatonin rises and you feel sleepy.",
        "The rhythm can fall out of step with the world. Jet lag happens when you cross time zones faster than your clock can adjust. Shift work causes a similar problem when people must stay awake at night and sleep by day.",
      ],
      "The circadian rhythm is a 24-hour cycle guided by light. Jet lag and shift work disrupt it.",
    ),
    section(
      "stages",
      "A night of sleep repeats in cycles.",
      [
        "Researchers use an EEG to tell the stages apart. A full cycle takes about 90 minutes and repeats several times a night.",
        table(
          "The stages of sleep",
          ["Stage", "What happens"],
          [
            [
              "NREM stage 1",
              "Light sleep lasting a few minutes. Hypnagogic sensations, such as feeling that you are falling, can occur.",
            ],
            [
              "NREM stage 2",
              "Deeper sleep. More of the night is spent here than in any other stage.",
            ],
            [
              "NREM stage 3",
              "The deepest sleep, with slow brain waves. It is hard to wake someone. Sleepwalking happens here.",
            ],
            [
              "REM",
              "The brain is active, much as it is when awake, the eyes dart, and most vivid dreams occur. The muscles are nearly paralyzed.",
            ],
          ],
        ),
        {
          type: "image",
          assetId: "psych-hypnogram",
          alt: "A step chart of one night from 11 p.m. to 7 a.m. The line drops to stage 3 early in the night, and the raised REM blocks get longer toward morning.",
          caption:
            "A simplified night of sleep, drawn by Page One. Real nights vary from person to person.",
          look: {
            ask: "Compare the first half of the night with the second half. What happens to stage 3, and what happens to REM?",
            answer:
              "Stage 3 is concentrated early and disappears toward morning. REM periods get longer as the night goes on.",
          },
        },
        [
          "Why REM is called paradoxical",
          "The brain looks nearly awake while the body is almost completely still.",
        ],
        "If you lose REM sleep, your brain makes up for it by spending more time in REM the next chance it gets. This is REM rebound.",
        order(
          "The first cycle of the night",
          "Put the stages in order for a typical first cycle.",
          [
            "Awake but drowsy",
            "Light sleep with falling sensations",
            "Stage 2, a deeper sleep",
            "Stage 3, with slow brain waves",
            "REM sleep, with vivid dreams",
          ],
          "The path from stage 3 to REM usually passes back through stage 2. Later cycles have less stage 3 and more REM.",
        ),
      ],
      "Deep NREM sleep comes mostly early in the night. REM periods grow longer toward morning.",
    ),
    section(
      "why-sleep-and-dream",
      "Theories explain why we sleep and dream.",
      [
        "Two ideas about sleep have strong support. In the restoration view, sleep repairs the body and restores used-up resources. In the memory consolidation view, the brain strengthens and organizes what you learned during the day.",
        "Theories of dreaming differ. The activation-synthesis theory says that the brain stem sends out random signals during REM, and the cortex weaves them into a story. The consolidation theory says that dreams reflect the brain processing the day's memories.",
        [
          "Put it to use",
          "Consolidation is one reason an all-night study session backfires. You lose the sleep that would have helped the material stick, and you are less alert for the test.",
        ],
      ],
      "Sleep restores the body and consolidates memory. Dreams may be the cortex making sense of random activity, or a side effect of processing memories.",
    ),
    section(
      "disorders",
      "Sleep disorders have distinct signs.",
      [
        table(
          "Sleep disorders to know",
          ["Disorder", "Key sign"],
          [
            ["Insomnia", "Ongoing trouble falling or staying asleep"],
            ["Narcolepsy", "Sudden attacks of sleep during the day"],
            [
              "REM sleep behavior disorder",
              "Acting out dreams, because the usual paralysis fails",
            ],
            [
              "Sleep apnea",
              "Breathing stops many times a night, causing brief awakenings",
            ],
            ["Somnambulism", "Sleepwalking, usually in NREM stage 3"],
          ],
        ),
        "Losing sleep has effects during the day: slower reactions, weaker attention and memory, and a worse mood. Someone who has trouble sleeping for weeks should talk with a doctor, because many sleep disorders can be treated.",
        sort(
          "Name the disorder",
          "Use the key sign in each case.",
          [
            "Insomnia",
            "Narcolepsy",
            "Sleep apnea",
            "REM sleep behavior disorder",
            "Somnambulism",
          ],
          [
            [
              "A man snores, gasps, and wakes up exhausted after a full night in bed.",
              2,
              "Repeated breathing stops keep breaking up his sleep.",
            ],
            [
              "A student falls asleep in the middle of laughing at a joke.",
              1,
              "Sudden sleep during the day is the sign of narcolepsy.",
            ],
            [
              "A woman punches the air while dreaming that she is in a fight.",
              3,
              "She acts out a dream, so the normal paralysis of REM has failed.",
            ],
            [
              "A boy walks to the kitchen in deep sleep early in the night and remembers nothing.",
              4,
              "Sleepwalking happens in deep NREM sleep, which comes early.",
            ],
            [
              "A teacher lies awake for hours most nights.",
              0,
              "Trouble falling asleep, night after night, is insomnia.",
            ],
          ],
        ),
      ],
      "Match the disorder to its sign. Sleepwalking belongs to deep NREM, and acting out dreams belongs to REM.",
    ),
  ],
  terms: {
    "Circadian rhythm":
      "A biological cycle of about 24 hours that affects sleep and alertness.",
    "Hypnagogic sensations": "Brief sensations, such as falling, at the start of sleep.",
    "REM sleep":
      "A stage with an active brain, darting eyes, vivid dreams, and nearly paralyzed muscles.",
    "REM rebound": "Extra REM sleep after a loss of REM sleep.",
    "Activation-synthesis theory":
      "The idea that dreams are the cortex's attempt to make sense of random brain signals.",
    "Memory consolidation":
      "The strengthening and organizing of memories, which happens partly during sleep.",
    Narcolepsy: "A disorder with sudden attacks of sleep during the day.",
    "Sleep apnea": "A disorder in which breathing stops repeatedly during sleep.",
    Somnambulism: "Sleepwalking, usually during NREM stage 3.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Sleep supports memory",
      body: "Unit 2 explains how memories are encoded, stored, and retrieved. Sleep matters most to storage, because consolidation happens after you stop studying.",
      transferQuestion:
        "Two students study for the same number of minutes. One splits the time over three nights. Give one sleep-related reason that student may remember more.",
      feedback:
        "Each night of sleep gives the brain another chance to consolidate the material.",
    },
  ],
  sourceIds: ["fiveable-unit-1", "albert-sleep", "albert-topics"],
});
