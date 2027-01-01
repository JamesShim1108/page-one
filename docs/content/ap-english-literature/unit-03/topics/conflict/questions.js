import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const bird = stimulus(excerpts.triflesBird);
const doll = stimulus(excerpts.noraDoll);
const creature = stimulus(excerpts.frankCreature);

export const bank = build("3.4", [
  question(
    "values",
    3,
    "easy",
    "Which one is an internal conflict?",
    [
      ["Two brothers fight over who will own the farm.", "This is between two people."],
      ["A crew tries to bring a ship through a storm.", "This is with nature."],
      ["A judge wants to be fair and also wants to save her son.", null],
      [
        "A teacher argues with the whole town about a book that it has banned.",
        "This is between a person and a society.",
      ],
    ],
    "D",
    "Both wishes are inside the judge, and she cannot satisfy both of them.",
    "Count the people. An internal conflict needs only one.",
  ),
  question(
    "events",
    1,
    "easy",
    "What do the women do when they hear steps outside?",
    [
      ["They hide the box.", null],
      ["They call for help.", "They keep silent about what they found."],
      ["They run upstairs.", "The men come down to them."],
      ["They open the window.", "No window is mentioned."],
    ],
    "B",
    "“MRS HALE slips box under quilt pieces, and sinks into her chair.”",
    "The answer is in the stage direction rather than in a speech.",
    bird,
  ),
  question(
    "values",
    3,
    "easy",
    "Which of the following statements names the values in a conflict?",
    [
      ["The captain does not get along with the doctor.", "It names two people."],
      [
        "The captain and the doctor have a long argument about the crew in chapter 9.",
        "It names an event.",
      ],
      ["The captain is stronger than the doctor.", "It compares them."],
      ["The captain puts the mission first, and the doctor puts the crew first.", null],
    ],
    "A",
    "It says what each person cares about most, and it shows why they cannot agree.",
    "Identify something that each side believes in.",
  ),
  question(
    "events",
    3,
    "medium",
    "Why is the discovery of the bird a turning point?",
    [
      [
        "It proves that Mrs. Wright was away from home on that night.",
        "It suggests the opposite.",
      ],
      ["It gives the women knowledge that they must reveal or hide.", null],
      [
        "It shows the women that the cat was dangerous.",
        "The cat is an excuse that they make up.",
      ],
      ["It gives the men the evidence that they needed.", "The men never see it."],
    ],
    "D",
    "Before this, they were only guessing. Now they hold a possible motive, and they must decide what to do with it.",
    "Determine what the women can no longer say after this moment.",
    bird,
  ),
  question(
    "events",
    4,
    "medium",
    "What creates the dramatic irony at the end of the passage?",
    [
      [
        "The County Attorney asks about the bird, and the audience knows where it is.",
        null,
      ],
      [
        "The County Attorney knows more about quilts than he is willing to say.",
        "He asks because he finds the subject amusing.",
      ],
      [
        "The women do not know why the bird was put into the box.",
        "Their looks show that they are beginning to understand.",
      ],
      [
        "The Sheriff has seen the box and decides not to mention it.",
        "It was hidden before he came in.",
      ],
    ],
    "C",
    "He asks, “Has the bird flown?” as a joke. The women and the audience know the answer, and it is not funny.",
    "Compare what he knows with what we know at that moment.",
    bird,
  ),
  question(
    "crossing",
    1,
    "medium",
    "Why does “We think she was going to--knot it” matter for Mrs. Peters?",
    [
      [
        "She shows that she knows more about sewing than Mrs. Hale does.",
        "Sewing is only the subject on the surface.",
      ],
      [
        "She tells the men that they should look at the quilt.",
        "She keeps their attention on something harmless.",
      ],
      ["She chooses to answer lightly and keep the secret.", null],
      [
        "She admits that Mrs. Wright killed her husband.",
        "The men hear nothing of the kind.",
      ],
    ],
    "B",
    "She is the Sheriff’s wife, and she could speak. Instead she gives a small answer to a small question.",
    "What she omits matters more than what she says.",
    bird,
  ),
  question(
    "values",
    3,
    "medium",
    "Which pair of values is in conflict in this scene?",
    [
      ["Being wealthy and being poor", "Money is not the subject of this scene."],
      ["Youth and old age", "Their ages are not mentioned."],
      [
        "Speaking honestly and having good manners",
        "Both speak plainly. The question is who Nora may become.",
      ],
      ["Being cared for and being a full person", null],
    ],
    "C",
    "Nora admits that Helmer has “always been so kind.” She leaves because kindness of that sort has kept her a doll.",
    "Each side should be something that a person might want. Helmer offers one, and Nora chooses the other.",
    doll,
  ),
  question(
    "values",
    3,
    "hard",
    "In this passage, how does the being turn a fight between two people into a conflict of values?",
    [
      [
        "He asks for a fair fight, and he promises to accept the result.",
        "It is Victor who offers a fight.",
      ],
      ["He speaks of justice and of what a maker owes to the one he makes.", null],
      [
        "He explains that Victor has misunderstood the laws of nature.",
        "He talks about duty rather than about science.",
      ],
      [
        "He reminds Victor that all men are cruel to those who are different.",
        "He does say that men hate the wretched, but his case against Victor is a special one.",
      ],
    ],
    "D",
    "The words “justice,” “bound by ties,” and “thy Adam” move the question from who is stronger to who has failed in a duty.",
    "Identify the words that a judge might use.",
    creature,
  ),
  question(
    "crossing",
    7,
    "hard",
    "Which of the following claims about the bird is the strongest?",
    [
      [
        "The bird is a symbol that Glaspell uses to make her play more interesting to the audience.",
        "It does not say what the bird means.",
      ],
      [
        "The bird is a symbol of freedom, because birds are able to fly wherever they like.",
        "This bird lived in a cage. The claim concerns birds in general.",
      ],
      [
        "The bird is evidence of a crime, and it is also the only thing in the house that still sang.",
        null,
      ],
      [
        "The bird is dead, and Mrs. Wright wrapped it up in silk and put it into a pretty box.",
        "This repeats the plot.",
      ],
    ],
    "B",
    "It keeps the ordinary meaning, a clue, and adds a second one that comes from the details of this house.",
    "A strong claim about a symbol could be made about this work only.",
    bird,
  ),
]);
