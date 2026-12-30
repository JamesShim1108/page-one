import { bank as build, question, stimulus, table } from "../../../kit.js";

const outcomes = stimulus(
  table(
    "Percent of patients without symptoms of depression (data made up for practice)",
    ["Treatment, assigned at random", "At the end of treatment", "One year later"],
    [
      ["Medication", "56%", "31%"],
      ["Cognitive therapy", "54%", "47%"],
      ["Both", "71%", "60%"],
      ["Placebo pill", "32%", "24%"],
    ],
  ),
);

export const bank = build("5.5", [
  question(
    "talking-therapies",
    1,
    "easy",
    "A therapist asks a client to say whatever comes to mind, without leaving anything out. What is this technique called?",
    [
      ["Cognitive restructuring", "This is testing and changing harmful thoughts."],
      ["Free association", null],
      [
        "Active listening",
        "This is what a humanistic therapist does while the client speaks.",
      ],
      ["Biofeedback", "This uses signals from the body."],
    ],
    "C",
    "Free association is a psychodynamic technique for reaching unconscious thoughts.",
    "Here the client speaks freely so that hidden thoughts can appear.",
  ),
  question(
    "biological",
    1,
    "easy",
    "Which medication is used mainly to make mood more stable in people with bipolar disorders?",
    [
      ["Lithium", null],
      ["Antipsychotics", "These are used mainly for schizophrenia."],
      ["Antianxiety drugs", "These calm the nervous system."],
      ["Antidepressants", "These are used mainly for depression and anxiety."],
    ],
    "D",
    "Lithium reduces both the high and the low periods.",
    "Bipolar disorders have two sides, so the treatment must steady both.",
  ),
  question(
    "learning-therapies",
    1,
    "easy",
    "In a classroom, students earn points for finishing work and trade the points for free time. Which concept does this illustrate?",
    [
      ["Aversion therapy", "Nothing unpleasant is paired with a habit."],
      ["Systematic desensitization", "No one is facing a fear."],
      ["Person-centered therapy", "This is a way of listening to a client."],
      ["A token economy", null],
    ],
    "B",
    "Points act as tokens that can be traded for a reward. This is operant conditioning.",
    "Identify something that is earned and then traded.",
  ),
  question(
    "talking-therapies",
    1,
    "medium",
    "A client says, “I am worthless, people are cruel, and nothing will improve.” What would a cognitive therapist call this set of thoughts?",
    [
      ["A fear hierarchy", "This is a list of fears from mild to strong."],
      ["A therapeutic alliance", "This is the trust between client and therapist."],
      ["The cognitive triad", null],
      ["Free association", "This is a psychodynamic technique."],
    ],
    "A",
    "The thoughts are about the self, the world, and the future.",
    "Count the subjects of the three thoughts. “Triad” means three.",
  ),
  question(
    "learning-therapies",
    1,
    "medium",
    "A therapist teaches a client who fears heights to relax. Then the client looks at a photo from a tall building, stands on a chair, and at last visits a balcony, staying relaxed each time. Which therapy is this?",
    [
      ["Systematic desensitization", null],
      ["Aversion therapy", "This pairs a habit with something unpleasant."],
      ["Rational emotive behavior therapy", "This challenges irrational beliefs."],
      ["Dream interpretation", "This is a psychodynamic technique."],
    ],
    "B",
    "Relaxation is paired with steps that become more and more frightening.",
    "Two clues: relaxation and small steps.",
  ),
  question(
    "what-works",
    3,
    "medium",
    "Based on the table, which of the following conclusions about the treatments is best supported?",
    [
      ["Medication alone had the most lasting effect.", "It fell from 56% to 31%."],
      [
        "The placebo pill worked about as well as cognitive therapy did.",
        "The placebo’s results were much lower at both times.",
      ],
      [
        "Cognitive therapy worked no better than medication at any time.",
        "One year later it did much better, 47% compared with 31%.",
      ],
      ["The two treatments together gave the best results at both times.", null],
    ],
    "C",
    "The combined group had 71% at the end and 60% a year later, the highest in each column.",
    "Check both columns before you choose.",
    outcomes,
  ),
  question(
    "what-works",
    3,
    "medium",
    "In the study of treatments for depression, 32% of the placebo group had no symptoms at the end. What does this demonstrate?",
    [
      ["The placebo pill contained a real drug.", "A placebo has no active ingredient."],
      ["Some people improve without an active treatment.", null],
      [
        "Medication has no real effect on the symptoms of depression.",
        "Medication helped 56%, well above 32%.",
      ],
      ["The groups were not assigned at random.", "The table says that they were."],
    ],
    "C",
    "Time, hope, and attention can all help. That is why researchers compare a treatment with a placebo rather than with zero.",
    "The effect of the drug is the difference between 56% and 32%.",
    outcomes,
  ),
  question(
    "biological",
    1,
    "medium",
    "After many years on an antipsychotic drug, a patient makes repeated movements of the face that he cannot control. What is this side effect?",
    [
      [
        "Flat affect",
        "This is a lack of emotional expression, a symptom of schizophrenia.",
      ],
      ["Catatonia", "This is a symptom in which a person may not move at all."],
      ["Tardive dyskinesia", null],
      ["Hypervigilance", "This is being always on guard, as in PTSD."],
    ],
    "B",
    "Tardive dyskinesia can follow long use of drugs that block dopamine.",
    "It comes from the treatment. The other movement problem, catatonia, comes from the disorder.",
  ),
  question(
    "what-works",
    1,
    "medium",
    "A therapist learns that a treatment he planned could make a client’s symptoms worse, so he does not use it. Which ethical principle guides him most directly?",
    [
      ["Fidelity", "This concerns being faithful and trusted."],
      ["Nonmaleficence", null],
      ["Integrity", "This concerns honesty and accuracy."],
      [
        "Deinstitutionalization",
        "This is a trend in care rather than an ethical principle.",
      ],
    ],
    "A",
    "Nonmaleficence means doing no harm.",
    "Take the word apart: non- (not) and malefic (harmful).",
  ),
  question(
    "biological",
    1,
    "medium",
    "A lawyer wants a witness to be hypnotized so that he will remember more about a crime. What does research suggest?",
    [
      [
        "Hypnosis reveals memories that are otherwise lost.",
        "Studies do not support this.",
      ],
      [
        "Hypnosis makes it impossible for the witness to lie.",
        "People can say false things under hypnosis.",
      ],
      ["Hypnosis works for memory but not for pain.", "This is reversed."],
      ["Hypnosis may create false memories, so it should not be used.", null],
    ],
    "A",
    "Hypnosis is not a reliable way to recover memories. It has been shown to help with pain and anxiety.",
    "Recall from Unit 2 that memories are rebuilt and can change with suggestion.",
  ),
  question(
    "what-works",
    2,
    "hard",
    "Why does a meta-analysis usually give stronger evidence about a therapy than one study does?",
    [
      ["It combines many studies, so chance results in one study matter less.", null],
      [
        "It uses only the studies in which the therapy was successful.",
        "Choosing only successes would bias the result.",
      ],
      [
        "It gives the therapy to a larger number of new participants.",
        "It uses the data of earlier studies and has no new participants.",
      ],
      [
        "It removes the need for control groups and random assignment in the studies.",
        "Poor studies without control groups weaken a meta-analysis.",
      ],
    ],
    "C",
    "More participants and different settings make the result more stable and more general.",
    "“Meta” means about: it is a study of studies.",
  ),
  question(
    "learning-therapies",
    4,
    "hard",
    "Which finding would best support the claim that exposure therapy works because the fear is unlearned and not because of the attention that clients receive?",
    [
      [
        "Clients who receive exposure therapy say that they like their therapist.",
        "This would support the role of attention.",
      ],
      [
        "Clients in exposure therapy meet with a therapist twice a week for two months.",
        "This only describes the treatment.",
      ],
      [
        "Exposure reduced fear more than an equal number of friendly talks with the same therapists.",
        null,
      ],
      [
        "Fear became weaker in most clients during the first month of exposure therapy.",
        "Without a comparison, attention could be the cause.",
      ],
    ],
    "D",
    "Both groups received the same attention. Only exposure was different, so it must explain the larger effect.",
    "To rule out attention, give both groups the same amount of it.",
  ),
]);
