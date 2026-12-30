// Essay practice in the AP English Literature format (6 points each): one prose passage,
// and the first literary argument in the course.
import { excerpts, frq } from "../kit.js";

const rows = (source, consistent, sophistication) => [
  [
    "Evidence",
    source === "passage"
      ? "Earn the point if you give specific evidence from the passage, such as quoted words."
      : "Earn the point if you give specific evidence from the work, such as a scene, an object, or a choice.",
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
  frq(3, 1, {
    title: "Joe says goodbye",
    headline: "Explain what a short visit shows about a long friendship.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is from Charles Dickens’s novel Great Expectations (1861). Pip, the narrator, was raised by Joe, a blacksmith. Pip is now a gentleman in London, and Joe has come to bring him a message. During the visit, Joe has been nervous and has called him “sir.” Read the passage carefully. Then, in a well-written essay, analyze how Dickens uses literary elements and techniques to convey the complex relationship between Pip and Joe.",
    blocks: [excerpts.pipPartings],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Explain what is complex about the relationship.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the relationship that you can defend. “Pip and Joe have grown apart” is too simple, because the passage also shows how close they are.",
          ],
        ],
        answer:
          "Dickens shows that Joe understands the distance between them better than Pip does: by taking the blame for it and by choosing to go, Joe proves in the moment of parting that he is the finer gentleman of the two.",
        review: ["3.5", "prompt", "The two halves of a prompt"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: rows(
          "passage",
          "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the meaning.",
          "Earn the point if the entire essay shows a deeper understanding, for example by exploring how the older Pip who tells the story judges the younger one. One good sentence is not enough.",
        ),
        answer:
          "The passage begins with a wall between the two men, and the wall is made of manners. Pip’s questions are polite and a little late: “you are not going now, Joe?” Joe’s answers are as plain as they can be. “Yes I am.” “No I am not.” Then “all the ‘Sir’ melted out of that manly heart.” The verb is well chosen for a man who works with fire. The formal word has been something hard and cold, and it gives way to the warmth that was under it all the time. Joe does not decide to drop it. It melts when he gives Pip his hand.\n\nWhat he says next comes from the only world that he knows. Life is “ever so many partings welded together,” and one man is a blacksmith, one a goldsmith. The metaphor is surprising, because welding joins things. Partings are what hold a life together, Joe seems to say, and he says it to comfort Pip and not himself. His spelling, with its “Diwisions,” would make a man like Pip’s London friends smile. Dickens puts his wisest sentence into this accent, so that the reader who smiles at Joe has made the same mistake as Pip.\n\nJoe then does something more generous. “If there’s been any fault at all to-day, it’s mine.” We know that this is not true, and Pip knows it as well. Joe moves the blame from Pip’s heart to his own clothes: “I’m wrong in these clothes.” He repeats the word “wrong” until it covers everything that Pip ought to feel. But he also draws a picture of the place in which he is right, with his “hammer in my hand,” at “the old anvil, in the old burnt apron.” The repeated “old” is loving. He is not ashamed of the forge. He is offering Pip a way back, and he asks only that Pip “put your head in at the forge window.”\n\nPip sees all of this too late. He grants that there was “a simple dignity” in Joe, and that the “fashion of his dress” did not relate to it. This is the voice of the older Pip, who has learned what clothes are worth. The younger one needs time to “recover myself sufficiently,” and by then the street is empty. The last words, “but he was gone,” are as plain as Joe’s own. The man who apologized for not belonging in London has left, and it is Pip who now looks out of place there.",
        review: ["3.2", "measure", "Compare two moments"],
      },
    ],
    alternate:
      "You could organize the essay around clothing. One paragraph could show how clothes make Joe seem small, another how he turns them into a description of his real place, and a third how Pip finally sees past them.",
    errors: [
      "Calling Joe simple or uneducated and stopping there. His speech contains the best thinking in the passage.",
      "Believing Joe when he says that the fault is his. Ask why he says it.",
      "Forgetting that there are two Pips: one in the room, and an older one who tells the story.",
      "Writing about other parts of the novel. This essay is about the passage.",
    ],
  }),
  frq(3, 2, {
    title: "What is left unsaid",
    headline: "Choose a long work and argue that a silence shapes its meaning.",
    kind: "Literary argument",
    prompt:
      "In many novels and plays, a character keeps silent about something important. The character may hide the truth, hold back a warning, or let others believe what is false. Choose a work of fiction in which a character’s silence is significant. Then, in a well-written essay, analyze how the silence contributes to an interpretation of the work as a whole. Do not merely summarize the plot.",
    blocks: [
      {
        type: "list",
        title: "You may choose a work from this list or another work of equal quality.",
        items: [
          "The Awakening",
          "Beloved",
          "A Doll’s House",
          "Frankenstein",
          "Great Expectations",
          "The Great Gatsby",
          "Hamlet",
          "Jane Eyre",
          "Othello",
          "The Scarlet Letter",
          "Their Eyes Were Watching God",
          "Things Fall Apart",
          "Trifles",
        ],
      },
    ],
    parts: [
      {
        id: "a",
        ask: "Name the work and write your thesis. Explain what the silence means for the work as a whole.",
        points: [
          [
            "Thesis",
            "Earn the point for a defensible interpretation of the work that answers the prompt. A thesis that only says who is silent, or about what, does not earn it.",
          ],
        ],
        answer:
          "In Susan Glaspell’s Trifles, the women’s silence about the dead bird is not only a way to protect a neighbor: it is the first verdict that they have ever been free to give, and the play asks whether justice can be heard by people who do not listen.",
        review: ["3.5", "prompt", "The two halves of a prompt"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: rows(
          "work",
          "Earn the point if you explain throughout how the evidence supports your reasoning, and how the silence builds an interpretation of the entire work.",
          "Earn the point if the entire essay shows a deeper understanding, for example by exploring how the silence is both a kindness and a lie, or by placing the play in a time when few women could serve on juries. One good sentence is not enough.",
        ),
        answer:
          "At the beginning of the play, the women are quiet because nobody asks them anything. The men have come to a farmhouse to find out why a wife might have killed her husband. They look at the kitchen, decide that it holds nothing but kitchen things, and go upstairs. When the women worry about some frozen jars of fruit, one of the men remarks that women are used to worrying over trifles. The two women say little and move closer together. This is the first silence, and it is the kind that is forced on people. The men do not hush the women. They simply do not expect to hear anything of use.\n\nBecause they are left alone with the trifles, the women learn what the men cannot. They notice a line of wild, uneven stitches in a quilt that is otherwise neat, and they read it as one reads a face. They find a birdcage with a broken door. At last, in a pretty box, they find the bird, with its neck wrung. Each of these things speaks to them, because they too have lived in kitchens. Mrs. Hale remembers that the accused woman used to sing before she was married, and she connects the singer with the bird. The silence of the house begins to have a history: a cheerful girl married a hard, quiet man, and one by one the voices around her stopped.\n\nSo when the women hide the box, their silence is no longer the same silence. Now they have something to say, and they choose not to say it. This matters most for Mrs. Peters, who is the Sheriff’s wife and who has already told Mrs. Hale that the law is the law. She knows what she is doing. She has also remembered her own losses, among them a child who died, and she knows what stillness is. For her to keep quiet is to break with her husband in his own hearing, and he does not notice.\n\nThe play does not tell us that they are right. A man has been killed, and the two women are hiding evidence from the law. But Glaspell makes us see that the men have already refused this evidence. They walked past it. The County Attorney even jokes about the quilt in the last moments, and Mrs. Hale answers with her hand on the pocket that holds the bird: they call it “knot it.” It sounds like a word about sewing. It is also a door closing. The women have been treated for the entire play as people with nothing to say, and at the end they use this as a hiding place. In a world that will not listen, Glaspell suggests, silence may be the only honest testimony that is left, and that is a judgment on the world as much as on the wife.",
        review: ["3.5", "reasoning", "Put your claims in order"],
      },
    ],
    alternate:
      "A Doll’s House also works well. Nora is silent about the loan, and her silence protects Helmer’s pride. When the truth comes out, his reaction shows her that it was never safe to speak in that house.",
    errors: [
      "Choosing a work that you remember only in outline. Pick the one with three scenes that you can describe.",
      "Writing a page about the plot before the first claim.",
      "Stating that the silence “adds suspense” and nothing more. Explain what it means.",
      "Omitting the ending. “The work as a whole” includes it.",
    ],
  }),
];
