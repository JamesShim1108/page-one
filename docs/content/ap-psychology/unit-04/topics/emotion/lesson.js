import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.7", {
  summary:
    "The components of emotion, its effects on thinking, and the influence of culture on its expression.",
  minutes: 10,
  learningGoals: [
    "4.7.A Explain how theories of emotion apply to behavior and mental processes.",
    "4.7.B Explain how social norms and experiences influence the expression of emotions.",
  ],
  bigIdea:
    "An emotion is a reaction of the body and a reaction of the mind. Psychologists still debate how the two fit together.",
  context:
    "Motivation moves us, and emotion colors the trip. This last topic of the unit joins the body, the mind, and the culture.",
  sections: [
    section(
      "body-and-mind",
      "Which comes first?",
      [
        "Emotion, also called affect, is different from reasoning. It comes from inside, from the body and from thoughts, and from outside, from events and other people.",
        "You see a snake, your heart races, and you feel afraid. Psychologists have asked how these are related. Three answers are common.",
        table(
          "Three ideas about how an emotion happens",
          ["Idea", "Order of events", "In words"],
          [
            [
              "The body comes first",
              "Snake → racing heart → fear",
              "“I am afraid because my heart is racing.”",
            ],
            [
              "Both at the same time",
              "Snake → racing heart and fear together",
              "“My heart races, and I am afraid.”",
            ],
            [
              "The body plus a label",
              "Snake → racing heart → “This is danger” → fear",
              "“My heart is racing, there is a snake, so this must be fear.”",
            ],
          ],
        ),
        [
          "You do not need the names",
          "These ideas have names, such as James-Lange, in many review books. The AP Exam does not ask for the names. It asks you to follow the order of events in a scenario.",
        ],
        "The facial-feedback hypothesis says that your expression can affect your feeling, so that smiling can make you a little happier. Studies have found mixed results. If there is an effect, it is probably small.",
      ],
      "Body first, both at once, or body plus a label. Follow the order of events.",
    ),
    section(
      "broaden-and-build",
      "What good feelings are for.",
      [
        "The broaden-and-build theory says that positive emotions widen our attention and our ideas. When you are joyful or curious, you try new things and talk to new people. Over time, this builds skills and friendships that last after the feeling has passed.",
        "Negative emotions narrow our attention. In danger that is useful. Fear puts all your thought on one thing, which is getting away.",
        sort(
          "Broaden or narrow?",
          "What would the theory predict?",
          ["Broadens thinking", "Narrows thinking"],
          [
            [
              "Joy leads a child to invent a new game.",
              0,
              "A positive emotion opens up new ideas.",
            ],
            [
              "Anger makes a driver think only of the car that cut in.",
              1,
              "A negative emotion fixes attention on one thing.",
            ],
            [
              "Interest leads a student to read beyond the assignment.",
              0,
              "Interest encourages exploring, which builds knowledge.",
            ],
            [
              "Fear makes a hiker look only for the way out.",
              1,
              "In danger, a narrow focus can keep a person safe.",
            ],
          ],
        ),
      ],
      "Positive emotions broaden thought and build resources. Negative ones narrow it.",
    ),
    section(
      "culture",
      "Shared feelings, different rules.",
      [
        "Six emotions are often said to be recognized around the world: anger, disgust, sadness, happiness, surprise, and fear. The evidence is mixed. People do better than chance at reading faces from other cultures, but they are more accurate with their own.",
        "Display rules are the norms for showing emotion. They tell you when it is proper to cry, to laugh, or to hide your anger. They can differ by culture, and also by gender, age, and social class.",
        "Elicitors are the events that bring out an emotion, and they can differ too. The same joke may cause laughter in one place and embarrassment in another.",
        [
          "Hidden does not mean absent",
          "A person who stays calm at a funeral may feel deep sadness. The display rule changes what is shown, and not necessarily what is felt.",
        ],
      ],
      "Display rules decide what is shown. Elicitors are what sets the emotion off.",
    ),
  ],
  terms: {
    "Emotion (affect)":
      "A reaction that involves the body, thoughts, and feelings, and that is different from reasoning.",
    "Facial-feedback hypothesis":
      "The idea that facial expressions can influence what a person feels.",
    "Broaden-and-build theory":
      "The idea that positive emotions widen thinking and, over time, build lasting skills and relationships.",
    "Display rules": "Norms about when and how emotions may be shown.",
    Elicitor: "An event that brings out an emotion.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "“Mixed results” is an answer",
      body: "For facial feedback and for universal emotions, the research does not point one way. If a question asks what the evidence shows, a careful statement such as “the results are mixed” is better than “it has been proved.”",
      transferQuestion:
        "Two people win the same prize. One jumps and shouts, and the other smiles and looks down. What concept explains the difference if they feel equally happy?",
      feedback:
        "Display rules. Their norms for showing happiness are different, though the feeling may be the same.",
    },
  ],
  sourceIds: ["fiveable-unit-4", "albert-unit-4"],
});
