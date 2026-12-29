import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const bacon = stimulus(excerpts.baconStudies);
const motto = stimulus(excerpts.thoreauMotto);

export const bank = build("4.2", [
  question(
    "preview",
    4,
    "easy",
    "What is a closed thesis?",
    [
      ["A thesis that comes at the end of a text", "Position has nothing to do with it."],
      [
        "A thesis that nobody would ever be able to disagree with",
        "Then it would not be a thesis.",
      ],
      ["A thesis that names the main points of the argument", null],
      [
        "A thesis that the writer decides to leave out",
        "This describes an implied thesis.",
      ],
    ],
    "A",
    "It lists what the argument will cover, so the reader knows the plan.",
    "“Closed” is about how much of the plan the sentence shows.",
  ),
  question(
    "preview",
    3,
    "easy",
    "What does Bacon’s first sentence tell the reader to expect?",
    [
      ["A discussion of three uses of studies", null],
      ["A story about his own school days", "He never mentions them."],
      [
        "An attack on people who read all day long",
        "He warns against too much, and he does not attack reading.",
      ],
      ["A list of the best books to read", "No books are named."],
    ],
    "C",
    "It names “delight,” “ornament,” and “ability,” and the next sentence explains each one.",
    "Count the items in the first sentence.",
    bacon,
  ),
  question(
    "choose",
    4,
    "easy",
    "Which sentence is a thesis?",
    [
      [
        "The city has eleven parks, and only two of them have lights.",
        "Nobody could argue with this.",
      ],
      ["In this essay, I will talk about parks at night.", "This announces a subject."],
      ["Many people have opinions about parks at night.", "This takes no side."],
      ["A park that closes at dark belongs to half the city.", null],
    ],
    "C",
    "It takes a position that some readers would dispute, and it has to be defended.",
    "Ask which sentence somebody could argue against.",
  ),
  question(
    "preview",
    3,
    "medium",
    "How is the last sentence of the passage related to the first one?",
    [
      [
        "It gives the same three uses again in other words.",
        "Reading, conference, and writing are three activities and not the three uses.",
      ],
      ["It uses the same pattern of three to make a new point.", null],
      ["It takes back what the first sentence claimed.", "Nothing is taken back."],
      [
        "It gives an example of studying too much.",
        "That was the subject of the sentence before.",
      ],
    ],
    "A",
    "The rhythm is the same, and the reader is used to it by now. The content is new: what reading, talking, and writing each do for a person.",
    "Separate the shape of the sentence from what it says.",
    bacon,
  ),
  question(
    "keep",
    6,
    "medium",
    "A thesis says, “The town should buy the farm to protect its water, its history, and its children.” Which topic sentence should begin the second body paragraph?",
    [
      [
        "The river that we drink from starts in the farm’s north field.",
        "Water comes first in the thesis.",
      ],
      ["The barn is older than the state, and it is still standing.", null],
      [
        "Every spring, four hundred students visit the farm to see the lambs.",
        "Children come last in the thesis.",
      ],
      [
        "The town should also think about buying the old mill by the river.",
        "The mill is not part of the promise.",
      ],
    ],
    "A",
    "The second thing that the thesis names is history.",
    "Follow the order in the thesis: water, history, children.",
  ),
  question(
    "choose",
    4,
    "medium",
    "What is one risk of a closed thesis on a timed essay?",
    [
      ["The scorer will not give credit for it.", "Either kind can earn the point."],
      [
        "It cannot be defended with evidence from the writer’s own life.",
        "It is defended point by point.",
      ],
      ["It makes a promise that you may not have time to keep.", null],
      [
        "It must be placed in the last paragraph.",
        "It can go anywhere, and it usually comes early.",
      ],
    ],
    "A",
    "If it names three points and the essay covers two, the reader will miss the third.",
    "Think about what happens when the clock runs out.",
  ),
  question(
    "preview",
    3,
    "medium",
    "Which sentence best states the overall claim of the passage?",
    [
      [
        "A government is a tool, and people can use it badly before the public can stop them.",
        null,
      ],
      [
        "An army should be kept ready at all times so that a country is safe.",
        "He says that the objections to a standing army are “many and weighty.”",
      ],
      [
        "The people of the United States chose freely to go to war with Mexico.",
        "He says that they “would not have consented.”",
      ],
      [
        "All governments are always harmful and should be ended at once.",
        "He says that “most” are “usually” inexpedient, which is more careful.",
      ],
    ],
    "D",
    "Government is “the mode which the people have chosen,” and it is “liable to be abused” before they can act.",
    "Check the size of the claim. Words such as “most” and “sometimes” matter.",
    motto,
  ),
  question(
    "choose",
    4,
    "medium",
    "Which open thesis works best for an essay on whether towns should allow street musicians?",
    [
      [
        "Street musicians play many instruments, such as guitars, drums, and violins.",
        "This is a fact with examples.",
      ],
      [
        "Towns should allow street musicians because they bring visitors, joy, and business.",
        "This is a good thesis, but it lists its points, so it is closed.",
      ],
      [
        "There are good reasons both to allow street musicians and to ban them.",
        "This takes no position.",
      ],
      ["A street without music is only a way to get to the next street.", null],
    ],
    "B",
    "It takes a side in a memorable way and leaves the reasons for the body of the essay.",
    "Two of the choices are positions. Only one of them does not list its reasons.",
  ),
  question(
    "keep",
    6,
    "hard",
    "While writing, a student finds that her third point is much stronger than the first two. What should she do?",
    [
      [
        "Leave the essay alone, because a thesis should never be changed",
        "A thesis is a plan, and plans can be improved.",
      ],
      [
        "Take out the third point, because it does not match the other two points at all",
        "She would lose her best reason.",
      ],
      [
        "Rewrite the thesis so that it leads to that point, and move the point last",
        null,
      ],
      [
        "Add a sentence that tells the reader to skip the first two points",
        "Then they should not be there at all.",
      ],
    ],
    "A",
    "The thesis should promise the argument that she can really make. The strongest point usually gains from coming last.",
    "Fix the promise so that it fits the essay, and not the other way around.",
  ),
  question(
    "preview",
    3,
    "hard",
    "Bacon praises studies and then says that too much time spent on them is “sloth.” What does this do to his thesis?",
    [
      ["It narrows the claim: studies are good in the right amount.", null],
      [
        "It reverses the claim: studies are a waste of time.",
        "He warns against “too much” and not against all.",
      ],
      [
        "It leaves the claim behind and starts a new subject.",
        "The three warnings match the three uses.",
      ],
      [
        "It shows that he had not decided what he thought.",
        "The matching order shows careful planning.",
      ],
    ],
    "D",
    "Each use has its own excess: time, show, and rules. The structure of the praise becomes the structure of the warning.",
    "Match the three warnings with the three uses.",
    bacon,
  ),
]);
