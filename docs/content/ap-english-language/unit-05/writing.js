// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Both, neither, each",
    headline: "Analyze how Lincoln addresses two opposing sides within one sentence.",
    kind: "Rhetorical analysis",
    prompt:
      "On March 4, 1865, Abraham Lincoln began his second term as president. The Civil War was almost won, and the crowd expected to hear about victory. Instead, he spoke for about seven minutes about what the two sides shared. Read the passage carefully. Write an essay that analyzes the rhetorical choices Lincoln makes to prepare his audience for peace with the South.",
    blocks: [excerpts.lincolnWar],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name the choices, and say what they achieve.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Lincoln’s choices and their purpose. “Lincoln uses repetition and parallelism” does not earn it, because it does not say why.",
          ),
        ],
        answer:
          "Lincoln builds sentences that the North and the South have to share, matching their hopes, their mistakes, and their prayers clause by clause, so that an audience ready to celebrate begins to see its enemy as a partner in the same disaster.",
        review: ["5.2", "ties", "Small words that hold"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the text, such as Lincoln’s own words.",
          some: "Earn the point if you also explain how some of Lincoln’s words support your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one choice serves Lincoln’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example of how Lincoln can treat the two sides alike and still make clear which one began the war.",
        }),
        answer:
          "Lincoln begins with the word that his audience least expects, “both.” In March 1865, there was a winning side and a losing side, and everyone in the crowd knew which was which. But he does not say “we” and “they.” He says, “Both parties deprecated war.” The grammar puts the two armies into one subject before the sentence has gone four words. Whatever else he says about them, he will have to say it about people who are standing side by side.\n\nHe does not pretend that they were equally to blame. The next two clauses are twins: one side “would make war rather than let the nation survive,” and the other “would accept war rather than let it perish.” Because the clauses match, the ear catches the two places where they do not. To make is an act; to accept is a burden. A Northern listener hears that he was in the right, and he hears it without being invited to shout. Lincoln has moved the blame out of the names and into the verbs, where it can be true without being cruel. Then the sentence ends in four flat words, “and the war came.” After so much intention, nobody is acting any more. The war is simply there, larger than the people who made it and the people who accepted it.\n\nHaving given the two sides one beginning, he gives them one mistake. “Neither party expected” the size of the war. “Neither anticipated” that slavery might end. “Each looked for an easier triumph.” The repeated openings work like a list of charges, but the accused are always the same two, together. It is difficult to gloat over an enemy who was wrong about exactly what you were wrong about.\n\nThe last step is the boldest. “Both read the same Bible and pray to the same God, and each invokes His aid against the other.” The first half of this sentence joins the two sides as closely as two peoples can be joined, and the second half shows them using what they share as a weapon. Lincoln does not say that this is foolish. He lets the sentence look foolish by itself. The listener who has been praying for victory now has to picture someone in Georgia who is praying, in the same words, for the opposite. From there it is only a short step to the mercy that Lincoln asks for at the end of the speech. He has not argued that the South deserves it. He has arranged his sentences so that there is no longer a separate South to refuse.",
        review: ["5.2", "levels", "Three sizes of coherence"],
      },
    ],
    alternate:
      "You could follow the pronouns alone. “Both,” “one . . . the other,” “neither,” “each,” and “the other” tell the entire story of the passage: together, apart, together in error, and together in prayer against one another.",
    errors: [
      "Retelling the causes of the Civil War. The essay is about his words and not about the war.",
      "Writing that Lincoln blames both sides equally. Look again at “make” and “accept.”",
      "Naming parallelism with no effect. Explain what the matching clauses let the audience hear.",
      "Forgetting the date. The crowd expected a victory speech, and this is why his choices are surprising.",
    ],
  }),
  frq(5, 2, {
    title: "The lightning bug",
    headline: "Take a position on how much the exact word matters.",
    kind: "Argument",
    prompt:
      "In a letter of 1888, Mark Twain wrote that the difference between the almost right word and the right word is “the difference between the lightning bug and the lightning.” Write an essay that argues your position on the extent to which small differences in wording matter in public life. Use evidence from your reading, your experience, or your observations.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a position that someone could dispute.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position on how much small differences in wording matter. “Words are very important” does not earn it, since nobody would dispute it.",
          ),
        ],
        answer:
          "The exact word matters most when somebody has a reason to choose the inexact one: in public life, a slightly wrong word is seldom an accident, and the person who corrects it is not being fussy but is taking back a decision that was made without us.",
        review: ["5.4", "connotation", "Meaning and feeling"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence about wording in public life.",
          some: "Earn the point if you also explain how some of the evidence supports your view of wording in public life.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by asking when precision becomes an excuse for avoiding the real question.",
        }),
        answer:
          "When the factory in my uncle’s town closed, the letter to the workers did not say that they had been fired. It said that their positions had been “impacted by a restructuring.” He read it to us at the kitchen table, and my aunt asked, “So do you go in on Monday?” It was a fair question. The letter had been written so that nobody in it did anything. There was no “we” who had decided and no “you” who had lost a job. There were only positions, and something that had impacted them, like weather. The almost right word was not a slip. Someone had been paid to find it.\n\nThis is why Twain’s joke is more serious than it looks. A lightning bug is pleasant and harmless. If you hear that one is coming, you do not go indoors. To call lightning a lightning bug is not merely to be a little wrong. It is to tell people that they need not act. My uncle’s town learned this again the next year, when a notice said that the water had shown “elevated levels” of lead. “Elevated” sounds almost healthy, like a heart rate after a run. Many families kept drinking it. The boil notices of my childhood had said DO NOT DRINK, in three words that a second grader could follow, and nobody ever asked what they meant.\n\nIt might be said that I am arguing for bluntness and that precision is something else. A chemist would defend “elevated.” It is the word her instruments support, and “poisoned” would have been false. I accept this. There is an honest vagueness, which marks the edge of what we know. But the honest kind always says where the edge is. “The level is four times the limit, and we do not yet know why” is as careful as any chemist could wish, and it gets the glass out of your hand. The test is not whether a word is mild. The test is whether it leaves the reader able to do something.\n\nMost wording does not matter this much. If I say that a film was “great” and mean only that it was good, the world goes on. The small difference grows large when three things come together: someone knows more than we do, someone gains if we stay calm, and we will not have the chance to ask. That describes a good deal of public life. In those places, the right word is a type of warning light, and I would like it to be the color of lightning.",
        review: ["5.4", "exact", "Precise beats strong"],
      },
    ],
    alternate:
      "You could argue the other side: that attention to words often takes the place of attention to things. People may spend months on what to call a problem and never fix it. The strongest version would admit that a name can also be the first step toward a remedy.",
    errors: [
      "Agreeing that words matter and giving examples of famous speeches. Show a case in which one word changed what happened.",
      "Correcting other people’s grammar. The prompt is about meaning.",
      "Explaining Twain’s comparison for a paragraph. The reader has already understood it.",
      "Omitting “the extent to which.” Say where the exact word matters less.",
    ],
  }),
];
