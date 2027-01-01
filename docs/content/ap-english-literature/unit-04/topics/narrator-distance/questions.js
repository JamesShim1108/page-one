import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const t = stimulus(excerpts.tellTale);
const w = stimulus(excerpts.woolfMark);

export const bank = build("4.4", [
  question(
    "talking",
    4,
    "easy",
    "Whom does this narrator speak to?",
    [
      ["to himself, in a diary that he keeps hidden", "He says “you” to a listener."],
      ["to a “you” who seems to think that he is mad", null],
      ["to the old man, who is asleep in the next room", "He speaks about the old man."],
      [
        "to nobody, since he never uses the word “you”",
        "He uses it in the first sentence.",
      ],
    ],
    "A",
    "“Why will you say that I am mad?” He is answering a charge, and we are standing where the accuser stands.",
    "Identify the word “you.”",
    t,
  ),
  question(
    "talking",
    4,
    "easy",
    "What does “narrative distance” mean?",
    [
      [
        "how many pages there are between the beginning and the end",
        "This is only length.",
      ],
      [
        "how far the characters travel in the course of the story, by land or by sea",
        "This is part of the plot.",
      ],
      [
        "how long the author took to finish writing the book",
        "This is not part of the story.",
      ],
      ["how close the narrator is to the events, in time, place, or feeling", null],
    ],
    "C",
    "A narrator may tell what happened to him an hour ago or what happened to a stranger a century ago. The distance changes what we are told and how.",
    "Is the narrator inside the events, or looking back at them from far away?",
  ),
  question(
    "stream",
    4,
    "easy",
    "What is happening on the outside in this passage?",
    [
      ["A person is sitting and looking at a mark on a wall.", null],
      [
        "A battle is being fought near a castle.",
        "The knights are only in her thoughts.",
      ],
      [
        "A family is moving into a new house.",
        "This is a memory of people who have left.",
      ],
      [
        "Two friends are having an argument about art.",
        "She only remembers that a man gave an opinion on art.",
      ],
    ],
    "B",
    "Almost nothing happens in the room. Almost everything happens in her mind.",
    "What would you see if you were sitting in the next chair?",
    w,
  ),
  question(
    "talking",
    4,
    "medium",
    "How do the dashes and repeated words in the first lines affect the narrator’s voice?",
    [
      [
        "They make him sound like a teacher who is explaining a difficult idea.",
        "A calm teacher would not say “very, very dreadfully nervous.”",
      ],
      [
        "They show that he has forgotten what he wanted to say.",
        "He knows just what he wants to say.",
      ],
      ["They make him sound shaken, just as he claims to be calm.", null],
      [
        "They make him sound tired, as if he were about to fall asleep.",
        "He sounds wide awake.",
      ],
    ],
    "A",
    "“True!—nervous—very, very dreadfully nervous I had been and am.” The sentence jumps, although he promises to tell the story “calmly.”",
    "Read the lines aloud. Is this how a calm person talks?",
    t,
  ),
  question(
    "trust",
    4,
    "medium",
    "“Observe how healthily—how calmly I can tell you the whole story.” Why might this make a reader trust him less?",
    [
      [
        "Because he has just told us that he does not know the story",
        "He says that he can tell all of it.",
      ],
      [
        "Because healthy people are never able to tell a story calmly",
        "This makes no sense.",
      ],
      [
        "Because he admits that somebody else has written it for him",
        "He admits nothing of the kind.",
      ],
      ["Because a person who is well does not usually have to prove it", null],
    ],
    "A",
    "The more he insists, the more we wonder. He offers his calm as evidence, and the offer is not calm.",
    "When does a person say, “See how calm I am”?",
    t,
  ),
  question(
    "trust",
    4,
    "medium",
    "The narrator gives a reason for what he did: the old man’s “pale blue eye, with a film over it.” What does this reason show?",
    [
      [
        "That the old man had harmed him in the past",
        "He says that the old man had never wronged him.",
      ],
      ["That what seems a good reason to him would seem like none to us", null],
      ["That he hoped to get the old man’s gold", "He says that he did not want it."],
      [
        "That the old man was unkind to everyone who lived in the house",
        "The old man is never shown being cruel to anyone.",
      ],
    ],
    "A",
    "He rules out every ordinary reason one by one. Then he says, “I think it was his eye!” The gap between his view and ours is what the story is about.",
    "Would you accept this reason? Why does he?",
    t,
  ),
  question(
    "stream",
    4,
    "medium",
    "Why does the passage jump from the fire to a castle and then to a “cavalcade of red knights”?",
    [
      [
        "Because the narrator is reading a history of the Middle Ages aloud",
        "She has a book, but this is a fancy of her own.",
      ],
      [
        "Because the author wants to describe three different people",
        "There is only one mind here.",
      ],
      ["Because one red thing leads her mind to another", null],
      [
        "Because the narrator has fallen asleep and is having a nightmare",
        "She calls it “an old fancy.”",
      ],
    ],
    "A",
    "The burning coals suggest a crimson flag, and the flag suggests red knights. The order is that of thought rather than of events.",
    "What do the coals, the flag, and the knights have in common?",
    w,
  ),
  question(
    "stream",
    4,
    "medium",
    "“How readily our thoughts swarm upon a new object, lifting it a little way, as ants carry a blade of straw so feverishly, and then leave it.” What does this comparison describe?",
    [
      ["the busy and restless way in which her own mind works", null],
      [
        "the hard work that is needed to keep a house in order",
        "She is speaking of thoughts.",
      ],
      [
        "the anger that the narrator feels toward the people who lived there",
        "She calls them “very interesting people.”",
      ],
      [
        "the way in which insects have come into the house",
        "The ants are part of a comparison.",
      ],
    ],
    "D",
    "It also describes the passage. She picks up the mark, carries it a little way, and drops it for something else.",
    "Does she stay with the mark for long?",
    w,
  ),
  question(
    "trust",
    4,
    "hard",
    "Woolf’s narrator says, “I might get up, but if I got up and looked at it, ten to one I shouldn’t be able to say for certain.” What does this choice suggest about what she values?",
    [
      [
        "She values being right, and she is afraid that someone will correct her.",
        "Nobody else is there.",
      ],
      ["She values the freedom to wonder more than she values the answer.", null],
      [
        "She values the house, and she is worried that the wall has been damaged.",
        "The damage does not trouble her.",
      ],
      [
        "She values rest, since she has been working hard for the whole day.",
        "She does not say so.",
      ],
    ],
    "C",
    "To get up would take three seconds and would end the story. She remains in her chair, and her mind goes on.",
    "What would happen to her thoughts if she found out what the mark was?",
    w,
  ),
  question(
    "talking",
    4,
    "hard",
    "Suppose that a police officer told the same story in a report. What would be lost?",
    [
      [
        "the facts about what was done and when it was done",
        "A report would keep these.",
      ],
      [
        "the name of the person who was responsible for it",
        "A report would supply this.",
      ],
      [
        "the length of the story, since a report is always longer",
        "Length is not the point.",
      ],
      ["the struggle of a man who hears himself and cannot tell how he sounds", null],
    ],
    "B",
    "The facts could be moved into any voice. What cannot be moved is the space between what he thinks he is showing us and what we see.",
    "What do we know that he does not know, and how do we know it?",
    t,
  ),
]);
