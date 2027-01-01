import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const hp = stimulus(excerpts.hopeFeathers);
const sp = stimulus(excerpts.spider);

export const bank = build("5.4", [
  question(
    "trait",
    6,
    "easy",
    "In Dickinson’s poem, what is hope compared to?",
    [
      ["a storm that comes in from the sea", "The storm is what hope has to face."],
      ["a bird that sings inside a person", null],
      [
        "a crumb that is given to a hungry child",
        "The crumb is what hope never asks for.",
      ],
      ["a song that nobody has ever heard", "The speaker has heard it."],
    ],
    "D",
    "It has feathers, it “perches,” and it “sings.” The word “bird” does not come until the seventh line.",
    "What has feathers and perches?",
    hp,
  ),
  question(
    "trait",
    6,
    "easy",
    "A poet writes, “My brother is a locked door.” What is the poet most likely saying about him?",
    [
      ["that he is made of wood and is painted brown", "This takes the words literally."],
      [
        "that he is tall and stands very straight",
        "This picks a trait that “locked” does not point to.",
      ],
      [
        "that he likes to work with tools and to build houses",
        "A door is not a carpenter.",
      ],
      ["that he will not let anyone know what he feels", null],
    ],
    "B",
    "A metaphor picks out particular traits. “Locked” indicates which ones to use.",
    "What does a locked door do?",
  ),
  question(
    "person",
    6,
    "easy",
    "“The old house coughed and settled.” What type of comparison is this?",
    [
      ["personification, because the house is given a human action", null],
      ["a simile, because it uses the word “like”", "The word “like” does not appear."],
      [
        "an allusion, because it refers to a well-known story or legend",
        "No other work is mentioned.",
      ],
      [
        "a literal statement, because houses often do cough",
        "Houses make noises, but coughing is human.",
      ],
    ],
    "B",
    "The house becomes a tired old person. This indicates how the speaker feels about it.",
    "Who coughs?",
  ),
  question(
    "extend",
    6,
    "medium",
    "Which of the following details extends the comparison of hope to a bird?",
    [
      ["“in the soul”", "This tells where hope lives, and it is not a trait of a bird."],
      ["“chillest land”", "This concerns the place."],
      ["“It asked a crumb”", null],
      ["“And never stops at all”", "This could describe many things."],
    ],
    "D",
    "A crumb is what you would give to a bird. The poet has kept thinking about the bird until the last line.",
    "Which detail would make no sense if hope had been compared to a lamp?",
    hp,
  ),
  question(
    "extend",
    6,
    "medium",
    "What do the last two lines add to our idea of hope?",
    [
      [
        "that hope is greedy, and must be fed every day",
        "It never asks for even a crumb.",
      ],
      [
        "that hope will leave us if we do not take care of it",
        "It “never stops at all.”",
      ],
      [
        "that hope is found only in people who live in cold places near the sea",
        "It is heard in many places.",
      ],
      ["that hope gives a great deal and asks for nothing in return", null],
    ],
    "A",
    "“Yet, never, in extremity, / It asked a crumb of me.” The speaker has been in terrible places, and the bird never sent a bill.",
    "Who has been doing the feeding, the speaker or the bird?",
    hp,
  ),
  question(
    "extend",
    6,
    "medium",
    "What does Whitman’s comparison of the soul with a spider suggest about the soul?",
    [
      [
        "that it is small and that most people are afraid of it",
        "Neither one is suggested by the poem.",
      ],
      [
        "that it must make out of itself the threads that will join it to the world",
        null,
      ],
      ["that it lives best in dark and quiet places", "The poem puts it in the open."],
      [
        "that it traps other souls in order to feed on them",
        "The poem leaves this trait of spiders out.",
      ],
    ],
    "A",
    "The spider launches its thread “out of itself.” The soul does the same, “seeking the spheres to connect them.” The poem uses this one trait and ignores the rest.",
    "Which phrase about the spider could also be said of a lonely person?",
    sp,
  ),
  question(
    "trait",
    6,
    "medium",
    "Spiders catch and eat insects. Whitman does not mention this. What does it show about metaphors?",
    [
      [
        "that poets often do not know very much about nature",
        "The poem looks closely at the spider.",
      ],
      [
        "that every metaphor has a mistake in it if you look closely",
        "Leaving something out is not a mistake.",
      ],
      ["that a comparison uses only some of the traits of the thing it borrows", null],
      [
        "that readers should add the missing traits for themselves",
        "This would lead them away from the poem.",
      ],
    ],
    "A",
    "The poem indicates which traits to carry over: patience, solitude, and throwing out threads. The context decides what is transferred.",
    "What would happen to the poem if the spider caught a fly?",
    sp,
  ),
  question(
    "person",
    6,
    "medium",
    "“The sea kept its hand on the back of the little boat.” How is the sea characterized?",
    [
      ["as a parent who is guiding or holding someone", null],
      [
        "as a child that wants to play with a toy",
        "The hand is steadying rather than playing.",
      ],
      [
        "as a thief that is quietly trying to steal the boat",
        "Nothing suggests stealing.",
      ],
      [
        "as an enemy that is about to strike",
        "A hand on the back does not have to be a blow.",
      ],
    ],
    "C",
    "The hand could be a comfort, and it could also be a warning. The image makes the sea strong and close, and leaves us a little unsure.",
    "When has someone put a hand on your back?",
  ),
  question(
    "extend",
    6,
    "hard",
    "The spider stands on a “promontory,” a point of land, and the soul in “measureless oceans of space.” What does the change of scale accomplish?",
    [
      [
        "It shows that the spider is a good deal larger than the speaker had thought when he first saw it.",
        "The spider does not grow.",
      ],
      [
        "It makes the soul’s need feel as natural as the spider’s and far harder to satisfy.",
        null,
      ],
      [
        "It shows that the speaker has lost interest in the spider and changed the subject.",
        "The two are still being compared.",
      ],
      [
        "It proves that the soul is stronger than the spider and will succeed more easily.",
        "The thread has not yet caught.",
      ],
    ],
    "A",
    "The spider has a wall or a branch somewhere near. The soul has only “space.” The threads are of the same kind, and the distances are not.",
    "How far does each one have to throw?",
    sp,
  ),
  question(
    "extend",
    7,
    "hard",
    "Which sentence analyzes the extended metaphor best?",
    [
      [
        "Dickinson uses an extended metaphor in which hope is a bird with feathers that sings.",
        "This only reports the metaphor.",
      ],
      [
        "The bird is a symbol of hope, and hope is a very important thing in our lives.",
        "This is a remark about life rather than about the poem.",
      ],
      [
        "The metaphor of the bird is effective because it is extended through the whole poem.",
        "This says that it is long and calls this a virtue.",
      ],
      [
        "Because the bird is small and sings “without the words,” hope does not have to explain itself to be of use.",
        null,
      ],
    ],
    "A",
    "It takes one trait, the wordless song, and says what this trait means for hope.",
    "Which one makes you go back to the words “without the words”?",
    hp,
  ),
]);
