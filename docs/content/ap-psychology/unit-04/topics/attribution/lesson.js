import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary: "How we explain what people do, and why our explanations are often unfair.",
  minutes: 11,
  learningGoals: [
    "4.1.A Explain how attribution theory applies to behavior and mental processes.",
    "4.1.B Explain how locus of control applies to behavior and mental processes.",
    "4.1.C Explain how person perception applies to behavior and mental processes.",
  ],
  bigIdea:
    "When someone acts, you look for a cause. You can find it in the person or in the situation, and which one you choose changes how you treat them.",
  context:
    "Unit 4 moves from one mind to many. It asks how other people change what we think, feel, and do, and what makes each person different.",
  sections: [
    section(
      "attributions",
      "The person or the situation?",
      [
        "An attribution is an explanation of behavior. A dispositional attribution points to something inside the person, such as personality or intelligence. A situational attribution points to circumstances outside, such as traffic or luck.",
        sort(
          "Which kind of attribution is it?",
          "A classmate walks past you without saying hello.",
          ["Dispositional", "Situational"],
          [
            ["“She is rude.”", 0, "This explains the behavior by her personality."],
            ["“She is late for a test.”", 1, "This explains it by her circumstances."],
            ["“She is a shy person.”", 0, "Shyness is a lasting quality of the person."],
            [
              "“It was too loud in the hall for her to hear me.”",
              1,
              "The cause is outside her.",
            ],
          ],
        ),
        "Explanatory style is the way that a person usually explains events. With an optimistic style, a bad grade is temporary and has a specific cause. With a pessimistic style, it is lasting, and it is a sign that everything will go badly.",
      ],
      "Dispositional: inside the person. Situational: outside the person.",
    ),
    section(
      "biases",
      "Three biases, and whose behavior each one is about.",
      [
        table(
          "Attribution biases",
          ["Bias", "Whose behavior?", "The error", "Example"],
          [
            [
              "Fundamental attribution error",
              "Someone else’s",
              "Too much weight on personality and too little on the situation",
              "“He dropped the tray. He is careless.”",
            ],
            [
              "Actor/observer bias",
              "Yours compared with another person’s",
              "The situation explains you, and personality explains them",
              "“I tripped because of the ice. He tripped because he is clumsy.”",
            ],
            [
              "Self-serving bias",
              "Your own",
              "You take credit for success and blame the situation for failure",
              "“I won because I am good. I lost because of the referee.”",
            ],
          ],
        ),
        [
          "Look for the comparison",
          "If a question compares self with others, think of the actor/observer bias. If it compares the same person’s wins with losses, think of the self-serving bias. If it only judges someone else, think of the fundamental attribution error.",
        ],
      ],
      "Ask whose behavior is being explained, and whether it was a success or a failure.",
    ),
    section(
      "locus-of-control",
      "Who is in control?",
      [
        "Locus of control is what you believe about the causes of events in your own life. With an internal locus, you believe that your actions decide what happens. With an external locus, you believe that luck, fate, or other people decide.",
        "A student with an internal locus of control who fails a quiz might study in a new way. One with an external locus might decide that the teacher grades by mood, and change nothing.",
      ],
      "Internal: “It depends on me.” External: “It is out of my hands.”",
    ),
    section(
      "person-perception",
      "How we come to see people.",
      [
        "The mere exposure effect is liking something more because you have met it often. A song that you ignored in January can be a favorite by March.",
        "In a self-fulfilling prophecy, a belief about someone changes how you treat them, and your treatment brings out the behavior that you expected. A coach who expects little of a player gives her less practice, and she then plays poorly.",
        "Social comparison is judging yourself against others. Upward comparison is with someone who is doing better. It can inspire you or discourage you. Downward comparison is with someone who is doing worse, and it often makes you feel better.",
        "Relative deprivation is the feeling of having less than you deserve compared with others. A worker who is content with a raise may become angry on learning that everyone else got a bigger one.",
      ],
      "We judge people, ourselves included, through exposure, expectations, and comparison.",
    ),
  ],
  terms: {
    "Dispositional attribution": "Explaining behavior by a person’s inner qualities.",
    "Situational attribution": "Explaining behavior by circumstances outside the person.",
    "Explanatory style": "A person’s usual way of explaining good and bad events.",
    "Fundamental attribution error":
      "Giving too much weight to personality, and too little to the situation, when explaining what others do.",
    "Actor/observer bias":
      "Explaining your own behavior by the situation but the behavior of others by their personality.",
    "Self-serving bias":
      "Taking credit for success and blaming the situation for failure.",
    "Locus of control":
      "A belief about whether your life is controlled by you (internal) or by outside forces (external).",
    "Mere exposure effect": "Liking something more after meeting it many times.",
    "Self-fulfilling prophecy":
      "A belief that leads people to act in ways that make it come true.",
    "Social comparison": "Judging yourself against people who are doing better or worse.",
    "Relative deprivation":
      "Feeling that you have less than you deserve compared with others.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the bias, and then prove it",
      body: "On a free-response question, do not stop at the name. Point to the attribution in the scenario: “She explained his lateness by his personality (lazy) and ignored the storm.”",
      transferQuestion:
        "A driver thinks, “I sped because I was late, but that other driver sped because he is reckless.” Which bias is this?",
      feedback:
        "The actor/observer bias. The driver uses the situation to explain himself and personality to explain the other driver.",
    },
  ],
  sourceIds: ["fiveable-unit-4", "albert-unit-4"],
});
