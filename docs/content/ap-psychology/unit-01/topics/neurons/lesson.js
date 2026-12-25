import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "How neurons fire, how they pass messages with neurotransmitters, and how drugs change those messages.",
  minutes: 16,
  learningGoals: [
    "1.3.A Explain how the structures and functions of typical neurons in the central nervous system affect behavior and mental processes.",
    "1.3.B Explain how the basic process of neural transmission is related to behavior and mental processes.",
    "1.3.C Explain how psychoactive drugs affect behavior and mental processes.",
  ],
  bigIdea:
    "Everything you think, feel, and do depends on neurons passing messages. A message is electrical inside a neuron and chemical between neurons.",
  context:
    "This is one of the topics students miss most in Unit 1. Follow one message from start to finish, and the vocabulary falls into place.",
  sections: [
    section(
      "neurons-and-glia",
      "Neurons carry messages, and glia support them.",
      [
        "Neurons are cells that send and receive information. Glial cells, or glia, provide structure, insulation, and transport of wastes. They keep neurons working.",
        {
          type: "image",
          assetId: "psych-cajal-neurons",
          alt: "An ink drawing of two large nerve cells with dense, tree-like branches rising from round cell bodies and a single thin line running down from each.",
          caption:
            "Neurons from a pigeon's brain, drawn by Santiago Ramón y Cajal in 1899. His drawings helped show that the nervous system is made of separate cells.",
          look: {
            ask: "Each large cell has a thick tree of branches on one side and one thin line on the other. Which part receives messages, and which part sends them on?",
            answer:
              "The branching side, made of dendrites, receives messages. The thin line, the axon, carries the message away.",
          },
        },
        "The simplest circuit is the reflex arc. When you touch a hot pan, sensory neurons carry the signal to the spinal cord. Interneurons there pass it to motor neurons, which pull your hand back. The spinal cord handles this by itself, so your hand moves before your brain registers the pain.",
        order(
          "The hot pan reflex",
          "Tap the steps in the order they happen.",
          [
            "Your skin touches the hot pan",
            "Sensory neurons carry a signal to the spinal cord",
            "Interneurons in the spinal cord pass the signal along",
            "Motor neurons signal the arm muscles",
            "Your hand pulls away",
          ],
          "Sensory in, interneurons in the middle, motor out. The brain gets the news slightly later.",
        ),
      ],
      "Sensory neurons bring information in, interneurons connect, and motor neurons send commands out.",
    ),
    section(
      "firing",
      "A neuron fires fully or not at all.",
      [
        "A neuron at rest holds a small electrical charge called the resting potential. Incoming messages push that charge up or down. If the charge reaches a certain level, the threshold, the neuron fires.",
        "Firing is an action potential, a brief electrical signal that travels down the axon. Depolarization is the rapid change in charge that starts it. Afterward comes a short refractory period, when the neuron cannot fire again until it resets.",
        [
          "All-or-none principle",
          "Once threshold is reached, the neuron fires at full strength. A stronger stimulus does not make a bigger signal. A louder sound makes neurons fire more often, and makes more of them fire.",
        ],
        order(
          "One message, start to finish",
          "Rebuild the path of a message from one neuron to the next.",
          [
            "The neuron rests at its resting potential",
            "Incoming signals push the charge to threshold",
            "An action potential travels down the axon",
            "Neurotransmitters are released into the synapse",
            "Neurotransmitters bind to receptors on the next neuron",
            "Leftover neurotransmitters are taken back up",
          ],
          "The last step is reuptake. Many medicines work by changing it.",
        ),
        "Some diseases show what happens when this process breaks down. In multiple sclerosis, the myelin sheath that insulates axons is damaged, so messages slow or fail. In myasthenia gravis, acetylcholine cannot act normally at the muscles, so they become weak.",
      ],
      "Reaching threshold triggers a full action potential. Intensity shows up as how often and how many neurons fire, not as bigger signals.",
    ),
    section(
      "neurotransmitters",
      "Neurotransmitters carry the message across the gap.",
      [
        "Neurons do not quite touch. The gap between them is the synapse, and chemicals called neurotransmitters cross it. An excitatory message makes the next neuron more likely to fire. An inhibitory message makes it less likely.",
        table(
          "Neurotransmitters to know",
          ["Neurotransmitter", "Main links to behavior"],
          [
            ["Dopamine", "Movement, motivation, learning, and reward"],
            ["Serotonin", "Mood, sleep, and appetite"],
            ["Norepinephrine", "Alertness and arousal"],
            ["Glutamate", "The main excitatory messenger; learning and memory"],
            ["GABA", "The main inhibitory messenger; calms neural activity"],
            ["Endorphins", "Pain relief and pleasure"],
            ["Substance P", "Pain signals"],
            ["Acetylcholine", "Muscle movement, learning, and memory"],
          ],
        ),
        "Hormones are chemical messengers too, but they travel in the blood, so they act more slowly and last longer. Adrenaline readies the body for action. Ghrelin signals hunger, and leptin signals fullness. Melatonin helps bring on sleep. Oxytocin is linked to bonding.",
        [
          "Quick way to keep two straight",
          "Ghrelin makes your stomach growl. Leptin tells you to leave the table.",
        ],
      ],
      "Excitatory messages raise the chance of firing, and inhibitory messages lower it. Hormones do similar work more slowly through the blood.",
    ),
    section(
      "drugs",
      "Psychoactive drugs change the message.",
      [
        "Psychoactive drugs alter perception, mood, or behavior by changing how neurotransmitters work. An agonist increases a neurotransmitter's effect, often by imitating it. An antagonist blocks the effect. A reuptake inhibitor keeps the neurotransmitter from being taken back up, so more of it stays in the synapse.",
        table(
          "Categories of psychoactive drugs",
          ["Category", "General effect", "Example"],
          [
            ["Stimulants", "Increase neural activity", "Caffeine, cocaine"],
            ["Depressants", "Decrease neural activity", "Alcohol"],
            ["Hallucinogens", "Distort perception or thinking", "Marijuana"],
            ["Opioids", "Relieve pain", "Heroin"],
          ],
        ),
        "With repeated use, the brain adapts. Tolerance means a person needs more of a drug for the same effect. Addiction means use continues despite harm. Withdrawal is the unpleasant set of symptoms that follows when a dependent person stops.",
        sort(
          "Raise the message or block it?",
          "Decide whether each drug raises or lowers the effect of the neurotransmitter it acts on. The drugs here are described by what they do, not by name.",
          ["Raises the effect", "Lowers the effect"],
          [
            [
              "A drug fits a dopamine receptor and turns it on.",
              0,
              "It imitates dopamine, so it is an agonist.",
            ],
            [
              "A drug sits in a receptor and keeps acetylcholine out.",
              1,
              "It blocks the message, so it is an antagonist.",
            ],
            [
              "A drug stops serotonin from being taken back up.",
              0,
              "More serotonin stays in the synapse. This is a reuptake inhibitor.",
            ],
            [
              "A drug prevents endorphins from binding.",
              1,
              "With binding blocked, endorphins cannot relieve pain. This is an antagonist.",
            ],
          ],
        ),
      ],
      "Agonists and reuptake inhibitors raise a neurotransmitter's effect. Antagonists block it.",
    ),
  ],
  terms: {
    "Glial cells": "Cells that support, insulate, and clean up around neurons.",
    "Reflex arc":
      "A quick circuit through the spinal cord: sensory neuron, interneuron, motor neuron.",
    Threshold: "The level of charge a neuron must reach in order to fire.",
    "All-or-none principle": "A neuron fires at full strength or does not fire at all.",
    "Refractory period": "The brief time after firing when a neuron cannot fire again.",
    Reuptake:
      "The return of leftover neurotransmitters to the neuron that released them.",
    Agonist: "A substance that increases a neurotransmitter's effect.",
    Antagonist: "A substance that blocks a neurotransmitter's effect.",
    Tolerance: "Needing more of a drug to get the same effect.",
    Withdrawal:
      "Unpleasant symptoms that follow when a dependent person stops using a drug.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Treatments use the same ideas",
      body: "Unit 5 covers medicines for psychological disorders. Many of them are reuptake inhibitors or antagonists, so the logic of this topic explains how they work.",
      transferQuestion:
        "A medicine blocks the reuptake of serotonin. What happens in the synapse?",
      feedback: "Serotonin stays there longer, so it can keep acting on the next neuron.",
    },
  ],
  sourceIds: ["fiveable-1-3", "fiveable-unit-1", "albert-topics"],
});
