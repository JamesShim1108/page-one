import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "How a writer’s understanding of an audience’s beliefs, values, and needs shapes an argument.",
  minutes: 8,
  learningGoals: [
    "1.B (RHS-1) Explain how an argument demonstrates understanding of an audience’s beliefs, values, or needs.",
    "2.B (RHS-1) Demonstrate an understanding of an audience’s beliefs, values, or needs.",
  ],
  bigIdea:
    "You cannot argue people into a new belief from nowhere. You have to start from one that they already hold.",
  context:
    "Unit 1 asked who the audience is. This unit asks what a writer does with the answer.",
  sections: [
    section(
      "know-them",
      "Beliefs, values, needs.",
      [
        table(
          "Three things to ask about an audience",
          ["Ask", "Meaning", "Parents at a school meeting"],
          [
            [
              "What do they believe?",
              "What they think is true",
              "Homework helps children to learn",
            ],
            [
              "What do they value?",
              "What they think is good",
              "Their children’s success",
            ],
            [
              "What do they need?",
              "What they lack or must have",
              "More time with their children in the evening",
            ],
          ],
        ),
        "Suppose that you want less homework. If you open with “homework is useless,” you attack a belief, and they stop listening. If you open with “we all want our children to do well, and to see them at dinner,” you begin with something that they value and something that they need.",
        order(
          "From most to least friendly",
          "A speaker wants to ban cars from a downtown street. Order these audiences from the easiest to persuade to the hardest.",
          [
            "A club for people who ride bicycles",
            "Students who seldom go downtown",
            "Shop owners who fear that they will lose customers",
            "Drivers who park on the street each day",
          ],
          "The first group needs only a push. The second needs a reason to care. The third needs proof that business will not suffer. The last needs to be shown what it will gain.",
        ),
      ],
      "Begin with common ground, and move from there.",
    ),
    section(
      "appeals",
      "Three ways to reach people.",
      [
        table(
          "The appeals",
          ["Appeal", "It says", "Example"],
          [
            ["Ethos", "“You can trust me”", "“I have been a nurse for thirty years”"],
            ["Logos", "“This makes sense”", "“The new plan costs half as much”"],
            [
              "Pathos",
              "“This matters to you”",
              "“Think of the last time you waited there with a sick child”",
            ],
          ],
        ),
        sort(
          "Which appeal is strongest?",
          "Most sentences use more than one. Choose the main one.",
          ["Ethos", "Logos", "Pathos"],
          [
            [
              "“As a farmer who has lost two harvests, I know this land.”",
              0,
              "It gives a reason to trust the speaker.",
            ],
            [
              "“Nine of the ten towns that tried this saved money.”",
              1,
              "It reasons from data.",
            ],
            [
              "“Somewhere tonight, a child will go to bed cold.”",
              2,
              "It asks us to feel something.",
            ],
            [
              "“If rents rise by 10 percent and wages by 2, families will leave.”",
              1,
              "It reasons from cause to effect.",
            ],
          ],
        ),
        [
          "The name is not the analysis",
          "“Washington uses pathos” earns nothing by itself. Say which value or feeling he touches, in whom, and what it leads them to do.",
        ],
      ],
      "Name the feeling or value, and not only the appeal.",
    ),
    section(
      "watch-one",
      "Watch a speaker read the room.",
      [
        excerpts.washingtonAtlanta,
        "Look at what he puts first. His listeners own fields, mines, and railroads, and many of them fear strikes. So he begins with “without strikes and labour wars.” It is a need that he knows they have.",
        "Then he turns to memory: children nursed, parents buried. He is asking them to feel that they owe something. And he says “no foreigner,” because he knows that some of them distrust immigrants.",
        [
          "Understanding is not the same as agreeing",
          "To analyze this speech, you do not have to approve of it. Critics said that it flattered an audience that denied Black people their rights. A strong essay can explain why the choices worked on that crowd and what they cost.",
        ],
      ],
      "Match each choice to something that the audience believes, values, or needs.",
    ),
  ],
  terms: {
    "Common ground": "A belief or goal that a writer shares with the audience.",
    Appeal: "A way of persuading an audience, such as through trust, reason, or feeling.",
    Ethos: "An appeal to the writer’s character or credibility.",
    Logos: "An appeal to reason and evidence.",
    Pathos: "An appeal to emotions and values.",
  },
  connections: [
    {
      type: "Write now",
      title: "One request, two openings",
      body: "You want your school to add ten minutes to lunch. Your first audience is the students. Your second is the principal, who worries that the day is already too long.",
      transferQuestion: "Write an opening sentence for each.",
      feedback:
        "For students: “If you have ever thrown away half a sandwich to make it to fourth period, this is for you.” For the principal: “Ten minutes at lunch could give you back the five that every fourth-period teacher now loses to late arrivals.” The first uses their experience. The second answers his worry about time.",
    },
  ],
  sourceIds: ["fiveable-2", "albert"],
});
