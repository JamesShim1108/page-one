import { excerpts, image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "Keats writes a poem about dying without mentioning death. He does it with apples, gnats, and the light on a field.",
  minutes: 10,
  learningGoals: [
    "5.D (FIG-1) Identify and explain the function of an image or imagery.",
  ],
  bigIdea:
    "One image shows you something. A set of images that belong together tells you what to think about it.",
  context:
    "Do not stop at “vivid imagery.” Ask what the images have in common, and how they change.",
  sections: [
    section(
      "sense",
      "Read with your skin and your ears",
      [
        excerpts.toAutumn,
        "An image does not have to be a picture. The first stanza is about weight: vines “load,” trees “bend,” and gourds “swell.” You feel it in your arms. The second has drowsy smells and a soft wind. The third is almost all sound.",
        sort(
          "Which sense?",
          "Match each image with the sense that it appeals to most.",
          ["Touch or weight", "Sight", "Hearing"],
          [
            [
              "“To bend with apples the moss’d cottage-trees”",
              0,
              "You can feel the branch pulled down.",
            ],
            ["“touch the stubble-plains with rosy hue”", 1, "It is a color of light."],
            [
              "“Thy hair soft-lifted by the winnowing wind”",
              0,
              "It is the feeling of moving air.",
            ],
            ["“in a wailful choir the small gnats mourn”", 2, "The gnats are a choir."],
            ["“Hedge-crickets sing”", 2, "It is one voice in the music of autumn."],
          ],
        ),
      ],
      "Name the sense, and then the feeling that comes with it.",
    ),
    section(
      "gather",
      "Look for the family",
      [
        image(
          "autumn-day",
          "A sun rises and sets over a line. The first stanza, ripening, is at the left, with the words load, fill, and swell. The second, harvest, is at the top, with sitting and asleep. The third, evening, is low on the right, with mourn, bleat, and twitter.",
          "The poem never says that time is passing. The images do it. The heights of the sun are an interpretation.",
          [
            "Which words in the poem tell you that the last stanza is set in the evening?",
            "“The soft-dying day,” the “rosy hue,” and the swallows that gather.",
          ],
        ),
        "Taken one at a time, these are pretty pictures. Taken together, they move. The fruit swells, the grain is cut, and the light goes. In each stanza it is later: later in the day, later in the year, and later in something else that Keats does not name.",
      ],
      "Put the images in a line, and see which way they are going.",
    ),
    section(
      "literal",
      "It can be a real thing and still mean something",
      [
        "The swallows at the end are real swallows. They gather in September because they are about to fly south. Keats does not say that they stand for anything. But they are the last word of a poem in which everything is leaving, and so they mean more than birds.",
        "Do not hurry to turn an image into a code: yellow means cowardice, rain means sadness. Ask what this yellow does, in this room.",
        order(
          "From a label to a reading",
          "Put these comments on the swallows in order, from the least useful to the most useful.",
          [
            "Keats uses imagery.",
            "The image of the swallows appeals to the sense of hearing.",
            "The swallows gather, so we know that they will soon be gone.",
            "Keats ends on birds that are about to leave, and lets us hear them while they are still here.",
          ],
          "Each comment says more about what the image does in this poem.",
        ),
      ],
      "Let the thing be itself first. Then ask why it is here.",
    ),
  ],
  terms: {
    Image: "A word or phrase that appeals to the senses.",
    Imagery: "A collection of images that work together in a text.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Vivid” is not a meaning",
      body: "Many essays praise the poet: “Keats uses vivid imagery to paint a picture in the reader’s mind.”",
      transferQuestion: "What could you write about the word “soft-dying”?",
      feedback:
        "Say what the two halves do to each other. For example: “‘Soft-dying’ takes the sting out of the second word with the first, and the whole poem works in the same way: it never denies the ending, and it lays something gentle over it.”",
    },
  ],
  sourceIds: ["fiveable-5"],
});
