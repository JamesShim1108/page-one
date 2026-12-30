import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const seat = stimulus(excerpts.brillSeat);
const market = stimulus(excerpts.arabyMarket);
const end = stimulus(excerpts.brillEnd);
const cable = stimulus(excerpts.silkEnd);

export const bank = build("1.4", [
  question(
    "who-tells",
    4,
    "easy",
    "“We never spoke of it again, though I thought of it every winter.” What is the point of view?",
    [
      ["First person", null],
      ["Third person limited", "The narrator says “I” and is part of the story."],
      ["Third person omniscient", "The narrator shares only his or her own thoughts."],
      ["Third person objective", "We are given a private thought."],
    ],
    "B",
    "“We” and “I” show that the narrator takes part in the events.",
    "Consider the pronouns outside of any quotation marks.",
  ),
  question(
    "who-tells",
    4,
    "easy",
    "Whose thoughts are given to us in the passage?",
    [
      ["The old man’s", "We see only his coat and his stick."],
      ["The old woman’s", "We see only how she sits."],
      ["Miss Brill’s", null],
      ["Those of all three people", "The old couple’s silence is seen from outside."],
    ],
    "D",
    "“She thought” and “looked forward” take us into her mind and no other.",
    "Ask whose feelings are named.",
    seat,
  ),
  question(
    "pov-perspective",
    4,
    "easy",
    "What is the difference between point of view and perspective?",
    [
      [
        "Point of view is an opinion, and perspective is a pronoun.",
        "This reverses the two.",
      ],
      [
        "Point of view is the storyteller’s position, and perspective is how someone sees things.",
        null,
      ],
      [
        "Point of view belongs to poems and songs, and perspective belongs to stories and novels.",
        "Both belong to all types of writing.",
      ],
      ["There is no difference between them.", "They answer two different questions."],
    ],
    "A",
    "One is about where the story is told from. The other is about attitude and understanding.",
    "Test it: “third person” names which one?",
  ),
  question(
    "pov-perspective",
    4,
    "medium",
    "“She had become really quite expert, she thought, at listening as though she didn’t listen.” What do the words “she thought” suggest?",
    [
      [
        "The narrator is certain that she is an expert.",
        "The words mark it as her opinion.",
      ],
      ["She has told someone else about her skill.", "It is a private thought."],
      ["She is trying to stop listening to people.", "She looks forward to it."],
      ["Other people may have noticed that she listens.", null],
    ],
    "A",
    "By making it her opinion, the narrator leaves room for us to doubt it.",
    "Determine why the narrator does not simply say that she was an expert.",
    seat,
  ),
  question(
    "limits",
    4,
    "medium",
    "The narrator of “Araby” says that he spoke in “strange prayers and praises which I myself did not understand.” What does this suggest about when he is telling the story?",
    [
      [
        "He is telling it as it happens.",
        "The past tense and the judgment both suggest a later time.",
      ],
      [
        "He is telling it the next morning.",
        "The distance in his tone suggests much more time.",
      ],
      ["He is telling it years later, when he can judge his younger self.", null],
      [
        "He is telling it on the day before he first speaks to the girl.",
        "He is already in love with her in the scene.",
      ],
    ],
    "A",
    "He can name what the boy did not understand, so he now stands outside the feeling.",
    "Two people share the word “I” here: the boy and the man.",
    market,
  ),
  question(
    "limits",
    4,
    "medium",
    "“She thought she heard something crying.” Why does the narrator not say who was crying?",
    [
      ["Miss Brill will not admit to herself that the sorrow is her own.", null],
      [
        "The narrator does not know what is in the box.",
        "We are told that it is the fur.",
      ],
      [
        "A neighbor’s child has begun to cry in the next room of the house.",
        "Nothing suggests a child.",
      ],
      [
        "The narrator wants readers to believe in ghosts.",
        "The tone is quiet and realistic.",
      ],
    ],
    "C",
    "We are held to what she thinks, and she gives her grief to the fur.",
    "The point of view is limited to a person who hides things from herself.",
    end,
  ),
  question(
    "who-tells",
    4,
    "medium",
    "What does the narrator of this passage know that the man with “keen eyes” does not?",
    [
      ["The price of the tickets to the play", "This is not mentioned."],
      ["The name of the street where the car will stop", "This is not mentioned."],
      ["The age of Mrs. Sommers’s children", "The children are not in this passage."],
      ["The wish that Mrs. Sommers is hiding", null],
    ],
    "B",
    "He studies her and sees “nothing.” The narrator tells us about the “powerful longing.”",
    "Compare what he can see with what we are told.",
    cable,
  ),
  question(
    "limits",
    4,
    "hard",
    "What is the effect of bringing in the man at this late point in the story?",
    [
      ["He offers to help Mrs. Sommers, and she refuses him.", "They do not speak."],
      ["He shows how hidden her feelings are, even from a careful observer.", null],
      [
        "He takes over the story and tells us the rest of it in his own words.",
        "The narrator remains the same.",
      ],
      [
        "He reminds her of her husband, whom she has forgotten.",
        "Her husband is not mentioned.",
      ],
    ],
    "D",
    "He has “keen eyes” and still sees nothing. Only the reader has been let in.",
    "Determine what we learn about her from his failure.",
    cable,
  ),
  question(
    "pov-perspective",
    7,
    "hard",
    "Which sentence best explains the function of point of view in “Miss Brill”?",
    [
      [
        "Mansfield tells the story in the third person limited point of view.",
        "This names the point of view and stops.",
      ],
      [
        "The point of view is effective, because it makes the story more interesting to readers.",
        "This could be said of any story.",
      ],
      [
        "Because we know only her thoughts, her hurt reaches us with the same shock.",
        null,
      ],
      [
        "The narrator is Miss Brill, who tells us what she did on that Sunday in the gardens.",
        "The narrator is outside the story and calls her “she.”",
      ],
    ],
    "A",
    "It says what the point of view does to a reader and why.",
    "Function means effect. Identify “because” and a result.",
    end,
  ),
]);
