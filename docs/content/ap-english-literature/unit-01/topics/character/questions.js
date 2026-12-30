import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const silk = stimulus(excerpts.silkOpening);
const laura = stimulus(excerpts.gardenMarquee);
const fur = stimulus(excerpts.brillFur);

export const bank = build("1.1", [
  question(
    "clues",
    1,
    "easy",
    "Which sentence reveals a character through action?",
    [
      ["He was a proud and difficult man.", "The narrator tells us directly."],
      ["He counted the change twice and then counted it again.", null],
      ["“I have never trusted banks, and I never will,” he said.", "This is speech."],
      ["His shoes were older than his children.", "This is description."],
    ],
    "C",
    "What he does with the coins shows that he is careful or suspicious.",
    "Identify something that the character does.",
  ),
  question(
    "perspective",
    1,
    "easy",
    "What does the detail of the “worn old porte-monnaie” suggest about Mrs. Sommers?",
    [
      ["She has recently lost a much better purse.", "She has it with her."],
      [
        "She likes to collect old things.",
        "Nothing suggests that she owns it by choice.",
      ],
      [
        "She has stolen the fifteen dollars.",
        "She “found herself” with it, but nothing suggests theft.",
      ],
      ["She has had little money for a long time.", null],
    ],
    "B",
    "A purse that is worn and seldom full belongs to someone who has gone without.",
    "Put it beside the word “bulged,” and ask what is unusual to her.",
    silk,
  ),
  question(
    "clues",
    1,
    "easy",
    "Laura says “Good morning” in a copy of her mother’s voice. What does this demonstrate?",
    [
      ["She wants to seem older and more sure of herself than she is.", null],
      [
        "She wants to make fun of her mother in front of the men.",
        "She is ashamed of the voice, not amused.",
      ],
      [
        "She has forgotten why her family sent her out to the garden.",
        "She asks about the marquee.",
      ],
      ["She believes that the men have met her mother before.", "Nothing suggests this."],
    ],
    "D",
    "She borrows a voice of authority, and it fails her at once.",
    "Determine why a girl would sound like her mother at this moment.",
    laura,
  ),
  question(
    "motive",
    1,
    "medium",
    "Which best describes Laura’s feelings as she walks up to the workmen?",
    [
      [
        "She is angry that she was sent and rude to the men.",
        "She is embarrassed rather than angry.",
      ],
      [
        "She is bored by the party and glad to be outside.",
        "She is far too nervous to be bored.",
      ],
      ["She wants to seem in charge, but she feels like a child.", null],
      [
        "She fears the men, because they are carrying heavy tools.",
        "She finds them “impressive,” but it is her own appearance that troubles her.",
      ],
    ],
    "D",
    "She tries to “look severe,” then blushes and stammers “like a little girl.”",
    "Identify the answer that names both sides of the conflict.",
    laura,
  ),
  question(
    "clues",
    5,
    "medium",
    "What is the effect of the bread-and-butter in the passage?",
    [
      ["It shows that the workmen have not eaten.", "Nothing is said of their hunger."],
      ["It undercuts Laura’s attempt to look grown up.", null],
      [
        "It proves that Laura’s family is not really rich.",
        "The family can hire men to set up a tent.",
      ],
      [
        "It gives Laura a gift to offer the men.",
        "She only wishes that she did not have it.",
      ],
    ],
    "A",
    "It is difficult to give orders with a snack in your hand, and she knows it.",
    "Picture the scene, and ask how she looks to the men.",
    laura,
  ),
  question(
    "perspective",
    1,
    "medium",
    "“She had no time--no second of time to devote to the past.” What does this suggest?",
    [
      [
        "She has forgotten the years before she was married.",
        "Nothing suggests that she cannot remember.",
      ],
      [
        "She is angry with the neighbors for talking about her.",
        "She does not react to their talk.",
      ],
      [
        "She thinks that the past was worse than the present.",
        "The neighbors speak of “better days.”",
      ],
      ["She keeps herself from thinking of what she has lost.", null],
    ],
    "B",
    "The repeated “no time” sounds like someone who is pushing a thought away.",
    "She calls it “morbid.” Ask why it would hurt.",
    silk,
  ),
  question(
    "perspective",
    1,
    "medium",
    "How does Miss Brill think of her fur?",
    [
      ["As a living companion with moods of its own", null],
      [
        "As a costly object that she hopes to sell",
        "She shows no interest in its price.",
      ],
      ["As a reminder of a person who has died", "No such person is mentioned."],
      [
        "As a warm coat that she needs in the cold",
        "She does not speak of needing it. She strokes it.",
      ],
    ],
    "C",
    "She gives it a voice, sad eyes, and a playful name.",
    "Consider the words that would fit a pet.",
    fur,
  ),
  question(
    "motive",
    1,
    "hard",
    "What does the way that Miss Brill speaks of the fur most suggest about her?",
    [
      [
        "She is losing her mind and believes that the fur can really speak.",
        "“She really felt like that about it” shows that she knows it is a feeling.",
      ],
      ["She has little company, though she does not say so.", null],
      [
        "She is proud of being the best-dressed person in the gardens.",
        "She enjoys the fur but compares it with nothing.",
      ],
      [
        "She is cruel to animals and does not care about how the fur was made.",
        "Her tone is tender, and the story does not raise this.",
      ],
    ],
    "A",
    "Affection that has nowhere else to go has settled on a fox collar.",
    "Determine what is missing from the scene. Who else is there?",
    fur,
  ),
  question(
    "motive",
    1,
    "hard",
    "Which of the following statements about a character is the best start for an analysis?",
    [
      [
        "Mrs. Sommers is a mother who has several children.",
        "This is a fact of the plot.",
      ],
      [
        "Mrs. Sommers is a very interesting character to read about.",
        "This does not address her.",
      ],
      ["Mrs. Sommers is careful with money because she fears the future.", null],
      [
        "Mrs. Sommers should have saved the fifteen dollars.",
        "This judges her and does not explain her.",
      ],
    ],
    "A",
    "It links a trait to a cause that the text supports: the “dim, gaunt monster” of the future.",
    "Identify a claim that you could defend with quotations.",
    silk,
  ),
]);
