// Poetry analysis practice in the AP English Literature format (6 points).
import { excerpts, frq } from "../kit.js";

const rows = (consistent, sophistication) => [
  [
    "Evidence",
    "Earn the point if you give specific evidence from the poem, such as quoted words.",
  ],
  [
    "Some commentary",
    "Earn the point if you also explain how some of the evidence relates to your thesis.",
  ],
  [
    "A line of reasoning",
    "Earn the point if every claim has specific evidence, and your paragraphs build one line of reasoning.",
  ],
  ["Consistent commentary", consistent],
  ["Sophistication", sophistication],
];

export const writingQuizzes = [
  frq(2, 1, {
    title: "The caged bird",
    headline: "Explain what a speaker knows, and how the poem lets us learn it.",
    kind: "Poetry analysis",
    prompt:
      "In Paul Laurence Dunbar’s “Sympathy” (1899), the speaker considers a bird in a cage. Read the poem carefully. Then, in a well-written essay, analyze how Dunbar uses poetic elements and techniques to convey the speaker’s complex understanding of the bird.",
    blocks: [excerpts.dunbarSympathy],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Explain what is complex about the speaker’s understanding.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the speaker’s understanding that you can defend. “The speaker feels sorry for the bird” is too simple, and a list of devices does not earn it.",
          ],
        ],
        answer:
          "Dunbar’s speaker understands the bird from the inside, and the poem slowly shows us why this is no comfort: he knows that what others hear as a happy song is a plea, because he has bars of his own that he does not name.",
        review: ["2.6", "claim", "Three things that look like claims"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: rows(
          "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the meaning.",
          "Earn the point if the entire essay shows a deeper understanding, for example by exploring why the speaker never tells us how he knows, or by placing the poem in the life of Black Americans in the 1890s. One good sentence is not enough.",
        ),
        answer:
          "The poem begins with a strange claim. “I know what the caged bird feels,” the speaker says, and he does not say how. What follows is not a cage at all. It is a “bright” sun, a “springing grass,” and a river “like a stream of glass.” Every detail is lovely, and every one is on the other side of the bars. The simile is cruel in a quiet way, for glass is something that you can see through and cannot pass. Dunbar makes us feel the cage by showing us only what it shuts out.\n\nThe second stanza turns from what the bird sees to what it does. The verb in the first line changes from “what” the bird feels to “why” it “beats his wing,” and the beauty is replaced by “blood” that is “red on the cruel bars.” The most telling words come next: the pain “still throbs in the old, old scars.” The repeated “old” tells us that this has happened many times. The bird knows that the bars will not break, and it beats against them again. The speaker does not call this foolish. He says only, “I know why.” The short line, without the “alas” or “ah me” of the others, sounds like a man who has said more than he meant to.\n\nIn the last stanza, the poem reaches the thing that everyone thinks that they understand: the song. The speaker corrects us. “It is not a carol of joy or glee, / But a prayer.” A carol is what a passing listener would hear, and there have always been listeners who took the songs of the oppressed for signs of contentment. The rhythm lifts as the plea is one that “upward to Heaven he flings,” and “flings” is a violent word, close to “beats.” The song and the blow against the bars are the same act.\n\nThe repeated “I know” is the center of the poem. It frames each stanza as the bars frame the bird. The speaker never tells us that he too is caged, and he does not need to. The more often he says that he knows, the more we ask how, and the answer is the part of the poem that he leaves silent.",
        review: ["2.6", "paragraph", "Build one paragraph"],
      },
    ],
    alternate:
      "You could organize the essay around the three verbs: what the bird feels, why it beats its wing, and why it sings. Each stanza goes deeper than the one before, from feeling to action to meaning.",
    errors: [
      "Writing only that the bird “represents” enslaved people. Show how the words lead you there, and what they add.",
      "Treating the first stanza as cheerful. Ask who is looking at the sun and from where.",
      "Quoting whole stanzas. A few words at a time are easier to explain.",
      "Missing the correction in the last stanza: “not a carol . . . But a prayer.”",
    ],
  }),
  frq(2, 2, {
    title: "What the wind says",
    headline: "Explain how a poem moves from confidence to doubt.",
    kind: "Poetry analysis",
    prompt:
      "In Robert Frost’s “Storm Fear” (1913), the speaker listens to a snowstorm at night while his family sleeps. Read the poem carefully. Then, in a well-written essay, analyze how Frost uses poetic elements and techniques to convey the speaker’s complex response to the storm.",
    blocks: [excerpts.frostStorm],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Explain what is complex about the speaker’s response.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the response that you can defend. “He is afraid of the storm” is too simple to guide an essay.",
          ],
        ],
        answer:
          "Frost’s speaker begins by laughing off the storm as a beast that he can easily refuse, and he ends by doubting the strength that he has just counted: the poem suggests that the real danger is not the wind outside but the slow loss of confidence indoors.",
        review: ["2.6", "claim", "Three things that look like claims"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: rows(
          "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the speaker’s response.",
          "Earn the point if the entire essay shows a deeper understanding, for example by exploring how the quiet part of the poem is more frightening than the noisy part. One good sentence is not enough.",
        ),
        answer:
          "At the start, the storm is loud, and the speaker is not much troubled. The wind “pelts” the window and “whispers with a sort of stifled bark.” The metaphor makes it an animal, and then a line of two words, “The beast,” holds it up for us to look at. An animal is something that a person knows how to handle. When it calls, “Come out! Come out!” he answers almost with a joke: it costs him “no inward struggle not to go, / Ah, no!” The rhyme and the exclamation make the refusal sound easy. As long as the enemy has a voice, he can say no to it.\n\nThen he does something that a confident man would not do. “I count our strength,” he says, and the sum is small: “Two and a child.” The line is as short as the list. It also places the family against the storm like a tiny army. From here on, the noise is gone. The verbs belong to things that make no sound: the cold “creeps,” the fire “dies,” and the drifts are “piled.” The beast wanted him to come out. What he fears now does not need him to open the door.\n\nThe view from the house shows how far his confidence has gone. The road is lost under the snow, “Till even the comforting barn grows far away.” The barn has not moved. The word “grows” belongs to his eyes and to his fear, and “comforting” tells us what he is losing. The entire poem is only two sentences long, and the second runs on for ten lines with no place to rest, so that the doubt seems to pile up as the snow does.\n\nIn the last lines, he admits it. His “heart owns a doubt” whether they can “save ourselves unaided.” “Unaided” is the last word, and it changes the poem. He began by refusing to go out. He ends by wondering who might come. The storm has not broken a window, and yet it has won something, because the man who needed no one at the beginning has found out that he does.",
        review: ["2.2", "function", "Name it, and then explain it"],
      },
    ],
    alternate:
      "You could organize the essay by distance. The poem moves from the window to the family to the fire, and then out to the road and the barn, and at each step the speaker’s world becomes smaller.",
    errors: [
      "Stating that there is a real animal outside. The beast is the wind.",
      "Missing the shift at “I count our strength.” The mood changes there.",
      "Writing that the short lines “create rhythm” without stating what the rhythm does.",
      "Ending with a moral about winter or nature. End with what the speaker has learned about himself.",
    ],
  }),
];
