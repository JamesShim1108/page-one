import { excerpts, image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.4", {
  summary:
    "Anger is a tree. Two lovers are a tool from a geometry class. A conceit asks you to say, “Really?” and then shows you.",
  minutes: 10,
  learningGoals: [
    "6.B (FIG-1) Identify and explain the function of a metaphor, including a conceit.",
    "6.D (FIG-1) Identify and explain the function of an allusion.",
  ],
  bigIdea:
    "A conceit wins you over in the details. Follow it one step at a time, and ask why the poet chose this thing and not an easier one.",
  context:
    "Unit 5 looked at metaphors that grow. A conceit is the boldest of them: the two things seem at first to have nothing to do with each other.",
  sections: [
    section(
      "conceit",
      "Two lovers and a tool",
      [
        excerpts.donneCompass,
        image(
          "compass",
          "A pair of compasses drawing a circle. One leg stands at the center and is labeled “the one who stays.” The other is out on the circle and is labeled “the one who goes.”",
          "The comparison, drawn out. The center foot stays, and it leans.",
          [
            "Why does the center foot lean?",
            "When one leg of a compass moves out, the other has to tilt toward it. Donne has watched the tool closely.",
          ],
        ),
        "A man is leaving on a long journey. He could have said that his heart was breaking. He says that the two of them are like a pair of compasses. It sounds cold, and he goes on to prove that it is not. The foot that stays is not idle: it “leanes, and hearkens.” And the foot that goes cannot simply wander off. It is held to a circle, and a circle brings you home.",
      ],
      "Take the comparison apart, piece by piece.",
    ),
    section(
      "fit",
      "Why this and not a rose?",
      [
        sort(
          "What does the compass add?",
          "Which ideas come from the choice of a compass, and which could have come from any love poem?",
          ["From the compass", "From any love poem"],
          [
            [
              "The one who stays makes the journey possible.",
              0,
              "Without a center, there is no circle.",
            ],
            ["I will miss you.", 1, "Any poem of farewell can say this."],
            [
              "We are two, and we are joined at the top.",
              0,
              "It is how the tool is made.",
            ],
            ["Love is precise.", 0, "This is an instrument for exact work."],
            [
              "You are beautiful.",
              1,
              "He does not say it, and he would not need a compass to do so.",
            ],
          ],
        ),
      ],
      "Ask what this comparison can say that a more ordinary one could not.",
    ),
    section(
      "grow",
      "Taking a word at its word",
      [
        excerpts.poisonTree,
        "“I told it not, my wrath did grow.” People say this all the time: anger grows. Blake takes the verb seriously. If it grows, then it needs water, and here are his tears. It needs sun, and here are his smiles. The better he hides it, the better it does.",
        order(
          "The life of an anger",
          "Put the stages in order.",
          [
            "He is angry and does not say so.",
            "He waters it with fears and tears.",
            "He warms it with false smiles.",
            "It bears a bright apple.",
            "His foe steals the apple and dies.",
            "He is glad.",
          ],
          "The apple is not the last thing that grows on the tree. The gladness is.",
        ),
      ],
      "Look for the ordinary phrase that the poet has decided to believe.",
    ),
    section(
      "allude",
      "We have been in this garden before",
      [
        "A garden, a tree, a forbidden apple, a theft in the dark. Blake does not have to say “Eden.” But look at what he has done with it. In the old story, there is a tempter, and there is someone who falls. Here the speaker has made the fruit, and the foe has eaten it. Which of them has fallen?",
        "A conceit and an allusion are working together, and each changes the other. The tree is his anger, and it is also that tree.",
      ],
      "When two comparisons meet, ask what they do to each other.",
    ),
  ],
  terms: {
    Conceit: "A long and surprising comparison that is worked out in detail.",
    Valediction: "A farewell.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not explain every leg",
      body: "A conceit can tempt you to go through it piece by piece until your time runs out.",
      transferQuestion: "How would you choose which detail to write about?",
      feedback:
        "Take the detail that surprised you and that carries the most meaning. In Donne, it is the leaning. One good sentence on it is worth a page of parts: “The fixed foot cannot go, and so it does the only thing it can; it bends, and Donne calls the bending ‘hearkening,’ as though staying at home were a way of listening.”",
    },
  ],
  sourceIds: ["fiveable-8"],
});
