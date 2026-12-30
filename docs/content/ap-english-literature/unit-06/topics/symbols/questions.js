import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const g = stimulus(excerpts.gatsbyLight);
const h = stimulus(excerpts.gatsbyLightLater);
const d = stimulus(excerpts.macbethDagger);

export const bank = build("6.4", [
  question(
    "becomes",
    5,
    "easy",
    "When does an object in a story become a symbol?",
    [
      ["when it is large, expensive, or old", "Size and price do not make a symbol."],
      ["when it comes to stand for an idea as well as being itself", null],
      [
        "when the author has said in an interview that it is meant to be one",
        "The story itself has to do the work.",
      ],
      [
        "when it is mentioned at least three times",
        "Repetition may help, but no number makes a symbol.",
      ],
    ],
    "C",
    "A ring is a ring. When a character cannot take it off after a divorce, it is also something else.",
    "Consider a wedding ring in a drawer.",
  ),
  question(
    "becomes",
    5,
    "easy",
    "What does Nick see when he looks where Gatsby is looking?",
    [
      ["a boat with a woman in it, coming across the water", "He sees no boat."],
      ["a crowd of people who are leaving a party", "The scene is quiet."],
      ["his own house, with a lamp in the window", "He is standing beside it."],
      ["a single green light, small and far away", null],
    ],
    "A",
    "It “might have been the end of a dock.” To Nick, it is hardly anything. He does not yet know whose dock it is.",
    "Identify the only color in the passage.",
    g,
  ),
  question(
    "change",
    5,
    "easy",
    "What is the “green light” after Gatsby and Daisy are together again?",
    [
      ["only a green light on a dock", null],
      ["a signal that warns ships about the rocks", "Nothing of the kind is said."],
      ["a gift that Gatsby has bought for Daisy", "It is on her own dock."],
      ["a star that they are looking at together", "A star is part of a comparison."],
    ],
    "B",
    "“Now it was again a green light on a dock.” The word “again” is a little sad. It was only a light before he loved it, and it is only a light now.",
    "Read the sentence that begins “Now.”",
    h,
  ),
  question(
    "becomes",
    5,
    "medium",
    "Gatsby “stretched out his arms toward the dark water,” and Nick “could have sworn he was trembling.” How do these details help the light to become a symbol?",
    [
      [
        "They tell us that the night was cold and that Gatsby had no coat.",
        "He is not trembling from cold.",
      ],
      [
        "They show that Gatsby is a good swimmer and would like to cross the bay.",
        "He does not go into the water.",
      ],
      [
        "They show a feeling far too large for a small light, so that we ask what else the light is.",
        null,
      ],
      [
        "They tell us directly that the light stands for his love for Daisy.",
        "Daisy is not mentioned here.",
      ],
    ],
    "A",
    "A symbol often begins as a gap. Someone cares too much about something too small, and the reader goes looking for the rest.",
    "How large is the light? How large is the feeling?",
    g,
  ),
  question(
    "change",
    5,
    "medium",
    "“His count of enchanted objects had diminished by one.” What does this sentence suggest?",
    [
      [
        "that one of Gatsby’s possessions has been stolen from the house",
        "Nothing has been taken.",
      ],
      [
        "that Gatsby is keeping a written list of the things that he owns",
        "The “count” is a figure of speech.",
      ],
      [
        "that Gatsby does not care for Daisy as much as he had thought",
        "He is as much in love as ever.",
      ],
      [
        "that to have what you want is to lose the wanting, and the thing that you loved it with",
        null,
      ],
    ],
    "A",
    "The light was wonderful because it was across the water. Now she is on his arm, and the light has gone out in a different sense.",
    "What was the light for, when she was far away?",
    h,
  ),
  question(
    "change",
    5,
    "medium",
    "The light had seemed “as close as a star to the moon.” How close is this?",
    [
      [
        "very close, since they often appear side by side in the sky",
        "They appear so from the earth, and this is only the surface of the comparison.",
      ],
      ["close to the eye and in truth very far, as Daisy was", null],
      [
        "exactly as far as his house is from hers across the bay",
        "The comparison is not a measurement.",
      ],
      [
        "not close at all, since a star is unimaginably farther away",
        "This is the astronomy, but Gatsby is thinking of how it looks.",
      ],
    ],
    "C",
    "A star may seem to touch the moon. It is an illusion of where we stand. The comparison is lovely, and it quietly says that he was wrong.",
    "Do a star and the moon only look close, or are they close?",
    h,
  ),
  question(
    "known",
    5,
    "medium",
    "Macbeth sees a dagger in the air, with its handle toward his hand. What does it come to stand for?",
    [
      [
        "the strength of the army that he has led against the king’s enemies",
        "The army plays no part in this speech.",
      ],
      ["a present that his wife has left for him on the table", "He cannot touch it."],
      ["the murder that he is already moving toward", null],
      [
        "the peace that he hopes to bring to the whole country",
        "He has no such thought here.",
      ],
    ],
    "A",
    "“Thou marshall’st me the way that I was going.” The dagger leads him where he was going in any case.",
    "In which direction does the dagger point him?",
    d,
  ),
  question(
    "known",
    5,
    "medium",
    "Water, light, and winter often carry meanings before we open the book. How should a reader use these common associations?",
    [
      ["as a first guess, to be tested against what this text does", null],
      [
        "not at all, since a symbol can never have the same meaning twice",
        "Writers do rely on shared associations.",
      ],
      [
        "as a list to be copied into the essay in order to show wide reading",
        "A list explains nothing about this text.",
      ],
      [
        "as rules, so that water always means new life and winter always means death",
        "A text can use them in its own way, or against us.",
      ],
    ],
    "D",
    "In one novel, the river may be freedom. In another, it may be the thing that drowned someone. The page decides.",
    "What would you do if the water in this book had killed a child?",
  ),
  question(
    "known",
    5,
    "hard",
    "“I see thee yet, in form as palpable / As this which now I draw.” What happens to the symbol at this point in the speech?",
    [
      [
        "The dagger disappears, because he has decided not to go through with the murder.",
        "He draws his own dagger and goes on.",
      ],
      [
        "The dagger in his mind is joined by one in his hand, and the thought becomes a thing.",
        null,
      ],
      [
        "The dagger turns into a different object with a new meaning.",
        "He goes on seeing a dagger.",
      ],
      [
        "The dagger is shown to be real, and he takes hold of it.",
        "He says, “I have thee not.”",
      ],
    ],
    "A",
    "“Palpable” means that it can be touched. He cannot touch the first dagger, so he puts a real one beside it.",
    "How many daggers are there now?",
    d,
  ),
  question(
    "change",
    7,
    "hard",
    "Which sentence about the green light would earn the most in an essay?",
    [
      [
        "The green light is a very important symbol in the novel and is mentioned several times.",
        "This says that it matters rather than how.",
      ],
      [
        "The green light symbolizes hope, money, envy, and nature, because these are all green.",
        "This is a list of things that are green.",
      ],
      [
        "The green light symbolizes the American Dream, as many critics have already pointed out.",
        "This hands the idea to somebody else and does not explain it.",
      ],
      [
        "The light can hold Gatsby’s hope only while it is out of reach; when he gets what it stood for, it goes back to being a bulb.",
        null,
      ],
    ],
    "B",
    "It follows the symbol through two scenes and says what the change means.",
    "Which one needs both passages in order to be written?",
    h,
  ),
]);
