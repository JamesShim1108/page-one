import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary: "How stress affects physical and mental health, and how people cope with it.",
  minutes: 11,
  learningGoals: [
    "5.1.A Explain how health psychology addresses issues of physical health and wellness.",
    "5.1.B Explain how stress applies to behavior and mental processes.",
    "5.1.C Explain how reactions to stress apply to behavior and mental processes.",
    "5.1.D Explain how coping applies to behavior and mental processes.",
  ],
  bigIdea:
    "Stress is a response of the whole body. In small amounts it helps. When it goes on for too long, it wears the body down.",
  context:
    "The last unit of the course asks what keeps people well, what goes wrong, and what helps. It uses ideas from every unit before it.",
  sections: [
    section(
      "stress",
      "Good stress, bad stress.",
      [
        "Health psychologists study how thoughts, feelings, and behavior affect physical health. Much of their work is about stress, the response to an event that seems hard to handle. The event itself is called a stressor.",
        "Eustress is stress that motivates you, such as the energy before a race. Distress is stress that hurts you. Stressors can be large, such as a traumatic event, or small, such as traffic every morning. Small daily hassles add up.",
        "Long-lasting stress is linked with high blood pressure, headaches, and a weaker immune system, so people under stress get sick more easily.",
        "Adverse childhood experiences (ACEs) are serious stressors before the age of 18, such as neglect or losing a parent. They raise the risk of health problems later in life. They do not decide a person’s future, and support from caring adults lowers the risk.",
      ],
      "Eustress motivates. Distress harms. Daily hassles count, too.",
    ),
    section(
      "reactions",
      "How the body responds.",
      [
        "Hans Selye described the general adaptation syndrome (GAS), three stages that the body goes through when stress continues.",
        graph(
          "The three stages of the general adaptation syndrome (a sketch and not data)",
          "A curve that starts at a normal level, dips briefly during the alarm stage, rises above normal and stays high during the resistance stage, and falls below normal during the exhaustion stage.",
          [0, 12],
          [0, 10],
          {
            tickLabels: false,
            grid: false,
            axisLabels: { x: "time", y: "ability to resist stress" },
            curves: [
              {
                through: [
                  [0, 5],
                  [1, 3.6],
                  [2.6, 7.4],
                  [4.5, 8.2],
                  [7, 8],
                  [9, 5.6],
                  [11.5, 2],
                ],
              },
            ],
            points: [
              { at: [1, 3.6], label: "1 alarm", position: "s" },
              { at: [5.6, 8.2], label: "2 resistance", position: "n" },
              { at: [11, 2.7], label: "3 exhaustion", position: "w" },
            ],
          },
        ),
        table(
          "The three stages",
          ["Stage", "What happens"],
          [
            [
              "Alarm",
              "The body gets ready to fight, flee, or freeze. The heart beats faster",
            ],
            ["Resistance", "The body stays on guard and uses up its resources"],
            ["Exhaustion", "The resources run out. This is when illness is most likely"],
          ],
        ),
        "Not everyone reacts with fight or flight. In the tend-and-befriend response, a person cares for others and looks for company. Studies have found it more often in women, though men show it as well.",
      ],
      "Alarm, resistance, exhaustion.",
    ),
    section(
      "coping",
      "Change the problem, or change the feeling.",
      [
        "Problem-focused coping deals with the stressor itself. You see it as a problem and work on a solution. Emotion-focused coping deals with your feelings about it, as with deep breathing, meditation, or medication.",
        sort(
          "Which kind of coping is it?",
          "Ask whether the action changes the stressor or the feeling.",
          ["Problem-focused", "Emotion-focused"],
          [
            [
              "You make a study plan for a hard exam.",
              0,
              "The plan makes the exam easier to handle.",
            ],
            [
              "You go for a run to calm down before an exam.",
              1,
              "The exam is the same, but you feel calmer.",
            ],
            [
              "You ask your manager for fewer shifts.",
              0,
              "This removes part of the stressor.",
            ],
            [
              "You write in a diary about how upset you are.",
              1,
              "Writing helps you handle the feeling.",
            ],
          ],
        ),
        [
          "Which is better?",
          "It depends on how much control you have. If you can change the stressor, problem-focused coping usually works best. If you cannot, as after a loss, emotion-focused coping may help more.",
        ],
      ],
      "Problem-focused: work on the stressor. Emotion-focused: work on the feeling.",
    ),
  ],
  terms: {
    "Health psychology":
      "The study of how thoughts, feelings, and behavior affect physical health.",
    Stressor: "An event or condition that causes stress.",
    Eustress: "Stress that motivates.",
    Distress: "Stress that harms or overwhelms.",
    "Adverse childhood experiences (ACEs)":
      "Serious stressors before the age of 18 that raise the risk of later health problems.",
    "General adaptation syndrome (GAS)":
      "The body’s response to continued stress in three stages: alarm, resistance, and exhaustion.",
    "Tend-and-befriend":
      "A response to stress of caring for others and looking for support.",
    "Problem-focused coping": "Handling stress by working on its cause.",
    "Emotion-focused coping": "Handling stress by managing one’s feelings about it.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Useful does not mean problem-focused",
      body: "Meditation is useful, but it does not change the stressor, so it is emotion-focused. Decide by what the action is aimed at and not by whether it works.",
      transferQuestion:
        "Lia’s neighbor plays loud music at night. Give one example of each kind of coping.",
      feedback:
        "Problem-focused: she talks with the neighbor about quiet hours. Emotion-focused: she does breathing exercises to calm down.",
    },
  ],
  sourceIds: ["fiveable-unit-5", "albert-unit-5"],
});
