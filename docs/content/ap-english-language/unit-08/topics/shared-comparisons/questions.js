import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const ax = stimulus(excerpts.franklinAx);
const s = stimulus(excerpts.draftSoil);

export const bank = build("8.1", [
  question(
    "shared",
    1,
    "easy",
    "What must be true for a comparison to help an argument?",
    [
      [
        "It must be one that no writer has ever used before.",
        "Freshness helps but is not required.",
      ],
      ["The audience must know the thing that is used for the comparison.", null],
      [
        "It must use the word “like” or the word “as” somewhere.",
        "Metaphors and stories use neither.",
      ],
      [
        "It must be longer than the idea that it explains.",
        "Many of the best are very short.",
      ],
    ],
    "A",
    "A comparison carries the reader from something known to something new. If the first thing is not known, nobody can get on board.",
    "What would happen if you compared the moon with a fruit that your reader had never seen?",
  ),
  question(
    "shared",
    1,
    "easy",
    "In Franklin’s story, what does the man want at the beginning?",
    [
      [
        "a new job at the smith’s shop, turning the wheel",
        "He turns the wheel only for his own ax.",
      ],
      [
        "an ax with an edge that will never need to be ground again",
        "The edge is already bright.",
      ],
      ["his money back, because the ax has spots on it", "He never asks for this."],
      ["an ax that is as bright all over as it is on the edge", null],
    ],
    "A",
    "He “desired to have the whole of its surface as bright as the edge.” Then he finds out how much work this is.",
    "Look at the first sentence of the story.",
    ax,
  ),
  question(
    "sideways",
    1,
    "easy",
    "What does the man really mean when he says, “I think I like a speckled ax best”?",
    [
      ["He is tired of turning the wheel and wants to stop.", null],
      [
        "He wants to tease the smith about the poor quality of his work.",
        "The smith is willing to go on.",
      ],
      [
        "He has decided to give the ax to someone else as a present.",
        "The story does not say so.",
      ],
      [
        "He has discovered that speckled axes cut better than bright ones.",
        "Nothing in the story shows this.",
      ],
    ],
    "C",
    "He has changed his taste to fit his energy. It is easier to say that we prefer something than to say that we gave up.",
    "What was he doing just before he said it?",
    ax,
  ),
  question(
    "sideways",
    1,
    "medium",
    "What does the ax stand for in Franklin’s comparison?",
    [
      [
        "the tools that a young printer needs in order to run his shop",
        "The subject is habits and not tools.",
      ],
      [
        "the wealth that Franklin hoped to earn by working harder",
        "He does not mention money here.",
      ],
      ["a person’s character, which takes long work to polish", null],
      [
        "the dictionary meaning of the word “virtue”",
        "It stands for something in a person’s life.",
      ],
    ],
    "A",
    "Franklin had been trying to cure his faults and was “almost ready to give up.” The bright ax is the character he wanted, and the grinding is the daily effort.",
    "What was Franklin himself trying to make bright?",
    ax,
  ),
  question(
    "sideways",
    2,
    "medium",
    "Why might Franklin tell a story about someone else instead of simply saying, “People make excuses when they are tired”?",
    [
      [
        "Because he was afraid that the reader would not believe that he had ever had any faults",
        "He has just admitted several.",
      ],
      [
        "Because he wanted to give the reader some practical advice on how to buy an ax",
        "The ax is not the point.",
      ],
      [
        "Because a story always proves a point more firmly than a statement does",
        "A story shows a point and does not prove it.",
      ],
      [
        "Because readers can laugh at the man first and recognize themselves afterward",
        null,
      ],
    ],
    "A",
    "A direct charge makes people defend themselves. A funny story gets past the guard at the gate.",
    "Which would you argue with, the statement or the story?",
    ax,
  ),
  question(
    "audience",
    1,
    "medium",
    "Why is comparison C likely to fail with most audiences?",
    [
      [
        "It is too short to explain anything properly.",
        "B is just as short, and it works for cooks.",
      ],
      ["It explains one unfamiliar thing by another.", null],
      [
        "It says something about soil that is not true.",
        "Truth is not the main trouble here.",
      ],
      ["It compares soil with something that is not soil.", "All comparisons do this."],
    ],
    "C",
    "A listener who does not know what soil needs is not likely to know what a mollisol is. The comparison has no familiar end to hold on to.",
    "Which words in C would you have to look up?",
    s,
  ),
  question(
    "audience",
    2,
    "medium",
    "The scientist will speak to a group of bakers. Which comparison should she choose, and why?",
    [
      [
        "A, because bakers must also be good at keeping accounts",
        "This may be true, but B is closer to their daily work.",
      ],
      [
        "C, because it will show the bakers that she is an expert",
        "They need to understand her, and not to admire her.",
      ],
      ["B, because bakers feed a starter and know what happens if they forget", null],
      [
        "None, because bakers do not need to know about soil",
        "Their flour comes from it.",
      ],
    ],
    "A",
    "She does not have to teach them about starters. She can borrow what they know and use it to explain fields.",
    "Which picture is already in the audience’s hands every morning?",
    s,
  ),
  question(
    "audience",
    2,
    "medium",
    "A nurse wants to persuade teenagers to sleep more. Which comparison shows the best understanding of her audience?",
    [
      [
        "“You would not go to school with your phone at nine percent, so why go with your brain at nine percent?”",
        null,
      ],
      [
        "“Sleep is like oil in the engine of a 1968 truck that needs a new gasket.”",
        "Most of them have never repaired such an engine.",
      ],
      [
        "“Sleep is like a pension: what you put in now will pay you back at sixty-five.”",
        "Few teenagers think about pensions.",
      ],
      [
        "“Sleep is as important as all of the experts have always said that it is.”",
        "This compares sleep with nothing.",
      ],
    ],
    "B",
    "They know exactly how it feels to have nine percent left. The comparison uses a worry they already have.",
    "Which one describes something that they check ten times a day?",
  ),
  question(
    "sideways",
    1,
    "hard",
    "Franklin writes that “something, that pretended to be reason, was every now and then suggesting to me” that he should not try so hard. How does this phrase extend the story of the ax?",
    [
      [
        "It proves that he was wiser than the man who bought the ax and never felt tired.",
        "He says that he felt the same pull.",
      ],
      ["It puts the man with the ax inside Franklin’s own head.", null],
      [
        "It changes the subject from axes to religion, so that the reader will be more serious.",
        "The subject is still the giving up of an effort.",
      ],
      [
        "It explains to the reader that reason should never be trusted when you make a decision.",
        "He blames only what “pretended” to be reason.",
      ],
    ],
    "C",
    "The buyer’s excuse was spoken aloud. Franklin’s came to him quietly, dressed up as good sense. This is why it was dangerous.",
    "Who is talking to Franklin here, and what does that voice want?",
    ax,
  ),
  question(
    "audience",
    2,
    "hard",
    "A speaker tells a room of veterans that “running a small shop is just like being in combat.” What is the main risk of this comparison?",
    [
      [
        "It may be too difficult for some of the people in the room to follow.",
        "The idea is easy to follow.",
      ],
      [
        "It gives away the ending of the speech too early, before the audience is ready for it.",
        "It says nothing about the ending.",
      ],
      [
        "It may persuade the veterans that they should all open small shops of their own.",
        "This is not a likely result.",
      ],
      [
        "The audience knows combat, and may think that the speaker does not know what he is saying.",
        null,
      ],
    ],
    "C",
    "A comparison is judged by the people who know the thing you borrowed. If it seems careless, they may stop trusting everything else.",
    "How well does this audience know one side of the comparison?",
  ),
]);
