import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "How the brain turns sensations into a meaningful world, and why it sometimes gets that world wrong.",
  minutes: 14,
  learningGoals: [
    "2.1.A Explain how internal and external factors influence perception.",
    "2.1.B Explain how visual perceptual processes produce correct or incorrect interpretations of stimuli.",
  ],
  bigIdea:
    "Perception is an interpretation. The brain combines what the senses report with what you expect, and organizes the result by a few reliable rules.",
  context:
    "Topic 1.6 covered sensation: how the senses detect energy and turn it into neural signals. Perception is what the brain does with those signals.",
  sections: [
    section(
      "two-directions",
      "Perception runs in two directions.",
      [
        "Bottom-up processing starts with the incoming sensory details and builds up to a whole. You use it when something is new, such as a letter in an alphabet you do not know.",
        "Top-down processing starts with what you already know and expect, and uses it to interpret the details. You use it when you read a friend’s messy handwriting.",
        table(
          "What filters your perception",
          ["Factor", "How it works"],
          [
            [
              "Schema (internal)",
              "An organized set of ideas about something. Your schema for “kitchen” helps you recognize a blurry toaster.",
            ],
            [
              "Perceptual set (internal)",
              "A readiness to perceive things in a certain way. If you expect a phone call, a noise sounds like a ring.",
            ],
            [
              "Context (external)",
              "What surrounds the stimulus. The same mark can look like a B among letters and like 13 among numbers.",
            ],
            [
              "Experience and culture (external)",
              "What you have learned to notice, and what the people around you expect.",
            ],
          ],
        ),
        sort(
          "Which direction?",
          "Decide which kind of processing does most of the work.",
          ["Bottom-up", "Top-down"],
          [
            [
              "You feel an unfamiliar object in the dark, edge by edge, until you know what it is.",
              0,
              "The details come first and build up to the whole.",
            ],
            [
              "You read “teh” as “the” without noticing the error.",
              1,
              "You see the word that you expect.",
            ],
            [
              "You hear words in a song only after someone tells you the lyrics.",
              1,
              "Knowing the words changes what you hear in the same sounds.",
            ],
            [
              "You study a printed symbol from a language that you have never seen.",
              0,
              "With no knowledge to apply, you rely on lines and curves.",
            ],
          ],
        ),
      ],
      "Bottom-up goes from details to meaning. Top-down goes from expectations to details.",
    ),
    section(
      "attention",
      "Attention decides what gets in.",
      [
        "You cannot process everything at once. Selective attention is focusing on one part of the environment and filtering out the rest.",
        "Some information gets past the filter. In the cocktail party effect, you notice your own name in a conversation that you were not following.",
        "Inattentional blindness is failing to see something in plain view because your attention is elsewhere. Change blindness is one form of it: failing to notice that something has changed.",
        [
          "Put it to use",
          "Drivers who are talking on the phone can look straight at a pedestrian and not see the person. Their eyes work. Their attention is somewhere else.",
        ],
      ],
      "Looking is not the same as noticing. Without attention, you can miss what is in front of you.",
    ),
    section(
      "gestalt",
      "The brain organizes parts into wholes.",
      [
        "Gestalt psychologists studied how people group what they see. A Gestalt is an organized whole.",
        {
          type: "image",
          assetId: "psych-gestalt",
          alt: "Four panels. A: a circle and a triangle drawn with gaps in their lines. B: two dark profiles facing each other with a white space between them that can look like a vase. C: dots spaced so that they form three pairs of columns. D: a grid whose rows alternate between dark circles and gold squares.",
          caption: "Four Gestalt principles, drawn by Page One.",
          look: {
            ask: "Name the principle in each panel: closure, figure and ground, proximity, or similarity.",
            answer:
              "A is closure: you see complete shapes in spite of the gaps. B is figure and ground: you see a vase or two faces, depending on which part you treat as the object. C is proximity: near dots form groups. D is similarity: matching shapes form rows.",
          },
        },
      ],
      "Closure fills gaps, figure and ground separates object from background, proximity groups what is near, and similarity groups what matches.",
    ),
    section(
      "depth",
      "Cues tell you how far away things are.",
      [
        "The image on each retina is flat, so the brain works out depth from cues. Binocular cues need both eyes.",
        "Retinal disparity is the difference between the images in your two eyes. The greater the difference, the closer the object. Convergence is the inward turning of the eyes as they focus on something near.",
        "Monocular cues need only one eye, so they also work in paintings and photographs.",
        {
          type: "image",
          assetId: "psych-depth-cues",
          alt: "A road runs straight to the horizon and narrows to a point. A row of trees beside it gets smaller with distance. On the right, a barn covers part of a tree. Stones near the viewer look large and separate, and far stones look tiny and crowded. The nearer hills are darker than the pale mountains behind them.",
          caption: "Five monocular cues in one scene, drawn by Page One.",
          look: {
            ask: "Match the numbers 1 to 5 with these cues: linear perspective, relative size, interposition, texture gradient, and relative clarity.",
            answer:
              "1 is linear perspective: parallel lines seem to meet in the distance. 2 is relative size: smaller trees look farther away. 3 is interposition: the barn blocks the tree, so the barn is nearer. 4 is texture gradient: far stones look finer and more crowded. 5 is relative clarity: hazier mountains look farther away.",
          },
        },
        ["Exam scope", "The CED limits monocular depth cues to these five."],
      ],
      "Two eyes: retinal disparity and convergence. One eye: perspective, relative size, interposition, texture gradient, and relative clarity.",
    ),
    section(
      "constancy-and-movement",
      "The world looks stable even when the image is not.",
      [
        "Perceptual constancy is seeing an object as unchanged even though its image on the retina changes. A door looks like a rectangle as it swings open (shape constancy). A friend who walks away does not seem to shrink (size constancy). A white shirt looks white in shade (color and brightness constancy).",
        "Apparent movement is seeing motion where nothing moves. Lights on a theater sign that flash one after another seem to travel, and a film is a series of still pictures.",
        "Most of the time these processes serve you well. Optical illusions happen when a rule that usually works is applied in a situation where it does not.",
      ],
      "Constancy keeps objects stable. Apparent movement creates motion from still images.",
    ),
  ],
  terms: {
    "Bottom-up processing": "Building a perception from incoming sensory details.",
    "Top-down processing":
      "Interpreting sensory details by using knowledge and expectations.",
    "Perceptual set": "A readiness to perceive something in a particular way.",
    "Selective attention": "Focusing on one stimulus and filtering out others.",
    "Inattentional blindness":
      "Failing to see something visible because attention is elsewhere.",
    "Change blindness": "Failing to notice a change because of inattention.",
    "Retinal disparity":
      "The difference between the images in the two eyes, used to judge depth.",
    Convergence:
      "The inward turning of the eyes toward a near object, used to judge depth.",
    "Perceptual constancy": "Seeing an object as unchanged even when its image changes.",
    "Apparent movement": "Seeing motion in things that are not moving.",
  },
  connections: [
    {
      type: "Research skill",
      title: "How researchers show change blindness",
      body: "In one well-known field study, an experimenter asked a pedestrian for directions. Two people carrying a door walked between them, and a different experimenter took the first one’s place. About half of the pedestrians did not notice.",
      transferQuestion:
        "What is the operational definition of change blindness in that study?",
      feedback:
        "Whether the pedestrian reported noticing that the person asking for directions had been replaced.",
    },
  ],
  sourceIds: ["fiveable-unit-2", "albert-unit-2"],
});
