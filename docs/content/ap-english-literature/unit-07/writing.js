// Prose fiction analysis practice in the AP English Literature format (6 points for each essay).
import { excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "Upon all the living and the dead",
    headline: "Explain what the snow does for a man who cannot sleep.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is the end of James Joyce’s “The Dead” (1914). Gabriel’s wife has just told him about a boy who loved her and died long ago, and she has fallen asleep. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to convey Gabriel’s complex response to what he has learned.",
    blocks: [excerpts.deadSnow],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of Gabriel’s response that you can defend. “Gabriel is sad about the dead boy” is too simple to guide an essay.",
          ],
        ],
        answer:
          "Joyce never tells us what Gabriel feels. He lets the snow do it: as it travels away from the window, it takes Gabriel’s attention off himself, until his jealousy has no edges left and has turned into something like company.",
        review: ["7.5", "motif", "Here it is again"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about Gabriel’s response, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about Gabriel’s response.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by considering that the last word of a passage so full of peace is “dead.”",
          ],
        ],
        answer:
          "The passage begins small. “A few light taps upon the pane made him turn to the window.” Someone might be knocking. It is only snow, but the sentence lets us wonder for a second, and so does Gabriel, who has spent the evening learning that a dead boy can still come into a room. He does what a tired man does. He watches the flakes “sleepily.” Nothing in these first lines says that he is jealous or ashamed, though he has every reason to be. Joyce gives us a man, a lamp, and some weather, and waits.\n\nThen the narration does something surprising. It quotes the news. “Yes, the newspapers were right: snow was general all over Ireland.” It is the least poetic sentence in the passage, and I think that it is the hinge. “General” is a weather reporter’s word. It means that the snow is not only here. For a man who has just found out that he was never at the center of his wife’s life, this is a painful idea, and somehow it arrives as a comfort. What is happening at his window is happening everywhere. He is not being singled out.\n\nFrom here, the sentences leave the hotel. The snow falls on “the dark central plain,” on “the treeless hills,” on the Bog of Allen, and into the Shannon. Gabriel cannot see any of it. He is lying in bed in Dublin. But his mind follows the snow west, and the west is where he has not wanted to go. It is where his wife comes from. It is where Michael Furey is buried. When the snow comes to “the lonely churchyard on the hill,” it has brought Gabriel to the grave of the one person he might have hated, and he looks at it with great care: the “crooked crosses,” the “spears of the little gate,” the “barren thorns.” The words are sharp, and the snow is lying on all of them. It does not take the thorns away. It makes it possible to look at them.\n\nBy the last sentence, there is hardly anyone left to have a feeling. “His soul swooned slowly as he heard the snow falling faintly through the universe and faintly falling.” The words turn over and settle. We cannot really hear snow, and we cannot say where the soul stops and the falling begins. This might be peace. It might also be a type of dying, since the snow comes “like the descent of their last end.” Joyce does not decide for us. What has gone is the thing with which Gabriel began the night, a clear line between himself and other people. He had thought of the dead as rivals or as guests. Now the snow is falling “upon all the living and the dead,” and the sentence does not say which of them he is. It is a cold place to have arrived at, but he is not alone there, and it may be the first time in the story that this is true.",
        review: ["7.5", "place", "When a whole place means something"],
      },
    ],
    alternate:
      "You could organize the essay by distance. The passage moves from the pane, to the lamplight, to the plain, to a grave, and to the universe, and at each step Gabriel himself takes up less of the sentence.",
    errors: [
      "Deciding that snow “means death” and looking no further. Watch what it does.",
      "Telling the entire story of “The Dead.” The introduction gives your reader what is needed.",
      "Praising the beauty of the last sentence without explaining how the repetition works.",
      "Writing that Gabriel is happy or unhappy. The question asks for complexity.",
    ],
  }),
  frq(7, 2, {
    title: "Hiding his face",
    headline: "Explain what a village sees when it cannot see a face.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is from the opening of Nathaniel Hawthorne’s “The Minister’s Black Veil” (1836). A minister who is well liked has come to church with a veil over his face. Read the passage carefully. Then, in a well-written essay, analyze how Hawthorne uses literary elements and techniques to convey the complex relationship between the minister and his people.",
    blocks: [excerpts.veilPorch],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the relationship. “The villagers are afraid of the minister” does not earn it, because it omits the word “good,” which they keep on using.",
          ],
        ],
        answer:
          "Hawthorne shows a village that is frightened by the smallest possible change in a man whom it loves, and he keeps the minister so gentle and so ordinary that we can only look for the cause of the fear in the people who feel it.",
        review: ["7.2", "attitude", "Who has moved?"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the minister and the village, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the minister and the village.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by asking whether the narrator is standing on the steps with the villagers.",
          ],
        ],
        answer:
          "The first thing that the villagers do is to lose hold of a pronoun. “Are you sure it is our parson?” Goodman Gray asks, and the sexton answers, “Of a certainty it is good Mr. Hooper.” Both of them say “our” or “good” without thinking. This is a man who belongs to them. And the question is asked while he is walking up the street toward them, in his usual clothes, at his usual hour. They know him, and they have to ask each other whether they do. Hawthorne has found the exact moment when affection stops being enough.\n\nHe is careful to give them as little excuse as possible. “The cause of so much amazement may appear sufficiently slight,” the narrator says, in the voice of a man clearing his throat. He goes over Mr. Hooper like an inspector: about thirty, gentlemanly, dressed “with due clerical neatness.” There is “but one thing remarkable.” When the veil comes, it is described as cloth, in “two folds of crape.” It moves a little when he breathes. This last detail is both alarming and rather sweet. There is someone alive under there. And he behaves as he always has, stooping, looking at the ground, and “nodding kindly” to the people on the steps. Nothing about the man has changed, except that it has become harder to check.\n\nSo the change is all on the other side. “His greeting hardly met with a return.” It is a quiet sentence, and it is the first unkindness in the story. After it, the voices begin to climb. The sexton cannot “feel as if good Mr. Hooper’s face was behind that piece of crape.” An old woman says, “I don’t like it.” Goodman Gray cries out that he “has gone mad!” The sexton is still talking about his own feelings, and the last speaker is talking about facts. In three short speeches, a private uneasiness has become a public diagnosis. Nobody has lied. Nobody has asked Mr. Hooper anything, either, though he has walked right past them.\n\nThe old woman sees furthest. “He has changed himself into something awful only by hiding his face.” She means it as an accusation, but the word “only” will not stay on her side. If hiding a face is enough to make a man awful, then what they had loved was being able to read him. They wanted a minister with nothing to hide, because it let them feel that no one in the village had anything to hide. He has taken that away with a yard of black cloth, and he has not said a word about it. It is a strange type of sermon. He has gone into the meeting-house to preach, and he has preached already, on the steps, by nodding.",
        review: ["7.2", "reveal", "What the crowd tells us about itself"],
      },
    ],
    alternate:
      "You could write about the narrator’s politeness. He seems to agree with the villagers that something is “remarkable,” and at the same time he keeps putting the smallness of the cause in front of us. We have to decide how far we trust him to be on anybody’s side.",
    errors: [
      "Trying to explain why the minister wears the veil. The passage does not say, and this matters.",
      "Calling the villagers “society” and leaving it there. Explain what these ones do.",
      "Quoting the three speeches without noticing that they grow.",
      "Overlooking his nod. It is the kindest thing in the passage, and nobody returns it.",
    ],
  }),
];
