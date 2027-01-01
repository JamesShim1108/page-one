import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const james = stimulus(excerpts.jamesArt);
const library = stimulus(excerpts.draftLibrary);
const hat = stimulus(excerpts.chestertonHat);

export const bank = build("2.2", [
  question(
    "jobs",
    3,
    "easy",
    "“A light-year is about six trillion miles, or far enough to circle Earth 236 million times.” What is the main function of this evidence?",
    [
      ["Clarifying a hard idea", null],
      ["Setting a sad mood", "Nothing in it is sad."],
      ["Giving an expert’s opinion", "No expert is named."],
      ["Admitting a weakness", "The writer gives up no ground."],
    ],
    "C",
    "It turns a huge number into something that we can try to picture.",
    "Determine what the reader understands now that he or she did not before.",
  ),
  question(
    "right-fit",
    3,
    "easy",
    "Which piece of evidence is relevant to the claim that a town’s bus service is too slow?",
    [
      ["The buses were painted blue in 2018.", "Color is unrelated to speed."],
      [
        "The bus drivers are friendly and helpful.",
        "This concerns service but not about speed.",
      ],
      ["A trip that takes 12 minutes by car takes 55 by bus.", null],
      [
        "The town has more people and more cars than it did in 1990.",
        "This does not show how fast the buses are.",
      ],
    ],
    "B",
    "It measures the very thing that the claim is about.",
    "Repeat the key word of the claim: slow.",
  ),
  question(
    "right-fit",
    4,
    "easy",
    "When is evidence sufficient?",
    [
      ["When it fills at least one full page", "Length is not the test."],
      [
        "When it comes from at least five different books",
        "The number of sources is not the test.",
      ],
      [
        "When the writer cannot find any more",
        "A search can end before there is enough.",
      ],
      ["When its amount and quality support the claim", null],
    ],
    "C",
    "Both matter: enough of it, and good enough.",
    "The word means “enough for the purpose.”",
  ),
  question(
    "see-it",
    3,
    "medium",
    "What claim do James’s examples of logic and ethics support?",
    [
      [
        "Teachers should study logic and ethics before psychology.",
        "He gives no order in which to study.",
      ],
      ["Knowing a science does not by itself make a person good at an art.", null],
      [
        "Logic and ethics are not real sciences.",
        "He raises a doubt about ethics in passing, but it is not his point.",
      ],
      [
        "Most teachers do not reason or behave as well as they think they do.",
        "He does not criticize them.",
      ],
    ],
    "C",
    "People can study the rules of reasoning and still reason badly. In the same way, a teacher can know psychology and teach badly.",
    "Find the general statement just before the examples.",
    james,
  ),
  question(
    "see-it",
    3,
    "medium",
    "Why are these examples a good choice for an audience of teachers?",
    [
      [
        "They come from new experiments that only James has seen.",
        "They come from common experience.",
      ],
      [
        "They show that James knows more than the teachers do.",
        "He does not use them to show off.",
      ],
      ["They are easy to check against ordinary life.", null],
      [
        "They prove that teaching requires no training.",
        "He says only that science does not give ready-made methods.",
      ],
    ],
    "D",
    "Everyone has met a clever person who acts foolishly, so the audience can agree at once.",
    "Determine how a listener would know that they are true.",
    james,
  ),
  question(
    "jobs",
    3,
    "medium",
    "Chesterton says that “the same people run much faster in games and sports.” What does this evidence do for his argument?",
    [
      ["It shows that running itself is not what makes chasing a hat unpleasant.", null],
      [
        "It shows that athletes should wear hats that fit them better.",
        "He gives no such advice.",
      ],
      [
        "It shows that sports are more important than hats are.",
        "He does not rank them.",
      ],
      [
        "It shows that people who play games are never embarrassed.",
        "He speaks of being tired rather than of being embarrassed.",
      ],
    ],
    "D",
    "If people gladly run in a game, then the dislike must come from somewhere else: how they feel about it.",
    "He is knocking down one possible reason. Which one?",
    hat,
  ),
  question(
    "right-fit",
    4,
    "medium",
    "Which addition after sentence 3 would best strengthen the case with a council that worries about cost?",
    [
      ["The library has books on almost every subject.", "This does not speak to cost."],
      [
        "The library was built in 1956, and it is made of brick from a local quarry.",
        "This does not speak to cost.",
      ],
      [
        "I once spent an entire Sunday there and lost track of time.",
        "This is one person’s memory.",
      ],
      ["Each Sunday visit cost the town $2.10, less than on any weekday.", null],
    ],
    "C",
    "It answers the exact worry with a number that the council can use.",
    "Match the evidence to the audience’s main concern.",
    library,
  ),
  question(
    "right-fit",
    4,
    "medium",
    "Why should the writer delete sentence 5?",
    [
      ["It is not true.", "Nothing suggests that it is false."],
      ["It is true but not relevant to the decision.", null],
      [
        "It is relevant but comes from a weak source.",
        "The trouble is not with the source.",
      ],
      ["It is the claim and should come first.", "It is only a detail."],
    ],
    "C",
    "The fish tank gives the council no reason to keep the library open on Sundays.",
    "Determine what the council would do with the information.",
    library,
  ),
  question(
    "right-fit",
    3,
    "hard",
    "A writer claims that phones harm sleep in teenagers and supports it with one story about a cousin. Which is the most accurate criticism?",
    [
      [
        "The story must be false, because it is about a relative.",
        "It may well be true.",
      ],
      ["The story is not relevant, because it is about sleep.", "Sleep is the subject."],
      [
        "The story should never have been used in an argument.",
        "It could still illustrate the point.",
      ],
      ["The story can illustrate the claim but is not sufficient to prove it.", null],
    ],
    "C",
    "One case shows what the problem looks like. It cannot show that the problem is common.",
    "Separate two questions: does it fit, and is it enough?",
  ),
  question(
    "see-it",
    7,
    "hard",
    "Which best describes the effect of the word “never” in “The science of logic never made a man reason rightly”?",
    [
      [
        "It shows that James has counted every person who ever studied logic.",
        "No one could do this, and he does not claim to.",
      ],
      [
        "It makes the point bold and easy to remember, though it is an exaggeration.",
        null,
      ],
      [
        "It shows that James dislikes logic and wants schools to stop teaching it.",
        "He goes on to say what such sciences can do.",
      ],
      [
        "It weakens the point, because it admits that there may be some exceptions.",
        "“Never” allows no exceptions.",
      ],
    ],
    "D",
    "He turns up the volume so that a tired audience will remember the idea, and then he says more exactly what a science can do.",
    "Compare it with the more careful sentence that follows.",
    james,
  ),
]);
