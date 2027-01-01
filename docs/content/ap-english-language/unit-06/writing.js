// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "What is school for?",
    headline: "Write a synthesis essay with six sources on the purpose of education.",
    kind: "Synthesis",
    prompt:
      "People have never agreed on what a school should prepare its students to do. Read the six sources carefully. Then write an essay that develops your position on what the main purpose of a high school education should be. Use at least three of the sources, and say clearly which one you are using, for example “(Source A).” Allow 15 minutes for reading and 40 minutes for writing.",
    blocks: [
      excerpts.schoolWashington,
      excerpts.schoolDuBois,
      excerpts.schoolHuxley,
      excerpts.schoolDewey,
      excerpts.schoolPay,
      excerpts.schoolThoreau,
    ],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a position that someone could dispute.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position on the main purpose of a high school education. “School is useful in many different ways” does not earn it.",
          ),
        ],
        answer:
          "A high school should teach students to use what they know, not because work matters more than wisdom, but because an idea that we have never had to use is one that we do not yet understand.",
        review: ["6.2", "combine", "Do not line them up"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you use evidence from at least two sources that bears on the topic.",
          some: "Earn the point if you use at least three sources and explain how some of the evidence relates to your thesis.",
          line: "Earn the point if specific evidence from at least three sources supports every claim in one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence from your sources supports your reasoning.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by showing that Washington and Du Bois were answering different questions as well as disagreeing.",
        }),
        answer:
          "When Booker T. Washington looked for the saddest thing he had seen in a month of travel, he did not choose hunger. He chose a young man in a dirty cabin with weeds in the yard, “engaged in studying a French grammar” (Source A). It is easy to read this as a complaint about French. I think that it is a complaint about distance. The rules were in the book, the weeds were in the garden, and nothing had taught the young man that there might be a road between them. A school should build that road. This is its main work, and the subject hardly matters.\n\nW. E. B. Du Bois would object, and his objection is the best one. The goal of a true college, he says, is “not to earn meat, but to know the end and aim of that life which meat nourishes” (Source B). He is afraid that schools will teach people how to make a living and forget to ask what the living is for. A school that did so would deserve his anger. But look at what he is asking for. He does not want students to be able to repeat what Plato said about the purpose of life. He wants them to know the purpose of their own. That is also a type of use, and it is the hardest kind. Washington’s student could not use his grammar to clean a yard. A student who has memorized Plato and cannot tell you why he gets up in the morning has the same trouble on a higher floor.\n\nIf use is the test, then the way we teach matters as much as what we teach. John Dewey once went looking for school desks, and a dealer told him that he wanted something “at which the children may work,” while the ones for sale were “all for listening” (Source D). More than a century later, most of the desks that I have sat in were built by that dealer’s grandchildren. Listening is how we meet an idea. It is not how we find out whether we have understood it. Thoreau makes the same point with a knife. One boy digs the ore and makes a blade; the other hears lectures on metals and is given a blade by his father (Source F). Only the first one knows which parts of the lecture were true.\n\nSomeone may say that all of this is a luxury, since what students need is a diploma. The numbers are serious. In 2025, a worker with a four-year degree earned a median of $1,578 a week, and one with only a high school diploma earned $966 (Source E). I would not tell anyone to ignore six hundred dollars. But a graph like this tells us what employers pay for and not why they pay for it. If the degree were only a piece of paper, it would be cheaper to print more of them. What they hope to buy is a person who can meet a new problem and do something about it. That is just what Huxley meant when he compared life with a game of chess, against a player who “never overlooks a mistake” (Source C). You cannot learn chess by listening, either. Sooner or later you have to put your hand on a piece and move it, and it is better to lose your first games in a classroom, where the other player is still willing to give the piece back.",
        review: ["6.2", "combine", "Do not line them up"],
      },
    ],
    alternate:
      "You could defend Du Bois. Pay and practical skill (Sources A, E) can be learned on the job, and school may be the only time in life when a person is free to ask what a job is for. You would then have to answer Thoreau, who thinks that life is a better teacher of this than any school.",
    errors: [
      "Writing a paragraph on each source in order. Give each paragraph a claim of your own.",
      "Treating Washington and Du Bois as simple opposites. Explain what each one was afraid of.",
      "Stating that the graph proves that college causes higher pay. It shows that the two go together.",
      "Using Huxley’s chess game without explaining what the rules stand for.",
    ],
  }),
  frq(6, 2, {
    title: "Help that comes too late",
    headline: "Analyze how Johnson rejects a lord’s patronage in a restrained tone.",
    kind: "Rhetorical analysis",
    prompt:
      "In 1755, after seven years of work, Samuel Johnson was about to publish his great English dictionary. Lord Chesterfield, who had ignored him for most of that time, now praised the work in public, perhaps in the hope that Johnson would dedicate it to him. Johnson sent this reply. Read the passage carefully. Write an essay that analyzes the rhetorical choices Johnson makes to refuse Chesterfield’s favor.",
    blocks: [excerpts.johnsonLetter],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name the choices, and say what they achieve.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Johnson’s choices and what they achieve. “Johnson uses tone and a metaphor to refuse” does not earn it, because it does not say what type of refusal this is.",
          ),
        ],
        answer:
          "Johnson keeps every form of politeness and empties each one of its meaning, so that Chesterfield is dismissed in the very language that a servant would use to thank him.",
        review: ["6.3", "name", "Find a word for it"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the text, such as Johnson’s own words.",
          some: "Earn the point if you also explain how some of Johnson’s words support your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one choice serves Johnson’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example of how a poor writer can claim the higher place without ever saying so.",
        }),
        answer:
          "The first thing to notice in this letter is how well it behaves. Johnson calls Chesterfield “my Lord” and speaks of the notice that he has “been pleased to take.” There is not a rude word in it. If a servant had glanced at it on the way upstairs, he would have thought that it was a letter of thanks. That is the trap. Johnson has understood that an insult can be discarded, and that perfect manners have to be read to the end.\n\nHe begins with a number. “Seven years, my Lord, have now past.” It is a plain fact, and Chesterfield cannot dispute it. Then he puts beside those years a list of what they might have contained: “one act of assistance, one word of encouragement, or one smile of favour.” The list goes downhill. An act would have cost money, a word would have cost breath, and a smile would have cost nothing at all. By the time we reach the smile, we have learned how little Johnson would have settled for, and that he did not get even this. He says that it is “useless to complain” of his difficulties. The sentence complains of them with great skill, but it is always about the work, so that he never seems to be asking for pity.\n\nThen the tone turns from grave to deadly. “Is not a Patron, my Lord, one who looks with unconcern on a man struggling for life in the water, and, when he has reached ground, encumbers him with help?” It is put as a question, as if Johnson were a humble man asking a great one for the meaning of a word. And of course he is the man who has just written the dictionary. He knows what a patron is. He is offering Chesterfield a definition, and inviting him to find his own face in it. The verb does the cruelest work. We expect a patron to offer help, or to give it. This one “encumbers” with it. The help itself has become a wet coat on a tired swimmer.\n\nAfter the joke, he could have stopped. The last sentence is the one that lasts, because here the voice drops. The help has been delayed “till I am indifferent, and cannot enjoy it; till I am solitary, and cannot impart it; till I am known, and do not want it.” The three clauses are built alike, like doors closing down a hall. But they are not equal. The first is cool, and the third is proud. The one in the middle is neither. “Solitary” means that his wife is dead, and that there is nobody left at home to tell. He does not explain it. He lets a stranger’s flattery stand for a moment next to that word, and then he walks on to his fame. A man who can say so much in so few words is not asking for a place in anyone’s outer room. He has shown Chesterfield what he would have been the patron of, and he has shown it, with every courtesy, at the door.",
        review: ["6.3", "shift", "Follow the turns"],
      },
    ],
    alternate:
      "You could organize the essay by the roles that Johnson plays: the man waiting in the hall, the man in the water, and the man who no longer needs a boat. Each picture gives Chesterfield less power than the one before.",
    errors: [
      "Calling the tone “angry.” The anger is held in by good manners, and that is what makes it work.",
      "Retelling the story of the dictionary for a paragraph. The prompt has already given it.",
      "Naming the drowning man as a metaphor and moving on. Ask what the word “encumbers” does.",
      "Passing over “solitary.” The note tells you what it means, and it changes the entire letter.",
    ],
  }),
];
