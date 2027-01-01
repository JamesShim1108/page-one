// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "The man in the arena",
    headline: "Analyze how Roosevelt presents failure as preferable to safety.",
    kind: "Rhetorical analysis",
    prompt:
      "On April 23, 1910, the former president Theodore Roosevelt spoke in Paris to an audience that included many students and professors. In this passage, he compares people who judge with people who act. Read it carefully. Write an essay that analyzes the rhetorical choices Roosevelt makes to persuade his audience to take part in public life.",
    blocks: [excerpts.rooseveltArena],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name the choices, and say what they achieve.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Roosevelt’s choices and their purpose. “Roosevelt uses repetition and imagery” does not earn it.",
          ),
        ],
        answer:
          "Roosevelt lets the man in the arena fail for most of a very long sentence, and gives the critic no story at all, so that an audience of thinkers comes to feel that it would be better to be beaten than to have nothing happen to them.",
        review: ["7.3", "build", "A sentence that will not sit down"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the text, such as Roosevelt’s own words.",
          some: "Earn the point if you also explain how some of Roosevelt’s words support your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one choice serves Roosevelt’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by considering how it sounds to say this to professors and students, whose work is to criticize.",
        }),
        answer:
          "Roosevelt opens by taking something away. “It is not the critic who counts; not the man who points out how the strong man stumbles.” His listeners at the Sorbonne were students and scholars, and pointing out how strong men stumble was, more or less, what they had come to Paris to learn. He might have begun with praise for learning. Instead, he begins with two “nots,” and he puts a semicolon between them, so that the second comes down before anyone has recovered from the first. The critic is given one verb, “points out.” It is a thing that you can do from a chair.\n\nThen comes a sentence of more than a hundred words, and the critic is not in it until the end. The man in the arena has a face, and the face is “marred by dust and sweat and blood.” The words are short and thick, and they are joined by “and,” with no commas to tidy them up. We are not told what the man looks like, or what he is fighting for. We are told what the fight has done to him. For Roosevelt, this is what it means to be somebody: something has left a mark.\n\nThe surprise is how much of the sentence is about losing. The man “errs, and comes short again and again, because there is no effort without error and shortcoming.” A weaker speaker would have hurried past this to the triumph. Roosevelt slows down. He repeats “again,” and then he stops the parade of clauses to give a reason, as if failure deserved an explanation and victory did not. The semicolons matter here. A period after “shortcoming” would have left the man on the ground. The semicolon picks him up, and the next word is “but.” By the time the sentence speaks of “the triumph of high achievement,” it has nearly run out of road, and it gives the triumph only one clause before it turns to the other possibility, that “he fails.” And even then he “fails while daring greatly.” The most important word in the phrase is “while.” The daring does not come before the failure or make up for it afterward. They are the same act.\n\nOnly now, in the last few words, do we meet the critics again, and they have changed. They are “cold and timid souls who know neither victory nor defeat.” It sounds like a peaceful life, and that is what makes it frightening. A listener who had been afraid of being defeated has just been shown something worse, which is never to have been in danger of it. It is a clever thing to say to an educated audience, because it uses their own fear against them. They were taught to be ashamed of mistakes. Roosevelt has spent a hundred words turning mistakes into medals, and he leaves them with a clean face in the mirror and the uncomfortable feeling that it ought to have some dust on it.",
        review: ["7.2", "weight", "Kennedy’s turns"],
      },
    ],
    alternate:
      "You could write about the two places in the passage, the seats and the arena. Everything warm, dirty, and loud is in one, and the only word for the other is “cold.” The speech asks the audience which side of the wall they are on.",
    errors: [
      "Agreeing with Roosevelt that critics are useless. Your task is to explain how he makes them seem so.",
      "Writing that the long sentence “creates flow.” Say what it does to the reader who has to get through it.",
      "Skipping the clauses about failure. They take up more room than anything else.",
      "Forgetting who was listening.",
    ],
  }),
  frq(7, 2, {
    title: "The value of doubt",
    headline: "Take a position on how far we should doubt our own judgment.",
    kind: "Argument",
    prompt:
      "In 1787, Benjamin Franklin told the members of the Constitutional Convention, “the older I grow, the more apt I am to doubt my own judgment, and to pay more respect to the judgment of others.” Write an essay that argues your position on the extent to which doubting one’s own judgment is valuable. Use evidence from your reading, your experience, or your observations.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a position that someone could dispute.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position on how valuable self-doubt is. “Doubt can be both good and bad” does not earn it.",
          ),
        ],
        answer:
          "Doubt is valuable before a decision and dangerous after one: it is the best way to find out whether we are wrong, and the worst way to find out whether we could have been right.",
        review: ["7.1", "hedge", "How much are you claiming?"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence about doubt and judgment.",
          some: "Earn the point if you also explain how some of the evidence supports your view of doubt and judgment.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by asking who can afford to doubt aloud, and who is punished for it.",
        }),
        answer:
          "My grandfather was a pilot, and he read the checklist aloud every time. He had flown the same small plane for thirty years, and he still put his finger on each line and said the words: fuel, flaps, controls free. When I was nine, I asked him whether he had forgotten how to do it. He said, “No. I’m checking whether I’m the kind of idiot who thinks he can’t forget.” I have never heard a better account of what Franklin meant. The list was not there because he was a bad pilot. It was there because good pilots are the ones who stop looking.\n\nThis is doubt in the right place. On the ground, it cost him four minutes. If a flap had been stuck, it would have saved his life. Before we act, doubt is nearly free, and it is the only thing that can find the mistake we do not know we are making. Certainty cannot do this, because certainty is just how a mistake feels from the inside. Doctors have learned the same lesson. Some of the most experienced surgeons in the world now stop before the first cut and say the name of the patient aloud. It must seem foolish, right up to the day when it is the wrong name.\n\nBut I noticed that he never read the list in the air. Once the wheels had left the ground, he flew. If he had begun to wonder at a hundred feet whether he should have taken off, he would have killed us both. There is a type of person who doubts at a hundred feet. I have been one. In a debate last year, I had a good argument, and halfway through it I saw a judge frown. I began to add “maybe” and “I could be wrong.” I was not finding a mistake. I had already done my thinking. I was only asking the judge to like me. Doubt that comes too late does not improve the decision. It just takes away the strength to carry it out.\n\nIt would be easy to say that Franklin proves the opposite, since he was still doubting on the last day, when the document was finished. Look at what he did with the doubt, though. He used it on his objections. “I agree to this Constitution with all its faults,” he said, and the next thing that he did was to sign. He had turned his uncertainty into a reason to act along with other people, and not a reason to stand by the door with his arms folded.\n\nI would add only that doubt is not handed out fairly. Franklin was the most famous man in the room, and he could say “I may be wrong” and be called wise. If a new worker says it, she may not be asked again. So the people who most need to doubt themselves aloud are the ones who can most afford to. They should do it early, and in front of the rest of us, with a finger on the line.",
        review: ["7.1", "accept", "Doubt as a tool"],
      },
    ],
    alternate:
      "You could argue that doubt is most useful after a decision. A government that never looks back repeats its mistakes, and a scientist publishes a result so that others can attack it. You would then need to explain how to keep acting while you doubt.",
    errors: [
      "Defining doubt from a dictionary. Show someone doubting.",
      "Answering that balance is the key. Explain what tips the scale.",
      "Using only famous examples. One small, exact story can do more.",
      "Leaving Franklin in the first paragraph. Ask whether he helps or hurts your case.",
    ],
  }),
];
