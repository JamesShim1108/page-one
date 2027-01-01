import { bank as build, question, stimulus, table } from "../../../kit.js";

const phone = stimulus(
  table(
    "Invented data for practice: 90 volunteers in a driving simulator, randomly assigned to one of three groups",
    ["Group", "Average number of 10 roadside signs noticed"],
    [
      ["Drove in silence", "8.1"],
      ["Listened to music", "7.8"],
      ["Talked on a phone", "4.2"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "two-directions",
    1,
    "easy",
    "Lena reads a note in her brother’s messy handwriting. She cannot make out every letter, but she uses the rest of the sentence to work out each word. Which process is she relying on most?",
    [
      [
        "Bottom-up processing",
        "She would build each word from its letters, but the letters are not clear enough.",
      ],
      ["Top-down processing", null],
      ["Retinal disparity", "This is a depth cue and is unrelated to reading."],
      ["Change blindness", "Nothing in the note has changed without her noticing."],
    ],
    "A",
    "Lena uses her knowledge of language and the meaning of the sentence to interpret unclear marks.",
    "Determine what is doing the work. Here it is expectation rather than sensory detail.",
  ),
  question(
    "depth",
    1,
    "easy",
    "Which depth cue requires both eyes?",
    [
      [
        "Linear perspective",
        "Parallel lines seem to meet even when you look with one eye.",
      ],
      ["Interposition", "One eye can see that one object blocks another."],
      [
        "Texture gradient",
        "Fine, crowded texture looks distant even with one eye closed.",
      ],
      ["Retinal disparity", null],
    ],
    "B",
    "Retinal disparity compares the slightly different images in the two eyes.",
    "Cues that work in a flat picture need only one eye.",
  ),
  question(
    "attention",
    1,
    "medium",
    "At a crowded party, Marcus is deep in conversation and ignoring everything else. Then he hears someone across the room say his name. Which concept explains this?",
    [
      ["The cocktail party effect", null],
      [
        "Inattentional blindness",
        "He noticed the name. Inattentional blindness is failing to notice.",
      ],
      [
        "Perceptual constancy",
        "This keeps objects looking the same as their images change.",
      ],
      ["Apparent movement", "This is seeing motion in still images."],
    ],
    "B",
    "A person’s own name can break through selective attention. This is the cocktail party effect.",
    "Both concepts involve attention, but one is about what gets through and the other is about what is missed.",
  ),
  question(
    "gestalt",
    1,
    "medium",
    "A logo is made of short, separate dashes arranged in a ring. People describe it as “a circle.” Which Gestalt principle explains their description?",
    [
      [
        "Proximity",
        "The dashes are near one another, but the key point is that people fill in the gaps.",
      ],
      [
        "Similarity",
        "The dashes match, but matching alone would not produce a complete circle.",
      ],
      ["Closure", null],
      [
        "Figure and ground",
        "The question is not about which part is the object and which is the background.",
      ],
    ],
    "A",
    "Closure is the tendency to fill in gaps and see a complete figure.",
    "Proximity forms groups of separate things. Closure completes a single shape.",
  ),
  question(
    "depth",
    1,
    "medium",
    "In a painting, a fence partly covers a cow, so the fence appears closer. Which monocular cue did the artist use?",
    [
      [
        "Relative size",
        "This cue depends on one object looking smaller than another of the same kind.",
      ],
      ["Interposition", null],
      ["Relative clarity", "This cue depends on distant objects looking hazy."],
      ["Convergence", "This is a binocular cue and does not work in a painting."],
    ],
    "A",
    "When one object blocks part of another, the one that blocks looks nearer.",
    "Identify overlap. Size is not mentioned.",
  ),
  question(
    "constancy-and-movement",
    1,
    "medium",
    "As a bus drives away, its image on an observer’s retina shrinks, yet the observer does not perceive the bus as becoming smaller. Which concept explains this?",
    [
      [
        "Relative size",
        "This cue uses size to judge distance. The question is why the bus’s size seems not to change.",
      ],
      ["Change blindness", "The bus is fully visible, and it has not been altered."],
      ["Apparent movement", "The bus is actually moving."],
      ["Perceptual constancy", null],
    ],
    "A",
    "Size constancy, a type of perceptual constancy, keeps the bus’s perceived size the same as its image shrinks.",
    "A cue indicates how far away something is. Constancy indicates that the thing itself has not changed.",
  ),
  question(
    "attention",
    3,
    "medium",
    "Based on the table, which of the following conclusions is best supported?",
    [
      ["Talking on a phone caused drivers in the simulator to notice fewer signs.", null],
      [
        "Listening to music greatly reduced the number of signs that drivers noticed.",
        "The music group averaged only 0.3 fewer signs than the silent group.",
      ],
      [
        "Drivers who talked on a phone noticed no signs at all.",
        "Their average was 4.2 signs.",
      ],
      [
        "Talking on a phone reduces how well people’s eyes work.",
        "The study measured what people noticed and did not test their eyesight.",
      ],
    ],
    "D",
    "Volunteers were randomly assigned, and the phone group noticed about half as many signs as the silent group.",
    "The eyes took in the same scene. The difference was in attention.",
    phone,
  ),
  question(
    "attention",
    2,
    "hard",
    "In the study shown in the table, what is the operational definition of attention to the road?",
    [
      [
        "Whether a volunteer talked on a phone",
        "This is part of the independent variable, which the researchers controlled.",
      ],
      [
        "How safely the volunteers said that they usually drive",
        "The table does not mention a self-report.",
      ],
      ["The number of 10 roadside signs that a volunteer noticed", null],
      [
        "The random assignment of volunteers to three groups",
        "This is how the groups were formed rather than how anything was measured.",
      ],
    ],
    "A",
    "An operational definition says exactly how a variable is measured. Here attention is measured by the number of signs noticed.",
    "The groups are what the researchers changed. The count of signs is what they measured.",
    phone,
  ),
  question(
    "two-directions",
    4,
    "hard",
    "A student claims that expectations can change what people perceive. Which finding would best support the claim?",
    [
      [
        "People with better eyesight can read smaller letters on a chart.",
        "This concerns sensation and the quality of the image.",
      ],
      [
        "People told that a drawing shows a rat see a rat, and people told that it shows a man see a man’s face.",
        null,
      ],
      [
        "People need both eyes to judge the distance of an object that is near them.",
        "This concerns binocular depth cues.",
      ],
      [
        "People stop noticing the feeling of a watch on their wrist after a few minutes.",
        "This is sensory adaptation and does not depend on expectation.",
      ],
    ],
    "D",
    "The drawing is the same for both groups, so the difference in what they see must come from what they were told to expect. This is a perceptual set.",
    "Identify evidence in which the stimulus remains the same and only the expectation changes.",
  ),
  question(
    "gestalt",
    1,
    "hard",
    "On a web page, the designer puts each label directly beside its own box and leaves wide spaces between the pairs. Which Gestalt principle is the designer using to show which label goes with which box?",
    [
      [
        "Similarity",
        "The labels and boxes do not look alike. Their spacing is what links them.",
      ],
      ["Closure", "No shape has gaps to fill."],
      ["Figure and ground", "Nothing depends on telling the object from the background."],
      ["Proximity", null],
    ],
    "A",
    "Items that are near each other are seen as belonging together.",
    "Similarity would link all of the labels to one another. Nearness links each label to its box.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "constancy-and-movement",
    1,
    "easy",
    "A row of small lights flashes on and off in order, and a viewer sees one light travel along the row. What is this an example of?",
    [
      ["Apparent movement", null],
      [
        "Sensory adaptation",
        "This is a weaker response to a stimulus that does not change.",
      ],
      [
        "Size constancy",
        "Constancy keeps an object’s size stable as its distance changes.",
      ],
      ["Shape constancy", "This keeps an object’s shape stable as the angle changes."],
    ],
    "C",
    "Nothing moves, but lights that flash one after another seem to travel.",
    "Ask whether the object stayed stable or whether motion was added.",
    { bookOnly: true },
  ),
]);
