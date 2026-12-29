import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("3.4", {
  summary: "How to explain why an event matters, and what is really fighting with what.",
  minutes: 12,
  learningGoals: [
    "3.E (STR-1) Explain the function of a significant event or related set of significant events in a plot.",
    "3.F (STR-1) Explain the function of conflict in a text.",
  ],
  bigIdea:
    "A conflict is a clash of values. An event matters when it forces someone to choose between them.",
  context:
    "Most readers can name a conflict: a person against another person, or against society. That is a start. The exam asks what the conflict does and what each side stands for.",
  sections: [
    section(
      "values",
      "Name the two values, not the two people.",
      [
        "“Nora against Helmer” tells you who is fighting. “Honesty against appearances” tells you what the fight is about. The second one gives you something to write.",
        "A conflict can be external, between a character and someone or something outside. It can also be internal, inside one character. A long work usually has several, and the strongest scenes are often where two of them meet.",
        sort(
          "Who is fighting, or what is at stake?",
          "Sort each description of a conflict.",
          ["Names the people", "Names the values"],
          [
            ["Victor against the being he made", 0, "It does not say what divides them."],
            [
              "A maker’s wish to be free of his work against the duty to care for it",
              1,
              "Each side is something that a person could believe in.",
            ],
            ["Pip against Estella", 0, "It could be about anything."],
            [
              "Loyalty to the people who raised you against the wish to be admired",
              1,
              "This is Pip’s conflict, and it lasts for most of the novel.",
            ],
            [
              "Obeying the law against protecting a neighbor",
              1,
              "The women in Trifles have to choose between these.",
            ],
          ],
        ),
      ],
      "Turn “A against B” into “this value against that one.”",
    ),
    section(
      "events",
      "Some events change what can happen next.",
      [
        "An event is significant when the story could not go on in the same way without it. In Trifles, very little seems to happen. Two women look through a sewing basket. Then they find this.",
        excerpts.triflesBird,
        "Until now, the women have been sorry for Mrs. Wright. Now they know something. They have found what the men have been looking for all over the house: a motive. In the same moment, they hear the men on the stairs.",
        image(
          "two-floors",
          "A farmhouse cut open. Upstairs, two men search a bedroom. Downstairs, two women look into a small box on a kitchen table. An arrow on the stairs points down, because the men are coming back.",
          "The men search upstairs while the evidence is in the kitchen. Original drawing by Page One.",
          [
            "What does the audience know that the men do not?",
            "That the motive has been found, and that the women are hiding it. This is dramatic irony, and it lasts until the curtain falls.",
          ],
        ),
        "Mrs. Hale slips the box under the quilt pieces. Nobody asked her to choose between the law and her neighbor. She had about three seconds.",
      ],
      "An event matters when it gives someone new knowledge or forces a choice.",
    ),
    section(
      "crossing",
      "Watch for two conflicts in one scene.",
      [
        "In the scene above, one conflict is outside: the women against the men. Another is inside: Mrs. Peters is the Sheriff’s wife, and she has said that the law is the law. When she tells the men that Mrs. Wright was going to “knot it,” she has begun to take a side.",
        table(
          "Two conflicts, one moment",
          ["Conflict", "Side one", "Side two"],
          [
            ["Outside", "The men, who want proof", "The women, who have it"],
            [
              "Inside Mrs. Peters",
              "Her duty to the law and her husband",
              "What she knows about being alone",
            ],
          ],
        ),
        order(
          "How the plot tightens",
          "Put these events from Trifles in order.",
          [
            "The men dismiss the kitchen and go upstairs.",
            "The women notice bad stitching in the quilt.",
            "They find an empty birdcage with a broken door.",
            "They find the dead bird, wrapped in silk.",
            "They hide it, and the men leave without a motive.",
          ],
          "Each discovery makes the next one mean more. The bird alone would be sad. After the broken cage, it is evidence.",
        ),
        [
          "An object can carry a conflict",
          "Mrs. Hale says that Mrs. Wright used to sing in the choir and was “kind of like a bird herself.” So the bird is a real animal, a piece of evidence, and a way to talk about a marriage. Say all three before you call it a symbol.",
        ],
      ],
      "The strongest scenes put an inside conflict and an outside conflict in the same room.",
    ),
  ],
  terms: {
    "External conflict":
      "A struggle between a character and another person, a society, or a force outside.",
    "Internal conflict": "A struggle between two wishes or values inside one character.",
    "Significant event":
      "An event that changes what the characters know, want, or are able to do.",
    "Dramatic irony":
      "A situation in which the audience knows something that a character does not.",
    Symbol:
      "An object, person, or place that keeps its ordinary meaning and also stands for something more.",
  },
  connections: [
    {
      type: "Try it",
      title: "Take the event out",
      body: "To test whether an event is significant, imagine the work without it. Suppose that the women never open the box.",
      transferQuestion:
        "What would still happen at the end of Trifles, and what would be missing?",
      feedback:
        "The men would still leave without a motive. But the women would have nothing to hide and no choice to make. The play would be about what the men missed, and no longer about what the women decided.",
    },
  ],
  sourceIds: ["overview", "fiveable-3", "albert-3"],
});
