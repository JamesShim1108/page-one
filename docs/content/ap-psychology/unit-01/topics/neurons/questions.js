import { bank as build, question } from "../../../kit.js";

const caffeineTable = {
  stimulusBlocks: [
    {
      type: "table",
      caption:
        "Invented data for practice: 60 adults randomly assigned to one drink, then tested on reaction time",
      columns: ["Drink", "Average reaction time (milliseconds)"],
      rows: [
        ["Coffee with caffeine", "242"],
        ["Decaffeinated coffee", "271"],
      ],
    },
  ],
};

export const bank = build("1.3", [
  question(
    "firing",
    1,
    "easy",
    "A dim light and a bright light both cause a neuron to fire. According to the all-or-none principle, how do the two action potentials compare in strength?",
    [
      [
        "The bright light causes a stronger action potential",
        "Brightness changes how often neurons fire, not the size of each signal.",
      ],
      [
        "The dim light causes a stronger action potential",
        "The strength of an action potential does not depend on the stimulus.",
      ],
      ["The two action potentials are equally strong", null],
      [
        "The dim light causes a signal that fades along the axon",
        "An action potential keeps its strength as it travels.",
      ],
    ],
    "A",
    "Once threshold is reached, a neuron fires at full strength no matter how strong the stimulus was.",
    "Intensity is coded by how many neurons fire and how often, not by larger signals.",
  ),
  question(
    "neurons-and-glia",
    1,
    "easy",
    "Ari steps on a tack, and his foot jerks up before he feels pain. Which neurons carried the command to the muscles in his leg?",
    [
      ["Motor neurons", null],
      ["Sensory neurons", "These carried the signal from the foot to the spinal cord."],
      [
        "Interneurons",
        "These connected the incoming and outgoing signals inside the spinal cord.",
      ],
      ["Glial cells", "Glia support neurons and do not carry the command."],
    ],
    "B",
    "Motor neurons carry messages from the central nervous system out to the muscles.",
    "Sensory neurons bring information in, and motor neurons send commands out.",
  ),
  question(
    "drugs",
    1,
    "medium",
    "A drug blocks the receptors that a neurotransmitter would normally bind to, so the neurotransmitter has less effect. This drug is best described as",
    [
      ["an agonist", "An agonist increases the neurotransmitter's effect."],
      [
        "a reuptake inhibitor",
        "This leaves more neurotransmitter in the synapse, which raises its effect.",
      ],
      ["a hormone", "A hormone is a natural messenger that travels in the blood."],
      ["an antagonist", null],
    ],
    "B",
    "An antagonist blocks a neurotransmitter's action.",
    "Both can involve the word “block.” Blocking receptors lowers the effect, but blocking reuptake raises it.",
  ),
  question(
    "firing",
    1,
    "medium",
    "Immediately after a neuron fires, a new stimulus arrives, but the neuron does not fire again for a brief moment. Which idea explains the delay?",
    [
      ["The resting potential", "This is the charge of a neuron that is ready to fire."],
      ["The refractory period", null],
      [
        "The all-or-none principle",
        "This explains the strength of firing, not a pause after it.",
      ],
      [
        "Reuptake of neurotransmitters",
        "Reuptake clears the synapse and does not reset the charge of the neuron that fired.",
      ],
    ],
    "C",
    "During the refractory period, a neuron must reset before it can fire again.",
    "All-or-none is about how strongly a neuron fires. Refractory is about when it can fire next.",
  ),
  question(
    "neurotransmitters",
    1,
    "medium",
    "A runner twists an ankle late in a race but feels little pain until after the finish. Which chemical most likely reduced the pain?",
    [
      ["Endorphins", null],
      ["Substance P", "Substance P carries pain signals, so it would add to the pain."],
      ["Acetylcholine", "Acetylcholine is linked to muscle movement and memory."],
      ["Ghrelin", "Ghrelin is a hormone that signals hunger."],
    ],
    "B",
    "Endorphins are the body's own pain relievers and are released during hard exercise.",
    "Both relate to pain, but substance P signals it and endorphins relieve it.",
  ),
  question(
    "drugs",
    3,
    "medium",
    "Which of the following conclusions is best supported by the data in the table?",
    [
      [
        "Caffeine raises reaction time because it is a depressant",
        "Lower times mean faster reactions, and caffeine is a stimulant.",
      ],
      [
        "Everyone who drank caffeine reacted faster than everyone who did not",
        "Averages do not describe every person in each group.",
      ],
      [
        "Drinking any type of coffee speeds up reactions",
        "Both groups drank coffee, and only one was faster.",
      ],
      ["Caffeine led to faster reactions on average", null],
    ],
    "B",
    "The caffeine group had a lower average time. Random assignment allows a cause-and-effect claim about caffeine.",
    "A difference between averages is a claim about groups, not about every person.",
    caffeineTable,
  ),
  question(
    "neurotransmitters",
    1,
    "medium",
    "A substance increases the activity of GABA in the brain. Which effect is most likely?",
    [
      [
        "More neural firing and greater alertness",
        "This would fit an increase in an excitatory messenger.",
      ],
      ["Stronger pain signals from the body", "Pain signals are linked to substance P."],
      ["Less neural firing and a calmer state", null],
      [
        "Permanent damage to the myelin sheath",
        "Damage to myelin is linked to multiple sclerosis.",
      ],
    ],
    "A",
    "GABA is the main inhibitory neurotransmitter, so more GABA activity quiets neurons.",
    "More of an inhibitory messenger means less firing, not more.",
  ),
  question(
    "firing",
    1,
    "hard",
    "A patient's vision blurs and her muscles respond slowly. Tests show damage to the insulating layer around her axons. What is the most direct effect of this damage?",
    [
      [
        "Neurotransmitters cannot bind to muscle receptors",
        "This better describes myasthenia gravis.",
      ],
      ["Neural messages travel more slowly along axons", null],
      [
        "Neurons no longer have a resting potential",
        "Losing insulation does not remove the resting charge.",
      ],
      [
        "Reuptake of dopamine happens too quickly",
        "The damage is to the axon's covering, not to the synapse.",
      ],
    ],
    "A",
    "Myelin speeds messages along the axon. Damage to it, as in multiple sclerosis, slows or stops them.",
    "Determine where the damage is: along the axon (multiple sclerosis) or at the muscle (myasthenia gravis).",
  ),
  question(
    "drugs",
    1,
    "hard",
    "After months of daily use, Sam needs three cups of coffee to feel as alert as one cup used to make him. On a day without coffee, he develops a headache. Which two concepts are shown, in order?",
    [
      [
        "Withdrawal, then tolerance",
        "The need for more coffee came first in the description, and that is tolerance.",
      ],
      [
        "Addiction, then depolarization",
        "Depolarization is a change in a neuron's charge, not a symptom of stopping a drug.",
      ],
      ["Tolerance, then withdrawal", null],
      [
        "Tolerance, then reuptake",
        "Reuptake occurs in every synapse. A headache after stopping is a withdrawal symptom.",
      ],
    ],
    "A",
    "Needing more for the same effect is tolerance. Unpleasant symptoms after stopping are withdrawal.",
    "Tolerance shows up while using a drug. Withdrawal shows up after stopping.",
  ),
  question(
    "neurotransmitters",
    2,
    "hard",
    "A researcher finds that people with lower serotonin activity report lower moods. She concludes that low serotonin causes low mood. What is the best criticism?",
    [
      [
        "Serotonin is a hormone and does not act in the brain",
        "Serotonin acts as a neurotransmitter in the brain.",
      ],
      [
        "Mood has no biological basis, so it cannot be studied this way",
        "Mood is linked to biological processes and can be measured.",
      ],
      [
        "The study should have measured only one person in depth",
        "A case study would be even weaker support for a causal claim.",
      ],
      ["The study shows a relationship, but low mood might affect serotonin", null],
    ],
    "C",
    "The finding is a correlation. Either variable could influence the other, or a third variable could affect both.",
    "Nothing was manipulated or randomly assigned, so the direction of cause is unknown.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "neurons-and-glia",
    1,
    "medium",
    "A disease destroys glial cells in the brain and spares the neurons at first. Which problem is most likely to appear first?",
    [
      [
        "Neurons no longer release neurotransmitters.",
        "Neurons make and release these themselves, and the neurons were spared.",
      ],
      [
        "Reflexes stop, because glia carry commands to the muscles.",
        "Motor neurons carry commands to the muscles.",
      ],
      ["The neurons lose support and insulation, so they work poorly.", null],
      [
        "Nothing changes, because glia have no function.",
        "Glia provide structure, insulation, and waste transport.",
      ],
    ],
    "A",
    "Glia do not carry messages, but they keep the neurons that do so working.",
    "Neurons carry messages. Ask what the other cells do for them.",
    { bookOnly: true },
  ),
]);
