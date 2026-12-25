import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "Some arguments feel right and are still broken. Learn to find the break and say what it is.",
  minutes: 8,
  learningGoals: [
    "5.A (REO-1) Describe the line of reasoning and explain whether it supports an argument’s overarching thesis.",
    "6.A (REO-1) Develop a line of reasoning and commentary that explains it throughout an argument.",
  ],
  bigIdea: "Naming a fallacy is not analysis. Say which step does not follow, and why.",
  context:
    "This is the most-missed topic of the unit in practice data, at about 31 percent. Most errors come from choosing a name and stopping there.",
  sections: [
    section(
      "common-breaks",
      "Six common breaks.",
      [
        table(
          "How arguments go wrong",
          ["Name", "The broken step", "Example"],
          [
            [
              "Hasty generalization",
              "A few cases stand for all",
              "“Two of my friends hated it, so nobody will like it”",
            ],
            [
              "Post hoc",
              "It came after, so it was caused by",
              "“I wore this shirt, and we won”",
            ],
            [
              "False dilemma",
              "Only two choices, when there are more",
              "“Either you agree, or you hate this school”",
            ],
            [
              "Circular reasoning",
              "The reason is the claim again",
              "“It is wrong because it is not right”",
            ],
            [
              "Straw man",
              "It answers something that nobody said",
              "“They want fewer tests, so they want no learning”",
            ],
            [
              "Slippery slope",
              "One step is said to lead to disaster, with no proof",
              "“If we allow hats, soon there will be no rules at all”",
            ],
          ],
        ),
        sort(
          "Find the break",
          "Choose the flaw in each argument.",
          ["Hasty generalization", "Post hoc", "False dilemma"],
          [
            [
              "“The new sign went up in May, and crime fell in June, so the sign stopped crime.”",
              1,
              "Coming later is not proof of being caused.",
            ],
            [
              "“I met one rude person there, so it is a rude city.”",
              0,
              "One person cannot stand for a city.",
            ],
            [
              "“We can build the road, or we can let the town die.”",
              2,
              "There are other ways to help a town.",
            ],
            [
              "“Both of my dogs like carrots, so all dogs like them.”",
              0,
              "Two dogs are a very small sample.",
            ],
          ],
        ),
      ],
      "Ask of every step: does this have to be so?",
    ),
    section(
      "a-convenient-reason",
      "A reason for everything.",
      [
        excerpts.franklinFish,
        "Franklin’s first argument is that eating fish is murder, because fish do us no harm. Then the frying pan comes out. His second argument is that fish eat one another, and so he may eat them.",
        "Does this follow? What fish do is not a rule for what people should do. And look at the order of events. He smelled the fish first, and then he found the reason. He tells the story to laugh at himself: a “reasonable creature” can “find or make a reason for everything one has a mind to do.”",
        [
          "A writer may show bad reasoning on purpose",
          "Franklin is not trying to persuade us that the fish argument is good. When you find a flaw, ask if the writer knows that it is there.",
        ],
      ],
      "Check whether the reason came before the wish or after it.",
    ),
    section(
      "fix-it",
      "Repair the step.",
      [
        table(
          "Weak step, stronger step",
          ["Weak", "Stronger"],
          [
            [
              "Everyone knows that the library is too quiet.",
              "In our survey, 61 of 90 students asked for a room where they can talk.",
            ],
            [
              "After the class started, grades rose, so the class works.",
              "Grades rose among students who took the class, and not among similar students who did not.",
            ],
            [
              "Either we cut art, or we go broke.",
              "Of the four cuts that the board has listed, art saves the least.",
            ],
          ],
        ),
        "Often you can repair a claim by making it smaller. “All students” becomes “most of the students whom we asked.” “Proves” becomes “suggests.” A claim that fits its evidence is stronger than a big claim that does not.",
      ],
      "Find better evidence, or make a smaller claim.",
    ),
  ],
  terms: {
    Fallacy: "A step in an argument that seems to follow but does not.",
    "Hasty generalization": "A broad claim that rests on too few cases.",
    "Post hoc": "Taking one event as the cause of another only because it came first.",
    "False dilemma": "Giving only two choices when there are more.",
    "Straw man":
      "A weak version of an opposing view, made up so that it is easy to attack.",
    "Circular reasoning": "Giving the claim itself as the reason for the claim.",
  },
  connections: [
    {
      type: "Everyday life",
      title: "Read an advertisement",
      body: "An advertisement says, “Nine million people have switched. Are you still paying too much?”",
      transferQuestion: "What does it want you to conclude, and which steps are missing?",
      feedback:
        "It wants you to conclude that you should switch. It leaves out why the nine million switched, whether they paid less afterward, and whether they are like you. It also takes for granted that you are paying too much, which it has not shown. The number is real evidence of something, but not of what the advertisement needs.",
    },
  ],
  sourceIds: ["fiveable-3"],
});
