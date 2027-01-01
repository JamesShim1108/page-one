// Literary argument and prose fiction analysis practice in the AP English Literature format (6 points for each essay).
import { excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "He knew better",
    headline: "Write about a character who knows what is right and does something else.",
    kind: "Literary argument",
    prompt:
      "In many novels and plays, a character understands clearly what he or she ought to do and yet does something different. Choose a novel, a play, or a long poem in which a character acts against his or her own better judgment. Then, in a well-written essay, analyze how the conflict between what the character knows and what the character does contributes to an interpretation of the work as a whole. Do not merely summarize the plot. You may choose any work of literary merit. The sample is about Macbeth.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the entire work that you can defend. “Macbeth knows that murder is wrong but does it anyway” is true, but it stops where the essay should start.",
          ],
        ],
        answer:
          "In Macbeth, knowing what is right does not protect a man from doing wrong; it only makes sure that he will be a witness to it, and the play is the story of how Macbeth wears out the part of himself that was watching.",
        review: ["6.5", "complex", "Two true things"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about a character who acts against what he or she knows, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about a character who acts against what he or she knows.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by asking what use conscience is if it can only speak and cannot act.",
          ],
        ],
        answer:
          "Most murderers in plays have reasons. Macbeth has reasons, too, and nearly all of them are against it. Alone in his castle, with the king eating supper in the next room, he goes through them like a good lawyer. Duncan is his relative, his king, and his guest. A host should “shut the door” against a murderer, “not bear the knife myself.” Duncan is a gentle ruler, and the entire country will weep for him. When Macbeth looks for something to put on the other side of the scale, he can find only “vaulting ambition,” and he can see even then that it will jump too far and fall. It is the best speech against murder in the play, and it is given by the murderer. Within a few minutes, he has agreed to do it.\n\nIt would be comfortable to say that Lady Macbeth talks him out of his conscience. But she does not answer a single one of his arguments. She calls him a coward and shows him that it can be done. His reasons are left standing where he put them, and he walks away from them. Shakespeare seems to be telling us something hard about reasons. They can light up a road without giving us the strength to stay off it. From this moment, what Macbeth knows and what Macbeth does live in the same body and are no longer on speaking terms.\n\nThe knowledge does not go away. It changes its language. On the way to the king’s room, it is no longer an argument. It is a dagger hanging in the air with its handle toward him. He asks whether it is real, decides that it is not, and draws a real one to match it. Afterward, he hears a voice cry that he has murdered sleep. When he has had his friend Banquo killed, the dead man comes and sits down in his chair. Nobody else in the room can see him. I think that this is the most frightening thing in the play, and not because of the ghost. The guests see an empty seat. Macbeth alone is still able to see the truth, and to everyone else it looks like madness.\n\nThere is only one cure for seeing too much, and he takes it. “I am in blood / Stepp’d in so far,” he says, that going back would be as tedious as going on. He starts to act before he can think. When he has Macduff’s wife and children killed, there is no soliloquy at all. The man who could not bear the thought of one murder orders several between one line and the next. And near the end, when they tell him that his wife is dead, he has nothing to say about her. He says that life is “a tale / Told by an idiot, full of sound and fury, / Signifying nothing.” People often quote this as if it were wisdom. In the play, it is a symptom. He once felt that a single death would make the angels cry out like trumpets. Now nothing means anything, because he has used up the part of him that could tell.\n\nSo the conflict does end, but not because one side wins. The knowledge has been left alone so long that it dies. This is why Macbeth’s defeat at the end feels like a relief and hardly like justice. Macduff kills a man who had already finished the job. What the play asks us to fear is not that we might fail to know the difference between right and wrong. We might know it perfectly. We might be able to say it beautifully, by candlelight, with the king’s supper going cold next door.",
        review: ["6.5", "step", "Keep the argument moving"],
      },
    ],
    alternate:
      "Other works that would suit this question: Hamlet, who knows and waits; Nora in A Doll’s House, who knows that she has broken the law and is proud of it; Huck Finn, who does the right thing and believes that it is wrong; and Pip in Great Expectations, who knows how he ought to treat Joe.",
    errors: [
      "Telling the story from beginning to end. Choose three or four scenes, and say what each one changes.",
      "Deciding whether the character is good or bad. The question asks about the conflict.",
      "Forgetting “the work as a whole.” Your last paragraph should say something about the play and not only about the man.",
      "Choosing a work that you have not finished. Readers can tell.",
    ],
  }),
  frq(6, 2, {
    title: "Just out of reach of his hand",
    headline: "Explain how Nick feels about Gatsby’s dream.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is from the end of Chapter 6 of F. Scott Fitzgerald’s The Great Gatsby (1925). Gatsby has told Nick that he wants to repeat the past. Read the passage carefully. Then, in a well-written essay, analyze how Fitzgerald uses literary elements and techniques to convey Nick’s complex attitude toward Gatsby and his dream.",
    blocks: [excerpts.gatsbyKiss],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of Nick’s attitude that you can defend. “Nick both likes and dislikes Gatsby” is a beginning, but it does not say what he likes or why.",
          ],
        ],
        answer:
          "Nick can see that Gatsby’s dream is impossible and even a little ridiculous, but he tells it so well that he gives himself away: he does not believe in the dream, and he envies the man who can.",
        review: ["6.3", "clash", "He catches himself, now and then"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about Nick’s attitude toward Gatsby’s dream, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about Nick’s attitude toward Gatsby’s dream.",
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
            "Earn the point if the entire essay shows a deeper understanding, for example by considering that all of the beauty in the flashback comes to us in Nick’s words and not in Gatsby’s.",
          ],
        ],
        answer:
          "Nick begins as the sensible one. Gatsby is walking up and down among “fruit rinds and discarded favours and crushed flowers,” and Nick “ventured” that he should not ask too much. It is a careful verb. He speaks to Gatsby as we might speak to someone standing on a ledge. “You can’t repeat the past,” he says, and it is so plainly true that it is hardly worth saying. Then Gatsby looks around “wildly, as if the past were lurking here in the shadow of his house, just out of reach of his hand.” The comparison is Nick’s. It makes Gatsby look a little mad. But it also takes him seriously enough to imagine what he sees. Nick does not look for the past in the shadow of the house. He does notice how close it would have to be.\n\nThen something odd happens to the narration. Nick stops arguing and starts to tell the story himself. We are not given Gatsby’s words. We are given moonlight, falling leaves, and a kiss delayed for “a moment longer” while Gatsby listens “to the tuning-fork that had been struck upon a star.” It is difficult to believe that Gatsby talked like this. When he speaks for himself, he says things like “Why of course you can!” The music is Nick’s. He has taken a rather ordinary memory of a street and a girl, and he has given it the best sentences that he has. A man who only pitied Gatsby would not have gone to so much trouble.\n\nHe does not let the dream off easily. The kiss will “forever wed his unutterable visions to her perishable breath.” The two adjectives do not belong at the same wedding. What Gatsby has imagined is too large to be spoken, and Daisy is a person who will die. Nick understands, as Gatsby does not, that the kiss is where the trouble begins. After it, Gatsby’s mind “would never romp again like the mind of God.” “Romp” is a word for children and puppies. For a second, Nick makes the dream seem innocent, and the loss of it seem like growing up. He sounds almost sorry that Gatsby went through with it.\n\nOnly at the end does he remember to be sensible. He speaks of Gatsby’s “appalling sentimentality,” and we can feel him brushing off his sleeves. But the sentence does not stop there. “Even through his appalling sentimentality, I was reminded of something.” An “elusive rhythm” has started up in him as well. His lips part. He is about to repeat a past of his own, and he cannot: “what I had almost remembered was uncommunicable forever.” So he was right. You can’t repeat the past. He has just proved it on himself, and he takes no pleasure in winning the argument. Gatsby, down there among the fruit rinds, still thinks that it can be done. Nick knows better, and the passage leaves us with the feeling that he would give a good deal not to.",
        review: ["6.2", "now", "Why now?"],
      },
    ],
    alternate:
      "You could organize the essay by what Nick does with his voice: he warns, he narrates, he criticizes, and he falls silent. Each time, he is closer to Gatsby than he was before.",
    errors: [
      "Writing about Gatsby’s attitude only. The question is about Nick’s.",
      "Calling the flashback “background information.” Say what Nick does with it.",
      "Quoting “appalling sentimentality” as his final judgment. Read to the end of the sentence.",
      "Bringing in the end of the novel. The passage gives you enough.",
    ],
  }),
];
