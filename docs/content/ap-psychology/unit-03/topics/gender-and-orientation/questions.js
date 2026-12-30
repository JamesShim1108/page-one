import { bank as build, question, stimulus, table } from "../../../kit.js";

const toys = stimulus(
  table(
    "Minutes that parents chose each toy in a 20-minute session (data made up for practice)",
    ["Baby was introduced as", "Doll", "Truck", "Ball"],
    [
      ["“Anna”", "11", "3", "6"],
      ["“Alex, a boy”", "3", "10", "7"],
    ],
  ),
);

export const bank = build("3.3", [
  question(
    "four-terms",
    1,
    "easy",
    "Which term do psychologists use for a person’s own sense of their gender?",
    [
      ["Gender identity", null],
      ["Gender role", "A gender role is a set of behaviors that a culture expects."],
      ["Sexual orientation", "This refers to attraction."],
      ["Sex", "This refers to biological traits."],
    ],
    "B",
    "Identity is a person’s own sense of who they are.",
    "A role comes from the expectations of other people. An identity comes from the person.",
  ),
  question(
    "socialization",
    1,
    "easy",
    "A community expects boys to play sports and girls to help in the kitchen. Of which concept is this an example?",
    [
      ["Sexual orientation", "This refers to attraction."],
      [
        "Biological sex",
        "These are expectations about behavior rather than biological traits.",
      ],
      ["Gender roles", null],
      [
        "Gender identity",
        "Identity is a person’s own sense, not a community’s expectation.",
      ],
    ],
    "D",
    "Gender roles are the behaviors that a culture expects because of a person’s gender.",
    "The word “expects” points to a role.",
  ),
  question(
    "four-terms",
    1,
    "easy",
    "Which of the following statements about gender identity and sexual orientation is accurate?",
    [
      [
        "They are two different names for exactly the same thing.",
        "One concerns the self, and the other concerns attraction.",
      ],
      [
        "Knowing one indicates the other.",
        "They are separate, so neither can be worked out from the other.",
      ],
      [
        "Both refer to a person’s chromosomes.",
        "Chromosomes are part of biological sex.",
      ],
      ["One is about the self, and one is about attraction.", null],
    ],
    "B",
    "Gender identity is a person’s own sense of gender. Sexual orientation is a pattern of attraction.",
    "Treat them as two separate questions about a person.",
  ),
  question(
    "socialization",
    1,
    "medium",
    "Every time Leo helps with cooking, his uncle praises him, and Leo starts to cook more often. How does this show socialization?",
    [
      [
        "Leo inherited an interest in cooking from his uncle.",
        "The example describes praise and gives no evidence about heredity.",
      ],
      ["Social consequences shape his behavior.", null],
      [
        "Leo is forming a new gender identity.",
        "Doing more of a task is not the same as a change in identity.",
      ],
      [
        "Leo has reached a new stage of puberty.",
        "Nothing here concerns physical changes.",
      ],
    ],
    "A",
    "Praise from others makes a behavior more likely. This is one way in which children learn what people around them value.",
    "Consider what happened after the behavior, and whether the behavior increased.",
  ),
  question(
    "socialization",
    1,
    "medium",
    "A child sees a picture of a man who is a nurse and later says that the picture showed a doctor. Which concept best explains this memory error?",
    [
      [
        "A critical period",
        "This is a time when an experience is needed for normal development.",
      ],
      ["The rooting reflex", "This is a feeding response in newborns."],
      ["A gender schema", null],
      ["A cohort effect", "This is a difference between groups born at different times."],
    ],
    "D",
    "The child’s mental category for nurses did not include men, so the memory was changed to fit it.",
    "A schema can change what we remember. It works on information that does not match.",
  ),
  question(
    "socialization",
    3,
    "medium",
    "In the study shown in the table, the same baby was introduced to some parents as a girl and to others as a boy. Which of the following statements do the data support?",
    [
      [
        "Babies prefer toys that match their sex.",
        "The parents chose the toys, and the baby was the same.",
      ],
      ["Parents’ choices depended on what they were told.", null],
      [
        "Parents offered the ball to the baby more than any other toy.",
        "The ball was offered for 6 and 7 minutes. The doll and the truck reached 11 and 10.",
      ],
      [
        "Parents of girls play longer than parents of boys.",
        "Each session lasted 20 minutes.",
      ],
    ],
    "A",
    "Parents offered the doll for 11 minutes to “Anna” and for 3 minutes to “Alex.” Only the label changed.",
    "Ask whose behavior was measured. The table shows what the parents did.",
    toys,
  ),
  question(
    "socialization",
    2,
    "medium",
    "In the study shown in the table, why did the researchers use the same baby with every parent?",
    [
      ["To be sure that differences came from the label", null],
      [
        "To save the cost of finding more babies for the study",
        "This may be true, but it is not a reason about the design.",
      ],
      [
        "To let the parents get to know the baby over several sessions",
        "Each parent took part in one session.",
      ],
      [
        "To measure how the baby’s own choice of toys changed over time",
        "The study measured the choices of the parents.",
      ],
    ],
    "D",
    "Keeping the baby the same holds other factors constant, so the label is the only planned difference.",
    "Determine what could confuse the results if two different babies were used.",
    toys,
  ),
  question(
    "four-terms",
    2,
    "medium",
    "A researcher wants to study how hormones differ between groups before birth. Which variable is the researcher using to form the groups?",
    [
      ["Gender role", "Expectations about behavior do not exist before birth."],
      ["Gender identity", "A person reports this later in life."],
      ["Sexual orientation", "This concerns attraction."],
      ["Biological sex", null],
    ],
    "A",
    "Chromosomes, hormones, and anatomy are biological traits, which is how psychologists use the word “sex.”",
    "Match the type of evidence with the term. Hormones are biological.",
  ),
  question(
    "socialization",
    3,
    "hard",
    "On a spatial test, group A has a mean of 52 and group B has a mean of 50. The standard deviation in each group is 10. Which of the following conclusions is most accurate?",
    [
      [
        "Everyone in group A scores higher on the test than everyone in group B.",
        "The spread of 10 is much larger than the difference of 2.",
      ],
      ["The groups overlap, so group tells little about one person.", null],
      [
        "The test must be biased against group B.",
        "A small difference in means does not show this by itself.",
      ],
      [
        "Group membership causes the difference in scores.",
        "The groups were not assigned at random, so the cause is unknown.",
      ],
    ],
    "D",
    "A 2-point difference is small next to a standard deviation of 10, so most scores in the two groups overlap.",
    "Compare the difference between the means with the spread inside each group.",
  ),
  question(
    "socialization",
    4,
    "hard",
    "A student argues that gender roles are learned at least partly from culture. Which finding would best support this claim?",
    [
      [
        "Some behaviors are found in every culture that has been studied.",
        "A universal behavior would point away from culture.",
      ],
      [
        "Children in one culture develop language in similar stages.",
        "This concerns language rather than gender roles.",
      ],
      [
        "Jobs seen as men’s work in one culture are seen as women’s work in another.",
        null,
      ],
      [
        "Hormone levels change during puberty in all cultures.",
        "This is a biological change that all cultures share.",
      ],
    ],
    "A",
    "If the same job is tied to different genders in different places, then biology alone cannot explain the role.",
    "Evidence for learning from culture should show that the behavior differs between cultures.",
  ),
]);
