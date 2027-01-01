import { bank as build, question, stimulus, table } from "../../../kit.js";

const monkeys = stimulus(
  table(
    "Mean hours a day that infant monkeys spent with each “mother” (data made up for practice)",
    ["Which one gave milk", "Cloth mother", "Wire mother"],
    [
      ["Cloth", "17", "1"],
      ["Wire", "16", "2"],
    ],
  ),
);

export const bank = build("3.6", [
  question(
    "parenting-attachment",
    1,
    "easy",
    "Mr. Ruiz sets a clear bedtime, explains the reason, and listens when his children disagree. Which parenting style is this?",
    [
      [
        "Authoritarian",
        "An authoritarian parent gives orders without explaining or listening.",
      ],
      ["Permissive", "A permissive parent sets few rules."],
      ["Authoritative", null],
      ["Avoidant", "This is an attachment style rather than a parenting style."],
    ],
    "A",
    "Clear rules together with reasons and warmth are the signs of authoritative parenting.",
    "The two names look alike. The authoritarian parent says, “Because I said so.”",
  ),
  question(
    "parenting-attachment",
    1,
    "easy",
    "A toddler cries when her father leaves, runs to him when he returns, and soon goes back to her blocks. Which attachment style does she display?",
    [
      ["Secure", null],
      ["Avoidant", "An avoidant child would ignore her father when he returned."],
      ["Anxious", "An anxious child would stay upset and be hard to comfort."],
      ["Disorganized", "A disorganized child shows no clear pattern."],
    ],
    "C",
    "She is upset at the separation but is comforted quickly when he returns.",
    "Consider the reunion. Crying when a parent leaves is normal for a secure child.",
  ),
  question(
    "peers",
    1,
    "easy",
    "Dana has a small stain on her shirt and is sure that the entire school will notice. Of which concept is this an example?",
    [
      ["The personal fable", "This is a belief that you are unique or safe from harm."],
      ["Parallel play", "This is children playing side by side."],
      ["A social clock", "This is a culture’s idea of the right age for events."],
      ["The imaginary audience", null],
    ],
    "A",
    "She believes that everyone is watching her.",
    "Being watched is the audience. Being the exception is the fable.",
  ),
  question(
    "ecological-systems",
    1,
    "medium",
    "A factory moves Lee’s father to the night shift, so Lee sees him less. Which system does the factory’s decision belong to?",
    [
      ["Microsystem", "Lee does not deal with the factory directly."],
      ["Exosystem", null],
      [
        "Mesosystem",
        "This is a link between two parts of Lee’s own circle, such as home and school.",
      ],
      [
        "Chronosystem",
        "This concerns time and major life changes rather than a workplace.",
      ],
    ],
    "C",
    "The exosystem holds settings that the child is not part of but that still affect the child.",
    "Lee never goes to the factory, but its decision changes his life.",
  ),
  question(
    "psychosocial-stages",
    1,
    "medium",
    "Nine-year-old Omar feels proud when he finishes projects and upset when classmates do better. Which psychosocial conflict fits his age?",
    [
      ["Industry and inferiority", null],
      ["Identity and role confusion", "This is the main conflict of adolescence."],
      ["Initiative and guilt", "This is the main conflict of the preschool years."],
      ["Generativity and stagnation", "This is the main conflict of middle adulthood."],
    ],
    "C",
    "In elementary school, children compare their skills with those of others and ask whether they are good at things.",
    "Use his age and his concern. A school-age child who cares about skill is facing industry and inferiority.",
  ),
  question(
    "identity",
    1,
    "medium",
    "Rosa has always planned to run her family’s bakery and has never thought about any other job. Which identity status is this?",
    [
      ["Achievement", "Achievement comes after exploring different options."],
      ["Moratorium", "In moratorium, a person is exploring and has not decided."],
      ["Foreclosure", null],
      ["Diffusion", "In diffusion, a person has made no commitment."],
    ],
    "A",
    "She is committed, but she has not explored.",
    "Ask two questions: has she explored, and has she committed? Here the answers are no and yes.",
  ),
  question(
    "parenting-attachment",
    3,
    "medium",
    "Which of the following conclusions do the data in the table best support?",
    [
      [
        "The monkeys preferred whichever mother gave milk.",
        "They stayed with the cloth mother even when the wire one gave milk.",
      ],
      ["Contact comfort mattered more to the monkeys than food did.", null],
      [
        "The monkeys did not need any food from the mothers.",
        "They still went to the mother that gave milk. The table shows time rather than need.",
      ],
      [
        "Wire mothers gave less milk than cloth mothers.",
        "The table does not show amounts of milk.",
      ],
    ],
    "A",
    "When the wire mother gave the milk, the monkeys still spent 16 hours a day with the cloth one.",
    "The second row is the key test, because it separates food from comfort.",
    monkeys,
  ),
  question(
    "peers",
    1,
    "medium",
    "Two toddlers sit in the same sandbox. Each fills a bucket and does not talk to the other. Which type of play is this?",
    [
      ["Pretend play", "They are not acting out roles."],
      ["The personal fable", "This is a belief that some adolescents have."],
      ["Secure attachment", "This describes a bond with a caregiver."],
      ["Parallel play", null],
    ],
    "A",
    "They play side by side without joining in with each other.",
    "Parallel lines run side by side and do not meet.",
  ),
  question(
    "psychosocial-stages",
    1,
    "hard",
    "At 24, Jo has finished college, shares an apartment, changes jobs often, and does not yet feel like a full adult. Jo’s aunt says, “At your age I was married.” Which two concepts does this illustrate?",
    [
      [
        "Foreclosure and the imaginary audience",
        "Jo has not committed early, and there is no sign of feeling watched.",
      ],
      ["Emerging adulthood and the social clock", null],
      [
        "Generativity and the exosystem",
        "Generativity belongs to middle adulthood, and no indirect setting is described.",
      ],
      [
        "Industry and secure attachment",
        "Industry belongs to elementary school, and no caregiver bond is described.",
      ],
    ],
    "A",
    "Jo is between adolescence and settled adult roles. The aunt has an idea of the right age to marry.",
    "Take the two people one at a time. Jo describes a period of life, and the aunt describes a timetable.",
  ),
  question(
    "identity",
    4,
    "hard",
    "A study finds that adults with four or more adverse childhood experiences are more likely to have heart disease. Which of the following statements is the best interpretation?",
    [
      [
        "Everyone with four or more such experiences will develop heart disease.",
        "A higher risk is not a certainty.",
      ],
      [
        "Heart disease in adults causes stressful childhoods.",
        "The childhood events came first.",
      ],
      ["They are linked to a higher risk, but not everyone is affected.", null],
      [
        "Childhood experiences have no effect on physical health.",
        "The study found a relationship with heart disease.",
      ],
    ],
    "A",
    "The finding compares groups. It shows a difference in risk rather than what will happen to any one person.",
    "“More likely” is about a group. Avoid choices that say “everyone” or “no.”",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "ecological-systems",
    1,
    "medium",
    "A child’s mother and teacher meet to plan how to help the child read. Which system does the meeting belong to?",
    [
      ["Macrosystem", "This system is the wider culture, with its laws and beliefs."],
      ["Mesosystem", null],
      [
        "Microsystem",
        "The mother and the teacher are each part of it. The link between them is a different system.",
      ],
      [
        "Exosystem",
        "This system holds settings that the child is not part of, such as a parent’s job.",
      ],
    ],
    "C",
    "The mesosystem is made of the links between parts of the microsystem.",
    "One person who knows the child is one system. A link between two of them is another.",
    { bookOnly: true },
  ),
]);
