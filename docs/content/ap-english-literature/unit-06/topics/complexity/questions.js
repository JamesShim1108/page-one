import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const s = stimulus(excerpts.macbethIf);
const c = stimulus(excerpts.gatsbyCareless);

export const bank = build("6.5", [
  question(
    "complex",
    7,
    "easy",
    "Which thesis has the most room for complexity?",
    [
      [
        "Macbeth is an evil man who kills his king and takes the throne for himself.",
        "This leaves nothing to explore.",
      ],
      [
        "Macbeth knows exactly why he should not kill, and his knowing makes the killing worse.",
        null,
      ],
      ["Macbeth is a tragedy that Shakespeare wrote in about 1606.", "This is a fact."],
      [
        "Macbeth is interesting because he does many different things.",
        "This does not address what they mean.",
      ],
    ],
    "A",
    "It holds two things together: he understands, and he does it. An essay can walk back and forth between them.",
    "Which one has a tension in it?",
  ),
  question(
    "choose",
    7,
    "easy",
    "The literary argument question on the exam provides a prompt but no passage. What must the student supply?",
    [
      ["a printed copy of the novel or the play", "You may not bring one."],
      [
        "a list of quotations that you have learned by heart",
        "Exact quotations help but are not needed.",
      ],
      [
        "the name of the critic whom you agree with most, and of the book he wrote",
        "You do not need a critic.",
      ],
      ["a longer work that you know well enough to discuss in detail", null],
    ],
    "A",
    "You may refer to scenes, choices, and turning points in your own words. What matters is that they are specific and that you explain them.",
    "What will you have in your head when you open the booklet?",
  ),
  question(
    "choose",
    7,
    "easy",
    "Which is the best way to prepare a work for the third essay?",
    [
      ["Know five or six scenes well enough to say why each one matters.", null],
      [
        "Learn the name of every character, including the ones who do not speak.",
        "Names alone will not make an argument.",
      ],
      [
        "Read a summary on the night before the exam.",
        "A summary indicates what happens rather than how.",
      ],
      [
        "Write out one perfect essay and use it whatever the question is.",
        "Readers can tell when an essay does not answer the question.",
      ],
    ],
    "B",
    "A few scenes that you understand well can be turned to fit almost any question.",
    "What could you use for a question about guilt, and also for one about ambition?",
  ),
  question(
    "complex",
    7,
    "medium",
    "A question asks how a character’s “inner conflict” adds to the meaning of a work. Which use of this soliloquy is best?",
    [
      [
        "It proves that Macbeth talks to himself when he is alone.",
        "This describes any soliloquy.",
      ],
      [
        "It is a long speech with many metaphors, such as the babe, the horse, and the cup.",
        "This lists images and does not use them.",
      ],
      [
        "It lets us hear him lose an argument with himself and then ignore the result.",
        null,
      ],
      [
        "It shows that Macbeth has changed his mind by the end of the speech, and so the conflict is over.",
        "His wife changes it back, and the conflict goes on.",
      ],
    ],
    "D",
    "It says what type of conflict this is. His mind is not divided about what is right. It is divided about whether that will stop him.",
    "Which side wins the argument? Which side wins the play?",
    s,
  ),
  question(
    "complex",
    7,
    "medium",
    "A student’s thesis is that Tom and Daisy are villains. How could the student use Nick’s remark that what Tom had done “was, to him, entirely justified”?",
    [
      [
        "Leave it out, because it makes Tom seem better than he is.",
        "Hiding a line weakens an essay.",
      ],
      [
        "Say that Nick is wrong here, because no real villain could ever think that what he had done was right.",
        "Most of them do.",
      ],
      [
        "Change the subject to Gatsby, who is the main character.",
        "This leaves the problem where it was.",
      ],
      [
        "Argue that this is what makes them dangerous: they do harm and do not know that they have done it.",
        null,
      ],
    ],
    "A",
    "The line that seemed to be against the thesis turns out to deepen it. “Careless” means that they never looked.",
    "Is a person who feels no guilt less dangerous, or more?",
    c,
  ),
  question(
    "step",
    7,
    "medium",
    "An essay argues that a house in a novel stands for the family’s pride. Which order of paragraphs builds the best line of reasoning?",
    [
      [
        "the kitchen, the bedroom, the garden, and the roof",
        "This is a tour rather than an argument.",
      ],
      ["the house admired, the house neglected, and the house sold to a stranger", null],
      [
        "a paragraph for each member of the family, from the oldest to the youngest",
        "The order comes from birthdays.",
      ],
      [
        "the author’s life, the date of the novel, and the kind of house that people built then",
        "None of these is a claim about the novel.",
      ],
    ],
    "A",
    "Each stage changes what the pride is worth. The order follows the meaning.",
    "Which order could not be shuffled without harm?",
  ),
  question(
    "step",
    7,
    "medium",
    "Which sentence would best begin the second body paragraph of an essay on Macbeth’s guilt?",
    [
      [
        "Another example of Macbeth’s guilt is when he sees a ghost at dinner.",
        "“Another example” shows a list rather than a step.",
      ],
      [
        "In Act 3, Scene 4, Macbeth holds a banquet in his castle for the lords of Scotland.",
        "This begins a summary.",
      ],
      [
        "Once the murder is done, the guilt that he could once argue with begins to answer him in pictures.",
        null,
      ],
      [
        "Guilt is a feeling that many people have after they have done something wrong.",
        "This is a remark about people in general.",
      ],
    ],
    "A",
    "“Once” and “begins” show that the argument has moved. The first paragraph was about words, and this one will be about visions.",
    "Which one indicates what the last paragraph was about?",
  ),
  question(
    "choose",
    7,
    "medium",
    "A student has written a page on The Great Gatsby that only summarizes the plot. What is the most efficient way to improve it?",
    [
      [
        "After each event, add a sentence that says what it shows about your claim.",
        null,
      ],
      [
        "Cross out the title of the novel and begin again with a different work.",
        "There is no time, and the habit would remain.",
      ],
      [
        "Copy the prompt again at the bottom of the page, so that the reader will not forget it.",
        "This adds nothing.",
      ],
      [
        "Add three more events, so that the summary will be complete.",
        "This makes the problem larger.",
      ],
    ],
    "D",
    "Events are evidence. They only need somebody to say what they are evidence of.",
    "What is missing between one event and the next?",
  ),
  question(
    "complex",
    7,
    "hard",
    "Which of the following conclusions adds the most to an essay on Macbeth?",
    [
      [
        "In conclusion, I have shown that Macbeth is a complex character with an inner conflict.",
        "This repeats the task.",
      ],
      [
        "Shakespeare leaves us with an uncomfortable thought: to see clearly what is wrong may be the least that is asked of us.",
        null,
      ],
      [
        "In conclusion, Macbeth is one of the greatest plays that have ever been written.",
        "This is praise rather than an idea.",
      ],
      [
        "In conclusion, people should not be too ambitious, because it can lead to trouble.",
        "This turns a tragedy into a proverb.",
      ],
    ],
    "C",
    "It grows out of the argument, that knowledge did not stop him, and it opens onto something larger without preaching.",
    "Which one could be written only by someone who had read this essay?",
    s,
  ),
  question(
    "step",
    7,
    "hard",
    "A student writes about The Great Gatsby: “Nick calls them 'careless.' This word shows that they do not care. This is important, because carelessness is a theme.” How could the commentary be improved?",
    [
      [
        "Add a dictionary definition of the word “careless.”",
        "The meaning of the word is not in doubt.",
      ],
      [
        "Add two more quotations in which other characters use the word.",
        "More evidence would not make up for thin commentary.",
      ],
      [
        "Take out the quotation, because one word is too short to discuss.",
        "A single word is often the best thing to quote.",
      ],
      [
        "Ask what kind of word it is: we use “careless” of spilled milk, and here someone has died.",
        null,
      ],
    ],
    "A",
    "The gap between the small word and the large harm is where the meaning is. Nick may be showing how they would describe it themselves.",
    "What do we usually call “careless”?",
    c,
  ),
]);
