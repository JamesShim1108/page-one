import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "How bodies change from before birth through old age, and what that means for behavior.",
  minutes: 10,
  learningGoals: [
    "3.2.A Explain how physical development before birth applies to behavior and mental processes.",
    "3.2.B Explain how physical development in infancy and childhood applies to behavior and mental processes.",
    "3.2.C Explain how physical development in adolescence applies to behavior and mental processes.",
    "3.2.D Explain how physical development in adulthood applies to behavior and mental processes.",
  ],
  bigIdea:
    "Physical development follows a similar order in almost everyone, but the timing differs from person to person.",
  context:
    "Bodies set the stage for behavior. A baby who can crawl can explore, and exploring changes what the baby learns.",
  sections: [
    section(
      "before-birth",
      "What can affect development before birth.",
      [
        "Development begins long before birth, and several things can influence it. A teratogen is something that can harm a developing baby, such as alcohol, some drugs, or certain infections.",
        "Illness during pregnancy, genetic mutations, hormones, and conditions in the environment, such as lead or poor nutrition, can also matter. Their effects may appear in physical growth, in learning, or in behavior after birth.",
        [
          "Risk, and not certainty",
          "A teratogen raises the chance of a problem. How much depends on the amount, the timing, and other factors.",
        ],
      ],
      "Teratogens, illness, mutations, hormones, and the environment can all affect development before birth.",
    ),
    section(
      "infancy",
      "Infancy and childhood: reflexes, movement, and sight.",
      [
        "Babies are born with reflexes. When you touch a newborn’s cheek, the baby turns toward the touch and opens the mouth. This rooting reflex helps the baby find food, and it is a sign that development is on track.",
        "Motor skills develop in a similar order for most children, although the ages vary. Gross motor skills use large muscles, as in crawling. Fine motor skills use small muscles, as in holding a spoon.",
        order(
          "Gross motor milestones",
          "Put these milestones in the order in which most babies reach them.",
          [
            "Lifts the head",
            "Rolls over",
            "Sits without support",
            "Crawls",
            "Walks alone",
          ],
          "The order is similar for most children. The age at each step varies, and some babies skip crawling.",
        ),
        "The visual cliff is a glass-topped table that looks as if it has a steep drop on one side. Most babies who can crawl will not cross the deep side, even when a parent calls. So they can see depth by that age.",
        "A critical period is a time when an experience must happen for a skill to develop normally. A sensitive period is a time when learning is easiest, although it is still possible later. Language is the best-known human case. In some birds, chicks imprint: they follow the first moving thing they see after hatching.",
      ],
      "The order of milestones is similar. The timing varies.",
    ),
    section(
      "adolescence-adulthood",
      "Adolescence and adulthood.",
      [
        "Adolescence brings a growth spurt and puberty, when a person becomes able to reproduce. Primary sex characteristics are the reproductive organs. Secondary sex characteristics are other changes, such as body hair, a deeper voice, or wider hips. Menarche is a first menstrual period, and spermarche is a first ejaculation.",
        "Physical abilities level off in early adulthood and then decline slowly. Reaction time gets slower, muscles and joints become less flexible, and sight and hearing become less sharp. Menopause is the end of menstrual periods and of the ability to become pregnant.",
        sort(
          "When does it usually happen?",
          "Sort each change into the time of life when it is most typical.",
          ["Infancy and childhood", "Adolescence", "Middle and late adulthood"],
          [
            [
              "The rooting reflex",
              0,
              "It is present at birth and fades in the first months.",
            ],
            ["Menarche or spermarche", 1, "These mark puberty."],
            ["Slower reaction time", 2, "Reaction time slows gradually with age."],
            ["Learning to hold a crayon", 0, "This is a fine motor skill."],
            [
              "A growth spurt with a deeper voice",
              1,
              "A deeper voice is a secondary sex characteristic.",
            ],
            ["Menopause", 2, "It usually comes around age 50."],
          ],
        ),
      ],
      "Adolescence brings puberty. Adulthood brings a plateau and then a slow decline.",
    ),
  ],
  terms: {
    Teratogen:
      "Something that can harm a baby’s development before birth, such as alcohol.",
    "Gross motor skills": "Movements that use large muscles, such as walking.",
    "Fine motor skills": "Movements that use small muscles, such as picking up a bead.",
    "Rooting reflex": "A newborn’s automatic turn toward a touch on the cheek.",
    "Visual cliff": "A glass-topped table used to test whether babies can see depth.",
    "Critical period": "A time when an experience must happen for normal development.",
    "Sensitive period": "A time when a skill is learned most easily.",
    Imprinting: "The way some young animals follow the first moving thing they see.",
    "Secondary sex characteristics":
      "Body changes at puberty that are not directly part of reproduction.",
    Menopause: "The end of menstrual periods.",
  },
  connections: [
    {
      type: "Research skill",
      title: "How do you ask a baby a question?",
      body: "Babies cannot fill in a survey, so researchers watch what they do. In the visual cliff study, the operational definition of seeing depth is refusing to crawl over the deep side.",
      transferQuestion:
        "Why can’t the crawling version of this study show whether newborns see depth?",
      feedback:
        "Newborns cannot crawl, so their behavior on the table would not answer the question. Researchers need another measure, such as heart rate.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
