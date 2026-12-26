// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(8, 1, {
    title: "A very reasonable man",
    headline: "Analyze how Swift makes good manners frightening.",
    kind: "Rhetorical analysis",
    prompt:
      "In 1729, when hunger was common in Ireland and much of the land was owned by landlords who lived in England, Jonathan Swift published a pamphlet that pretended to offer a solution. The passage is spoken by an invented speaker. Read it carefully. Write an essay that analyzes the rhetorical choices Swift makes to criticize the treatment of the Irish poor.",
    blocks: [excerpts.swiftProposal],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name the choices, and say what they achieve.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Swift’s choices and his real target. “Swift uses irony and satire” does not earn it, because it does not say what they achieve.",
          ),
        ],
        answer:
          "Swift gives a monstrous plan to a speaker with perfect manners, so that his readers will recognize the voice before they reject the idea, and will have to ask why the same calm voice did not trouble them when it was only counting the poor.",
        review: ["8.2", "mask", "The speaker is not the author"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the text, such as Swift’s own words.",
          some: "Earn the point if you also explain how some of Swift’s words support your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one choice serves Swift’s purpose.",
          sophistication:
            "Earn the point if the whole essay shows a deeper understanding, for example of why a plain protest might have failed with these readers when this succeeded.",
        }),
        answer:
          "The most shocking thing about the passage is how pleasant it is. The speaker will “humbly propose” his thoughts. He hopes that they “will not be liable to the least objection.” A few lines later, he will “humbly offer” them for consideration. Before he says a single terrible thing, he has bowed twice. Swift could have made him a villain, and we would have known what to do with him. Instead, he has made him a man whom we have all met, at a meeting, with a folder. We lean in to listen, and by then it is too late.\n\nWhen the plan comes, it comes from an authority. The speaker has been “assured by a very knowing American” of his acquaintance. It is a small, sharp joke on how such men think. He does not need to have seen a hungry child, because he knows someone who has told him something. And then he lets us have the menu: “stewed, roasted, baked, or boiled.” The four words are as ordinary as a pan. They are also a complete list, and this is what makes them dreadful. Someone has thought this through. He has gone past the question of whether and has reached the question of how. The speaker never notices that he has passed anything.\n\nSwift takes care that the reader will notice, by choosing words that belong to another trade. Of the children “already computed,” some “may be reserved for breed.” “Computed” comes from a ledger, and “breed” from a farm. In the space of one sentence, a hundred and twenty thousand children have been turned into figures and then into cattle, and not one of them has been given a face. But here the irony begins to bite in a new direction. Swift’s readers would never have eaten a child. They might very well have read a report that called the poor a “burden,” and estimated the cost, and moved on. The speaker’s language is not an invention. It is their own, carried a little further down the road.\n\nThe last sentence is the moment when Swift almost takes off the mask. The food will be expensive, “and therefore very proper for landlords, who, as they have already devoured most of the parents, seem to have the best title to the children.” For the speaker, this is merely good business; he has found the right customers. But “devoured” cannot be explained away. It is the only word in the passage that treats the present as a crime. The parents have been eaten already, by rents, and slowly, and with no complaint from anyone. Beside it stands the dry little legal word “title,” which reminds us that all of this was done with the proper papers. By now, the proposal has done its work. We came in ready to be horrified by what might be done to the children, and we go out having been told what has been done to their mothers and fathers. If the first made us gasp and the second had not, then the joke, if it is one, is on us.",
        review: ["8.2", "target", "Find the target"],
      },
    ],
    alternate:
      "You could organize the essay by the kinds of language the speaker borrows: from the committee, the kitchen, the farm, and the law. Each of them has a way of making a person disappear.",
    errors: [
      "Writing as though Swift wanted the plan. Keep the speaker and the author apart in every sentence.",
      "Calling the passage “sarcastic” and moving on. Sarcasm is usually loud, and this voice is quiet.",
      "Leaving out the landlords. They are the target.",
      "Spending a page on the history of Ireland. Use only what helps to explain a choice.",
    ],
  }),
  frq(8, 2, {
    title: "The speckled ax",
    headline: "Take a position on when “good enough” is good enough.",
    kind: "Argument",
    prompt:
      "In his Autobiography, Benjamin Franklin tells of a man who wanted his ax ground until it was bright all over. When the work grew tiring, the man decided that he liked “a speckled ax best.” Write an essay that argues your position on the extent to which settling for “good enough” is wise. Use evidence from your reading, your experience, or your observations.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a position that someone could dispute.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position on when it is wise to settle. “Sometimes you should settle, and sometimes you should not” does not earn it.",
          ),
        ],
        answer:
          "It is wise to settle for good enough when we have chosen to, and never when we are only tired: the ax itself may be as speckled as we like, but the reason we give for it ought to be bright.",
        review: ["8.1", "sideways", "Coming in sideways"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence about settling for less than the best.",
          some: "Earn the point if you also explain how some of the evidence supports your view of settling for less than the best.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning.",
          sophistication:
            "Earn the point if the whole essay shows a deeper understanding, for example by asking who has to live with the result.",
        }),
        answer:
          "The man in Franklin’s story was right about the ax. An ax cuts with its edge. The rest of it can be as spotted as a trout, and the tree will still fall down. If he had said this to the smith at the start, he would have been the most sensible customer of the day. What makes him ridiculous is the timing. He finds out that he loves speckles at exactly the moment when his arms begin to hurt.\n\nSo the question is not how good the result has to be. It is when we decided. My mother is a nurse, and she sorts her work every night into what must be perfect and what must only be done. The dose of a medicine is checked, and then checked again by somebody else. The bed is made in the time that is left over, and there is often a wrinkle in it. She settled the matter years ago, when she was rested, and so at four in the morning she does not have to ask herself. If she decided each night according to how her feet felt, I would not want to be in one of those beds, however smooth.\n\nI learned the other way of doing it in a school play. I was in charge of a door. It was supposed to swing shut by itself in the second act, and it stuck. We worked on it for two afternoons, and on the third I heard myself say that a door that sticks was “actually more realistic.” Everybody agreed at once, which should have warned us. Nobody had thought so on Monday. On the night, the actor pulled, and the whole wall came with him. I have been suspicious ever since of any opinion that I form while I am holding a screwdriver.\n\nThere is a serious argument on the other side. Many people do not stop too soon. They stop too late, or cannot begin. A friend of mine has rewritten the first page of a story eleven times, and there is no second page. For her, “a speckled ax is best” would be excellent advice. But notice that she, too, has let a feeling make the decision for her. The man at the wheel obeyed his tiredness, and she obeys her fear. What would help both of them is the same thing: to say in advance what the ax is for. If it is for cutting, get the edge right and go home. If it is for hanging on a wall, keep turning.\n\nFranklin himself never did learn to put his papers away. He says so quite cheerfully. I used to think that this spoiled the story. Now I think that it is the point of it. He did not tell himself that a messy desk was better. He went on calling it a fault, and he got a great deal done with the fault still there. That is the honest way to own a speckled ax. You use it every day, and you do not pretend that you like the spots.",
        review: ["8.1", "audience", "Which one for whom?"],
      },
    ],
    alternate:
      "You could defend high standards more firmly. In work that other people depend on, such as bridges, medicines, or the news, “good enough” tends to be decided by those who will not be standing under it when it falls.",
    errors: [
      "Retelling the story of the ax. The reader has just read it.",
      "Writing about perfectionism in general. Choose one task and one moment of giving up.",
      "Praising hard work for two pages. Say what the hard work is for.",
      "Forgetting “the extent to which.” Draw the line somewhere, and defend it.",
    ],
  }),
];
