import { bank as build, question } from "../../../kit.js";

const heartTable = {
  stimulusBlocks: [
    {
      type: "table",
      caption:
        "Invented data for practice: average heart rate of 40 students, in beats per minute",
      columns: ["Moment", "Heart rate"],
      rows: [
        ["Sitting quietly", "72"],
        ["Just before a surprise speech", "104"],
        ["Ten minutes after the speech", "75"],
      ],
    },
  ],
};

export const bank = build("1.2", [
  question(
    "central-and-peripheral",
    1,
    "easy",
    "Which of the following is part of the central nervous system?",
    [
      [
        "A nerve that carries signals to the hand",
        "Nerves outside the brain and spinal cord are peripheral.",
      ],
      [
        "The sensory nerves in the skin",
        "These carry information toward the center, but they are peripheral.",
      ],
      ["The spinal cord", null],
      [
        "The nerves that control the stomach",
        "These belong to the autonomic branch of the peripheral system.",
      ],
    ],
    "B",
    "The central nervous system has two parts: the brain and the spinal cord.",
    "Sending signals to the center does not make a nerve part of the center.",
  ),
  question(
    "somatic-and-autonomic",
    1,
    "easy",
    "Dev picks up a pencil and writes his name. Which system directly controls these hand movements?",
    [
      ["The somatic nervous system", null],
      [
        "The autonomic nervous system",
        "It controls involuntary processes such as heartbeat.",
      ],
      [
        "The sympathetic nervous system",
        "It prepares the body for a challenge; writing a name is voluntary.",
      ],
      [
        "The parasympathetic nervous system",
        "It calms the body and does not direct skeletal muscles.",
      ],
    ],
    "B",
    "Voluntary movement of skeletal muscles is the job of the somatic nervous system.",
    "Determine whether the person chose the action. Chosen movements are somatic.",
  ),
  question(
    "sympathetic-and-parasympathetic",
    1,
    "medium",
    "Lena hears a loud crash at night. Her heart pounds and her pupils widen. Minutes later she learns a shelf fell, and her heart rate returns to normal. Which sequence describes her nervous system?",
    [
      [
        "Parasympathetic activity, then sympathetic activity",
        "This reverses the order: arousal came first and calm came second.",
      ],
      [
        "Somatic activity, then parasympathetic activity",
        "A pounding heart is not a voluntary movement.",
      ],
      [
        "Sympathetic activity, then somatic activity",
        "Slowing the heart is not a voluntary movement of skeletal muscle.",
      ],
      ["Sympathetic activity, then parasympathetic activity", null],
    ],
    "A",
    "The sympathetic branch arouses the body for a threat, and the parasympathetic branch brings it back to calm.",
    "Sympathetic speeds the body up, and parasympathetic slows it down.",
  ),
  question(
    "sympathetic-and-parasympathetic",
    3,
    "medium",
    "Which change in the table most likely reflects activity in the parasympathetic nervous system?",
    [
      [
        "The rise from 72 to 104",
        "A faster heartbeat before a challenge reflects the sympathetic branch.",
      ],
      ["The fall from 104 to 75", null],
      ["The value of 104 itself", "This peak reflects arousal, not recovery."],
      [
        "The small difference between 72 and 75",
        "Both are resting values, so this difference is not a clear change in arousal.",
      ],
    ],
    "A",
    "The parasympathetic branch slows the heart as the body recovers from arousal.",
    "Identify the drop back toward resting level, not the climb.",
    heartTable,
  ),
  question(
    "central-and-peripheral",
    1,
    "medium",
    "An injury damages nerves in a person's arm but leaves the brain and spinal cord unharmed. Which system was directly injured?",
    [
      ["The peripheral nervous system", null],
      ["The central nervous system", "The brain and spinal cord were not harmed."],
      [
        "The parasympathetic nervous system",
        "This branch serves organs and glands; the question describes nerves of the arm in general.",
      ],
      [
        "Both the central and peripheral systems",
        "Only nerves outside the brain and spinal cord were damaged.",
      ],
    ],
    "D",
    "Nerves in the limbs lie outside the brain and spinal cord, so they are peripheral.",
    "Losing feeling can seem like a brain problem, but the damage here is outside the center.",
  ),
  question(
    "sympathetic-and-parasympathetic",
    1,
    "medium",
    "Coach Ruiz tells players not to eat a large meal immediately before a championship game. Which fact best supports this advice?",
    [
      [
        "Parasympathetic activity widens the pupils",
        "Widening the pupils is a sympathetic effect.",
      ],
      [
        "Somatic activity controls how food is digested",
        "Digestion is involuntary, so it is autonomic.",
      ],
      ["Sympathetic activity slows digestion", null],
      [
        "Central nervous system activity stops during exercise",
        "The brain and spinal cord stay active during exercise.",
      ],
    ],
    "B",
    "Excitement and exercise activate the sympathetic branch, which slows digestion while the body prepares for action.",
    "Digestion belongs to the autonomic system and slows under sympathetic control.",
  ),
  question(
    "somatic-and-autonomic",
    1,
    "medium",
    "Which pair correctly matches an action with the system that controls it?",
    [
      ["Sweating before a test: somatic", "Sweating is involuntary, so it is autonomic."],
      ["Digesting breakfast: somatic", "No one directs digestion on purpose."],
      [
        "Waving to a friend: autonomic",
        "Waving is a voluntary movement, so it is somatic.",
      ],
      ["Keeping a steady heartbeat: autonomic", null],
    ],
    "A",
    "Heartbeat is regulated without conscious choice, which is the work of the autonomic system.",
    "Sweating before a test involves a real situation, but the sweating itself is not chosen.",
  ),
  question(
    "sympathetic-and-parasympathetic",
    2,
    "hard",
    "A researcher wants to test whether slow breathing increases parasympathetic activity. Which is the best operational definition of parasympathetic activity?",
    [
      [
        "How relaxed the researcher thinks each participant looks",
        "This depends on the researcher's opinion and is open to bias.",
      ],
      ["The drop in heart rate, in beats per minute, after five minutes", null],
      [
        "The feeling of peace that follows a stressful experience",
        "This describes the idea but does not say how it will be measured.",
      ],
      [
        "Whether each participant says that slow breathing is healthy",
        "This measures an opinion about breathing, not activity in the body.",
      ],
    ],
    "A",
    "An operational definition states exactly how a variable is measured. Heart rate is a measurable sign of calming.",
    "A good operational definition gives a procedure and a unit, not an impression.",
  ),
  question(
    "somatic-and-autonomic",
    4,
    "hard",
    "Someone claims, “The autonomic nervous system works only during emergencies.” Which evidence best refutes the claim?",
    [
      [
        "The heart beats faster when a person is threatened",
        "This is an emergency response, so it fits the claim instead of refuting it.",
      ],
      [
        "A person can choose to hold a heavy box",
        "Lifting is somatic and does not test a claim about the autonomic system.",
      ],
      ["Digestion continues while a person relaxes on a couch", null],
      [
        "The spinal cord carries messages to and from the brain",
        "This describes the central nervous system.",
      ],
    ],
    "A",
    "Digestion at rest is autonomic, under the parasympathetic branch, and no emergency is involved.",
    "To refute “only during emergencies,” find autonomic activity in a calm moment.",
  ),
  question(
    "sympathetic-and-parasympathetic",
    1,
    "hard",
    "A medicine blocks the sympathetic nervous system. Which effect would a person most likely notice during a frightening movie?",
    [
      ["A heart rate that rises less than usual", null],
      [
        "An inability to cover their eyes with their hands",
        "Covering the eyes is voluntary, so it relies on the somatic system.",
      ],
      [
        "A much drier mouth than usual",
        "Dry mouth is a sympathetic effect, so blocking that branch would reduce it.",
      ],
      [
        "Pupils that open wider than they usually do",
        "Wider pupils are a sympathetic effect, so they would be reduced.",
      ],
    ],
    "C",
    "Fear normally speeds the heart through the sympathetic branch. Blocking the branch weakens that response.",
    "Blocking a system reduces its effects. Dry mouth is one of those effects.",
  ),
]);
