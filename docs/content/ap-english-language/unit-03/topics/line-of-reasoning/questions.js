import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const apple = stimulus(excerpts.huxleyApple);

export const bank = build("3.1", [
  question(
    "two-orders",
    5,
    "easy",
    "What is a line of reasoning?",
    [
      [
        "The sentence that states the writer’s main claim",
        "This is the thesis statement.",
      ],
      ["The order in which claims and evidence lead to a thesis", null],
      [
        "The facts and quotations that a writer collects",
        "This is evidence before it is put to use.",
      ],
      ["The feeling that a text creates in its readers", "This is closer to mood."],
    ],
    "A",
    "It is the path from the first step of an argument to the last.",
    "Think of a path rather than of one point on it.",
  ),
  question(
    "commentary",
    6,
    "easy",
    "What does commentary do in an essay?",
    [
      [
        "It repeats the evidence in simpler words.",
        "This is summary, and it proves nothing new.",
      ],
      [
        "It gives the reader’s opinion of the writer.",
        "Commentary concerns the argument.",
      ],
      ["It lists the sources that the writer used.", "This is citation."],
      ["It says how evidence supports a claim.", null],
    ],
    "A",
    "It answers the reader who asks “so what?”",
    "What does a reader need after a fact?",
  ),
  question(
    "two-orders",
    5,
    "easy",
    "A writer describes three towns that were flooded and only then says that no one should build on low land. How is this argument ordered?",
    [
      ["From evidence to thesis", null],
      [
        "From thesis to evidence",
        "The claim comes after the three towns rather than before them.",
      ],
      ["From problem to joke", "Nothing here is meant to be funny."],
      ["From objection to answer", "Nobody’s objection is raised."],
    ],
    "B",
    "The cases come first, and the claim that they support comes last.",
    "Where does the claim appear?",
  ),
  question(
    "follow-one",
    5,
    "medium",
    "What is the purpose of the story of the apples in Huxley’s first paragraph?",
    [
      ["To warn listeners about dishonest shops", "The shopman does nothing wrong."],
      [
        "To prove that green apples are always sour",
        "The apples are an example, and he calls two of them “a very small basis.”",
      ],
      ["To give listeners something to reason about", null],
      [
        "To show that listeners know too little science",
        "He wants to show how much they already do.",
      ],
    ],
    "B",
    "He needs a case of reasoning that everyone has lived through, so that he can take it apart.",
    "What does he do with the story in the second paragraph?",
    apple,
  ),
  question(
    "follow-one",
    5,
    "medium",
    "Which best describes how the second paragraph relates to the first?",
    [
      [
        "It gives a second story to support the first.",
        "It goes back over the same story.",
      ],
      ["It names and explains the steps hidden in the first.", null],
      [
        "It admits that the first was not true to life.",
        "He treats the story as something that could happen to anyone.",
      ],
      [
        "It raises an objection to the first and rejects it.",
        "“Nothing can be more simple than that, you think” is quickly turned into praise.",
      ],
    ],
    "D",
    "The first tells what happened in the shop. The second tells “what has been done by the mind.”",
    "The second paragraph uses words such as “In the first place.”",
    apple,
  ),
  question(
    "follow-one",
    5,
    "medium",
    "Huxley calls two apples “a very small basis.” What does this add to his line of reasoning?",
    [
      [
        "It shows that the listeners reasoned badly.",
        "He goes on to call it “a perfect induction,” so far as it goes.",
      ],
      ["It ends the comparison with science.", "The comparison has only begun."],
      [
        "It proves that no rule about apples is possible.",
        "He uses the rule in the next sentence.",
      ],
      ["It admits a limit and seems fair.", null],
    ],
    "A",
    "By granting that two cases are few, he sounds honest, and he leaves room to talk later about checking a rule.",
    "Why would a careful speaker point out a weakness?",
    apple,
  ),
  question(
    "commentary",
    6,
    "medium",
    "A student writes, “The bus was late on 14 of 20 days.” Which sentence is the best commentary for an essay that asks for more buses?",
    [
      [
        "The bus was late on more than half of the days.",
        "This restates the number in other words.",
      ],
      ["Many cities around the world have buses.", "This does not use the evidence."],
      ["Riders who cannot trust the bus will drive instead.", null],
      [
        "I counted the days myself, and it was often raining, so I got quite wet.",
        "This tells how the evidence was found.",
      ],
    ],
    "A",
    "It says what lateness leads to, and this is the reason to act.",
    "Which one answers “so what?”",
  ),
  question(
    "commentary",
    6,
    "medium",
    "Which change would most improve a paragraph that has four quotations and no commentary?",
    [
      ["Keep two, and explain how each proves the claim.", null],
      [
        "Add a fifth quotation from a writer who is more famous.",
        "The paragraph does not lack evidence.",
      ],
      ["Put the longest quotation first.", "A new order does not say what they prove."],
      [
        "Define every difficult word in the four quotations.",
        "Definitions may help, but they do not connect evidence to a claim.",
      ],
    ],
    "D",
    "Evidence earns little until the writer says how it supports the claim.",
    "What is missing: more evidence, or more explanation?",
  ),
  question(
    "two-orders",
    6,
    "hard",
    "A student’s readers are proud of their town’s parade, and she wants to move it to another street. Which plan gives her the best line of reasoning?",
    [
      [
        "Open with the demand, and then list every complaint about the parade",
        "Complaints will make proud readers defend it.",
      ],
      [
        "Say why the parade matters, show whom the old street keeps away, and then propose the new one",
        null,
      ],
      [
        "Tell the history of the parade, and let readers guess what she wants",
        "She never reaches a claim.",
      ],
      [
        "Describe the new street, describe the old street, and then describe the parade in detail",
        "These parts do not lead to one another.",
      ],
    ],
    "A",
    "Each step makes the next one easier to accept: we love it, some are left out, and so let us move it.",
    "Identify steps that need one another.",
  ),
  question(
    "follow-one",
    5,
    "hard",
    "Huxley’s thesis is that scientists and ordinary people reason in the same way. How well does this passage support it?",
    [
      [
        "Fully, because it describes what a scientist does in a laboratory",
        "No scientist or laboratory appears in this passage.",
      ],
      [
        "Not at all, because apples have nothing to do with science",
        "The steps, not the apples, are what matters.",
      ],
      [
        "Not at all, because the shopman does not agree with the buyer",
        "His opinion is not given, and it would not matter.",
      ],
      ["In part, because it shows the steps in daily life but not yet in science", null],
    ],
    "B",
    "The passage proves half of the comparison. To finish, he must show a scientist taking the same steps.",
    "A comparison has two sides. Which one is here?",
    apple,
  ),
]);
