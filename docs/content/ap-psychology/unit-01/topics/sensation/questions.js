import { bank as build, question } from "../../../kit.js";

const weightTable = {
  stimulusBlocks: [
    {
      type: "table",
      caption:
        "Invented data for practice: smallest added weight that one participant noticed half the time",
      columns: ["Starting weight", "Smallest noticeable addition"],
      rows: [
        ["100 grams", "2 grams"],
        ["200 grams", "4 grams"],
        ["400 grams", "8 grams"],
      ],
    },
  ],
};

export const bank = build("1.6", [
  question(
    "thresholds",
    1,
    "easy",
    "When Tori enters a bakery, the smell of bread is strong. After twenty minutes, she hardly notices it. Which concept explains this?",
    [
      ["Absolute threshold", "This is the weakest smell that she could detect at all."],
      ["Sensory adaptation", null],
      ["Accommodation", "This is the change in the shape of the lens in the eye."],
      ["Synesthesia", "This is when one sense triggers an experience in another."],
    ],
    "A",
    "Sensitivity falls when a stimulus remains the same.",
    "The smell is still detectable. Her response to it faded because it did not change.",
  ),
  question(
    "vision",
    1,
    "easy",
    "At a campsite after dark, Ben can see the shapes of trees but not their colors. Which receptors are doing most of the work?",
    [
      ["Rods", null],
      ["Cones", "Cones detect color but need bright light."],
      ["Hair cells", "These are receptors for hearing, in the cochlea."],
      [
        "Cells in the optic nerve",
        "The optic nerve carries signals but does not detect light.",
      ],
    ],
    "B",
    "Rods work in dim light and detect shades of gray.",
    "Dim light and no color point to rods.",
  ),
  question(
    "body-senses",
    1,
    "medium",
    "With his eyes closed, a student can touch his finger to his nose. Which sense tells him where his arm is?",
    [
      ["The vestibular sense", "This reports balance and the position of the head."],
      ["Olfaction", "This is the sense of smell."],
      ["Gate control", "This is a theory about pain."],
      ["The kinesthetic sense", null],
    ],
    "A",
    "The kinesthetic sense reports the position and movement of body parts.",
    "Balance is vestibular. The location of a limb is kinesthetic.",
  ),
  question(
    "thresholds",
    3,
    "medium",
    "Based on the pattern in the table, how much weight would have to be added to 600 grams for this participant to notice?",
    [
      ["2 grams", "The amount needed grows with the starting weight."],
      ["8 grams", "This was enough for 400 grams, but 600 grams is heavier."],
      ["12 grams", null],
      ["16 grams", "This would be 2 percent of 800 grams."],
    ],
    "B",
    "Each addition is 2 percent of the starting weight, and 2 percent of 600 is 12. This fits Weber's law.",
    "Identify a constant proportion, not a constant amount.",
    weightTable,
  ),
  question(
    "vision",
    1,
    "medium",
    "After staring at a red square for a minute, Ivy looks at a white wall and sees a green square. Which theory best explains this?",
    [
      ["Opponent-process theory", null],
      [
        "Trichromatic theory",
        "This explains how three types of cones detect color but not why the opposite color appears.",
      ],
      ["Place theory", "This is a theory about hearing pitch."],
      ["Gate-control theory of pain", "This is a theory about pain."],
    ],
    "B",
    "Red and green work as a pair. When the red response tires, the green response shows through.",
    "Afterimages are the main clue for the opponent-process theory.",
  ),
  question(
    "hearing",
    1,
    "medium",
    "After years of work beside loud engines, a mechanic has damaged hair cells in his inner ear. What type of hearing loss does he have?",
    [
      ["Conduction deafness", "This comes from a problem in the outer or middle ear."],
      ["Sensorineural deafness", null],
      ["Prosopagnosia", "This is trouble recognizing faces."],
      [
        "Vestibular loss",
        "This affects balance, although it also involves the inner ear.",
      ],
    ],
    "A",
    "Sensorineural deafness follows damage to the hair cells or the auditory nerve.",
    "Determine where the problem is: a blocked path is conduction, and damaged cells or nerves are sensorineural.",
  ),
  question(
    "chemical-senses",
    1,
    "medium",
    "Which of the following statements about smell is correct?",
    [
      [
        "Its signals pass through the thalamus before any other area",
        "The other senses go through the thalamus first. Smell is the exception.",
      ],
      ["It depends on hair cells inside the cochlea", "These are receptors for hearing."],
      [
        "Its six basic qualities include umami and sour",
        "These are basic tastes, not smells.",
      ],
      ["Its signals reach the brain without going to the thalamus first", null],
    ],
    "A",
    "Smell is the one sense whose signals do not go to the thalamus first.",
    "This exception is often tested. Every other sense goes through the thalamus first.",
  ),
  question(
    "body-senses",
    1,
    "hard",
    "A child bumps her knee, and her father rubs it. She says it hurts less. How does gate-control theory explain this?",
    [
      [
        "Rubbing repairs the damaged tissue quickly",
        "The theory concerns signals rather than healing.",
      ],
      [
        "Rubbing makes warm and cold receptors work together",
        "That combination produces a feeling of heat.",
      ],
      ["Touch signals help block pain signals in the spinal cord", null],
      [
        "The child's sense of balance distracts her from the pain",
        "Balance is not part of this theory.",
      ],
    ],
    "A",
    "Touch signals from rubbing help close a gate in the spinal cord, so fewer pain signals reach the brain.",
    "The injury is the same. What changed is how much of the signal gets through.",
  ),
  question(
    "thresholds",
    2,
    "hard",
    "A company tests how weak a tone people can hear. Each tone is played many times, and people say whether they heard it. Which result defines the absolute threshold?",
    [
      [
        "The weakest tone that people hear every time",
        "The definition uses half the time, not every time.",
      ],
      ["The weakest tone that people hear half the time", null],
      [
        "The smallest change in loudness that people notice",
        "This is the just-noticeable difference.",
      ],
      [
        "The tone that people stop noticing after some time",
        "This describes sensory adaptation.",
      ],
    ],
    "A",
    "The absolute threshold is the level detected 50 percent of the time.",
    "Remember the 50 percent rule.",
  ),
  question(
    "hearing",
    4,
    "hard",
    "Some neurons cannot fire faster than about 1,000 times a second, yet people hear tones with much higher frequencies. Which of the following claims do these facts best support?",
    [
      [
        "Frequency theory alone explains all of human hearing",
        "One neuron cannot match the rate of a very high tone, so frequency theory is not enough.",
      ],
      [
        "High tones must be louder than low tones to be heard",
        "The facts are about pitch and firing rate, not about loudness.",
      ],
      [
        "Hearing does not depend on neurons for high tones",
        "All hearing depends on neurons.",
      ],
      ["Another process, such as place or volley coding, is needed for high tones", null],
    ],
    "A",
    "If a single neuron cannot keep up, pitch must be coded in another way: by location in the cochlea, or by groups taking turns.",
    "Frequency theory works for low pitches. The limit on firing is what makes other theories necessary.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "chemical-senses",
    1,
    "medium",
    "Food seems to have little flavor when a person has a blocked nose. What best explains this?",
    [
      [
        "The person has synesthesia.",
        "In synesthesia, one sense sets off another, such as sounds that bring colors to mind.",
      ],
      ["Flavor depends on smell as well as taste.", null],
      [
        "The person is a supertaster.",
        "Supertasters find flavors stronger than most people do.",
      ],
      [
        "A cold destroys the taste receptors on the tongue.",
        "The tongue still detects the basic tastes.",
      ],
    ],
    "D",
    "Smell and taste work together, which is an example of sensory interaction.",
    "Ask which sense a blocked nose affects.",
    { bookOnly: true },
  ),
]);
