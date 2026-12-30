import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "How psychological and biological treatments are used, and how each reflects a theoretical perspective.",
  minutes: 14,
  learningGoals: [
    "5.5.A Describe research and trends in the treatment of psychological disorders.",
    "5.5.C Describe the ethical principles that guide treatment.",
    "5.5.D–F Describe techniques used in individual, group, and hypnotic therapies.",
    "5.5.G Describe the effectiveness of treatments of a biological nature.",
  ],
  bigIdea:
    "Each treatment follows from an idea about causes. If the cause is a thought, change the thought. If it is learned, teach something new.",
  context:
    "This topic uses the perspectives from Topic 5.3. If you know what a perspective sees as the cause, you can guess how it treats it.",
  sections: [
    section(
      "what-works",
      "Therapy works, and here is what it needs.",
      [
        "Meta-analyses, which combine the results of many studies, show that psychotherapy helps most people who receive it. The best treatments are evidence-based: they have been tested in good studies.",
        "Two other things matter. Cultural humility means that the therapist respects the client’s culture and goes on learning about it. The therapeutic alliance is the trust between the two, and their agreement about goals.",
        "In the middle of the twentieth century, many people with disorders lived in large hospitals. When drugs that worked became available, many of these hospitals closed. This is called deinstitutionalization. Today most people are treated in their own communities, often with both therapy and medicine.",
        table(
          "Ethical principles for psychologists",
          ["Principle", "Meaning"],
          [
            ["Nonmaleficence", "Do no harm"],
            ["Fidelity", "Be faithful to clients, and earn their trust"],
            ["Integrity", "Be honest and accurate"],
            [
              "Respect for people’s rights and dignity",
              "Protect privacy and the right to choose",
            ],
          ],
        ),
      ],
      "Evidence, cultural humility, and trust.",
    ),
    section(
      "talking-therapies",
      "Therapies that work with words.",
      [
        table(
          "Three approaches",
          ["Approach", "Goal", "Techniques"],
          [
            [
              "Psychodynamic",
              "Bring unconscious conflicts into awareness",
              "Free association (say whatever comes to mind), dream interpretation",
            ],
            [
              "Cognitive",
              "Change harmful thoughts",
              "Cognitive restructuring, fear hierarchies, work on the cognitive triad",
            ],
            [
              "Humanistic (person-centered)",
              "Help the person grow",
              "Active listening, unconditional positive regard",
            ],
          ],
        ),
        "The cognitive triad is a set of negative thoughts about oneself, the world, and the future: “I am useless. No one helps. It will never get better.” In cognitive restructuring, the client learns to test such thoughts against the evidence.",
        "In group therapy, several people meet with a therapist. It costs less, and members learn that they are not alone. In individual therapy, the client has more privacy and the therapist’s full attention.",
      ],
      "Psychodynamic: uncover. Cognitive: rethink. Humanistic: accept.",
    ),
    section(
      "learning-therapies",
      "Therapies that work with learning.",
      [
        "Applied behavior analysis uses the principles of conditioning to change behavior.",
        table(
          "Therapies based on conditioning",
          ["Therapy", "How it works", "Based on"],
          [
            [
              "Exposure therapy",
              "Face the fear in a safe way until it fades",
              "Classical conditioning",
            ],
            [
              "Systematic desensitization",
              "Relax while facing the fear step by step",
              "Classical conditioning",
            ],
            [
              "Aversion therapy",
              "Pair a harmful habit with something unpleasant",
              "Classical conditioning",
            ],
            [
              "Token economy",
              "Earn tokens for good behavior and trade them for rewards",
              "Operant conditioning",
            ],
            [
              "Biofeedback",
              "Watch signals from the body, such as heart rate, and learn to control them",
              "Operant conditioning",
            ],
          ],
        ),
        order(
          "Systematic desensitization for a fear of dogs",
          "Put the steps in order.",
          [
            "Learn to relax with slow breathing",
            "Make a list of fears, from the mildest to the strongest",
            "Stay relaxed while looking at a picture of a dog",
            "Stay relaxed while a calm dog is across the room",
            "Stay relaxed while petting the dog",
          ],
          "The client moves up only after the step below no longer causes fear. The list is called a fear hierarchy.",
        ),
        "Cognitive-behavioral therapies change thoughts and behavior together. Dialectical behavior therapy (DBT) teaches people to handle strong emotions and relationships. Rational emotive behavior therapy (REBT) challenges irrational beliefs directly.",
        sort(
          "Which therapy is it?",
          "Match each example.",
          ["Exposure", "Token economy", "Cognitive", "Humanistic"],
          [
            [
              "A child gets a star for each morning that he dresses himself, and ten stars buy a game.",
              1,
              "Tokens are traded for a reward.",
            ],
            [
              "The therapist listens closely, repeats the client’s feelings, and does not judge.",
              3,
              "This is active listening with acceptance.",
            ],
            [
              "A client writes down the thought “I always fail” and looks for evidence against it.",
              2,
              "This is cognitive restructuring.",
            ],
            [
              "A person with a fear of elevators rides one with the therapist until the fear fades.",
              0,
              "He faces the feared situation safely.",
            ],
          ],
        ),
      ],
      "Exposure weakens a fear. Tokens strengthen a behavior.",
    ),
    section(
      "biological",
      "Treatments that work on the body.",
      [
        table(
          "Kinds of medication",
          ["Medication", "Used for", "What to know"],
          [
            [
              "Antidepressants",
              "Depression, and often anxiety",
              "Many raise serotonin activity",
            ],
            [
              "Antianxiety drugs",
              "Anxiety",
              "Calm the nervous system. Some can cause dependence",
            ],
            ["Lithium", "Bipolar disorders", "Makes mood more stable"],
            [
              "Antipsychotics",
              "Schizophrenia",
              "Block dopamine. Long use can cause tardive dyskinesia, movements that a person cannot control",
            ],
          ],
        ),
        "Other treatments act on the brain directly. Transcranial magnetic stimulation (TMS) uses magnetic pulses. Electroconvulsive therapy (ECT) uses a brief electric current while the patient is asleep. It can help with severe depression when other treatments have failed. Psychosurgery is very rare. The lobotomy, used in the past, is hardly ever done today.",
        "Hypnosis can help with pain and anxiety. Research does not support using it to recover memories. It can create false ones.",
        [
          "Why medicine and therapy are often combined",
          "Medicine can reduce symptoms while a person takes it. Therapy teaches skills that remain. Only a doctor or another trained prescriber should start, change, or stop a medication.",
        ],
      ],
      "Lithium for bipolar disorders. Antipsychotics block dopamine.",
    ),
  ],
  terms: {
    "Meta-analysis": "A study that combines the results of many studies.",
    "Evidence-based treatment":
      "A treatment that has been shown to work in good studies.",
    "Therapeutic alliance": "The trust and cooperation between a therapist and a client.",
    "Cultural humility":
      "Respect for a client’s culture and a willingness to go on learning about it.",
    Deinstitutionalization:
      "The move of patients from large hospitals to care in the community.",
    Nonmaleficence: "The principle of doing no harm.",
    "Free association": "Saying whatever comes to mind, in psychodynamic therapy.",
    "Cognitive restructuring": "Learning to find, test, and replace harmful thoughts.",
    "Cognitive triad": "Negative thoughts about oneself, the world, and the future.",
    "Exposure therapy": "Facing a feared thing in a safe way until the fear fades.",
    "Systematic desensitization": "Staying relaxed while facing a fear step by step.",
    "Aversion therapy": "Pairing a harmful habit with something unpleasant.",
    "Token economy":
      "A system in which good behavior earns tokens that can be traded for rewards.",
    Biofeedback: "Learning to control a body process by watching signals from it.",
    "Person-centered therapy":
      "Humanistic therapy with active listening and unconditional positive regard.",
    Lithium: "A medication that makes mood more stable in bipolar disorders.",
    "Tardive dyskinesia":
      "Movements that a person cannot control, a side effect of long use of some antipsychotics.",
    "Electroconvulsive therapy (ECT)":
      "A brief electric current to the brain, used for severe depression when other treatments have not worked.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Match the treatment with the cause",
      body: "When a question names a perspective, first say what it sees as the cause. Then describe a technique that fits. “A behavioral therapist sees the fear as learned, so she uses exposure to weaken the association.”",
      transferQuestion:
        "How would a cognitive therapist and a behavioral therapist each treat a fear of public speaking?",
      feedback:
        "Cognitive: test the thought “everyone will laugh” against the evidence. Behavioral: practice in front of one person, then five, and then a class, until the fear fades.",
    },
  ],
  sourceIds: ["fiveable-unit-5", "albert-unit-5"],
});
