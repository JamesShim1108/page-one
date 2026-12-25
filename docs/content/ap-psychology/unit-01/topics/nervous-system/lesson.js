import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How the nervous system is organized, and which branch is at work when you jump at a noise, digest lunch, or raise your hand.",
  minutes: 9,
  learningGoals: [
    "1.2.A Differentiate among the subsystems of the human nervous system and their functions.",
  ],
  bigIdea:
    "The nervous system is one network with a control center and a set of branches. Learn what each branch does, and you can trace almost any scenario to the right one.",
  context:
    "Topic 1.1 asked where behavior comes from. This topic starts on the body's side of the answer, and Topic 1.3 zooms in to single cells.",
  sections: [
    section(
      "central-and-peripheral",
      "Two main divisions: central and peripheral.",
      [
        "The central nervous system is the brain and the spinal cord. It receives information, makes sense of it, and sends out instructions.",
        "The peripheral nervous system is every nerve outside the brain and spinal cord. It carries messages between the central nervous system and the rest of the body: the senses, muscles, organs, and glands.",
        table(
          "The nervous system, from largest division to smallest",
          ["Division", "Part of", "What it does"],
          [
            ["Central", "Nervous system", "Brain and spinal cord; processes information"],
            [
              "Peripheral",
              "Nervous system",
              "Nerves that connect the center to the body",
            ],
            [
              "Somatic",
              "Peripheral",
              "Voluntary movement of skeletal muscles; carries information from the senses",
            ],
            ["Autonomic", "Peripheral", "Involuntary control of organs and glands"],
            ["Sympathetic", "Autonomic", "Prepares the body for action"],
            ["Parasympathetic", "Autonomic", "Calms the body and restores energy"],
          ],
        ),
      ],
      "Brain and spinal cord are central. Every other nerve is peripheral.",
    ),
    section(
      "somatic-and-autonomic",
      "Somatic is voluntary, and autonomic is automatic.",
      [
        "The somatic nervous system controls the muscles you choose to move. Typing, waving, and kicking a ball all use it.",
        "The autonomic nervous system runs what happens without your deciding: heartbeat, digestion, sweating, and pupil size. You cannot order your stomach to digest faster.",
        [
          "Memory hook",
          "Autonomic sounds like automatic. For any scenario, first ask: did the person choose to do this?",
        ],
      ],
      "If a person chose the movement, it is somatic. If the body did it by itself, it is autonomic.",
    ),
    section(
      "sympathetic-and-parasympathetic",
      "Two autonomic branches: speed up and slow down.",
      [
        "The sympathetic branch prepares the body for a challenge, often called fight or flight. The heart speeds up, breathing quickens, pupils widen, palms sweat, and digestion slows so that energy can go to the muscles.",
        "The parasympathetic branch returns the body to a calm state, sometimes called rest and digest. The heart slows, pupils narrow, and digestion picks up again.",
        "The two usually balance each other. During a near miss in traffic, the sympathetic branch dominates. In the minutes after, the parasympathetic branch brings you back down.",
        sort(
          "Which branch is at work?",
          "Trace each moment to one part of the peripheral nervous system.",
          ["Somatic", "Sympathetic", "Parasympathetic"],
          [
            [
              "Your pupils widen when a dog lunges at you.",
              1,
              "Wider pupils are part of an automatic response to threat.",
            ],
            [
              "You raise your hand to answer a question.",
              0,
              "You chose to move a skeletal muscle.",
            ],
            [
              "Your heartbeat slows as you settle in after a race.",
              2,
              "The body is returning to calm.",
            ],
            [
              "Your mouth goes dry just before a speech.",
              1,
              "Digestion, including saliva, slows when the body prepares for a challenge.",
            ],
            [
              "Your stomach gets to work after a big, quiet dinner.",
              2,
              "Digestion increases at rest.",
            ],
            ["You turn a page of this lesson.", 0, "This is a voluntary movement."],
          ],
        ),
      ],
      "Sympathetic arouses the body for action. Parasympathetic calms it afterward.",
    ),
  ],
  terms: {
    "Central nervous system": "The brain and spinal cord.",
    "Peripheral nervous system": "All the nerves outside the brain and spinal cord.",
    "Somatic nervous system":
      "The part of the peripheral system that controls voluntary movement and carries sensory information.",
    "Autonomic nervous system":
      "The part of the peripheral system that controls involuntary processes, such as heartbeat and digestion.",
    "Sympathetic nervous system":
      "The autonomic branch that prepares the body for action.",
    "Parasympathetic nervous system":
      "The autonomic branch that calms the body and restores energy.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Stress begins with the sympathetic branch",
      body: "Unit 5 looks at what happens when the sympathetic response stays on too long. The same reaction that helps in an emergency can harm health when stress is constant.",
      transferQuestion:
        "Why might a student with constant deadlines have trouble digesting meals?",
      feedback:
        "Ongoing stress keeps the sympathetic branch active, and that branch slows digestion.",
    },
  ],
  sourceIds: ["fiveable-unit-1", "albert-topics"],
});
