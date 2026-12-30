import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "The major categories of psychological disorders, and how to distinguish among them.",
  minutes: 18,
  learningGoals: [
    "5.4.A–J Describe the symptoms and possible causes of selected neurodevelopmental, schizophrenic spectrum, depressive, bipolar, anxiety, obsessive-compulsive, dissociative, trauma-related, feeding and eating, and personality disorders.",
  ],
  bigIdea:
    "Each category has one main feature. Find that feature first, and then use the details to choose the disorder.",
  context:
    "The manuals list hundreds of disorders. The AP Exam uses only the ones in this lesson.",
  sections: [
    section(
      "before-you-start",
      "Read this first.",
      [
        "These are short descriptions for a course. They are not a test, and you cannot use them to diagnose yourself or anyone else. Many people have a few of these experiences without having a disorder.",
        [
          "If something here feels close to home",
          "Talk with an adult you trust, a school counselor, or a doctor. In the United States, you can call or text 988 at any time to talk with someone. Asking for help is a sign of strength.",
        ],
        table(
          "The ten categories",
          ["Category", "Main feature"],
          [
            ["Neurodevelopmental", "Begins during childhood development"],
            ["Schizophrenic spectrum", "A loss of contact with reality"],
            ["Depressive", "A sad, empty, or irritable mood"],
            ["Bipolar", "Periods of mania, often with periods of depression"],
            ["Anxiety", "Too much fear or worry"],
            ["Obsessive-compulsive and related", "Unwanted thoughts and repeated acts"],
            ["Dissociative", "A break in memory or identity"],
            ["Trauma and stressor-related", "Symptoms after a traumatic event"],
            ["Feeding and eating", "Harmful patterns of eating"],
            ["Personality", "Lasting patterns that cause trouble with others"],
          ],
        ),
      ],
      "Find the main feature first.",
    ),
    section(
      "development-and-reality",
      "Neurodevelopmental and schizophrenic spectrum disorders.",
      [
        "Neurodevelopmental disorders begin in childhood. They are judged by comparing a child with others of the same age. In attention-deficit/hyperactivity disorder (ADHD), a person has trouble paying attention, is overactive, or acts on impulse. In autism spectrum disorder, a person has differences in social communication, with repeated behaviors or strong, narrow interests.",
        "Schizophrenic spectrum disorders involve one or more of five kinds of symptoms.",
        table(
          "Symptoms of schizophrenia",
          ["Symptom", "Meaning"],
          [
            [
              "Delusions",
              "False beliefs that do not change with evidence, such as being followed by spies",
            ],
            ["Hallucinations", "Seeing or hearing things that are not there"],
            [
              "Disorganized thinking or speech",
              "Jumping between ideas, or a mix of words with no meaning (word salad)",
            ],
            [
              "Disorganized movement",
              "Strange movement, or catatonia, which can be great excitement or no movement",
            ],
            [
              "Negative symptoms",
              "Something is missing, such as facial expression (flat affect)",
            ],
          ],
        ),
        [
          "Positive and negative do not mean good and bad",
          "Positive symptoms add something, such as voices. Negative symptoms take something away, such as emotion or speech.",
        ],
        "Possible causes include genes, a virus that affected the mother during pregnancy, and high activity of dopamine, which is called the dopamine hypothesis. Schizophrenia is not a split personality.",
      ],
      "Delusions are beliefs. Hallucinations are perceptions.",
    ),
    section(
      "mood",
      "Depressive and bipolar disorders.",
      [
        "In major depressive disorder, a person has a low mood or a loss of interest for at least two weeks, with other changes such as poor sleep, low energy, and trouble concentrating. In persistent depressive disorder, a milder low mood lasts for years.",
        "Bipolar disorders include mania, a period of very high energy, little need for sleep, racing thoughts, and risky choices. Bipolar I has at least one full manic episode. Bipolar II has a milder form, hypomania, together with major depression.",
        "Possible causes of all these include genes, stress, learned helplessness, negative patterns of thought, and a lack of support.",
      ],
      "Low only: depressive. High as well: bipolar.",
    ),
    section(
      "fear-and-worry",
      "Anxiety and obsessive-compulsive disorders.",
      [
        table(
          "Anxiety disorders",
          ["Disorder", "What the person fears"],
          [
            [
              "Specific phobia",
              "One thing or situation, such as heights (acrophobia) or spiders (arachnophobia)",
            ],
            [
              "Agoraphobia",
              "Places that would be hard to leave, such as crowds or buses",
            ],
            ["Panic disorder", "Sudden panic attacks, and when the next one will come"],
            ["Social anxiety disorder", "Being watched and judged by others"],
            [
              "Generalized anxiety disorder",
              "Many things, on most days, for at least six months",
            ],
          ],
        ),
        "Culture can shape symptoms. Ataque de nervios, described mainly in people of Caribbean or Iberian descent, resembles panic. Taijin kyofusho, described mainly in Japan, is a fear of offending or embarrassing other people.",
        "In obsessive-compulsive disorder (OCD), obsessions are unwanted thoughts that keep coming back, such as fear of germs. Compulsions are acts that the person feels driven to repeat, such as washing. In hoarding disorder, a person has great trouble throwing things away, until rooms can no longer be used.",
        sort(
          "Which disorder fits best?",
          "Use the main fear or thought.",
          ["Panic disorder", "Social anxiety", "Generalized anxiety", "OCD"],
          [
            [
              "He avoids speaking in class because he is sure that others will laugh.",
              1,
              "He fears being judged.",
            ],
            [
              "She worries about money, health, work, and traffic nearly every day.",
              2,
              "The worry is about many things.",
            ],
            [
              "He checks the lock thirty times, because he cannot stop thinking that it is open.",
              3,
              "There is an obsession and a compulsion.",
            ],
            [
              "Without warning, her heart races and she feels that she will die. She fears the next attack.",
              0,
              "The attacks are sudden, and she fears them.",
            ],
          ],
        ),
      ],
      "Obsession: a thought. Compulsion: an act.",
    ),
    section(
      "trauma-and-body",
      "Dissociative, trauma-related, and eating disorders.",
      [
        "In dissociative disorders, a person’s memory or sense of self is disrupted, usually after trauma or great stress. In dissociative amnesia, a person cannot recall important facts about his or her life. Sometimes the person also travels away, which is called fugue. In dissociative identity disorder, a person has two or more distinct identities.",
        "Posttraumatic stress disorder (PTSD) follows a traumatic event. The symptoms include flashbacks, trouble sleeping, always being on guard (hypervigilance), emotional distance, and anger.",
        "Feeding and eating disorders are serious illnesses that harm both body and mind. In anorexia nervosa, a person eats far too little and has an intense fear of gaining weight. In bulimia nervosa, a person has repeated episodes of eating a great deal and then trying to undo it. Genes, culture, and stress can all play a part, and treatment helps.",
      ],
      "PTSD relives the event. Dissociation blocks it out.",
    ),
    section(
      "personality",
      "Personality disorders in three clusters.",
      [
        "A personality disorder is a lasting pattern of thinking and acting that differs from the culture and causes distress or trouble with others. It usually begins by early adulthood.",
        table(
          "The clusters",
          ["Cluster", "Description", "Disorders"],
          [
            [
              "A",
              "Odd or eccentric",
              "Paranoid (distrust), schizoid (little interest in others), schizotypal (odd beliefs)",
            ],
            [
              "B",
              "Dramatic, emotional, or erratic",
              "Antisocial (ignores the rights of others), histrionic (seeks attention), narcissistic (needs admiration), borderline (unstable moods and relationships)",
            ],
            [
              "C",
              "Anxious or fearful",
              "Avoidant (fears rejection), dependent (needs to be cared for), obsessive-compulsive (needs order and control)",
            ],
          ],
        ),
        [
          "OCD and OCPD are different",
          "A person with OCD is troubled by unwanted thoughts and acts. A person with obsessive-compulsive personality disorder sees perfection and strict rules as right.",
        ],
      ],
      "A: odd. B: dramatic. C: anxious.",
    ),
  ],
  terms: {
    ADHD: "A neurodevelopmental disorder with trouble paying attention, overactivity, or impulsive acts.",
    "Autism spectrum disorder":
      "A neurodevelopmental disorder with differences in social communication and repeated behaviors or narrow interests.",
    Delusion: "A false belief that does not change with evidence.",
    Hallucination: "Seeing, hearing, or feeling something that is not there.",
    "Negative symptoms":
      "Symptoms in which something normal is missing, such as emotional expression.",
    "Dopamine hypothesis":
      "The idea that high dopamine activity plays a part in schizophrenia.",
    "Major depressive disorder":
      "At least two weeks of low mood or loss of interest, with other symptoms.",
    "Persistent depressive disorder": "A milder low mood that lasts for years.",
    Mania:
      "A period of very high energy, little sleep, racing thoughts, and risky choices.",
    "Bipolar I disorder": "A disorder with at least one full manic episode.",
    "Bipolar II disorder": "A disorder with hypomania and major depression.",
    "Panic disorder": "Repeated, sudden panic attacks and fear of the next one.",
    Agoraphobia: "Fear of places that would be hard to leave.",
    "Generalized anxiety disorder":
      "Worry about many things on most days for at least six months.",
    Obsession: "An unwanted thought that keeps coming back.",
    Compulsion: "An act that a person feels driven to repeat.",
    "Dissociative amnesia":
      "Being unable to recall important facts about oneself, usually after trauma.",
    PTSD: "A disorder after trauma, with flashbacks, hypervigilance, and trouble sleeping.",
    "Personality disorder":
      "A lasting pattern of thinking and acting that causes distress or trouble with others.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Three clues in every scenario",
      body: "Look for how long, how strong, and what about. Two weeks or two years separates two depressive disorders. Hypomania or mania separates the two bipolar disorders. One fear or many separates a phobia from generalized anxiety.",
      transferQuestion:
        "For three years, Al has felt a little sad on most days, but he goes to work and sees his friends. Which depressive disorder fits best?",
      feedback:
        "Persistent depressive disorder. The low mood is mild and has lasted for years.",
    },
  ],
  sourceIds: ["fiveable-unit-5", "albert-unit-5"],
});
