import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const clocks = stimulus(excerpts.pipClocks);
const kitchen = stimulus(excerpts.triflesKitchen);

export const bank = build("3.3", [
  question(
    "rules",
    2,
    "easy",
    "Which detail is part of the social setting of a story?",
    [
      ["The house stands on a hill above a river.", "This is the physical place."],
      ["It has rained for nine days without a break.", "This is the weather."],
      [
        "The first chapter takes place on a cold morning in October.",
        "This is the time of year.",
      ],
      ["Servants in the house are never asked to sit down.", null],
    ],
    "C",
    "It shows a rule about people and rank. That is part of the world in which the events happen.",
    "Identify the detail that indicates how people are expected to behave.",
  ),
  question(
    "rooms",
    2,
    "easy",
    "What do the watch and the clock have in common?",
    [
      ["Both belonged to Estella’s mother.", "Nothing in the passage says this."],
      ["Both stopped at the same time.", null],
      ["Both were broken by Pip.", "They had stopped before he came."],
      ["Both are a few minutes fast.", "Neither one is moving."],
    ],
    "D",
    "Each one stopped “at twenty minutes to nine.”",
    "Read the first sentence again, and look for the words that are repeated.",
    clocks,
  ),
  question(
    "rules",
    2,
    "easy",
    "What does the Sheriff think of the kitchen?",
    [
      ["That it holds nothing of importance", null],
      ["That it should be searched twice", "He is ready to go on to the other rooms."],
      [
        "That the women should clean it",
        "It is the County Attorney who talks about the towels.",
      ],
      ["That someone has been hiding there for days", "Nobody mentions this."],
    ],
    "C",
    "He says that there is “nothing here but kitchen things.”",
    "The word “but” indicates how much he thinks kitchen things are worth.",
    kitchen,
  ),
  question(
    "rooms",
    2,
    "medium",
    "What does the stopped time suggest about Miss Havisham?",
    [
      [
        "She is too poor to have her clocks repaired.",
        "The clocks were stopped at one moment, which is not an accident.",
      ],
      [
        "She does not want visitors to know how late it is.",
        "She invited Pip, and nobody talks about the hour.",
      ],
      ["She has made one moment of pain last ever since.", null],
      [
        "She has lost her memory of what happened to her.",
        "She remembers it, and she says that her heart is broken.",
      ],
    ],
    "A",
    "All the clocks show one minute, and she has not “seen the sun” for years. She lives inside that minute.",
    "Connect the clocks with what she says about the sun and about her heart.",
    clocks,
  ),
  question(
    "rooms",
    1,
    "medium",
    "What does the “weird smile that had a kind of boast in it” suggest?",
    [
      [
        "She is only pretending to have been hurt by anyone.",
        "She has shaped her whole life around the hurt.",
      ],
      [
        "She is pleased that Pip has guessed correctly.",
        "He guesses “your heart,” but her pride is in the word “broken.”",
      ],
      [
        "She hopes that Pip will laugh with her.",
        "She speaks “with strong emphasis,” and nothing is funny.",
      ],
      ["She takes a strange pride in her own suffering.", null],
    ],
    "B",
    "A boast is about something that a person is proud of. What she shows Pip is her broken heart.",
    "Determine what she is boasting about.",
    clocks,
  ),
  question(
    "rules",
    3,
    "medium",
    "What is the effect of the stage direction “The two women move a little closer together”?",
    [
      [
        "It shows that the kitchen is cold.",
        "They move immediately after Hale’s remark, and the timing gives the reason.",
      ],
      ["It shows them taking a side without a word.", null],
      [
        "It shows that they are old friends.",
        "They move because of the remark, and it does not indicate how long they have known each other.",
      ],
      [
        "It shows that they are afraid of the Sheriff.",
        "One of them is soon answering the men firmly.",
      ],
    ],
    "A",
    "It comes just after “women are used to worrying over trifles.” They do not argue. They stand together.",
    "Consider the line just before the stage direction.",
    kitchen,
  ),
  question(
    "rules",
    1,
    "medium",
    "What does Mrs. Hale mean when she says that men’s hands “aren’t always as clean as they might be”?",
    [
      [
        "The County Attorney should have washed his hands with more care.",
        "She is answering what he said about Mrs. Wright.",
      ],
      ["Mrs. Wright was not to blame for all of the dirt that the men see.", null],
      [
        "Farmers ought to buy towels of a better kind.",
        "The type of towel is not her point.",
      ],
      [
        "Someone other than Mrs. Wright killed her husband.",
        "She is talking about towels and blame, and she makes no such claim here.",
      ],
    ],
    "A",
    "He blames the housekeeper. She points out, politely, that the dirt came from somebody else.",
    "She is defending someone who is not in the room.",
    kitchen,
  ),
  question(
    "rules",
    4,
    "hard",
    "Why is the title Trifles ironic?",
    [
      [
        "The men in the play turn out to care only about small things.",
        "They ignore small things.",
      ],
      [
        "The women talk so much that they miss what is important.",
        "They are the ones who notice what is important.",
      ],
      ["The small things that the men laugh at hold the answer that they want.", null],
      [
        "The play is a comedy, although its title sounds sad.",
        "“Trifles” does not sound sad, and the play is not a comedy.",
      ],
    ],
    "A",
    "The men look for a motive in the big rooms. The evidence is in the kitchen, among the things that they call trifles.",
    "Irony needs a gap. Here it is between what the men call the objects and what the objects show.",
    kitchen,
  ),
  question(
    "history",
    7,
    "hard",
    "A student wants to use the year of the play, 1916, in an essay. Which sentence does it best?",
    [
      [
        "In 1916 there was a war in Europe, and people everywhere were worried about the future.",
        "This has no connection with the scene.",
      ],
      [
        "Because the play is from 1916, a modern reader cannot really understand it.",
        "This gives up on the text.",
      ],
      [
        "Women had fewer rights in 1916, and that is the message of the whole play.",
        "This is history with no evidence from the scene.",
      ],
      [
        "In a time when few women could serve on juries, the two in the kitchen quietly become one.",
        null,
      ],
    ],
    "C",
    "It uses a fact about the time to explain what the women are doing in the scene, which is weighing evidence.",
    "The best sentence keeps its eye on the kitchen.",
    kitchen,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "history",
    2,
    "medium",
    "What is the best use of history in an essay about a novel?",
    [
      [
        "To add events that the author left out of the novel",
        "The essay should be about what the text contains.",
      ],
      [
        "To prove that the author’s life caused each event in the plot",
        "The exam asks about the work and not about the author’s life.",
      ],
      [
        "To open the essay with a full summary of the period",
        "A summary of the period takes the place of analysis of the text.",
      ],
      ["To explain why a detail in the text matters", null],
    ],
    "C",
    "The words on the page lead, and history helps to explain them.",
    "Ask which one comes first in the sentence: the text or the history.",
    { bookOnly: true },
  ),
]);
