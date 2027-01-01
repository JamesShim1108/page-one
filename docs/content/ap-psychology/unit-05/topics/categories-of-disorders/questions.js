import { bank as build, question, stimulus, table } from "../../../kit.js";

const relatives = stimulus(
  table(
    "Lifetime risk of schizophrenia for relatives of a person who has it (rounded, for practice)",
    ["Relationship", "Risk"],
    [
      ["No relation (general population)", "1%"],
      ["Brother or sister", "9%"],
      ["Identical twin", "48%"],
    ],
  ),
);

export const bank = build("5.4", [
  question(
    "development-and-reality",
    1,
    "easy",
    "A man is certain that his neighbors are secret agents, though all the evidence is against it. What is this symptom called?",
    [
      ["A hallucination", "This is a perception, such as hearing a voice."],
      ["A compulsion", "This is an act that a person feels driven to repeat."],
      ["A delusion", null],
      ["Flat affect", "This is a lack of emotional expression."],
    ],
    "A",
    "A delusion is a false belief that does not change with evidence.",
    "Belief or perception? He believes something. He does not see or hear something.",
  ),
  question(
    "fear-and-worry",
    1,
    "easy",
    "Which is an example of a compulsion?",
    [
      ["Washing one’s hands repeatedly to feel safe", null],
      [
        "Thinking all day that one’s hands are covered with germs",
        "This is an unwanted thought, an obsession.",
      ],
      ["Feeling sudden terror in a crowded store", "This may be a panic attack."],
      ["Being afraid of doctors and hospitals", "This may be a phobia."],
    ],
    "B",
    "A compulsion is an act that a person feels driven to repeat.",
    "Obsessions are in the mind. Compulsions are things that a person does.",
  ),
  question(
    "mood",
    1,
    "easy",
    "What does bipolar I disorder have that major depressive disorder does not have?",
    [
      ["Loss of interest in activities", "This is found in major depressive disorder."],
      ["Trouble with sleep and concentration", "Both disorders can include these."],
      [
        "A low mood that lasts for weeks",
        "This is the main feature of major depressive disorder.",
      ],
      ["A manic episode", null],
    ],
    "B",
    "Bipolar I is defined by at least one full manic episode.",
    "“Bi” means two. Bipolar disorders have a high side as well.",
  ),
  question(
    "development-and-reality",
    1,
    "medium",
    "Which of the following is a negative symptom of schizophrenia?",
    [
      [
        "Hearing voices that criticize",
        "This adds something, so it is a positive symptom.",
      ],
      ["Showing almost no facial expression", null],
      ["Believing that one is a famous ruler", "This is a delusion, a positive symptom."],
      ["Speaking in a mix of words with no meaning", "This is disorganized speech."],
    ],
    "A",
    "Something normal, emotional expression, is missing.",
    "Negative means taken away rather than unpleasant.",
  ),
  question(
    "development-and-reality",
    3,
    "medium",
    "What do the data suggest about the causes of schizophrenia?",
    [
      ["Genes play a part, but they are not the only cause.", null],
      [
        "Genes play no part, because most relatives do not have the disorder.",
        "The risk is far higher for close relatives.",
      ],
      [
        "Genes are the only cause, because identical twins have the highest risk.",
        "Then the risk for an identical twin would be close to 100%.",
      ],
      [
        "Brothers and sisters give the disorder to each other.",
        "Schizophrenia does not spread from person to person.",
      ],
    ],
    "C",
    "The risk rises with shared genes, from 1% to 9% to 48%. However, an identical twin shares all the genes, and the risk is far below 100%.",
    "Two facts must fit: higher than 1%, and lower than 100%.",
    relatives,
  ),
  question(
    "fear-and-worry",
    1,
    "medium",
    "For the past year, Tess has worried nearly every day about her health, her job, her children, and the weather. She is tired and tense. Which disorder is most consistent with this description?",
    [
      ["Panic disorder", "She does not have sudden attacks."],
      ["Specific phobia", "Her worry is not about one thing."],
      ["Generalized anxiety disorder", null],
      [
        "Obsessive-compulsive disorder",
        "She has worries, but no repeated acts to reduce them.",
      ],
    ],
    "A",
    "Her worry is about many things, on most days, for more than six months.",
    "“Generalized” means spread over many subjects.",
  ),
  question(
    "fear-and-worry",
    1,
    "medium",
    "After several sudden attacks of terror, Leo stops using trains and going to theaters, because escape would be difficult if he had an attack there. What is this disorder called?",
    [
      ["Acrophobia", "This is a fear of heights."],
      ["Social anxiety disorder", "This is a fear of being judged."],
      ["Arachnophobia", "This is a fear of spiders."],
      ["Agoraphobia", null],
    ],
    "B",
    "Agoraphobia is a fear of places from which it would be hard to escape. It often comes with panic disorder.",
    "He is not worried about what others think. He is worried about getting out.",
  ),
  question(
    "mood",
    1,
    "medium",
    "Kira has had several periods of major depression. Twice she had a week of high energy and little sleep, which was unusual for her but did not disrupt her work. Which disorder is most consistent with this description?",
    [
      [
        "Persistent depressive disorder",
        "This is a mild low mood for years, with no high periods.",
      ],
      ["Bipolar II disorder", null],
      [
        "Bipolar I disorder",
        "This needs a full manic episode, which causes serious trouble.",
      ],
      ["Major depressive disorder", "Her periods of high energy do not fit this."],
    ],
    "C",
    "She has major depression and hypomania, a milder form of mania.",
    "Determine how strong the high period was. Hers did not disrupt her life.",
  ),
  question(
    "trauma-and-body",
    1,
    "medium",
    "Months after a serious fire, a firefighter has nightmares, startles at small sounds, and sometimes feels as if the fire were happening again. Which disorder is most consistent with this description?",
    [
      ["Posttraumatic stress disorder", null],
      [
        "Dissociative amnesia",
        "He remembers the event too well and has not forgotten it.",
      ],
      ["Generalized anxiety disorder", "His symptoms are linked to one event."],
      ["Specific phobia", "Flashbacks and being on guard go beyond a fear of fire."],
    ],
    "B",
    "Flashbacks, trouble sleeping, and hypervigilance after a trauma are signs of PTSD.",
    "PTSD brings the event back. Dissociative amnesia blocks it out.",
  ),
  question(
    "personality",
    1,
    "medium",
    "A man lies to people, breaks the law, and feels no guilt when others are hurt. Which personality disorder fits best, and in which cluster is it?",
    [
      ["Avoidant, cluster C", "This is a fear of rejection."],
      [
        "Schizoid, cluster A",
        "This is a lack of interest in relationships rather than harm to others.",
      ],
      ["Antisocial, cluster B", null],
      ["Dependent, cluster C", "This is a strong need to be cared for."],
    ],
    "B",
    "Antisocial personality disorder is a lasting pattern of ignoring the rights of others. Cluster B is dramatic, emotional, or erratic.",
    "Antisocial does not mean shy. It means acting against others.",
  ),
  question(
    "development-and-reality",
    1,
    "medium",
    "Why must a clinician know a child’s age before diagnosing ADHD?",
    [
      [
        "The disorder can be caused only by events that happen at one certain age.",
        "Causes can be genetic and present from birth.",
      ],
      [
        "Children under ten cannot have a psychological disorder.",
        "Neurodevelopmental disorders begin in childhood.",
      ],
      [
        "Older children always have more severe symptoms.",
        "Symptoms can remain the same or become milder.",
      ],
      ["Attention and activity must be compared with what is normal at that age.", null],
    ],
    "A",
    "Many three-year-olds cannot sit still for long. The same behavior at ten may be a sign of a disorder.",
    "Neurodevelopmental disorders are judged against the typical path of development.",
  ),
  question(
    "personality",
    1,
    "hard",
    "Rui spends hours making perfect lists and will not let others help, because they would not follow his rules. He thinks that everyone should work as he does. Which disorder is most consistent with this description?",
    [
      [
        "Obsessive-compulsive disorder, because he repeats an act",
        "He is not troubled by unwanted thoughts, and he sees his behavior as right.",
      ],
      [
        "Obsessive-compulsive personality disorder, because he sees his need for order as correct",
        null,
      ],
      [
        "Generalized anxiety disorder, because he spends hours on his lists",
        "He does not describe worry about many things.",
      ],
      [
        "Schizotypal personality disorder, because his behavior seems odd to others",
        "This includes odd beliefs and ways of perceiving.",
      ],
    ],
    "A",
    "A person with this personality disorder values perfection and control. A person with OCD usually wants the thoughts and acts to stop.",
    "Determine how the person feels about the behavior: troubled by it, or proud of it?",
  ),
  question(
    "development-and-reality",
    2,
    "hard",
    "Drugs that block dopamine reduce hallucinations in many people with schizophrenia. A student concludes that this proves that high dopamine is the only cause. What is the error in this conclusion?",
    [
      [
        "Dopamine has no connection with schizophrenia.",
        "The evidence suggests that it plays a part.",
      ],
      [
        "Hallucinations are not a symptom of schizophrenia.",
        "They are one of the main symptoms.",
      ],
      ["A treatment that works does not show the only cause of a disorder.", null],
      [
        "Drugs cannot be studied safely in people who have a psychological disorder.",
        "They can, with consent and careful ethics.",
      ],
    ],
    "A",
    "Aspirin relieves a headache, but a lack of aspirin does not cause it. Genes, viruses, and stress may also play a part.",
    "Separate “this helps” from “this is the cause.”",
  ),
  question(
    "before-you-start",
    4,
    "hard",
    "After one psychology class, a student decides that a quiet friend has social anxiety disorder. Which argument best shows that this is a mistake?",
    [
      [
        "Diagnosis needs training and evidence of distress or dysfunction, and quiet people may have neither.",
        null,
      ],
      [
        "Social anxiety disorder is so rare that no one in a high school could have it.",
        "It is fairly common, also among teenagers.",
      ],
      [
        "Friends should never talk with each other about mental health.",
        "Kind conversations can help a person seek support.",
      ],
      [
        "Quiet people have a neurodevelopmental disorder and not an anxiety disorder.",
        "Being quiet is not a disorder of any kind.",
      ],
    ],
    "B",
    "Being quiet is a difference in personality. A disorder needs more than that, and a trained professional must judge it.",
    "Go back to Topic 5.3: dysfunction, distress, and deviation from norms.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "before-you-start",
    1,
    "medium",
    "Which main feature separates bipolar disorders from depressive disorders?",
    [
      [
        "A loss of contact with reality",
        "This is the main feature of schizophrenic spectrum disorders.",
      ],
      ["Periods of mania", null],
      [
        "Unwanted thoughts and repeated acts",
        "This is the main feature of obsessive-compulsive and related disorders.",
      ],
      ["Periods of sadness", "Both categories can include these."],
    ],
    "D",
    "Bipolar disorders include mania. Depressive disorders do not.",
    "Look for a feature that only one of the two categories has.",
    { bookOnly: true },
  ),
  question(
    "trauma-and-body",
    1,
    "medium",
    "After a traumatic event, a man cannot remember his own name or his past, and tests find no injury to his brain. Which disorder fits best?",
    [
      [
        "Dissociative identity disorder",
        "In this disorder, a person has two or more distinct identities.",
      ],
      ["Bulimia nervosa", "This is an eating disorder."],
      [
        "Posttraumatic stress disorder",
        "In this disorder, the event keeps returning in flashbacks. It is not a loss of identity.",
      ],
      ["Dissociative amnesia", null],
    ],
    "C",
    "In dissociative amnesia, a person cannot recall important facts about his or her own life.",
    "Ask whether the memory returns too often or is blocked out.",
    { bookOnly: true },
  ),
]);
