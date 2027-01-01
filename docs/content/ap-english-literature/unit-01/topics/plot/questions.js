import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const counter = stimulus(excerpts.silkCounter);
const end = stimulus(excerpts.silkEnd);
const brill = stimulus(excerpts.brillEnd);

export const bank = build("1.3", [
  question(
    "cause",
    3,
    "easy",
    "Which pair of events forms a plot and not only a list?",
    [
      ["He bought a boat, and it was Tuesday.", "The two facts are not connected."],
      ["He bought a boat because his father had drowned.", null],
      ["He bought a boat, and she liked music.", "Nothing links the two."],
      [
        "He bought a boat. The boat was blue, with white sails.",
        "The second sentence only describes.",
      ],
    ],
    "A",
    "One event leads to the other, and we begin to ask what he plans to do.",
    "Identify a cause.",
  ),
  question(
    "order-matters",
    3,
    "easy",
    "A story about an old woman stops to show her as a girl, on the day that she left home. What is this called?",
    [
      ["Foreshadowing", "This hints at what is to come."],
      [
        "Exposition",
        "This is any background, often at the start. The scene here goes back in time.",
      ],
      ["Flashback", null],
      ["Setting", "This is time and place."],
    ],
    "B",
    "The story returns to an earlier time.",
    "Determine which way the story moves in time.",
  ),
  question(
    "shape",
    3,
    "easy",
    "What happens to Mrs. Sommers’s mood from the first sentence to the last?",
    [
      ["It falls from pleasure to longing.", null],
      [
        "It rises from quiet sadness to joy.",
        "The dream has ended, and she longs for it to go on.",
      ],
      ["It stays calm and happy.", "“Poignant” shows that something hurts."],
      ["It changes from fear to anger.", "Neither is shown."],
    ],
    "D",
    "The music stops, the crowd leaves, and she wishes that the ride would never end.",
    "Compare “the play” with “a powerful longing.”",
    end,
  ),
  question(
    "shape",
    3,
    "medium",
    "Why is the moment in this passage a turning point in the story?",
    [
      [
        "It is the first time that Mrs. Sommers has been in a store.",
        "She is an experienced shopper.",
      ],
      [
        "She learns that the stockings are much too expensive for her.",
        "She goes on to buy them.",
      ],
      [
        "A clerk tells her that she must leave the counter.",
        "Nothing of the kind happens.",
      ],
      ["She stops following her plan and starts to follow her senses.", null],
    ],
    "A",
    "Until now she has been counting and planning. Here she is “not thinking at all.”",
    "Compare who is in control before and after.",
    counter,
  ),
  question(
    "cause",
    3,
    "medium",
    "Earlier, we are told that Mrs. Sommers forgot to eat lunch. How does this detail work in the plot?",
    [
      [
        "It shows that she cannot afford any food for herself.",
        "She forgot because she was busy with the children.",
      ],
      ["It helps to explain why she gives in at the counter.", null],
      [
        "It hints that she will become seriously ill.",
        "She enjoys the rest of the day in good health.",
      ],
      ["It proves that she does not like to cook.", "She has just fed the children."],
    ],
    "C",
    "She is weak and tired, and she has been caring for everyone but herself.",
    "Determine how the scene at the counter would differ if she had been rested.",
    counter,
  ),
  question(
    "order-matters",
    3,
    "medium",
    "What is the main effect of ending the story in the cable car and not at Mrs. Sommers’s home?",
    [
      [
        "It shows that she has decided to leave her family.",
        "She only wishes that the ride would not end.",
      ],
      [
        "It gives the man who sits across from her the most important role.",
        "He sees “nothing.”",
      ],
      ["It holds her between the dream and the life that waits for her.", null],
      [
        "It proves that the whole afternoon was a dream.",
        "“Like a dream” is a comparison.",
      ],
    ],
    "A",
    "We know where the car is going, and so does she. The story stops before it arrives.",
    "Imagine one more scene at her door, and ask what would change.",
    end,
  ),
  question(
    "shape",
    3,
    "medium",
    "The passage says that Miss Brill “passed the baker’s by.” Usually she stops there for a Sunday treat. What does the break in her habit show?",
    [
      ["She has been hurt so much that a treat no longer appeals to her.", null],
      ["She has spent all of her money in the gardens.", "She only sat and watched."],
      [
        "The baker’s shop is closed on this Sunday.",
        "Nothing suggests that it is closed.",
      ],
      [
        "She has decided to eat less and to save her money from now on.",
        "The story gives no such plan.",
      ],
    ],
    "B",
    "The routine was one of her small pleasures. When it breaks, we see how deep the hurt is.",
    "When a habit is broken, ask what happened just before.",
    brill,
  ),
  question(
    "order-matters",
    3,
    "hard",
    "The story begins with Miss Brill lifting the fur out of its box, and it ends with her putting it back. What does this pattern achieve?",
    [
      [
        "It shows that nothing has happened to her.",
        "The same act now has a different meaning.",
      ],
      ["It shows that the fur was never important.", "It frames the entire story."],
      [
        "It shows that she will wear the fur again on the next Sunday.",
        "The haste and the crying suggest otherwise.",
      ],
      ["It lets us measure how much one afternoon has cost her.", null],
    ],
    "A",
    "At first she is tender with it. At the end she is quick and does not look. The repeated act shows the change.",
    "Compare how she does it each time.",
    brill,
  ),
  question(
    "cause",
    3,
    "hard",
    "Which best describes the conflict in this passage?",
    [
      [
        "A woman argues with a clerk about the price of an item.",
        "There is no argument.",
      ],
      [
        "A woman competes with other shoppers for a bargain.",
        "She has left the crowd behind.",
      ],
      ["A woman’s habit of duty gives way to a wish that she does not name.", null],
      [
        "A woman debates with herself at length and then makes a careful choice.",
        "The passage says that she was “not thinking at all.”",
      ],
    ],
    "D",
    "She is resting from the “laborious and fatiguing function” of deciding. The struggle is hidden, even from her.",
    "The conflict is inside her, but look at whether she is aware of it.",
    counter,
  ),
]);
