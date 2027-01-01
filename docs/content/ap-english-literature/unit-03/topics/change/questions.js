import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const hands = stimulus(excerpts.pipHands);
const joe = stimulus(excerpts.pipJoe);
const magwitch = stimulus(excerpts.pipMagwitch);
const doll = stimulus(excerpts.noraDoll);

export const bank = build("3.2", [
  question(
    "outside-inside",
    1,
    "easy",
    "Which change is internal?",
    [
      [
        "A farmer loses his house and all of his land in a flood.",
        "His situation changes.",
      ],
      ["A soldier comes home with a limp.", "This is a change in the body."],
      ["A daughter stops believing what her father tells her.", null],
      ["A clerk is given a better job.", "This is a change in position."],
    ],
    "A",
    "Her belief changes, and nothing about her situation must change with it.",
    "Determine whether a stranger could see the change from across the street.",
  ),
  question(
    "outside-inside",
    1,
    "easy",
    "What changes in Pip during the card game?",
    [
      ["He begins to see himself through Estella’s eyes.", null],
      [
        "He learns the right names for the cards.",
        "The word is only what starts the insult.",
      ],
      [
        "He decides that he will never play cards with her again.",
        "He goes on and deals.",
      ],
      ["He grows angry at Miss Havisham.", "The passage does not say this."],
    ],
    "B",
    "He had “never thought of being ashamed,” and now he thinks that his hands are “a very indifferent pair.”",
    "Identify the sentence that has the word “before” in it.",
    hands,
  ),
  question(
    "steady",
    1,
    "easy",
    "What is one useful job that an unchanging character can do in a novel?",
    [
      [
        "Make the plot move faster",
        "Speed comes from events rather than from a steady person.",
      ],
      [
        "Tell the reader what the author thinks",
        "No character is sure to speak for the author.",
      ],
      [
        "Remove the need for a conflict",
        "Steady characters are often part of the conflict.",
      ],
      ["Show how far someone else has moved", null],
    ],
    "B",
    "A character who remains in place gives the reader something to measure other people against.",
    "Consider a tree that you use to judge whether a boat is moving.",
  ),
  question(
    "outside-inside",
    5,
    "medium",
    "What does the word “infectious” add to Pip’s account?",
    [
      ["It shows that Estella is ill during the game.", "The word is a comparison."],
      ["It makes her contempt seem like something he took in without choosing to.", null],
      [
        "It shows that Pip hopes to make her feel as ashamed as he does himself.",
        "The feeling passes from her to him.",
      ],
      [
        "It makes the insult sound like a joke between two friends.",
        "He calls the contempt “so strong.”",
      ],
    ],
    "C",
    "Nobody chooses to catch an illness. The comparison explains how her opinion of him became his own.",
    "Ask in which direction an infection travels here.",
    hands,
  ),
  question(
    "measure",
    1,
    "medium",
    "Why does Pip dread the visit?",
    [
      [
        "He thinks that Joe will ask him for money.",
        "He would pay to keep Joe away, but Joe has asked for nothing.",
      ],
      [
        "He has quarreled with Joe, and he expects the two of them to argue again.",
        "No quarrel is mentioned.",
      ],
      ["He is afraid that someone he despises will look down on Joe.", null],
      [
        "He believes that Herbert will be unkind to Joe.",
        "He has “little objection” to Herbert’s seeing him.",
      ],
    ],
    "D",
    "His “sharpest” worry is that Drummle, “whom I held in contempt,” will see Joe.",
    "He names several people. Find the one whose opinion hurts most.",
    joe,
  ),
  question(
    "measure",
    4,
    "medium",
    "In the last sentence of the passage, “our worst weaknesses and meannesses,” whose voice do we hear?",
    [
      [
        "Joe’s, as Pip imagines it",
        "Joe has not arrived, and he does not speak in this way.",
      ],
      ["Drummle’s, making fun of Pip", "Drummle is only mentioned."],
      [
        "The young Pip’s, as he waits for Joe to come up the stairs",
        "The young Pip is too worried to draw a lesson.",
      ],
      ["The older Pip’s, looking back and judging himself", null],
    ],
    "C",
    "The sentence begins, “So, throughout life,” and that is the view of someone who has seen a good deal more of it.",
    "The narrator is the same person at a later age. Listen for the distance.",
    joe,
  ),
  question(
    "measure",
    1,
    "medium",
    "How does the last sentence of the passage show a change in Pip?",
    [
      ["He judges himself by how he treated Joe.", null],
      [
        "He decides that Joe was never good to him.",
        "The sentence praises Joe and blames Pip.",
      ],
      [
        "He wishes that he had never met Magwitch.",
        "He now sees Magwitch as a good man.",
      ],
      [
        "He believes that he has been a better man than Magwitch.",
        "He says the opposite.",
      ],
    ],
    "D",
    "Earlier he was ashamed of Joe. Now he compares himself with a convict and finds that he comes out worse.",
    "Read “better man than I had been to Joe” slowly, and ask who is being judged.",
    magwitch,
  ),
  question(
    "steady",
    1,
    "hard",
    "What does Helmer’s line about “lesson-time” show?",
    [
      [
        "He has understood Nora and wants to learn from her.",
        "He means to be the teacher.",
      ],
      ["He agrees to change and keeps the same place above her.", null],
      [
        "He believes that the children should go to a better school.",
        "The lessons are for Nora as well.",
      ],
      [
        "He has given up all hope of saving the marriage.",
        "He speaks of “the future” as if she will stay.",
      ],
    ],
    "A",
    "He says that things “shall be different.” Yet he moves from playing with her to teaching her, and in both he is in charge.",
    "Compare what he promises with the part that he gives himself.",
    doll,
  ),
  question(
    "choices",
    7,
    "hard",
    "Which of the following claims best explains the function of Nora’s change in the play?",
    [
      [
        "Nora is a dynamic character because she is different at the end of the play.",
        "It defines a term and stops.",
      ],
      [
        "Nora changes a great deal, and many people in the audience were surprised by it.",
        "The reaction of an audience is not what the change does in the play.",
      ],
      [
        "By leaving to educate herself, Nora turns the play from the story of a secret into a question about marriage.",
        null,
      ],
      [
        "Nora tells Helmer that she has been his doll, and then she tells him that she is going to leave him.",
        "This is a summary of the scene.",
      ],
    ],
    "A",
    "It names the choice and says what the choice does to the meaning of the entire play.",
    "Identify the sentence that goes from what happens to why it matters.",
    doll,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "choices",
    1,
    "medium",
    "At the start of a play, a clerk never questions his employer. At the end, he refuses to sign a false report. Why does the refusal matter most to an interpretation?",
    [
      ["He makes a choice that he could not have made at the start.", null],
      [
        "It shows that he disliked his employer from the beginning.",
        "This explains the change away. The play shows him as someone who never questioned anything.",
      ],
      [
        "It tells the audience that the report is false.",
        "This is a fact of the plot, not the meaning of his change.",
      ],
      [
        "It gives the play a surprising ending.",
        "This names an effect on the audience but does not say what the change means.",
      ],
    ],
    "B",
    "The distance between his first choices and his last one shows how he has changed.",
    "Compare what the character can do at the end with what was possible at the beginning.",
    { bookOnly: true },
  ),
]);
