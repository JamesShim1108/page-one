import { bank as build, question } from "../../../kit.js";

const splitBrain = {
  stimulusBlocks: [
    {
      type: "table",
      caption:
        "Invented data for practice: correct responses out of 20 by a split-brain patient",
      columns: [
        "Word shown in",
        "Said the word aloud",
        "Picked up the object with the left hand",
      ],
      rows: [
        ["Right visual field", "19", "3"],
        ["Left visual field", "1", "18"],
      ],
    },
  ],
};

export const bank = build("1.4", [
  question(
    "limbic-system",
    1,
    "easy",
    "After brain surgery, a patient remembers his wedding but cannot remember meeting his nurse an hour ago. Which structure was most likely damaged?",
    [
      ["The amygdala", "Damage here mostly affects emotion, especially fear."],
      ["The hippocampus", null],
      ["The medulla", "Damage here would threaten breathing and heartbeat."],
      ["The cerebellum", "Damage here would affect balance and coordination."],
    ],
    "A",
    "The hippocampus helps form new memories of facts and events. Older memories can remain.",
    "Both are limbic structures. New memories point to the hippocampus, and fear points to the amygdala.",
  ),
  question(
    "cortex",
    1,
    "easy",
    "A person hits the back of her head and temporarily cannot see, although her eyes are unharmed. Which lobe was most likely affected?",
    [
      ["Frontal", "This lobe handles planning and movement."],
      ["Temporal", "This lobe handles hearing and much of language."],
      ["Parietal", "This lobe handles touch."],
      ["Occipital", null],
    ],
    "B",
    "The occipital lobe, at the back of the head, processes vision.",
    "Seeing requires working eyes and a working occipital lobe.",
  ),
  question(
    "hemispheres",
    1,
    "medium",
    "After a stroke, Mr. Ito understands everything he hears but speaks in short, effortful phrases. Damage to which area best explains this?",
    [
      ["Broca's area", null],
      [
        "Wernicke's area",
        "Damage here affects understanding, while speech remains smooth.",
      ],
      [
        "The auditory area of the temporal lobe",
        "His hearing and understanding are intact.",
      ],
      [
        "The corpus callosum",
        "This connects the hemispheres and is not the main area for producing speech.",
      ],
    ],
    "B",
    "Broca's area helps produce speech. Damage makes speaking difficult but leaves understanding mostly intact.",
    "Trouble speaking suggests Broca. Trouble understanding suggests Wernicke.",
  ),
  question(
    "hemispheres",
    1,
    "medium",
    "A stroke damages the motor cortex in the right hemisphere. What is the most likely result?",
    [
      [
        "Weakness on the right side of the body",
        "Each hemisphere controls the opposite side of the body.",
      ],
      [
        "Loss of touch on both sides of the body",
        "Touch is processed in the somatosensory cortex.",
      ],
      ["Weakness on the left side of the body", null],
      [
        "Loss of the ability to understand speech",
        "Understanding speech usually depends on the left temporal lobe.",
      ],
    ],
    "A",
    "Control is contralateral, so the right motor cortex moves the left side of the body.",
    "Remember to cross over: right brain, left body.",
  ),
  question(
    "lower-brain",
    1,
    "medium",
    "A dancer who once performed smoothly now sways when she stands and misjudges her steps. Her strength is normal. Which structure is most likely involved?",
    [
      [
        "The motor cortex",
        "Damage here usually causes weakness, and her strength is normal.",
      ],
      ["The hypothalamus", "This regulates drives such as hunger and thirst."],
      ["The reticular activating system", "This controls alertness."],
      ["The cerebellum", null],
    ],
    "A",
    "The cerebellum coordinates movement and balance.",
    "The motor cortex starts movement. The cerebellum makes it smooth and balanced.",
  ),
  question(
    "hemispheres",
    3,
    "hard",
    "Which of the following statements best explains the pattern in the table?",
    [
      [
        "The right hemisphere usually controls speech",
        "If so, words in the left visual field would have been said aloud.",
      ],
      ["Each hemisphere saw a word but could not share it with the other", null],
      [
        "The patient could not see words in the left visual field",
        "The left hand picked the right object 18 times, so the words were seen.",
      ],
      [
        "The left hand is controlled by the left hemisphere",
        "The left hand is controlled by the right hemisphere.",
      ],
    ],
    "C",
    "Words on the right reached the speaking left hemisphere. Words on the left reached the right hemisphere, which controls the left hand but usually cannot speak.",
    "Failing to say a word is not the same as failing to see it.",
    splitBrain,
  ),
  question(
    "research-tools",
    2,
    "medium",
    "A researcher wants to know which brain areas are most active while people solve puzzles. Which method fits best?",
    [
      ["fMRI", null],
      ["EEG", "EEG shows when activity happens but is poor at locating it."],
      [
        "A lesion in each participant",
        "Destroying healthy tissue in volunteers would be unethical.",
      ],
      [
        "A case study of one injured person",
        "This would not show activity during the task in a group.",
      ],
    ],
    "B",
    "fMRI tracks oxygen use, so it can show which areas work harder during a task.",
    "Use EEG for timing and fMRI for location.",
  ),
  question(
    "research-tools",
    2,
    "hard",
    "A student uses the case of Phineas Gage to argue that all frontal lobe injuries change personality. What is the main weakness of the argument?",
    [
      [
        "Gage's injury was in a different lobe",
        "The rod passed through the front of his brain.",
      ],
      [
        "Case studies cannot describe behavior",
        "Case studies often describe behavior in detail.",
      ],
      ["One person's case may not apply to others", null],
      [
        "Personality is unrelated to how the brain works",
        "Personality does depend on the brain.",
      ],
    ],
    "B",
    "A case study gives rich detail about one person, but it cannot support a claim about every injury.",
    "The weakness is generalizing from one case, not a lack of detail.",
  ),
  question(
    "hemispheres",
    1,
    "medium",
    "A six-year-old has part of one hemisphere removed. Over the next few years, she regains many of the skills she lost. Which concept best explains her recovery?",
    [
      [
        "Contralateral organization",
        "This explains which side controls which half of the body.",
      ],
      ["The all-or-none principle", "This describes how a single neuron fires."],
      [
        "Split-brain organization",
        "This follows cutting the corpus callosum and does not explain regained skills.",
      ],
      ["Plasticity", null],
    ],
    "C",
    "Plasticity is the brain's ability to reorganize, and it is especially strong in children.",
    "Recovery after damage is a clue for plasticity.",
  ),
  question(
    "limbic-system",
    4,
    "hard",
    "A researcher claims that the amygdala is important for fear. Which finding would best support this claim?",
    [
      [
        "People with larger brains report more fears",
        "Overall brain size does not single out the amygdala.",
      ],
      [
        "Monkeys with damage to the amygdala approach objects that they once avoided",
        null,
      ],
      [
        "People with a damaged hippocampus forget frightening movies",
        "This concerns memory and a different structure.",
      ],
      [
        "The amygdala is located near the hippocampus in most mammals",
        "Location alone does not address function.",
      ],
    ],
    "C",
    "When damage to one structure is followed by a loss of fear, that supports a link between the structure and fear.",
    "Evidence must connect this structure to this function.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "lower-brain",
    1,
    "easy",
    "An injury to the lowest part of the brain stem stops a person’s breathing. Which structure was damaged?",
    [
      ["The medulla", null],
      ["The cerebellum", "The cerebellum coordinates movement and balance."],
      ["The reticular activating system", "This system controls alertness."],
      [
        "The prefrontal cortex",
        "This area handles planning and decisions, and it is not in the brain stem.",
      ],
    ],
    "B",
    "The medulla is the lowest part of the brain stem, and it controls heartbeat and breathing.",
    "Match the function that was lost to a structure: breathing, balance, or alertness.",
    { bookOnly: true },
  ),
  question(
    "cortex",
    1,
    "medium",
    "During brain surgery, mild stimulation of one spot makes an awake patient report a touch on the hand, although nothing touched it. Which area was stimulated?",
    [
      [
        "The auditory area in the temporal lobe, near the ear",
        "This area would produce sounds.",
      ],
      [
        "The visual area in the occipital lobe",
        "This area would produce flashes of light.",
      ],
      [
        "The motor cortex in the frontal lobe",
        "Stimulating this area would move the hand.",
      ],
      ["The somatosensory cortex in the parietal lobe", null],
    ],
    "C",
    "The somatosensory cortex, at the front of the parietal lobe, receives touch from each part of the body.",
    "The motor cortex sends movement out. Its neighbor takes touch in.",
    { bookOnly: true },
  ),
]);
