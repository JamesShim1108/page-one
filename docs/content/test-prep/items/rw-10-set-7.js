// Seventh Reading and Writing set: cross-text connections, command of evidence, inferences,
// central ideas, and text structure. Passages are public domain (see ../passages.js).
// Questions are original.
import { COMPLETES, MAIN_IDEA, STRUCTURE, meaning, passageItems } from "../rw-kit.js";

const item = passageItems("tp-rw-s7");

export const items = [
  item(
    "001",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-emma-marry", "tp-p-cather-lena"] },
    "Based on the texts, on which point would Emma (Text 1) and Lena (Text 2) most likely agree?",
    "D",
    [
      [
        "Friendship with men is harder to keep than marriage.",
        "Lena says that men are “all right for friends,” and Emma does not mention friendship.",
      ],
      ["Marriage can cost a woman control that she already has.", null],
      [
        "A woman should marry only if she needs money.",
        "Emma says that she does not need a fortune, but neither woman gives this as a rule.",
      ],
      [
        "Falling in love would not change a sensible woman’s mind.",
        "Emma says that if she fell in love, “it would be a different thing.”",
      ],
    ],
    "Emma believes that few wives are “half as much mistress” of their homes as she is of Hartfield. Lena says that husbands tell women what to do, and she prefers to be “accountable to nobody.”",
  ),
  item(
    "002",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-melville-water", "tp-p-chopin-sea"] },
    "Based on the texts, which idea about water do both authors express?",
    "C",
    [
      ["It draws people toward deep thought.", null],
      [
        "It is most powerful when it is hard to find.",
        "Text 1 mentions a desert, but Text 2 describes a sea that is always present.",
      ],
      [
        "It speaks to those who are alone and frightens them.",
        "Text 2 mentions solitude, but it calls the sea’s voice “seductive” and its embrace “soft.”",
      ],
      [
        "It is best enjoyed far from cities and towns.",
        "Text 1 uses the country as an example, and neither text compares places to enjoy water.",
      ],
    ],
    "Text 1 says that “meditation and water are wedded for ever.” Text 2 says that the sea invites the soul to lose itself in “inward contemplation.”",
  ),
  item(
    "003",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-maeterlinck-spirit", "tp-p-fabre-paper"] },
    "Based on the texts, how would Fabre (Text 2) most likely respond to Maeterlinck’s (Text 1) description of how bees meet unforeseen events?",
    "A",
    [
      [
        "He would agree and add that bees have the tools to escape from any trap.",
        "The bees in Text 2 have the tools, but they die because they do not use them.",
      ],
      [
        "He would object that honeybees rarely face events that they have not met before.",
        "Text 2 does not discuss how often bees face new events.",
      ],
      [
        "He would argue that birds adapt to new events better than bees do.",
        "Birds appear only in Text 1, and Fabre does not mention them.",
      ],
      [
        "He would answer that some bees fail at a small change that they could easily overcome.",
        null,
      ],
    ],
    "Text 1 says that the spirit of the hive follows any event “step by step” and turns it to advantage. In Text 2, a paper cone is an unforeseen event, and strong bees die behind it without trying to get out.",
  ),
  item(
    "004",
    "command-of-evidence",
    "hard",
    { variant: "textual", passageId: "tp-p-maeterlinck-kirby" },
    "Which finding, if true, would most directly weaken the position of Kirby and Spence?",
    "B",
    [
      [
        "Bees in cold regions store more honey than bees in warm regions do.",
        "This is a difference in amount and does not show a new material in use.",
      ],
      [
        "Bees gather propolis from whichever kinds of trees grow near the hive.",
        "The source changes, but the bees still use propolis rather than a substitute.",
      ],
      [
        "Bees offered a man-made cement used it to seal cracks and stopped collecting propolis.",
        null,
      ],
      [
        "Bees whose combs were damaged repaired them with new wax within a few days.",
        "Wax is the bees’ usual material, so nothing has been substituted.",
      ],
    ],
    "Kirby and Spence ask for one case in which bees replace their usual material with something else because of events. Bees that use a man-made cement in place of propolis are such a case.",
  ),
  item(
    "005",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-ball-halley" },
    "Which finding, if true, would most directly weaken the author’s claim about the friendship?",
    "D",
    [
      [
        "A 1726 letter in which Halley says that he has ended all contact with Newton",
        null,
      ],
      [
        "A 1727 paper in which another astronomer also defends Newton’s work",
        "Support from someone else does not address Halley’s friendship.",
      ],
      [
        "A record showing that Newton and Halley first met in the 1680s",
        "The claim concerns how the friendship ended rather than when it began.",
      ],
      [
        "A 1725 letter in which Halley questions one of Newton’s calculations",
        "Friends can disagree about a calculation, so this does not show a break.",
      ],
    ],
    "The author claims that the friendship continued “without interruption” until Newton died, and the text gives 1727 as the year of Halley’s defense. A letter showing a break shortly before then would count directly against the claim.",
  ),
  item(
    "006",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-fabre-mason-stone" },
    "Which finding, if true, would most directly support the author’s claim about new nests?",
    "C",
    [
      [
        "Mason-bees choose large stones more often than they choose small ones.",
        "This concerns the choice of a stone rather than where a bee lays all her eggs.",
      ],
      ["Bees marked with paint built on one stone and laid every egg there.", null],
      [
        "Old nests often contain eggs that were laid by more than one bee.",
        "The claim concerns new nests, and the author treats old nests as a different case.",
      ],
      [
        "A mason-bee needs several trips to gather the mortar for one nest.",
        "This shows that mortar is costly, but it does not show where the eggs are laid.",
      ],
    ],
    "The author claims that a new nest “contains the entire laying.” Marked bees can be told apart, so finding that each one laid every egg on a single stone would support this directly.",
  ),
  item(
    "007",
    "inferences",
    "hard",
    "ball-petavius",
    COMPLETES,
    "B",
    [
      [
        "the volcanoes of the moon are no longer active.",
        "Whether they are active now does not explain how material once traveled so far.",
      ],
      [
        "the largest craters on the earth are also surrounded by very high walls.",
        "This would not explain how material could travel thirty-nine miles on the moon.",
      ],
      [
        "the mountain at the center of Petavius is unusually small.",
        "A small mountain would make the long distance harder to explain, not easier.",
      ],
      ["the force of gravitation is much less on the moon than on the earth.", null],
    ],
    "The difficulty is that material had to travel thirty-nine miles from the center. Weaker gravity makes this easier to accept, because material thrown upward would travel much farther.",
  ),
  item(
    "008",
    "inferences",
    "medium",
    "fabre-cement",
    COMPLETES,
    "C",
    [
      ["capable of remaining in excellent condition for years.", null],
      [
        "too hard for the young bees to leave when they are grown.",
        "The text describes how strong the nest is and does not address how the young bees leave.",
      ],
      [
        "likely to fall apart when the liquid dries.",
        "The liquid turns the earth into “a hard cement,” so it makes the nest stronger.",
      ],
      [
        "larger than the nests that other bees build.",
        "The text does not compare the size of this nest with that of others.",
      ],
    ],
    "The bee hardens both the chamber and the passage with a liquid that acts like cement. A solid structure of this kind should last a long time.",
  ),
  item(
    "009",
    "central-ideas",
    "hard",
    "chopin-highcamp",
    "Based on the text, how does Mrs. Highcamp act when Victor speaks with Mrs. Merriman?",
    "A",
    [
      [
        "She hides her jealousy by listening to the music.",
        "The text says that she waits with “easy indifference” and does not say that she is jealous.",
      ],
      [
        "She joins the conversation to win back his attention.",
        "She waits for an opportunity and does not interrupt.",
      ],
      ["She stays calm but continues to be interested in him.", null],
      [
        "She turns to other guests, since she has grown bored with him.",
        "Her attention was “never for a moment withdrawn from him.”",
      ],
    ],
    "She waits “with easy indifference,” so she seems untroubled. However, what she waits for is “an opportunity to reclaim his attention,” so her interest has not ended.",
  ),
  item(
    "010",
    "words-in-context",
    "easy",
    "chopin-bathhouse",
    meaning("dissenting"),
    "C",
    [
      ["trembling", "The text does not describe her hand as shaking."],
      ["refusing", null],
      [
        "welcoming",
        "Her friends call her back, but she walks on and does not invite them to join her.",
      ],
      ["graceful", "The word tells what the wave means rather than how it looks."],
    ],
    "Her friends call to her, and she waves, goes on, and pays “no further heed.” The wave therefore says no.",
  ),
  item(
    "011",
    "text-structure",
    "medium",
    "darwin-steamer",
    STRUCTURE,
    "D",
    [
      ["It gives a bird’s old and new names and then describes how it moves.", null],
      [
        "It describes two kinds of birds and then explains which one is faster.",
        "The text describes one bird, and the duck is mentioned only for comparison.",
      ],
      [
        "It states a popular belief about a bird and then proves that it is false.",
        "The earlier name is less fitting, but no belief is shown to be false.",
      ],
      [
        "It explains why a bird cannot fly and then predicts how it will change.",
        "The text says that the wings are too small, but it makes no prediction.",
      ],
    ],
    "The text begins with the names “race-horses” and “steamers.” It then explains the motion behind the names, in which the bird swims and flaps its small wings.",
  ),
  item(
    "012",
    "central-ideas",
    "easy",
    "ball-newton-birth",
    MAIN_IDEA,
    "A",
    [
      [
        "Newton’s mother raised him alone, because his father died early.",
        "The text says this, but only as background to the account of Newton’s health.",
      ],
      ["Newton was a weak infant, but with good care he became strong.", null],
      [
        "Newton’s poor health as a child led him to study science.",
        "The text does not mention his studies.",
      ],
      [
        "Newton lived longer than anyone else in his family.",
        "He outlived the “ordinary span,” but the text does not compare him with his family.",
      ],
    ],
    "The infant Newton was so weak that “his life was despaired of.” His mother cared for him successfully, and he grew strong enough to live longer than most people.",
  ),
];
