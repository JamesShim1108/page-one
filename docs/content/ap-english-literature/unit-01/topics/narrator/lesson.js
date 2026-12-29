import { excerpts, image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "Someone is telling you this. Find out who, how close they are, and what they cannot see.",
  minutes: 9,
  learningGoals: [
    "4.A (NAR-1) Identify and describe the narrator or speaker of a text.",
    "4.B (NAR-1) Identify and explain the function of point of view in a narrative.",
  ],
  bigIdea:
    "The narrator is not the author. The narrator is a voice that the author made, with a place to stand and a limit to what it knows.",
  context:
    "Questions about the narrator carry the most weight in the multiple-choice section. This is the topic of Unit 1 to know best.",
  sections: [
    section(
      "who-tells",
      "Where the narrator stands.",
      [
        image(
          "point-of-view",
          "Four panels, each with a house of three rooms and one person in each room. First person: one room is lit, and the person in it is speaking. Third person limited: an eye outside looks into one lit room. Omniscient: an eye above looks into all three lit rooms. Objective: an eye outside sees three dark windows.",
          "How much of the house can the narrator see?",
          [
            "Which narrator could tell you what two characters think of each other in the same scene?",
            "The omniscient one. It can see into every room, and so into every mind.",
          ],
        ),
        table(
          "One moment, told four ways",
          ["Point of view", "How it might sound"],
          [
            [
              "First person",
              "I saw Ana drop the cup, and I laughed before I could stop myself.",
            ],
            [
              "Third person limited",
              "Ana dropped the cup. Ben was laughing at her. Of course he was.",
            ],
            [
              "Third person omniscient",
              "Ana thought that Ben was cruel. Ben, who only laughed when he was nervous, wished that he could take it back.",
            ],
            [
              "Third person objective",
              "Ana dropped the cup. Ben laughed. No one bent to pick up the pieces.",
            ],
          ],
        ),
        sort(
          "Which point of view?",
          "Ask what the narrator can know.",
          ["First person", "Limited", "Omniscient", "Objective"],
          [
            [
              "She hated the hat. He would notice, she was sure.",
              1,
              "We are in her mind and must guess at his.",
            ],
            [
              "We buried the dog on a Sunday, and I did the digging.",
              0,
              "The narrator takes part and says “I.”",
            ],
            [
              "Neither brother knew that the other had already forgiven him.",
              2,
              "The narrator knows both minds.",
            ],
            [
              "The man set down his bag. The woman looked at the clock.",
              3,
              "We see only what a camera could see.",
            ],
          ],
        ),
      ],
      "Ask whose thoughts you are given, and whose you are not.",
    ),
    section(
      "pov-perspective",
      "Point of view is a position. Perspective is an attitude.",
      [
        "Students mix up these two more than any other pair. Point of view is the position from which a story is told: first person, third person, and so on. Perspective is how a character or narrator understands things.",
        excerpts.brillSeat,
        "The point of view is third person limited. We hear only Miss Brill’s thoughts. Her perspective is that she has a “special” seat and is “quite expert” at listening. Another person on the bench might see an old woman who stares.",
        [
          "Look for borrowed words",
          "“This was disappointing.” Who thinks so? The sentence belongs to the narrator, but the feeling belongs to Miss Brill. In close third person, the narrator often borrows a character’s words. When that happens, do not mistake the character’s opinion for a fact.",
        ],
      ],
      "Point of view is where the camera is. Perspective is what the person behind it believes.",
    ),
    section(
      "limits",
      "What the narrator cannot or will not tell you.",
      [
        "A narrator who takes part in the events has a stake in them. He may be wrong, proud, or ashamed. In “Araby,” a grown man tells the story of the boy he once was. He says that he “imagined” he was carrying a chalice. The boy believed it. The man can see that it was a dream.",
        "A narrator who stands outside can still be close to one person or far from everyone. The distance changes how we feel. If “Miss Brill” were told by the girl who laughs at her, we might laugh too.",
        table(
          "Questions to ask of a narrator",
          ["Ask", "Why it matters"],
          [
            [
              "Is the narrator in the story?",
              "A person in it may want us to think well of him",
            ],
            ["When is it told?", "A later telling can judge what happened"],
            ["Whose mind can we enter?", "We tend to side with the person we know"],
            ["What is missing?", "A gap may be the point of the story"],
          ],
        ),
        [
          "Never write “the author thinks”",
          "Write “the narrator” unless you have evidence about the author. A narrator can hold a view that the author wants us to doubt.",
        ],
      ],
      "Every narrator has a limit. The story often lives at the edge of it.",
    ),
  ],
  terms: {
    Narrator: "The voice that tells a story. It is not the author.",
    "Point of view": "The position from which a story is told, such as first person.",
    "First person":
      "A point of view in which the narrator is part of the story and says “I.”",
    "Third person limited":
      "A point of view in which an outside narrator knows the thoughts of one character.",
    "Third person omniscient":
      "A point of view in which an outside narrator knows the thoughts of any character.",
    "Third person objective":
      "A point of view in which an outside narrator reports only what can be seen and heard.",
    "Unreliable narrator": "A narrator whose account a reader has reason to doubt.",
  },
  connections: [
    {
      type: "Think it through",
      title: "Give the story to someone else",
      body: "Imagine “Miss Brill” told by the young man on the bench. He sees an old woman in a shabby fur who will not move. He wants to be alone with his girlfriend. He says something rude and forgets it by dinner.",
      transferQuestion: "What would a reader lose in his version?",
      feedback:
        "We would not know about the play that she imagines, the pride that she takes in her seat, or the crying in the box. We would not know that anything had happened at all. That is what the limited point of view makes us see.",
    },
  ],
  sourceIds: ["overview", "fiveable", "albert"],
});
