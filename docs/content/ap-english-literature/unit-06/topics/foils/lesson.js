import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "Two soldiers hear the same prophecy. One of them asks what it is for. The other one’s hair stands up.",
  minutes: 11,
  learningGoals: [
    "1.A (CHR-1) Identify and describe what specific textual details reveal about a character’s perspective and motives.",
    "1.C (CHR-1) Explain the function of contrasting characters.",
    "1.E (CHR-1) Explain how a character’s own choices, actions, and speech reveal complexities in that character.",
  ],
  bigIdea:
    "Set a character beside another, and set his thoughts beside his actions. The gaps are where you will find him.",
  context:
    "In a long work, characters have time to contradict themselves. The third essay often asks about this, and you will have to choose your own scenes.",
  sections: [
    section(
      "foil",
      "The person standing next to him",
      [
        excerpts.macbethAside,
        "Banquo has been promised something, too: his children will be kings. But he is thinking about the givers. Why would “the instruments of darkness” tell us the truth? He answers himself: to win our trust with something small, and then to betray us in something large.",
        "Macbeth is not listening. He has turned away, and we hear what the others do not. A foil works like this. We would not notice how fast Macbeth is moving if someone beside him were not standing still.",
        sort(
          "Banquo or Macbeth?",
          "Who responds in this way?",
          ["Banquo", "Macbeth"],
          [
            [
              "He wonders why evil beings would tell the truth.",
              0,
              "He is thinking about their purpose.",
            ],
            [
              "He sees a picture that makes his heart pound.",
              1,
              "It is the “horrid image.”",
            ],
            ["He warns his friend.", 0, "He speaks to Macbeth and to the others."],
            [
              "He hides what he is thinking.",
              1,
              "He says that he was only trying to remember something.",
            ],
          ],
        ),
      ],
      "Give two characters the same event, and compare what they do with it.",
    ),
    section(
      "private",
      "Two voices in one man",
      [
        "Read the last speech aloud: “Kind gentlemen, your pains / Are register’d where every day I turn / The leaf to read them.” It is smooth and gracious. Five seconds earlier, the same man could hardly breathe.",
        "Notice, too, that the witches did not mention murder. They said “king.” The rest came from him. And it terrifies him: “My thought, whose murder yet is but fantastical, / Shakes so my single state of man.” He is the one who has the thought and the one who shudders at it.",
      ],
      "Set what a character says in public beside what we hear in private.",
    ),
    section(
      "clash",
      "The best argument against himself",
      [
        excerpts.macbethIf,
        table(
          "His case against the murder",
          ["Reason", "His words"],
          [
            ["It will come back to him.", "“this even-handed justice”"],
            ["Duncan is his relative and his king.", "“his kinsman and his subject”"],
            ["Duncan is his guest.", "“shut the door, / Not bear the knife myself”"],
            ["Duncan is a good man.", "“hath borne his faculties so meek”"],
            ["In favor", "“only / Vaulting ambition”"],
          ],
        ),
        "It is hard to improve on this. If Macbeth were a lawyer, he would have won. His wife comes in, and by the end of the scene he has agreed to do it.",
        order(
          "Follow the contradiction",
          "Put these moments in order.",
          [
            "He imagines the murder and is horrified.",
            "He gives every reason not to do it.",
            "He says, “We will proceed no further in this business.”",
            "He agrees to do it that night.",
          ],
          "He never stops knowing that it is wrong. This is what makes the play hard to look away from.",
        ),
      ],
      "When a character acts against what he knows, do not explain it away. Write about it.",
    ),
  ],
  terms: {
    Foil: "A character whose contrast with another character makes that character’s traits stand out.",
    Aside:
      "Words that a character speaks to the audience and that the other characters do not hear.",
    Soliloquy: "A speech in which a character who is alone on the stage thinks aloud.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the contradiction",
      body: "Students often try to decide what a character is “really” like: good or evil, brave or cowardly.",
      transferQuestion: "What would be a better question to ask about Macbeth?",
      feedback:
        "Ask what it means that both are true. For example: “Macbeth’s imagination is the best thing about him, since it shows him what murder is; and it is useless, since all that it can do is make him watch.”",
    },
  ],
  sourceIds: ["fiveable-6"],
});
