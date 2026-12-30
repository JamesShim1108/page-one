import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary:
    "How attachment, parenting, culture, and identity influence social and emotional development.",
  minutes: 14,
  learningGoals: [
    "3.6.A Explain how social development relates to behavior and mental processes.",
  ],
  bigIdea:
    "People develop inside relationships: with parents, with friends, and with a culture that has its own idea of what each age is for.",
  context:
    "Bodies and thinking are two parts of development. The third part is learning to trust, to get along, and to decide who you are.",
  sections: [
    section(
      "ecological-systems",
      "Circles of influence.",
      [
        "Ecological systems theory places a child at the center of five systems, from the closest to the widest.",
        table(
          "Five systems around a child",
          ["System", "What it includes", "Example"],
          [
            [
              "Microsystem",
              "People who deal with the child directly",
              "Parents, teachers, friends",
            ],
            [
              "Mesosystem",
              "Links between parts of the microsystem",
              "A parent meets with a teacher",
            ],
            [
              "Exosystem",
              "Settings that affect the child indirectly",
              "A parent’s job changes its hours",
            ],
            [
              "Macrosystem",
              "Culture, laws, and beliefs",
              "How a society views childhood",
            ],
            [
              "Chronosystem",
              "Time and life events",
              "A move, or growing up during a recession",
            ],
          ],
        ),
        sort(
          "Which system?",
          "Decide which system each example belongs to.",
          ["Microsystem", "Mesosystem", "Exosystem", "Macrosystem"],
          [
            ["Ana’s brother reads to her.", 0, "He deals with her directly."],
            [
              "Ana’s mother gets a new boss, and dinner is now later.",
              2,
              "Ana never meets the boss, but her life changes.",
            ],
            [
              "Ana’s coach calls her father.",
              1,
              "Two people from her microsystem are connected.",
            ],
            [
              "Ana’s culture expects children to respect older people.",
              3,
              "It is a belief that a whole society shares.",
            ],
          ],
        ),
      ],
      "Ask whether the child is there. If not, look beyond the microsystem.",
    ),
    section(
      "parenting-attachment",
      "Parenting styles and attachment.",
      [
        table(
          "Three parenting styles",
          ["Style", "Rules and warmth", "Sounds like"],
          [
            [
              "Authoritarian",
              "Strict rules, little discussion, less warmth",
              "“Because I said so.”",
            ],
            [
              "Authoritative",
              "Clear rules with reasons, and high warmth",
              "“Home by ten. Here is why.”",
            ],
            [
              "Permissive",
              "Few rules, and high warmth",
              "“Come home whenever you like.”",
            ],
          ],
        ),
        "In many studies, the authoritative style is linked to good outcomes. But results differ between cultures, and most of these studies cannot show what causes what.",
        "Attachment is the emotional bond between a child and a caregiver. In one kind of study, a caregiver leaves the room for a short time and then comes back. The child’s response at the reunion shows the style.",
        table(
          "Attachment styles",
          ["Style", "When the caregiver comes back"],
          [
            ["Secure", "Goes to the caregiver, is comforted, and returns to play"],
            ["Avoidant (insecure)", "Ignores or avoids the caregiver"],
            ["Anxious (insecure)", "Clings, but is angry and hard to comfort"],
            [
              "Disorganized (insecure)",
              "Shows no clear pattern, or seems confused or afraid",
            ],
          ],
        ),
        "Temperament, a child’s natural way of reacting, also plays a part. Separation anxiety, distress when a caregiver leaves, is normal and is common from about 8 months.",
        "What builds attachment? In a well-known study, baby monkeys could choose between a wire “mother” that gave milk and a cloth one that did not. They spent most of their time holding on to the cloth one. Comfort mattered more than food.",
      ],
      "Authoritative means rules with warmth. Secure means easily comforted.",
    ),
    section(
      "peers",
      "Peers, from side-by-side play to an imaginary audience.",
      [
        "Toddlers often use parallel play: they play next to each other without joining in. Later they use pretend play together, which lets them practice roles and rules.",
        "Adolescents rely more on peers and less on parents. Many also show a kind of egocentrism. The imaginary audience is the belief that everyone is watching you. The personal fable is the belief that you are unique, and that no one can understand you or that nothing bad will happen to you.",
        [
          "Tell the two apart",
          "“Everyone will stare at my haircut” is the imaginary audience. “Other people crash when they text and drive, but I won’t” is the personal fable.",
        ],
      ],
      "Imaginary audience: everyone is looking. Personal fable: I am the exception.",
    ),
    section(
      "psychosocial-stages",
      "Eight questions across a lifetime.",
      [
        "The stage theory of psychosocial development says that people face a central conflict at each age. Doing well at one stage makes the next one easier.",
        table(
          "Psychosocial stages",
          ["Conflict", "Usual age", "The question behind it"],
          [
            ["Trust and mistrust", "Infancy", "Will people take care of me?"],
            ["Autonomy, and shame and doubt", "Toddler", "Can I do it myself?"],
            ["Initiative and guilt", "Preschool", "Is it all right to make plans?"],
            ["Industry and inferiority", "Elementary school", "Am I good at things?"],
            ["Identity and role confusion", "Adolescence", "Who am I?"],
            [
              "Intimacy and isolation",
              "Young adulthood",
              "Can I share my life with others?",
            ],
            [
              "Generativity and stagnation",
              "Middle adulthood",
              "Am I giving something to the next generation?",
            ],
            ["Integrity and despair", "Late adulthood", "Was my life meaningful?"],
          ],
        ),
        "Cultures have a social clock, an idea of the right age to finish school, marry, or retire. In many places, the years from about 18 to 25 now form a period of emerging adulthood, when people are no longer adolescents but have not settled into adult roles. Attachment in childhood is also related to how people behave in close relationships as adults.",
      ],
      "Match the age and the question. School age is industry, and adolescence is identity.",
    ),
    section(
      "identity",
      "Finding an identity, and facing hard experiences.",
      [
        "Two things describe how a person is working on identity: whether they have explored different options, and whether they have made a commitment.",
        table(
          "Four identity statuses",
          ["Status", "Explored? Committed?", "Example"],
          [
            ["Diffusion", "No, and no", "“I haven’t thought about a career.”"],
            [
              "Foreclosure",
              "Not explored, but committed",
              "“I’ll be a dentist, because my parents are.”",
            ],
            [
              "Moratorium",
              "Exploring, and not yet committed",
              "“I’m trying different classes to see what fits.”",
            ],
            [
              "Achievement",
              "Yes, and yes",
              "“I tried several things, and teaching is for me.”",
            ],
          ],
        ),
        "Identity has many sides, such as racial or ethnic, gender, religious, occupational, and family identity. People often explore them by picturing possible selves, the people they might become.",
        "Adverse childhood experiences, or ACEs, are stressful events such as violence at home or the loss of a parent. They are linked to a higher risk of health and relationship problems later. A higher risk is not a certainty, and support from caring adults helps. What counts as adverse, and what follows from it, differs between cultures.",
      ],
      "Explored and committed is achievement. Committed without exploring is foreclosure.",
    ),
  ],
  terms: {
    "Ecological systems theory":
      "The idea that a child develops inside five systems, from close relationships to culture and time.",
    "Authoritative parenting": "Clear rules with reasons and warmth.",
    "Authoritarian parenting": "Strict rules with little discussion or warmth.",
    "Permissive parenting": "Warmth with few rules.",
    "Secure attachment": "A bond in which a child is comforted by a caregiver’s return.",
    "Insecure attachment":
      "A bond marked by avoidance, anxiety, or confusion toward a caregiver.",
    Temperament: "A child’s natural way of reacting.",
    "Parallel play": "Playing next to other children without joining them.",
    "Imaginary audience": "An adolescent’s belief that everyone is watching.",
    "Personal fable": "An adolescent’s belief in being unique or safe from harm.",
    "Social clock": "A culture’s idea of the right age for life events.",
    "Emerging adulthood": "The years between adolescence and settled adult roles.",
    Foreclosure: "Commitment to an identity without exploring other options.",
    Moratorium: "Active exploring of identity without a commitment yet.",
    "Adverse childhood experiences":
      "Stressful events in childhood that are linked to a higher risk of later problems.",
  },
  connections: [
    {
      type: "Research skill",
      title: "Which way does the arrow point?",
      body: "Children of warm parents tend to be cheerful. Warmth may make children cheerful. But cheerful children may also be easier to be warm with. A correlation between parenting and behavior can run in both directions.",
      transferQuestion:
        "A study finds that strict parents have children who break more rules. Give two explanations.",
      feedback:
        "Strict parenting may lead children to rebel, or parents may become stricter because their children break rules.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
