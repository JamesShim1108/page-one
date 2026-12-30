import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const w = stimulus(excerpts.swiftProposal);

export const bank = build("8.2", [
  question(
    "notice",
    7,
    "easy",
    "What is verbal irony?",
    [
      [
        "Saying something that is false because you do not know the facts",
        "This is a mistake.",
      ],
      ["Saying one thing in a way that lets the reader see that you mean another", null],
      [
        "Saying the same thing twice in order to make it sound more important",
        "This is repetition.",
      ],
      [
        "Saying something cruel about a person who is not in the room to answer it",
        "This is only an insult.",
      ],
    ],
    "A",
    "The writer and the reader share a secret, and the words on the page do not say it.",
    "What must the reader notice for irony to work?",
  ),
  question(
    "notice",
    7,
    "easy",
    "What does the speaker in Swift’s essay claim to be offering?",
    [
      ["a poem about the sad condition of the poor", "He says that he has a plan."],
      [
        "a letter of complaint to one particular landlord",
        "He speaks of landlords in general.",
      ],
      [
        "a report on the kinds of food that people eat in London",
        "London is only where his friend lives.",
      ],
      ["a practical proposal for the public to consider", null],
    ],
    "C",
    "He says “humbly propose” and “publick consideration.” These are the words of a man who writes to officials.",
    "What does the word “propose” tell you?",
    w,
  ),
  question(
    "mask",
    7,
    "easy",
    "In satire, who is the speaker?",
    [
      ["often an invented person whose views the author wants us to reject", null],
      [
        "always the author, saying exactly what he or she believes",
        "The speaker often believes what the author hates.",
      ],
      [
        "a character who appears only in the last paragraph",
        "The speaker is there from the beginning.",
      ],
      ["the person whom the author admires the most", "It is usually the opposite."],
    ],
    "B",
    "Swift the author is horrified by the way Ireland is treated. His speaker is not horrified at all, and that is the point.",
    "Would Swift want to have dinner with this man?",
  ),
  question(
    "mask",
    7,
    "medium",
    "How do words such as “stewed, roasted, baked, or boiled” affect the passage?",
    [
      [
        "They show that Swift was well known for his skill as a cook.",
        "The words belong to the speaker’s mask.",
      ],
      [
        "They make the plan sound like a joke told by a child.",
        "The voice is that of a calm adult.",
      ],
      ["They describe a horror in the everyday language of a kitchen.", null],
      [
        "They show that the speaker is ashamed of what he is about to say.",
        "He shows no shame.",
      ],
    ],
    "D",
    "The calm list is worse than any cry. The speaker has thought about the recipe rather than about the child.",
    "Where do you usually meet these words?",
    w,
  ),
  question(
    "target",
    7,
    "medium",
    "“I grant this food will be somewhat dear, and therefore very proper for landlords, who, as they have already devoured most of the parents, seem to have the best title to the children.” What is Swift’s real charge?",
    [
      [
        "That food has become too expensive for people who own land",
        "He says that landlords can afford it.",
      ],
      [
        "That parents in Ireland have stopped taking care of their children",
        "He blames the landlords.",
      ],
      [
        "That landlords in Ireland have better manners than their tenants",
        "Good manners are part of the joke, not the charge.",
      ],
      ["That landlords have been destroying the poor for a long time", null],
    ],
    "A",
    "“Devoured” is a metaphor for the parents and a plan for the children. For a moment, the mask slips, and we see whom Swift is angry with.",
    "In what sense have the landlords already eaten the parents?",
    w,
  ),
  question(
    "notice",
    7,
    "medium",
    "Which phrase does the most to make the speaker seem modest and reasonable?",
    [
      ["“twenty thousand”", "This is a number, and it makes him sound exact."],
      ["“humbly propose my own thoughts”", null],
      ["“a young healthy child”", "This names the subject of the plan."],
      ["“devoured most of the parents”", "This is the least modest phrase of all."],
    ],
    "A",
    "The more polite he is, the more terrible the plan seems. Swift needs both.",
    "Which phrase sounds like a man with his hat in his hand?",
    w,
  ),
  question(
    "target",
    7,
    "medium",
    "Late in the essay, the speaker says, “let no man talk to me of other expedients,” and then lists such things as taxing absent landlords and teaching them “one degree of mercy.” What does this list do?",
    [
      [
        "It proves that the speaker has read a great deal about taxes.",
        "His learning is not the point.",
      ],
      [
        "It shows that Swift had no ideas of his own about how to help.",
        "These are his ideas.",
      ],
      [
        "It lets Swift slip his real proposals in by having the speaker refuse them.",
        null,
      ],
      [
        "It makes the essay longer, so that it will look more like a serious report.",
        "The list has a purpose of its own.",
      ],
    ],
    "D",
    "The speaker waves away everything sensible. We are meant to pick it up.",
    "Which seems more reasonable to you, the plan or the things that he refuses to discuss?",
    w,
  ),
  question(
    "mask",
    8,
    "medium",
    "A writer wants to use irony to criticize a school rule that gives students three minutes for lunch. Which sentence best accomplishes this goal?",
    [
      [
        "“Three minutes is generous; a careful student can swallow an apple whole in two.”",
        null,
      ],
      [
        "“I am being ironic, but I think that three minutes for lunch is a very good idea.”",
        "Irony that is explained is dead.",
      ],
      [
        "“The person who made this rule must be an idiot, and everyone knows it.”",
        "This is an insult.",
      ],
      [
        "“Three minutes for lunch is the worst rule in the whole history of schools.”",
        "This is direct, and it exaggerates.",
      ],
    ],
    "C",
    "The voice is calm and helpful. The picture it paints does all the work.",
    "Which one keeps a straight face?",
  ),
  question(
    "target",
    7,
    "hard",
    "Swift could have written, “The rich treat the Irish poor like animals, and it must stop.” What does he gain by using irony instead?",
    [
      [
        "He makes sure that no reader will ever misunderstand him.",
        "Irony is easier to misunderstand.",
      ],
      [
        "He makes readers feel the horror first and then find out that they have been living with it.",
        null,
      ],
      [
        "He avoids having to know any facts about the condition of the country.",
        "The essay is full of figures.",
      ],
      [
        "He shows that he does not think that the problem is really very serious.",
        "He thinks that it is extremely serious.",
      ],
    ],
    "A",
    "A reader can agree with a complaint and turn the page. Here, the reader is shocked by the plan, and then must ask why the real situation did not shock him.",
    "What does the reader have to do for himself that a plain statement would have done for him?",
    w,
  ),
  question(
    "notice",
    7,
    "hard",
    "A reader finishes a satire and says, “I agree with every word of the speaker.” What is the most likely explanation?",
    [
      [
        "The satire was perfect, because its purpose is to make us agree with the speaker.",
        "The speaker is usually the target.",
      ],
      [
        "The satire was too short, since irony can be used only in very long works.",
        "A single sentence can be ironic.",
      ],
      [
        "The reader has understood it better than the author, who was hiding his true opinion.",
        "The author’s view is simply what was missed.",
      ],
      ["The reader missed the signs, or the writer did not give enough of them.", null],
    ],
    "B",
    "Irony depends on a gap between what is said and what the audience believes. If the reader does not share the values, there is no gap to see.",
    "What did the reader fail to notice?",
  ),
]);
