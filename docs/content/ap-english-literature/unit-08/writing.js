// Poetry analysis practice in the AP English Literature format (6 points for each essay).
import { excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(8, 1, {
    title: "This cultured hell",
    headline: "Explain how a poet can love what is hurting him.",
    kind: "Poetry analysis",
    prompt:
      "In Claude McKay’s sonnet “America” (1921), the speaker describes his feelings about the country in which he lives. Read the poem carefully. Then, in a well-written essay, analyze how McKay uses poetic elements and techniques to convey the speaker’s complex relationship with America.",
    blocks: [excerpts.mckayAmerica],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the relationship that you can defend. “The speaker has mixed feelings about America” does not earn it, because the prompt has already told you that the relationship is complex.",
          ],
        ],
        answer:
          "McKay’s speaker does not love America in spite of the harm she does him. He loves her because she is strong enough to be worth resisting, and the poem ends in sorrow because he can see that even she will not last.",
        review: ["8.2", "both", "The mother and the tiger"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the speaker’s relationship with America, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the speaker’s relationship with America.",
          ],
          [
            "A line of reasoning",
            "Earn the point if every claim has specific evidence, and your paragraphs build one line of reasoning.",
          ],
          [
            "Consistent commentary",
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the meaning.",
          ],
          [
            "Sophistication",
            "Earn the point if the entire essay shows a deeper understanding, for example by considering why a poem of protest should be written as a sonnet, the traditional form for love.",
          ],
        ],
        answer:
          "The poem opens with a word that tells us to wait. “Although” holds the sentence up for three lines, and while we wait, we are hurt. America “feeds” the speaker “bread of bitterness.” She “sinks into my throat her tiger’s tooth.” She steals his breath. The images do not quite go together. A mother gives bread, and a tiger does not. McKay lets them stand in the same sentence and attaches them to the same throat, so that we cannot separate what keeps this man alive from what is trying to kill him. Only then does the main verb arrive, and it is “love.” He says that he “will confess” it, as people confess to something that they are not proud of.\n\nWhat he loves is “this cultured hell that tests my youth.” It would be easy to hear only “hell.” But a hell with culture in it is a place with libraries, music, and arguments, and “tests” is what we do to steel. In the next lines, he explains the love almost as a matter of physics. “Her vigor flows like tides into my blood, / Giving me strength erect against her hate.” The country’s energy runs into him and comes out as resistance. He is not standing against her with some strength that he brought from elsewhere. It is hers. If she were weaker, he would be, as well. There is a type of gratitude in this that must have been hard to write.\n\nSo when he calls himself a rebel, he does not sound as we expect. He faces her “as a rebel fronts a king in state,” and then he goes through his pockets to show that he has no weapons there: “not a shred / Of terror, malice, not a word of jeer.” The line break after “shred” makes us wait again, for something small and torn, and what we get is a list of the things that hatred has failed to put in him. He is “within her walls.” This matters. He has not escaped, and he is not at the gate asking to be let in. He is inside, on his feet, and polite. It is an unnerving picture, and I think that it is meant to be.\n\nThen the poem does something that no one could have predicted. He looks “darkly” into the future, and he sees America falling. A man with malice in him would enjoy the sight. This one sees her “might and granite wonders” going down “like priceless treasures sinking in the sand.” The word is “priceless.” The sand may remind us of another great power, the statue in “Ozymandias,” and McKay seems to have chosen the same fourteen lines for the same lesson. But Shelley’s traveler is a tourist, and he does not care about the king. McKay’s speaker lives there. He has been bitten by these treasures, and he would still rather that they did not sink. We usually say that love is blind. This is love with its eyes open, looking ahead, and it does not look away from the tooth or from the sand.",
        review: ["8.1", "mark", "A long way to the main point"],
      },
    ],
    alternate:
      "You could organize the essay by the speaker’s position. In the first lines, he is something that is fed on, then he is a vessel that is filled, then he is a man standing up, and at the end he is a witness. He rises through the poem as America begins to go down.",
    errors: [
      "Choosing one side, love or hate. The first four lines will not allow it.",
      "Telling the history of race in America for a page. A sentence of context is enough, and then return to the words.",
      "Listing similes. Ask what “tides” does that “rivers” would not.",
      "Stopping before the last two lines. The poem changes there.",
    ],
  }),
  frq(8, 2, {
    title: "What the tree was fed",
    headline: "Explain how an unspoken anger comes to life.",
    kind: "Poetry analysis",
    prompt:
      "In William Blake’s “A Poison Tree” (1794), the speaker tells what happened when he hid his anger. Read the poem carefully. Then, in a well-written essay, analyze how Blake uses poetic elements and techniques to convey the complex effects of concealed anger.",
    blocks: [excerpts.poisonTree],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of what hidden anger does. “Blake shows that anger is bad” is too simple to guide an essay.",
          ],
        ],
        answer:
          "Blake’s tree kills the enemy, but the poem is about the gardener: it shows how carefully a person can look after his own hatred, and how, by the end, it has given him the only happiness that he has left.",
        review: ["8.4", "grow", "Taking a word at its word"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the effects of hidden anger, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the effects of hidden anger.",
          ],
          [
            "A line of reasoning",
            "Earn the point if every claim has specific evidence, and your paragraphs build one line of reasoning.",
          ],
          [
            "Consistent commentary",
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the meaning.",
          ],
          [
            "Sophistication",
            "Earn the point if the entire essay shows a deeper understanding, for example by asking who has really fallen in this garden.",
          ],
        ],
        answer:
          "The first stanza is so simple that it could be taught to a child. “I was angry with my friend: / I told my wrath, my wrath did end.” The second pair of lines repeats the first almost word for word and changes only what has to be changed: “foe” for “friend,” “told it not” for “told,” and “grow” for “end.” It looks like a lesson with the right answer already filled in. Speak, and it is over. But the last word is a trap. “Grow” is an ordinary thing to say about a feeling, and we nod at it. The rest of the poem will not let us have it for free.\n\nIf anger can grow, someone must be growing it. In the second stanza, the speaker becomes a gardener, and rather a good one. He waters it “night and morning.” He suns it “with smiles.” The rhythm is as regular as a nursery rhyme, and nearly every line begins with “And,” one task after another, as if he were ticking them off. What he uses is strange, though. The water is his own tears, and the sunshine is false. “Soft deceitful wiles” is a lovely phrase to say aloud, which may be the point. He is becoming skillful. We notice that he is spending a great deal of time on this, and that he has not mentioned his foe for some time.\n\nThe apple, when it comes, is “bright.” It is the first beautiful thing in the poem, and it is poison. Anyone who has heard of Eden will look around at this point: a garden, a tree, a fruit, someone who should not touch it. Blake changes the old story in one important way. The foe knows “that it was mine.” He does not steal because he is hungry or has been lied to. He steals because it belongs to the person whom he hates. He has a tree of his own somewhere. For a moment, the two enemies are the most alike of any two people in the world.\n\nThen it is morning, and the verse goes on as calmly as ever. “In the morning, glad, I see / My foe outstretched beneath the tree.” Blake sets “glad” between two commas, so that we have to stop and look at it. There has been no other happiness in the poem. The speaker began with a friend, and with an anger that was over in a line. He ends alone in a garden, before breakfast, pleased about a body. The foe ate the fruit once. The speaker has lived for days and nights on what the tree gave him, on the secret, the watching, and the skill, and it seems to have agreed with him. If this is a story about a fall, it is difficult to say which of the two is lying on the ground.",
        review: ["8.4", "allude", "We have been in this garden before"],
      },
    ],
    alternate:
      "You could write about the sound of the poem. It is as neat and bouncing as a song for children, and the neater it is, the more frightening it becomes. The speaker sounds like someone who has explained this before.",
    errors: [
      "Writing that the moral is to share your feelings. The first stanza says this. The other three do something else.",
      "Explaining the tree, the apple, and the garden one by one, with no claim to hold them together.",
      "Forgetting the friend. He is in the poem for two lines, and we never hear of him again.",
      "Treating the speaker as Blake. The poet knows more about this man than the man does.",
    ],
  }),
];
