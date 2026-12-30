// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "A piece of chalk",
    headline: "Analyze how a joke about chalk becomes an argument about goodness.",
    kind: "Rhetorical analysis",
    prompt:
      "In the early 1900s, G. K. Chesterton wrote a popular weekly column for a London newspaper. The passage below is from an essay about a day that he spent drawing on the hills with colored chalks. Read the passage carefully. Write an essay that analyzes the rhetorical choices Chesterton makes to convince newspaper readers that goodness is something positive.",
    blocks: [excerpts.chestertonChalk],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name what Chesterton does and what it achieves with his readers.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Chesterton’s choices. A list of devices, such as “he uses humor and similes,” does not earn it.",
          ),
        ],
        answer:
          "Chesterton gives a moral argument to people who have not asked for one, and he wins them over by making it small: he turns goodness into a stick of white chalk, laughs at himself for losing it, and lets the reader discover, along with him, that it was under their feet all the time.",
        review: ["4.4", "redefine", "A definition can move the ground"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the essay, such as quoted words.",
          some: "Earn the point if you also explain how some of the evidence relates to your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports the reasoning, and how more than one choice serves Chesterton’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example of how the comedy and the seriousness depend on each other.",
        }),
        answer:
          "Chesterton begins with a claim that sounds like a riddle: “white is a colour.” He knows what his readers will answer. White is what the paper is before you draw. So he takes that answer away first. White is “not a mere absence of colour; it is a shining and affirmative thing, as fierce as red, as definite as black.” The two similes are chosen with care, because nobody doubts that red and black are something. By placing white between them, he lends it their strength. He is still talking about drawing, and no reader has any reason to resist him.\n\nThen the same sentence comes back with a different subject. “Virtue is not the absence of vices”; “virtue is a vivid and separate thing.” The pattern “is not … is” has already been accepted once, and so it is easier to accept again. This is the center of the argument, and he does not stay there long. He gives virtue the plainest company he can find, “pain or a particular smell,” and calls mercy “a plain and positive thing like the sun, which one has either seen or not seen.” A preacher might have said that virtue is holy. Chesterton says that it is noticeable. For readers who are tired of being told what not to do, that is a surprising and cheerful way to hear about being good.\n\nHaving said the serious thing, he makes himself ridiculous. He sits “in a sort of despair” over a missing stick of chalk, and then he roars with laughter until “the cows stared at me and called a committee.” The joke matters. A man who has just explained virtue could easily seem to be above his audience. A man who has been judged by a committee of cows cannot. The comedy buys back their trust just before he asks for it one last time.\n\nFor the ending is also the proof. He has no white chalk, and he is “sitting on an immense warehouse” of it. The landscape is “made entirely out of white chalk.” He does not explain what this means, and he does not have to, because he has already told us what white stands for. If white is goodness, then goodness is not rare or far away. It is what we have been sitting on. The last two sentences bring the largest words in the passage, “tradition” and “civilisation,” down to the smallest: “It is a piece of chalk.” The reader arrives at the moral alone, a second before the writer stops, and an idea that we find for ourselves is difficult to argue with.",
        review: ["4.1", "endings", "An ending should add something"],
      },
    ],
    alternate:
      "You could build the essay on the journey of one object. The chalk is a tool, then a symbol, then a joke, and at last the ground itself, and each change brings the reader closer to the claim.",
    errors: [
      "Writing that the essay is about art. Ask what the art stands for.",
      "Calling the cows “funny” and moving on. Explain what the joke does at that point in the argument.",
      "Omitting the last paragraph of the passage. It is where the argument is won.",
      "Agreeing or disagreeing with Chesterton about virtue. This essay is about how he persuades.",
    ],
  }),
  frq(4, 2, {
    title: "The price of a thing",
    headline: "Take a position on what it means for something to cost too much.",
    kind: "Argument",
    prompt:
      "In Walden (1854), Henry David Thoreau wrote that “the cost of a thing is the amount of what I will call life which is required to be exchanged for it, immediately or in the long run.” Write an essay that argues your position on the extent to which Thoreau’s idea of cost is a useful guide for making decisions today. Use evidence from your reading, your experience, or your observations.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a position on how useful Thoreau’s idea is.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position that you can defend. “Thoreau’s idea has good and bad sides” does not earn it, and neither does repeating the quotation.",
          ),
        ],
        answer:
          "Thoreau’s idea is the best question to ask before we buy something and the wrong one to ask before we love something: it exposes the hidden price of things, but it cannot measure the time that we are glad to give.",
        review: ["4.2", "choose", "Open and closed theses"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence that bears on the topic.",
          some: "Earn the point if you also explain how some of the evidence supports your position.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by exploring where Thoreau’s idea stops working, and why.",
        }),
        answer:
          "My cousin works in a warehouse, and last spring he wanted a pair of shoes that cost 180 dollars. He earns 15 dollars an hour, and after taxes it is closer to 12. He did the sum on the back of a receipt: fifteen hours. That is two shifts of lifting other people’s boxes. He put the shoes back. Nothing about them had changed, and the price tag was the same. What had changed was the unit. Dollars are easy to spend because they do not look like anything. Hours look like Tuesday and Wednesday.\n\nThis is what Thoreau’s idea does well. It translates a price into a language that we cannot ignore. It works just as well on things that seem to have no price at all. A free app costs nothing in dollars. If it takes forty minutes of every day, it costs ten days of each year, and nobody would agree to that if it were printed on the screen. The companies that make such things understand Thoreau perfectly. They have stopped asking for our money, because they know that we guard it, and they ask for our time, because we do not.\n\nBut there is a word hidden in his definition, and the word is “exchanged.” It imagines life as a purse, from which we pay out hours until it is empty. Some hours are like that. Others are not. When my grandmother was ill, my mother drove ninety minutes to see her every Sunday for two years. By Thoreau’s measure, the visits cost her about thirteen days of driving. I once said something like this to my mother, and she looked at me as if I had told her the price of air. She had not exchanged those Sundays for anything. They were the thing itself. To ask what they cost is to mistake a life for a shopping trip.\n\nSo the question should come with a rule about where to use it. If I am giving time in order to get something, I should count the hours, because someone is hoping that I will not. If the time is what I want, counting it is a way to spoil it. Thoreau seems to have known this. He counted every cent of the lumber in his house, down to the nails, and he did it so that he could sit in the doorway on a summer morning and not count anything at all.",
        review: ["4.4", "use-it", "Define only what you need"],
      },
    ],
    alternate:
      "You could disagree more strongly. For someone who loves the work, those years are not taken from life. They are life, and Thoreau’s sum has the sign wrong. A teacher, a cook, or a musician would make good evidence.",
    errors: [
      "Explaining what Thoreau meant for a whole page. One sentence is enough, and then argue.",
      "Using only general evidence, such as “people today are busy.” Choose one person and one price.",
      "Forgetting the words “the extent to which.” They invite you to say where the idea works and where it does not.",
      "Defining “cost” with a dictionary. The prompt has already given you a better definition.",
    ],
  }),
];
