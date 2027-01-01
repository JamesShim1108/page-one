import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const p = stimulus(excerpts.poisonTree);
const c = stimulus(excerpts.donneCompass);

export const bank = build("8.4", [
  question(
    "conceit",
    6,
    "easy",
    "What is a conceit in poetry?",
    [
      [
        "a poem in which the speaker is too proud of himself",
        "This uses another meaning of the word.",
      ],
      ["a long and surprising comparison that is worked out in detail", null],
      [
        "a poem that has been written in the form of a letter to a friend",
        "Form is not the question.",
      ],
      [
        "a comparison that everyone has heard many times before",
        "A conceit is meant to surprise.",
      ],
    ],
    "A",
    "Love is like a rose: we nod. Love is like a pair of compasses: we ask, “How?” and the poet shows us.",
    "What do you say when you hear the comparison for the first time?",
  ),
  question(
    "conceit",
    6,
    "easy",
    "In Donne’s poem, what are the two lovers compared to?",
    [
      ["two ships that sail to different countries", "No ships are mentioned."],
      ["two trees whose roots have grown together", "No trees are mentioned."],
      [
        "two stars that can be seen close together on the same night",
        "No stars are mentioned here.",
      ],
      ["the two legs of a compass for drawing circles", null],
    ],
    "A",
    "“As stiffe twin compasses are two.” One foot remains in the center, and the other goes around it.",
    "The note explains what a compass is.",
    c,
  ),
  question(
    "grow",
    6,
    "easy",
    "What does the speaker’s anger grow into in “A Poison Tree”?",
    [
      ["a tree with a bright apple on it", null],
      ["a snake that bites his enemy", "No snake is mentioned."],
      ["a storm that tears up his garden", "There is no storm."],
      ["a high wall between him and his foe", "No wall is mentioned."],
    ],
    "C",
    "He waters it with fears and tears, warms it with smiles, and “it bore an apple bright.”",
    "What does it bear in the third stanza?",
    p,
  ),
  question(
    "grow",
    6,
    "medium",
    "In the first stanza, telling his wrath to a friend makes it end, and hiding it from a foe makes it grow. How does this prepare for the rest of the poem?",
    [
      [
        "It shows that the friend and the foe are the same person.",
        "They are set against each other.",
      ],
      [
        "It shows that the speaker has no more friends by the end.",
        "The poem does not say so.",
      ],
      ["It gives us the word “grow,” and the poem then takes the word literally.", null],
      [
        "It shows that the speaker was wrong to be angry with his friend in the first place.",
        "The poem does not judge this.",
      ],
    ],
    "D",
    "We often say that anger grows. Blake asks, “Into what?” and plants it.",
    "Which word in the fourth line belongs to gardens?",
    p,
  ),
  question(
    "grow",
    6,
    "medium",
    "The speaker “sunnèd it with smiles / And with soft deceitful wiles.” What does this detail show about his anger?",
    [
      [
        "that he has begun to forgive his foe and wants to be friends",
        "The smiles are “deceitful.”",
      ],
      [
        "that he is a good gardener who loves his plants",
        "The gardening is a comparison.",
      ],
      ["that he does not know that he is angry", "He knows it very well."],
      ["that what feeds it is his pretending that it is not there", null],
    ],
    "A",
    "The smile is the sunlight. The nicer he is, the faster it grows.",
    "What usually makes a plant grow? What does he use instead?",
    p,
  ),
  question(
    "allude",
    6,
    "medium",
    "A garden, a tree, an apple, and a theft: what story does the poem call to mind, and what does this add?",
    [
      [
        "the story of Troy, which adds the idea of a long war",
        "An apple comes into that story, too, but the garden and the tree point elsewhere.",
      ],
      ["the story of Eden, which adds the idea of a temptation and a fall", null],
      [
        "the story of William Tell, which adds the idea of great skill",
        "He shoots an apple, and there is no garden.",
      ],
      [
        "the story of Snow White, which adds the idea of a proud and jealous queen",
        "The poem was written before the Grimms published it.",
      ],
    ],
    "A",
    "But here, who has set the trap? The speaker has made the tree, and he knows that his foe is watching. Whose fall is it?",
    "In which old story does someone take fruit from a forbidden tree?",
    p,
  ),
  question(
    "fit",
    6,
    "medium",
    "In Donne’s comparison, what does the fixed foot do while the other one travels?",
    [
      [
        "It follows close behind, so that the two are never apart.",
        "It remains in the center.",
      ],
      ["It forgets the other foot until it has come back.", "It “hearkens after it.”"],
      ["It stays where it is and leans toward the one that has gone.", null],
      [
        "It pulls away as hard as it can in the opposite direction, so as not to follow.",
        "It leans toward the other.",
      ],
    ],
    "A",
    "“And though it in the center sit, / Yet when the other far doth rome, / It leanes, and hearkens after it.” Staying is not the same as doing nothing.",
    "Picture a compass as one leg moves outward. What happens to the other?",
    c,
  ),
  question(
    "fit",
    6,
    "medium",
    "“Thy firmnes makes my circle just, / And makes me end, where I begunne.” What does the comparison finally say about the one who remains at home?",
    [
      ["that his whole journey depends on her staying true", null],
      [
        "that she will be lonely until he has come back",
        "The poem speaks of her strength.",
      ],
      [
        "that she would travel with him, too, if she were only allowed to",
        "The poem does not say this.",
      ],
      ["that she is weaker than the one who travels", "She is called firm."],
    ],
    "C",
    "Without a fixed foot, the other one would only wander. A “just” circle, a perfect one, needs somebody at the center.",
    "What would happen to the circle if the center moved?",
    c,
  ),
  question(
    "allude",
    6,
    "hard",
    "“In the morning, glad, I see / My foe outstretched beneath the tree.” How does the word “glad” affect the poem?",
    [
      [
        "It shows that the speaker had nothing to do with what happened.",
        "He grew the apple.",
      ],
      [
        "It is the last fruit of the tree, and it tells us that the speaker has been poisoned, too.",
        null,
      ],
      [
        "It shows that the poet approves of what the speaker has done.",
        "The poet and the speaker are not the same.",
      ],
      [
        "It shows that the foe is only asleep and will wake up happy.",
        "“Outstretched” and “poison” suggest otherwise.",
      ],
    ],
    "A",
    "The foe has eaten the apple. The speaker has been eating the anger for much longer, and now a death makes him happy.",
    "Who has been living with the tree the entire time?",
    p,
  ),
  question(
    "fit",
    7,
    "hard",
    "Which sentence analyzes the conceit best?",
    [
      [
        "Donne compares the lovers with a compass, which is a surprising and clever comparison.",
        "This praises it and does not explain it.",
      ],
      [
        "The compass has two legs, and there are two lovers, and so the comparison is a good one.",
        "The number two is the least interesting part.",
      ],
      [
        "Donne uses a conceit, which is an extended metaphor that compares two very different things.",
        "This defines the term.",
      ],
      [
        "By choosing an instrument of measurement, Donne makes love a matter not of heat but of exactness.",
        null,
      ],
    ],
    "A",
    "It asks why he picked this object. Roses and fires are the usual choices. A compass is cool, precise, and made of metal.",
    "Which one indicates something about love that a rose could not?",
    c,
  ),
]);
