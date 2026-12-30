import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const h = stimulus(excerpts.hamletPrayer);

export const bank = build("9.2", [
  question(
    "unseen",
    3,
    "easy",
    "What happened before the play began that has set all of its events in motion?",
    [
      ["Hamlet and Claudius fought against each other in a war.", "They did not."],
      ["Claudius secretly murdered Hamlet’s father.", null],
      [
        "Hamlet’s mother told him that she would marry again soon.",
        "The marriage is a result rather than the cause.",
      ],
      [
        "Hamlet was sent away to England because he had gone mad.",
        "This comes later in the play.",
      ],
    ],
    "C",
    "We never see the murder. A thing that is not shown can still push every scene.",
    "Identify the words “A villain kills my father.”",
    h,
  ),
  question(
    "event",
    3,
    "easy",
    "Why does Hamlet not kill Claudius at this moment?",
    [
      [
        "He has left his sword in another room of the castle, and he has to go back for it.",
        "He has it with him.",
      ],
      [
        "He hears someone coming and has to hide behind a curtain.",
        "Nobody interrupts him.",
      ],
      [
        "He has begun to doubt whether Claudius is guilty of the murder.",
        "He is now sure of it.",
      ],
      ["He believes that a man who dies while praying will go to heaven.", null],
    ],
    "A",
    "“And so he goes to heaven; / And so am I reveng’d.” He wants to send him somewhere else.",
    "Where does he think that Claudius’s soul would go?",
    h,
  ),
  question(
    "unseen",
    3,
    "easy",
    "What does the audience learn from the King’s last two lines?",
    [
      ["that he was not really able to pray", null],
      [
        "that he has been forgiven for the murder of his brother",
        "He knows that he has not been.",
      ],
      [
        "that he plans to kill himself before the night is over",
        "He says nothing of the kind.",
      ],
      [
        "that he heard Hamlet and knows that he is in danger",
        "He has not noticed Hamlet at all.",
      ],
    ],
    "D",
    "“My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”",
    "Where are his thoughts, and where are his words?",
    h,
  ),
  question(
    "event",
    3,
    "medium",
    "Consider the two halves of the scene together. What is ironic about Hamlet’s decision?",
    [
      [
        "Hamlet decides to wait, although he has said many times that he does not like to wait.",
        "This misses what the King’s lines tell us.",
      ],
      [
        "Hamlet thinks that the King is praying, although he is in fact asleep in his chair.",
        "He is awake and kneeling.",
      ],
      ["Hamlet spares him for the sake of a prayer that has not worked.", null],
      [
        "Hamlet wants to go to heaven himself, although he has not been a good son.",
        "He is not thinking of his own soul here.",
      ],
    ],
    "A",
    "If he had struck, he would have had just the revenge that he wanted. We know it, and he never will.",
    "What do we know that Hamlet does not?",
    h,
  ),
  question(
    "value",
    3,
    "medium",
    "What competing values collide in this scene?",
    [
      [
        "Hamlet’s love for his mother and his love for his country",
        "Neither one is weighed in this speech.",
      ],
      [
        "the King’s wish for more power and his wish to be loved by everyone",
        "This is not what the scene turns on.",
      ],
      [
        "the duty of a prince and the freedom of a private man",
        "This may matter in the play and is not at stake here.",
      ],
      ["the demand for revenge and the belief in the mercy of God", null],
    ],
    "C",
    "A son must punish the murderer, and God may forgive him. Hamlet cannot bear that both should be true, and so he waits for a time when only the first one will be.",
    "What would the revenge tradition tell him to do? What does his faith tell him?",
    h,
  ),
  question(
    "event",
    3,
    "medium",
    "This is the best chance that Hamlet will have for the rest of the play. How does his choice affect the events that follow?",
    [
      [
        "It has no effect, since the King would have died in any case at the end.",
        "Many others die before he does.",
      ],
      [
        "It lets the deaths of Polonius, Ophelia, and others happen, because the King is still alive.",
        null,
      ],
      [
        "It makes the King grateful, so that he becomes kinder to Hamlet afterward.",
        "The King does not know what has happened.",
      ],
      [
        "It brings the play to an end, since there is nothing left for Hamlet to do.",
        "Two more acts are to come.",
      ],
    ],
    "A",
    "Within a few minutes, he will kill the wrong man through a curtain. Events pile up on the one that did not take place.",
    "Who would have been saved if he had struck now?",
    h,
  ),
  question(
    "value",
    3,
    "medium",
    "“Now might I do it pat, now he is praying. / And now I’ll do’t.” How do these short, quick words build suspense?",
    [
      [
        "They tell us exactly what is about to happen, so that we can relax and watch it.",
        "We do not relax.",
      ],
      [
        "They are hard to understand, so that we have to stop and think about each of them.",
        "They are among the plainest in the play.",
      ],
      [
        "They bring the act so close that the thinking, when it begins, is almost unbearable.",
        null,
      ],
      [
        "They remind us of a song that was sung earlier by one of the other characters.",
        "There is no such song.",
      ],
    ],
    "A",
    "“Now,” “now,” “now.” The sword is out. Then come the words “That would be scann’d,” and the moment starts to slip away.",
    "How many times does he say “now”?",
    h,
  ),
  question(
    "unseen",
    3,
    "medium",
    "In a play, a family waits all evening for a brother who never arrives. How can someone who is never seen matter to the plot?",
    [
      [
        "Everyone’s hopes, lies, and quarrels can take shape around the empty chair.",
        null,
      ],
      [
        "He cannot, since only characters who appear on the stage are part of the story.",
        "The entire evening concerns him.",
      ],
      [
        "He can matter only if another character reads one of his letters aloud.",
        "A letter is one way, but it is not needed.",
      ],
      [
        "He can matter only if he comes through the door in the last scene after all.",
        "He may matter more if he does not.",
      ],
    ],
    "B",
    "An unseen character or a past event can be in conflict with the people whom we see.",
    "What does each person say about him while they wait?",
  ),
  question(
    "value",
    3,
    "hard",
    "Some readers say that Hamlet’s reason is only an excuse for another delay. What in the text could support this view?",
    [
      [
        "He never mentions his father in the whole of the speech.",
        "He speaks of him at some length.",
      ],
      [
        "He was ready to act until he began to think, and the thinking found a reason to stop.",
        null,
      ],
      [
        "He admits to the audience that he has always liked the King.",
        "He says nothing of the sort.",
      ],
      [
        "He puts his sword away because he has noticed that it is broken and that it would be of no use.",
        "He puts it up because he has decided to wait.",
      ],
    ],
    "A",
    "“And now I’ll do’t” comes first, and the theology comes after. The order of the lines allows us to wonder which was the cause and which the cover.",
    "Which came first, the reason or the hesitation?",
    h,
  ),
  question(
    "event",
    7,
    "hard",
    "Which sentence says the most about the function of this scene in the play?",
    [
      [
        "This scene is important because Hamlet has a chance to kill Claudius and does not take it.",
        "This says what happens.",
      ],
      [
        "This scene creates suspense, because the audience does not know what Hamlet will do.",
        "This is true and does not go far.",
      ],
      [
        "This scene shows that Hamlet is a religious person who believes in heaven and hell.",
        "This is a small part of it.",
      ],
      [
        "The play turns on an event that does not happen, and everyone who dies afterward dies in the space that it leaves.",
        null,
      ],
    ],
    "A",
    "It sees the scene from the point of view of the entire play.",
    "Which one looks forward to the ending?",
    h,
  ),
]);
