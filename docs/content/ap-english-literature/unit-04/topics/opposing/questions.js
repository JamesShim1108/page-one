import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const ask = stimulus(excerpts.birthmarkAsk);
const fin = stimulus(excerpts.birthmarkEnd);

export const bank = build("4.1", [
  question(
    "who",
    1,
    "easy",
    "Which of the following could be the antagonist of a story?",
    [
      [
        "only a human being who wants to hurt the main character",
        "An antagonist does not have to be human or cruel.",
      ],
      ["anything that stands in the main character’s way", null],
      ["only the character who loses at the end of the story", "The antagonist may win."],
      [
        "the narrator, because the narrator controls the story",
        "Telling a story is not the same as opposing someone in it.",
      ],
    ],
    "C",
    "The antagonist may be a person, nature, a whole society, or something inside the main character.",
    "Think of a story about a person and a storm. What is the storm?",
  ),
  question(
    "who",
    1,
    "easy",
    "What does Aylmer want?",
    [
      [
        "to find out how his wife came to have the mark on her cheek",
        "He asks only whether it can be taken away.",
      ],
      [
        "to paint a portrait of his wife that leaves the mark out",
        "No portrait is mentioned.",
      ],
      [
        "to take his wife back to the house of her mother",
        "She brings up her mother rather than he.",
      ],
      ["to remove the mark from his wife’s cheek", null],
    ],
    "A",
    "His first question is whether “the mark upon your cheek might be removed.” His choice of what to say first indicates what he cares about.",
    "Read his first question.",
    ask,
  ),
  question(
    "values",
    1,
    "easy",
    "How has Georgiana thought of the mark before this conversation?",
    [
      ["as something that others have called charming", null],
      [
        "as a sign of an illness that ought to be treated",
        "She has never thought of removing it.",
      ],
      [
        "as a secret that she has kept from her husband",
        "It is on her cheek, in plain sight.",
      ],
      ["as the one thing about herself that she hates", "She smiles when he first asks."],
    ],
    "B",
    "She says that it “has been so often called a charm” that she was “simple enough” to believe it.",
    "What have other people told her about it?",
    ask,
  ),
  question(
    "values",
    1,
    "medium",
    "Aylmer calls the mark “the visible mark of earthly imperfection.” What does this demonstrate about what he values?",
    [
      [
        "He values honesty more than politeness, even when it causes pain.",
        "He is honest, but the phrase concerns the mark.",
      ],
      [
        "He values his wife’s happiness above his own work and ideas.",
        "His words make her cry.",
      ],
      ["He values a perfection that nothing on earth can have.", null],
      [
        "He values old customs and does not like new kinds of science.",
        "He is devoted to science.",
      ],
    ],
    "A",
    "The words “earthly” and “imperfection” go together for him. Any living person would have something that “shocks” him.",
    "Is there anything on earth that would satisfy him?",
    ask,
  ),
  question(
    "values",
    1,
    "medium",
    "What conflict of values lies under this conversation?",
    [
      [
        "She wants wealth, and he wants a life of poverty and study.",
        "Money is not mentioned.",
      ],
      [
        "She trusts in science and in doctors, and he trusts only in his own feelings.",
        "It is closer to the reverse.",
      ],
      [
        "She wants to travel, and he wants to stay at home.",
        "Nothing in the passage concerns travel.",
      ],
      ["She wants to be loved as she is, and he wants her to be flawless.", null],
    ],
    "A",
    "“You cannot love what shocks you!” she says. For her, love comes before perfection. For him, the flaw gets in the way.",
    "Finish two sentences: “To him, love needs ____.” “To her, love is ____.”",
    ask,
  ),
  question(
    "who",
    1,
    "medium",
    "Which is the best way to describe the antagonist in this story so far?",
    [
      [
        "the birthmark, since it causes all of the trouble by itself",
        "The mark did no harm until Aylmer objected to it.",
      ],
      ["Aylmer’s own need for perfection, which turns him against what he loves", null],
      [
        "Georgiana’s mother, since she let her daughter marry a scientist",
        "She is mentioned only in passing.",
      ],
      [
        "Georgiana, since she refuses to do what her husband asks",
        "She is hurt, but she has not opposed him.",
      ],
    ],
    "A",
    "The struggle is mostly inside him. He loves his wife, and he cannot bear the thing that makes her human.",
    "Who, or what, would have to be defeated for the couple to be happy?",
    ask,
  ),
  question(
    "words",
    1,
    "medium",
    "Aylmer says that he hesitates “whether to term [it] a defect or a beauty.” How does this complicate our view of him?",
    [
      [
        "It proves that he has been joking with his wife all along.",
        "She is “deeply hurt,” and he does not laugh.",
      ],
      [
        "It shows that he has a poor memory for what he has said before.",
        "He has not forgotten anything.",
      ],
      [
        "It suggests that a part of him can see what others see, though he will not trust it.",
        null,
      ],
      [
        "It proves that he does not find his wife beautiful at all.",
        "He says that she is “so nearly perfect.”",
      ],
    ],
    "A",
    "He almost sees the mark as beautiful. This small doubt makes him more than a villain, and makes his choice sadder.",
    "Which word in the sentence does not fit with “shocks me”?",
    ask,
  ),
  question(
    "words",
    1,
    "medium",
    "In the ending, Georgiana says, “You have aimed loftily; you have done nobly.” What does this suggest about her?",
    [
      ["She judges his mistake clearly and still pities him.", null],
      [
        "She is making fun of her husband before she leaves him.",
        "She speaks with “more than human tenderness.”",
      ],
      [
        "She agrees that the mark was a terrible thing to live with.",
        "She says that he rejected “the best the earth could offer.”",
      ],
      [
        "She has not yet understood that anything has gone wrong.",
        "She knows that she is dying.",
      ],
    ],
    "D",
    "In one speech she praises his aim and names what he has discarded. She sees more than he does.",
    "How can she praise him and blame him at the same time?",
    fin,
  ),
  question(
    "values",
    1,
    "hard",
    "The mark fades just as Georgiana dies. How does this moment bring the conflict of values to its end?",
    [
      [
        "It shows that Aylmer was right, since his wife has finally become perfect.",
        "She is “now perfect” and dead, which is no victory.",
      ],
      [
        "It gives him the flawless wife he wanted, and so shows that to be flawless is not to be alive.",
        null,
      ],
      [
        "It leaves the question open, since we cannot tell whether the mark has gone.",
        "The text says that the last tint faded.",
      ],
      [
        "It shows that the mark had been painted on her cheek by an enemy.",
        "Nothing in the story says so.",
      ],
    ],
    "C",
    "“The parting breath of the now perfect woman”: the word “perfect” arrives in the same clause as her last breath.",
    "What does he get, and what does he lose, at the same instant?",
    fin,
  ),
  question(
    "words",
    7,
    "hard",
    "Which sentence would work best in an essay about this passage?",
    [
      [
        "Aylmer is the antagonist, and Georgiana is the protagonist, which creates conflict.",
        "This gives labels and does not address the passage.",
      ],
      [
        "Aylmer is a scientist who asks his wife about a mark, and then she starts to cry.",
        "This only retells what happens.",
      ],
      [
        "Hawthorne uses dialogue, which makes the story more interesting and easier to read.",
        "This could be said of any story with dialogue.",
      ],
      [
        "When Aylmer says that he is “shocked” by the mark, he speaks as a scientist, and she hears him as a husband.",
        null,
      ],
    ],
    "A",
    "It quotes one word and explains why the same word means two things to two people. That is where the conflict is.",
    "Which one could be true only of this passage?",
    ask,
  ),
]);
