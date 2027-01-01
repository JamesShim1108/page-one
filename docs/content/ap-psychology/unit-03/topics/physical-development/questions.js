import { bank as build, question } from "../../../kit.js";

export const bank = build("3.2", [
  question(
    "infancy",
    1,
    "easy",
    "When a nurse touches a newborn’s cheek, the baby turns toward the touch and opens its mouth. What is this called?",
    [
      [
        "Imprinting",
        "Imprinting is a young animal following the first moving thing it sees.",
      ],
      ["The rooting reflex", null],
      [
        "A fine motor skill",
        "Fine motor skills are learned. This response is automatic and present at birth.",
      ],
      ["Habituation", "Habituation is a weaker response to something repeated."],
    ],
    "C",
    "Rooting is an automatic response that helps a newborn find food.",
    "A reflex does not have to be learned.",
  ),
  question(
    "before-birth",
    1,
    "easy",
    "Which of the following is a teratogen?",
    [
      ["Alcohol during pregnancy", null],
      ["The rooting reflex", "This is a normal response in newborns."],
      ["A growth spurt", "This is a normal change in adolescence."],
      ["A loud noise after birth", "Teratogens act before birth."],
    ],
    "D",
    "A teratogen is something that can harm development before birth, and alcohol is one.",
    "Check the timing. The harm must be possible during pregnancy.",
  ),
  question(
    "infancy",
    1,
    "easy",
    "Which activity depends most on fine motor skills?",
    [
      ["Kicking a ball", "Kicking uses the large muscles of the legs."],
      ["Climbing stairs", "Climbing uses large muscles."],
      ["Jumping in place", "Jumping uses large muscles."],
      ["Stringing beads", null],
    ],
    "A",
    "Stringing beads uses the small muscles of the hands and fingers.",
    "Fine means small and exact. Identify the task done with the fingers.",
  ),
  question(
    "infancy",
    2,
    "medium",
    "In the visual cliff study, most babies crawled over the shallow side but refused to crawl over the side that looked deep. What does this suggest?",
    [
      [
        "Babies are born afraid of heights.",
        "The babies were old enough to crawl, so the study does not show what is present at birth.",
      ],
      [
        "Babies do not trust their parents.",
        "Many babies refused even when a parent called, but that shows what they saw.",
      ],
      ["Babies who can crawl can see depth.", null],
      [
        "Babies cannot see through glass.",
        "They avoided the deep side because they could see through the glass.",
      ],
    ],
    "A",
    "The babies treated the two sides differently, so they must have noticed the difference in depth.",
    "Limit the conclusion to the babies tested. They were several months old, not newborns.",
  ),
  question(
    "adolescence-adulthood",
    1,
    "medium",
    "Which change at puberty is a secondary sex characteristic?",
    [
      [
        "The development of the ovaries",
        "Reproductive organs are primary sex characteristics.",
      ],
      ["The growth of facial hair", null],
      [
        "The first menstrual period",
        "This is menarche, a sign that the reproductive organs are working.",
      ],
      ["The production of sperm", "This is part of reproduction itself."],
    ],
    "C",
    "Facial hair appears at puberty but is not directly part of reproduction.",
    "Primary means needed for reproduction. Secondary means the other visible changes.",
  ),
  question(
    "infancy",
    1,
    "medium",
    "A child who hears no language until age 12 may never master grammar completely. Which idea does this support?",
    [
      ["Teratogens affect the way children speak.", "Teratogens act before birth."],
      [
        "Fine motor skills come before speech.",
        "The example concerns hearing language rather than movement.",
      ],
      [
        "Language depends only on reflexes.",
        "Reflexes are automatic, and grammar must be learned.",
      ],
      ["Language has a critical or sensitive period.", null],
    ],
    "C",
    "The timing of the experience mattered. Later exposure did not have the same result as early exposure.",
    "Identify a clue about when. A critical or sensitive period is about timing.",
  ),
  question(
    "infancy",
    1,
    "medium",
    "Two healthy babies learn to walk at 10 months and at 14 months. Which of the following statements best explains the difference?",
    [
      ["The timing varies among healthy children.", null],
      [
        "The second baby missed a critical period for walking.",
        "Fourteen months is within the usual range for walking.",
      ],
      [
        "The first baby skipped a stage of development.",
        "Walking early does not mean that a stage was skipped.",
      ],
      [
        "The second baby lacks the rooting reflex.",
        "Rooting helps with feeding and does not control walking.",
      ],
    ],
    "B",
    "The order of motor milestones is similar for most children, but the ages vary.",
    "A later start is not a sign of a problem when it is within the normal range.",
  ),
  question(
    "adolescence-adulthood",
    1,
    "medium",
    "Compared with when she was 25, a healthy 70-year-old is most likely to have",
    [
      ["faster reactions.", "Reaction time slows with age."],
      ["sharper hearing.", "Sensory abilities usually decline."],
      ["slower reactions and stiffer joints.", null],
      [
        "all of the same physical abilities.",
        "Abilities level off in early adulthood and then decline.",
      ],
    ],
    "D",
    "Reaction time, flexibility, and the senses all tend to decline in later adulthood.",
    "A plateau comes first, but by 70 some decline is typical.",
  ),
  question(
    "infancy",
    1,
    "hard",
    "A farmer is the first moving thing that newly hatched geese see, and they follow her everywhere. Hatchlings that first see a person after three days do not. What do these facts demonstrate together?",
    [
      ["Geese learn best when they are rewarded with food.", "No reward is mentioned."],
      ["Imprinting has a short critical period.", null],
      [
        "Geese are born knowing what their mother looks like.",
        "They followed a person, so they were not born with this knowledge.",
      ],
      [
        "Older geese learn faster than younger ones.",
        "The older hatchlings did not form the bond.",
      ],
    ],
    "C",
    "The same experience worked soon after hatching and did not work three days later. This is a critical period.",
    "Use both facts. The second one shows that timing matters.",
  ),
  question(
    "before-birth",
    4,
    "hard",
    "Researchers find that children who were exposed to more lead before birth have, on average, lower scores on attention tests. Which of the following conclusions is best supported?",
    [
      [
        "Lead exposure caused every low score.",
        "The result is an average, and other causes are possible.",
      ],
      [
        "Lead has no effect if a child gets a high score.",
        "One child’s score cannot show this.",
      ],
      [
        "Low attention causes lead exposure before birth.",
        "The exposure came first, before birth.",
      ],
      ["Lead exposure is linked to lower scores.", null],
    ],
    "A",
    "The children were not assigned to levels of exposure, so the study shows a relationship.",
    "Without random assignment, use words such as “linked to” rather than “caused.”",
  ),
]);
