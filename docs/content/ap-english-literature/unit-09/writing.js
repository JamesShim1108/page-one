// Literary argument and prose fiction analysis practice in the AP English Literature format (6 points for each essay).
import { excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(9, 1, {
    title: "The thing that did not happen",
    headline: "Write about a moment that changes everything after it.",
    kind: "Literary argument",
    prompt:
      "In many novels and plays, a single event, choice, or missed chance changes the course of everything that follows. Choose a novel, a play, or a long poem in which one such moment is especially important. Then, in a well-written essay, analyze how that moment contributes to an interpretation of the work as a whole. Do not merely summarize the plot. You may choose any work of literary merit. The sample is about Hamlet.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the entire work that you can defend. “This moment is important because it changes the plot” does not earn it.",
          ],
        ],
        answer:
          "The turning point of Hamlet is a murder that does not take place, and it matters because Hamlet, who has spent the play trying to see into other people’s hearts, is destroyed by the one time when he is sure that he has.",
        review: ["9.2", "event", "The chance"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the moment and what follows from it, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the moment and what follows from it.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by admitting that a Hamlet who struck without thinking would not be someone whom we wanted to watch.",
          ],
        ],
        answer:
          "Everybody in Hamlet is trying to find out what somebody else is thinking. The King and Polonius hide behind a curtain to listen. Two old friends are sent to ask questions. Hamlet himself puts on a play so that he can watch the King’s face. He says early on that he has “that within which passeth show,” something inside him that no costume could express, and he takes it for granted that this is true of others, as well. You cannot know a man by looking at him. It is the wisest thing that he believes, and in the third scene of Act 3, he forgets it.\n\nHe comes upon the King alone, on his knees. For three acts, he has needed proof, and now he has it. He has a sword, and nobody is there. “Now might I do it pat, now he is praying.” But the word “praying” stops him. If the King is killed while he prays, he will go to heaven, and this would be “hire and salary, not revenge.” So Hamlet puts up his sword to wait for a worse moment. People have called this cruel, and they have called it an excuse. What strikes me is how sure he is. He has seen a man on his knees, and he believes that he has seen into his soul.\n\nHe has not. As soon as he has gone, the King stands up and says so. “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.” It was only a posture. The man who told his mother that black clothes and tears are “actions that a man might play” has been taken in by an action that a man was playing. Shakespeare lets us hear the couplet and does not let Hamlet hear it. From this point on, we know that he could have had everything that he wanted, and he does not know it, and he never finds out.\n\nThe cost comes at once. In the very next scene, he hears a voice behind a curtain and stabs without looking. He has gone from thinking too much to not thinking at all, and Polonius is dead. Polonius’s death takes away his daughter’s mind and then her life. It brings his son back to Denmark with a poisoned sword. By the last scene, the bodies are lying about the stage, and nearly every one of them can be traced to that quiet room and the man who got up off his knees. It would be easy to conclude that Hamlet should have acted, and that thinking is a type of weakness. The play does not quite say this. When he does act without thinking, he kills the wrong man.\n\nI think that the play is sadder than that. It puts a person of great intelligence into a world where the truth about others is always behind a curtain. He is right to doubt what he sees. He doubts his friends, his mother, the ghost, and himself. And the single time that he does not doubt, he is wrong, and it costs eight lives. There is no lesson here that anybody could use. We would all have thought that the King was praying. That is what makes the scene so difficult to forgive and so difficult to blame.",
        review: ["9.5", "compare", "Set one scene against another"],
      },
    ],
    alternate:
      "Other works that would suit this question: Pride and Prejudice (the second reading of Darcy’s letter), The Great Gatsby (the accident on the way home from the city), Things Fall Apart (the killing of Ikemefuna), and A Doll’s House (the letter in the box).",
    errors: [
      "Telling the story up to the moment and then stopping. The question is about what it means for the whole.",
      "Choosing a moment because it is exciting. Ask what depends on it.",
      "Writing about “fate” without pointing to a line.",
      "Trying to include every character. Three or four consequences are enough.",
    ],
  }),
  frq(9, 2, {
    title: "A close place",
    headline: "Explain how a boy does right and calls it wrong.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is from Mark Twain’s Adventures of Huckleberry Finn (1884). Huck has written a letter that will return Jim, who has escaped from slavery, to his owner. Read the passage carefully. Then, in a well-written essay, analyze how Twain uses literary elements and techniques to convey the complexity of Huck’s decision.",
    blocks: [excerpts.huckLetter],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the decision that you can defend. “Huck realizes that slavery is wrong” does not earn it, because the passage does not say so.",
          ],
        ],
        answer:
          "Twain lets Huck lose an argument with his own memory: the boy does not decide that his teachers are wrong, but only that he would rather be damned than be without the friend whom he has remembered, and he leaves it to us to see that this is goodness.",
        review: ["9.4", "turn", "What he gives up"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about Huck’s decision, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about Huck’s decision.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by considering what it says about a society that a kind act can be described only as a sin.",
          ],
        ],
        answer:
          "Huck begins the passage happy, and it is important to believe him. He feels “good and all washed clean of sin for the first time I had ever felt so in my life.” The phrase “for the first time” is a quiet surprise. This is a boy who has been told that he is bad for as long as he can remember, and he has at last done something that everyone would praise. He has written a letter. He could pray now, he says. “But I didn’t do it straight off, but laid the paper down and set there thinking.” There are two “buts” in the sentence, and he does not explain either of them. He has not begun to doubt. He has only put the paper down.\n\nWhat comes next is not an argument. It is a run of pictures, tied together with “and.” “And I see Jim before me all the time: in the day and in the night-time, sometimes moonlight, sometimes storms, and we a-floating along, talking and singing and laughing.” The grammar has let go of the banks. There is no main point, and no “therefore.” Huck is even trying to resist. He is looking for “places to harden me against him,” as a person might feel along a wall for a door, “but only the other kind” will open. And the places that do open are so small. Jim took Huck’s turn at watch, so that he could sleep. Jim was glad to see him come back out of the fog. A greater writer of speeches would have given him something noble to remember. Twain gives him a man who let him sleep.\n\nThen Huck picks up the letter, and the sentences change. They become short and stiff. “It was a close place. I took it up, and held it in my hand. I was a-trembling, because I’d got to decide, forever, betwixt two things, and I knowed it.” The word “forever” is set apart by commas, and he means it as his church has taught him to mean it. When he says, “All right, then, I’ll go to hell,” he is not swearing. He is making a bargain, and he has read the price. The tearing of the paper takes four words. After so many sentences that would not end, it is over before we are ready.\n\nIt would have been easy for Twain to let him see that he was right. He does the opposite. “It was awful thoughts and awful words,” Huck says, and he decides that he will “take up wickedness again, which was in my line, being brung up to it.” There is even a small, tired joke in “in my line,” as if sin were a trade. He goes on using the words that he has been given. He has no others. So there are two verdicts on the page, and they cannot be made to agree. By Huck’s own account, he has failed. By ours, he has done the finest thing in the book. Twain does not step in to settle it. He leaves the word “wickedness” lying there, where a clever boy put it down in good faith, and lets us think about who handed it to him.",
        review: ["9.4", "irony", "Two judges"],
      },
    ],
    alternate:
      "You could organize the essay by the letter. It is written, laid down, picked up, and torn. At each stage, the same sheet of paper means something different: safety, a pause, a weight, and at last a freedom that he takes for ruin.",
    errors: [
      "Stating that Huck has learned that slavery is wrong. Look for the sentence. It is not there.",
      "Treating his grammar as a joke. It carries the best writing in the passage.",
      "Omitting what he gives up. He was happy a page ago.",
      "Turning to the history of slavery for a paragraph. One clause of context will do.",
    ],
  }),
];
