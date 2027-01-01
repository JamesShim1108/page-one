// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "Washington reads the room",
    headline: "Analyze how a speaker uses what his listeners value.",
    kind: "Rhetorical analysis",
    prompt:
      "In 1895, Booker T. Washington, who had been born into slavery, spoke to a mostly white audience at a fair in Atlanta, Georgia. He hoped to persuade white employers to hire Black Southerners. Read the passage carefully. Write an essay that analyzes the rhetorical choices Washington makes to persuade this audience that Black workers deserve its trust.",
    blocks: [excerpts.washingtonAtlanta],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name what Washington does and what it achieves with these listeners.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Washington’s choices. A thesis that only names appeals, such as “he uses ethos and pathos,” does not earn it.",
          ),
        ],
        answer:
          "Washington presents hiring Black workers as both good business and an old debt: he first calms his listeners’ fears about labor, and then he calls on memories of care that they cannot easily deny.",
        review: ["2.3", "write-it", "Write a thesis that needs a defense"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the speech, such as quoted words.",
          some: "Earn the point if you also explain how some of the evidence relates to your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports the reasoning, and how more than one choice serves Washington’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by weighing what the speech gains with this audience against what it leaves unsaid. One good sentence is not enough.",
        }),
        answer:
          "Washington begins where his listeners’ worries are. The employers of the 1890s had seen bitter strikes, so the first thing he says about Black workers is that they have labored “without strikes and labour wars.” Only then does he list what they have done: “tilled your fields, cleared your forests, builded your railroads and cities.” The verbs pile up without a pause, and each is followed by “your.” The effect is a type of bill, politely presented. The audience is surrounded by a fair that celebrates “the progress of the South,” and he reminds it who helped to build that progress. He has made a claim to respect sound like a compliment.\n\nHe then moves from the field to the home. Black Southerners, he says, have proved their loyalty by “nursing your children, watching by the sick-bed of your mothers and fathers,” and following them “with tear-dimmed eyes to their graves.” These scenes are chosen with care. Anyone in that hall might remember such a person, so the evidence is already in the listeners’ minds. It is difficult to call a people untrustworthy after you have trusted them with your children. The argument has turned from wages to family, and to refuse it now would seem ungrateful.\n\nAt last he offers a promise and a comparison: a devotion “that no foreigner can approach.” He knows that many in the crowd distrust immigrants, and he uses that distrust to draw a line that puts Black and white Southerners on the same side. It is a clever move, and it has a cost, for it wins trust for one group by lowering another. Even the phrase “in our humble way” has two edges. It comforts listeners who fear change, but it also accepts, at least aloud, a lower place.\n\nThat is the bargain of the speech. Washington gives this audience nothing to fear and much to remember. What he does not say, that loyalty of this kind was often given by people who had no choice, is left for his critics to say.",
        review: ["2.1", "watch-one", "Watch a speaker read the room"],
      },
    ],
    alternate:
      "You could organize the essay around the word “your.” One paragraph could show how it credits the audience, and another could show how it quietly presents what the audience owes.",
    errors: [
      "Writing one paragraph on ethos, one on pathos, and one on logos with no link to the audience.",
      "Judging the speech instead of explaining how it works. You may do some of both if the analysis comes first.",
      "Treating the audience as “everyone in America.” He is speaking to white Southern employers.",
      "Taking “cast down your bucket” literally. It means to use what is already near.",
    ],
  }),
  frq(2, 2, {
    title: "Should we ever be told what not to do?",
    headline: "Take a position on rules that protect people from themselves.",
    kind: "Argument",
    prompt:
      "Many laws protect people from other people. Some protect people from themselves, such as laws that require seat belts or helmets. Write an essay that argues your position on whether a government should make rules to protect people from their own choices.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a clear position.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position that someone could dispute. “It depends on the situation” earns it only if you say on what it depends.",
          ),
        ],
        answer:
          "A government should protect people from their own choices only when the harm is sudden and cannot be undone, because people can learn from most mistakes but not from those that end their lives.",
        review: ["2.3", "write-it", "Write a thesis that needs a defense"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use evidence from your reading, your experience, or what you have observed.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence and not only general remarks.",
          some: "Earn the point if you also explain how some of the evidence supports your position.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports the reasoning.",
          sophistication:
            "Earn the point if the entire essay deals with the issue in depth, for example by showing where your rule is difficult to apply. One sentence that mentions the other side is not enough.",
        }),
        answer:
          "Seat belts show the case for such rules at its strongest. A driver who leaves the belt off does not decide to die. He decides that a short trip is not worth the trouble, and on most days he is right. The trouble is that he cannot learn from the one day when he is wrong. A law that makes him buckle up takes away almost nothing, two seconds and a little comfort, and it protects him at the one moment when he can no longer protect himself. The price is small, the harm is final, and so the rule is fair.\n\nNow change one part of this. A person who eats badly also risks his health, but the harm comes slowly, and there is time to change course. My grandfather was told at sixty to give up salt. He was angry, then careful, and then proud of his cooking. If a law had banned salt, he would have obeyed it or broken it, but he would not have learned to look after himself. When there is time to learn, a rule can take away the very thing that makes people wiser.\n\nSome will say that the line is not so clear. Smoking kills slowly, and yet nicotine takes away the freedom that I am trying to protect. That is true, and it shows what the rule is really about. I do not object to protection. I object to protection that treats adults as if they could never learn. Where a product is made to keep people from choosing, a law that limits it defends their freedom and does not attack it.\n\nA good government, then, is less like a parent than like a guardrail. It does not tell us where to drive. It stands at the places where a single mistake would be the last one.",
        review: ["2.2", "right-fit", "Relevant, strong, and enough"],
      },
    ],
    alternate:
      "You could argue the other side fully. Even seat-belt laws, you might say, teach people to obey instead of to think, and a free society has to accept that some people will choose badly.",
    errors: [
      "Listing rules that you like and rules that you do not, with no principle that connects them.",
      "Using “for example, drugs” with no detail. Explain which law, or tell what happened.",
      "Raising an objection and then ignoring it. Answer it, or change your claim to fit it.",
      "Ending by repeating the thesis word for word.",
    ],
  }),
];
