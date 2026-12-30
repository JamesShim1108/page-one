// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "Douglass explains why he will write",
    headline: "Analyze how a writer defends his decision to tell his own story.",
    kind: "Rhetorical analysis",
    prompt:
      "In 1855, Frederick Douglass agreed to write a second book about his life in slavery. In a letter to his editor, which was printed at the front of the book, he explained his reasons. Read the passage carefully. Write an essay that analyzes the rhetorical choices Douglass makes to convince readers that he has good reasons to write about himself.",
    blocks: [excerpts.douglassLetter],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name what Douglass does and what it achieves for these readers.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Douglass’s choices. A thesis that only repeats the prompt or lists devices with no purpose does not earn it.",
          ),
        ],
        answer:
          "Douglass persuades readers that his book is a duty and not a boast. He denies any interest in fame, and then he turns the public debate over slavery into a trial at which silence would be a crime.",
        review: ["1.1", "exigence-purpose", "Exigence and purpose"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the letter, such as quoted words.",
          some: "Earn the point if you also explain how some of the evidence relates to your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports the reasoning, and how more than one choice serves Douglass’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by explaining the tension in having to be modest and to defend yourself at once. One good sentence is not enough.",
        }),
        answer:
          "Douglass knows that a man who writes about himself may seem vain. He meets this charge at once. His book, he says, is “not to illustrate any heroic achievements of a man, but to vindicate a just and beneficent principle.” By placing the denial first, he takes the objection away from readers before they can raise it. The words “the whole human family” then widen the subject. A reader who would not care about one man’s story may care about a principle that includes himself.\n\nHe then turns the debate into a trial. Slavery, he writes, is “at the bar of public opinion,” and the judge is “the whole civilized world.” The metaphor gives everyone a part. Readers are now a jury, and a jury has a duty to hear the evidence. Douglass becomes a witness. This is why facts “can scarcely be innocently withheld”: in a courtroom, a witness who remains silent is guilty of something. What looked like pride now looks like an obligation.\n\nIn the second paragraph, he makes the trial personal. “Not only is slavery on trial,” he says, “but unfortunately, the enslaved people are also on trial.” He repeats the insults that are made against them, that they are “so low in the scale of humanity.” He does not answer the insults, because he does not need to. The balanced and careful sentences in which he reports them are the answer. If a friend wrote the book for him, that proof would be lost.\n\nSo the letter does more than explain a decision. Douglass has to be modest enough to be trusted and forceful enough to be believed. He finds a way to be both by speaking as a witness.",
        review: ["1.3", "shape", "The shape of a paragraph"],
      },
    ],
    alternate:
      "You could organize the essay by audience instead. One paragraph could explain how he answers readers who suspect him of vanity, and another could explain how he answers those who believe that enslaved people are inferior.",
    errors: [
      "Summarizing the letter. Explain what each choice does to the reader.",
      "Listing devices, such as “he uses metaphor, diction, and tone,” with no purpose.",
      "Reading “on trial” as a real court case. It is a metaphor for public debate.",
      "Leaving a quotation without a sentence that explains it.",
    ],
  }),
  frq(1, 2, {
    title: "Is it better to be bored?",
    headline: "Take a position, and defend it with evidence of your own.",
    kind: "Argument",
    prompt:
      "Many people now fill every spare minute with a phone, a song, or a game. Some say that this is a good use of time that used to be wasted. Others say that boredom has a value that we are losing. Write an essay that argues your position on the value of boredom.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a clear position.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position that someone could dispute. “There are good and bad sides to boredom” does not earn it unless you say which matters more, and why.",
          ),
        ],
        answer:
          "Boredom is unpleasant, but it is worth keeping, because an empty hour forces us to decide what we want to do instead of accepting what is put in front of us.",
        review: ["1.2", "claim-or-fact", "What makes a sentence a claim"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use evidence from your reading, your experience, or what you have observed.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence, such as a real event, a person, or a book, and not only general remarks.",
          some: "Earn the point if you also explain how some of the evidence supports your position.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports the reasoning.",
          sophistication:
            "Earn the point if the entire essay deals with the issue in depth, for example by weighing when boredom does harm. One sentence that mentions the other side is not enough.",
        }),
        answer:
          "When I was eleven, a storm cut off our power for two days. For the first few hours, my brother and I complained. By evening, we had made a board game from a cereal box, with rules that we argued over until midnight. We had owned better games for years. What we had lacked was a reason to make one. With nothing to choose from, we had to ask what we would enjoy, and that question is one that a phone answers before we can ask it.\n\nThe same is true of larger things. Many writers and scientists have said that their best ideas came on walks or in the bath, and not at a desk. A walk does not give anyone an idea. It leaves the mind free to return to a problem that it has not finished. If every walk is filled with a podcast, the mind is always receiving, and it has no time to use what it has received.\n\nIt is true that not all boredom is useful. A worker who repeats one motion for ten hours is bored and gains nothing from it. But that worker is not free to do anything else, and that is the difference. The boredom that is worth keeping is the kind that comes with freedom: an empty afternoon and no instructions.\n\nSo the question is not how to waste less time. It is who decides how our time is spent. A person who can never be bored has handed that decision to someone else.",
        review: ["1.3", "shape", "The shape of a paragraph"],
      },
    ],
    alternate:
      "The opposite position can earn every point as well. You could argue that boredom is mostly a burden for people with little freedom, and that praise of it comes from people who have a choice.",
    errors: [
      "Refusing to choose. The essay asks for your position.",
      "Using evidence such as “studies show” with no study. A true small example is stronger.",
      "Telling a story and never saying what it proves.",
      "Adding a last-minute sentence about the other side in the hope of the sophistication point.",
    ],
  }),
];
