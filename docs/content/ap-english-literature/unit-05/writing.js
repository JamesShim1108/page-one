// Poetry analysis practice in the AP English Literature format (6 points for each essay).
import { excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Quaint and curious",
    headline: "Explain what a soldier cannot quite say.",
    kind: "Poetry analysis",
    prompt:
      "In Thomas Hardy’s “The Man He Killed” (1902), a former soldier tells someone in a bar about a man whom he shot. Read the poem carefully. Then, in a well-written essay, analyze how Hardy uses poetic elements and techniques to convey the speaker’s complex attitude toward what he has done.",
    blocks: [excerpts.manKilled],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the speaker’s attitude that you can defend. “The speaker feels guilty” is too simple to guide an essay, and a list of techniques does not earn the point.",
          ],
        ],
        answer:
          "Hardy’s speaker keeps telling himself that he had a reason, and the poem lets us hear that he does not believe it: his language is easy and friendly everywhere except in the one place where it has to explain a death.",
        review: ["5.2", "word", "Listen to a man who is thinking"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the speaker and the man he killed, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the speaker and the man he killed.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by asking whether the speaker’s small words protect him, or show that he has nobody to tell.",
          ],
        ],
        answer:
          "The poem opens on the wrong story. “Had he and I but met / By some old ancient inn,” the speaker says, they would have sat down together over a drink. It is warm, and it even has a joke in it, since “right many a nipperkin” is a cheerful way to say that nobody would have gone home sober. But the first word is “Had.” He is describing the evening that did not take place. Before we have been told about any killing, we have been introduced to a friendship, and the poem will never quite let us forget it.\n\nThe second stanza turns on “But.” The two men are “ranged as infantry, / And staring face to face.” Hardy keeps the grammar as balanced as a handshake: “I shot at him as he at me.” Neither one started it, and neither one is worse. Then the balance fails, in the plainest line of the poem, “And killed him in his place.” The verbs have been shared until now, and this one is his alone. He does not raise his voice to say it. The meter goes on just as it did at the inn, and this is what makes it difficult to hear.\n\nOnly in the third stanza does he try to say why. “I shot him dead because— / Because he was my foe.” The dash is the most honest thing in the poem. He has reached for the reason and found that it is not there, and he has to go to the next line to fetch it. When it comes, he wraps it in agreement: “Just so,” “of course,” “That’s clear enough.” He is talking like a man who nods at himself in a mirror. And then the stanza ends on “although.” Hardy could have finished the sentence there and did not. He leaves the word hanging over the gap, and for the length of a breath the speaker is looking down.\n\nWhat he sees there is himself. The other man had joined up “off-hand like—just as I,” because he was out of work. The dashes let the two lives run together, so that it is difficult to tell whose tools were sold. This is as close as the poem comes to saying it: he has shot someone who could have told the same story in another bar. And at this point, he turns away. “Yes; quaint and curious war is!” The words are absurdly small. They belong to a shop window. But they are not careless. I think that they are the only words he has that will let him go on sitting there. In the last lines, he is back where he began, with drinks and small loans. He would “help” the man “to half-a-crown.” It is a generous thought, and it comes with nobody to give it to. The poem has walked in a circle from the inn to the inn, and the dead man has been sitting beside him the entire way.",
        review: ["5.2", "under", "Saying too little"],
      },
    ],
    alternate:
      "You could organize the essay by the punctuation. The dashes, the semicolon after “Yes,” and the “although” at the end of a stanza each mark a place where the speaker’s easy talk breaks, and together they tell a second story.",
    errors: [
      "Writing that the speaker does not care. Look at how hard he works to sound as if he did not.",
      "Turning the essay into an argument against war. Explain the man, and the poem will do the rest.",
      "Quoting “quaint and curious” without stating what we would have expected.",
      "Missing the first word. “Had” tells you that the meeting never happened.",
    ],
  }),
  frq(5, 2, {
    title: "The soft-dying day",
    headline: "Explain how Keats makes an ending beautiful.",
    kind: "Poetry analysis",
    prompt:
      "In “To Autumn” (1820), John Keats speaks to the season as though it were a person. Read the poem carefully. Then, in a well-written essay, analyze how Keats uses poetic elements and techniques to convey the speaker’s complex attitude toward the passing of time.",
    blocks: [excerpts.toAutumn],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the speaker’s attitude toward time. “Keats loves autumn” does not earn it, because it says nothing about time.",
          ],
        ],
        answer:
          "Keats does not argue with the end of the year. He slows it down, stanza by stanza, until the reader is listening so closely to small sounds that the thing they announce has almost arrived without being feared.",
        review: ["5.3", "gather", "Look for the family"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the way the poem treats time, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the way the poem treats time.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by considering what the bees do not know, and whether the speaker envies them.",
          ],
        ],
        answer:
          "For most of its first stanza, the poem behaves as though time could be filled up. The verbs crowd in: autumn will “load,” “bend,” “fill,” “swell,” and “plump.” Even the sentence seems overweight. It runs for eleven lines and never reaches a main verb, as if there were too much fruit for it to stand up. Everything is “budding more, / And still more.” In the middle of all this are the bees, who “think warm days will never cease.” It is a sweet joke, and also the first cold breath in the poem. The word “think” separates us from them. They have the honey, and we have the calendar.\n\nIn the second stanza, the season becomes a person, and the surprise is that this person is hardly working. We find her “sitting careless on a granary floor,” or “on a half-reap’d furrow sound asleep.” The hook “spares the next swath and all its twined flowers.” It is one of the kindest words in the poem. To spare a thing is to let it live a little longer, and everyone knows that the hook will wake up. Keats is doing just what his autumn does. He is holding still in the middle of the harvest. The stanza ends at a cider press, where she watches “the last oozings hours by hours.” The vowels are so long that the line itself drips. We are told that these are the last drops, and we are made to wait for them, and somehow the waiting is happy.\n\nThe third stanza begins with the only anxious question in the poem. “Where are the songs of Spring? Ay, where are they?” He asks it twice, and he does not answer. “Think not of them.” It is gentle, but it is an order, and he may be giving it to himself. What follows is a lesson in listening. The music of autumn is thin. Gnats “mourn” in a “wailful choir,” and lambs that were born in the spring are “full-grown.” The poem does not say what happens to full-grown lambs. The light, too, is ending, and here Keats finds the word that holds the entire poem together: clouds “bloom the soft-dying day.” Dying and blooming have been made into one action. He has not hidden the death. He has noticed that it has a color.\n\nThe swallows come last, and they “gather.” It is a harvest word, and it might have belonged to the first stanza. Now it means that they are about to go. They “twitter in the skies,” and the poem stops. It does not say that they left. For a man who wanted the warm days to go on forever, this would be a sad place to finish. For this speaker, it seems to be enough. He has taught himself to hear the evening while it is still full of birds.",
        review: ["5.3", "literal", "It can be a real thing and still mean something"],
      },
    ],
    alternate:
      "You could follow the senses. The poem moves from weight, to stillness, to sound, and each stanza has less to hold and more to notice. By the end, there is nothing left to pick, and the speaker is richer than when he started.",
    errors: [
      "Listing images one after another. Explain which way they are moving.",
      "Stating that the poem is about Keats’s own death. It may be, but you have to show it in the words.",
      "Calling autumn “she” or “he” without noting that Keats speaks to the season directly.",
      "Passing over the question about spring. It is the one moment when the speaker looks back.",
    ],
  }),
];
