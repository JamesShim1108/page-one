import { bank as build, question, stimulus, table } from "../../../kit.js";

const twins = stimulus(
  table(
    "Percent of adults who developed a certain disorder (data made up for practice)",
    ["Family history", "Low stress", "High stress"],
    [
      ["No close relative with the disorder", "3%", "5%"],
      ["Close relative with the disorder", "6%", "31%"],
    ],
  ),
);

export const bank = build("5.3", [
  question(
    "perspectives",
    1,
    "easy",
    "A psychologist says that a woman’s depression is caused by her belief that she fails at everything. Which perspective is this?",
    [
      ["Biological", "This looks for causes in the body."],
      ["Humanistic", "This examines support and unfulfilled potential."],
      ["Behavioral", "This examines learned associations rather than beliefs."],
      ["Cognitive", null],
    ],
    "C",
    "The cause is a harmful belief.",
    "Beliefs and thoughts belong to the cognitive perspective.",
  ),
  question(
    "models",
    1,
    "easy",
    "According to the diathesis-stress model, when is a disorder most likely to develop?",
    [
      ["When a vulnerable person meets a high level of stress", null],
      [
        "When a person with no vulnerability meets a high level of stress",
        "The model needs a vulnerability as well.",
      ],
      [
        "When a vulnerable person has very little stress",
        "The model needs stress as well.",
      ],
      [
        "When a person has unconscious conflicts from childhood",
        "This is the psychodynamic perspective.",
      ],
    ],
    "B",
    "The model combines a diathesis, or vulnerability, with stress.",
    "The name lists both parts. One alone is not enough.",
  ),
  question(
    "defining",
    1,
    "easy",
    "Which manual for classifying disorders is published by the World Health Organization?",
    [
      ["The DSM", "This is published by the American Psychiatric Association."],
      ["The ICD", null],
      ["The APA", "This is an organization rather than a manual."],
      ["The GAS", "This is the general adaptation syndrome."],
    ],
    "A",
    "The ICD, the International Classification of Diseases, is used around the world.",
    "International corresponds to World.",
  ),
  question(
    "defining",
    1,
    "medium",
    "Mr. Grey collects thousands of teaspoons. Neighbors find this strange, but he enjoys it, works full time, and has many friends. Why would most psychologists not call this a disorder?",
    [
      ["Because it does not cause distress or dysfunction", null],
      [
        "Because it does not differ from what most people do",
        "Collecting thousands of teaspoons is unusual.",
      ],
      [
        "Because only a biological cause can define a disorder",
        "Causes do not decide whether something is a disorder.",
      ],
      [
        "Because his neighbors are not trained to judge behavior",
        "This is true, but the reason is in his own life.",
      ],
    ],
    "B",
    "He is happy, and his daily life works well. Being unusual alone is not enough.",
    "Go through the three questions. Only one of them gets a “yes.”",
  ),
  question(
    "models",
    3,
    "medium",
    "Which model is best supported by the data in the table?",
    [
      [
        "The behavioral perspective, because people learn from their relatives",
        "The table does not measure learning.",
      ],
      [
        "A purely biological model, because family history is all that matters",
        "With family history, the percent was 6% or 31%, depending on stress.",
      ],
      [
        "The diathesis-stress model, because the two factors together had the largest effect",
        null,
      ],
      [
        "A model based only on stress, because high stress always led to the disorder",
        "With no family history, only 5% developed it under high stress.",
      ],
    ],
    "B",
    "Each factor alone changed the percent little. Together they raised it to 31%.",
    "Compare all four cells. One stands out, and it is the one with both factors.",
    twins,
  ),
  question(
    "perspectives",
    1,
    "medium",
    "A therapist says, “She was bitten as a child, and she has linked all dogs with pain ever since.” Which perspective is the therapist using?",
    [
      [
        "Psychodynamic",
        "This would look for an unconscious conflict rather than for a learned link.",
      ],
      ["Sociocultural", "This would examine culture and relationships."],
      ["Evolutionary", "This would examine how a behavior affects survival."],
      ["Behavioral", null],
    ],
    "A",
    "The fear is explained as a learned association, as in classical conditioning.",
    "Childhood appears in more than one perspective. The word “linked” points to learning.",
  ),
  question(
    "defining",
    1,
    "medium",
    "In one community, people often report hearing the voice of a relative who has died, and this brings them comfort. A visiting clinician calls it a symptom of a disorder. What has the clinician failed to consider?",
    [
      [
        "That hearing voices is never a symptom of a disorder",
        "It can be a symptom in some cases.",
      ],
      [
        "That only the DSM can be used in a community like this one",
        "The choice of manual is not the problem here.",
      ],
      ["That the experience fits the norms of the culture and causes no distress", null],
      [
        "That grief always turns into a disorder if it is not treated",
        "Most grief does not.",
      ],
    ],
    "A",
    "Deviation from social norms must be judged within the person’s own culture.",
    "Ask whose norms are being used.",
  ),
  question(
    "models",
    1,
    "medium",
    "Which explanation of panic attacks best fits the biopsychosocial model?",
    [
      [
        "A man has a gene that makes his heart react strongly to stress.",
        "This gives only a biological factor.",
      ],
      [
        "A man inherited a sensitive nervous system, fears any fast heartbeat, and has little support from others.",
        null,
      ],
      [
        "A man believes that a fast heartbeat means a heart attack, and he worries about it often.",
        "This gives only a psychological factor.",
      ],
      [
        "A man lives in a city where people work long hours and rarely see their friends.",
        "This gives only a sociocultural factor.",
      ],
    ],
    "A",
    "It includes a biological, a psychological, and a sociocultural factor.",
    "Bio, psycho, social: check for all three.",
  ),
  question(
    "defining",
    2,
    "hard",
    "Two trained clinicians interview the same 50 people and agree on the diagnosis for 47 of them. What does this demonstrate about the way they diagnose?",
    [
      ["It is reliable.", null],
      ["It is valid.", "They could agree and still both be incorrect."],
      ["It is free of cultural bias.", "Two clinicians can share the same bias."],
      ["It is an experiment.", "No variable was manipulated."],
    ],
    "B",
    "Reliability means consistent results. The clinicians agreed 94% of the time.",
    "Agreement shows consistency. Validity asks whether the diagnosis is correct.",
  ),
  question(
    "defining",
    4,
    "hard",
    "Someone claims, “Diagnoses do more harm than good, because labels bring stigma.” Which evidence would best challenge this claim?",
    [
      [
        "Many people can name several disorders from the DSM.",
        "Knowing names does not show harm or benefit.",
      ],
      [
        "The number of disorders in the DSM has changed over time.",
        "This concerns the manual rather than the effect of labels.",
      ],
      [
        "Some people hide their diagnosis from friends.",
        "This supports the claim about stigma.",
      ],
      [
        "People who received a diagnosis got effective treatment sooner and recovered more often.",
        null,
      ],
    ],
    "C",
    "It shows a benefit that can outweigh the harm of a label.",
    "To challenge “more harm than good,” you need evidence of good.",
  ),
]);
