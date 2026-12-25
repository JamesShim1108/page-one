import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "What the major parts of the brain do, how the two hemispheres divide work, and how scientists find out.",
  minutes: 16,
  learningGoals: [
    "1.4.A Explain how the structures and functions of the brain apply to behavior and mental processes.",
  ],
  bigIdea:
    "Different parts of the brain specialize, but they work as a team. Exam questions usually describe a behavior or an injury and ask you to work back to the part.",
  context:
    "Topic 1.3 covered single neurons. Here, billions of them work together in regions with different jobs.",
  sections: [
    section(
      "lower-brain",
      "The lower brain keeps you alive and moving.",
      [
        "The brain stem sits at the base of the brain and controls basic functions. Its lowest part, the medulla, handles heartbeat and breathing. Damage there can be fatal.",
        "The reticular activating system runs through the brain stem and controls alertness. The brain's reward center responds to pleasurable experiences and pushes you to repeat them.",
        "The cerebellum, at the back, coordinates movement, balance, and some kinds of learning that do not need conscious thought, such as riding a bike.",
      ],
      "Medulla for breathing and heartbeat, reticular activating system for alertness, cerebellum for coordination.",
    ),
    section(
      "limbic-system",
      "The limbic system handles emotion, drives, and memory.",
      [
        table(
          "Structures in and around the limbic system",
          ["Structure", "Main job"],
          [
            [
              "Thalamus",
              "Relays information from every sense except smell to the cortex",
            ],
            [
              "Hypothalamus",
              "Regulates hunger, thirst, body temperature, and sexual behavior",
            ],
            [
              "Pituitary gland",
              "Releases hormones that direct other glands; guided by the hypothalamus",
            ],
            ["Hippocampus", "Forms new memories of facts and events"],
            ["Amygdala", "Processes emotion, especially fear and aggression"],
          ],
        ),
        [
          "Memory hook",
          "If you saw a hippo on campus, you would remember it. That is the hippocampus.",
        ],
        sort(
          "Which structure is it?",
          "Read each case and work back to the structure.",
          ["Hippocampus", "Amygdala", "Hypothalamus", "Cerebellum"],
          [
            [
              "After an injury, a man can recall his childhood but cannot form new memories.",
              0,
              "Forming new memories depends on the hippocampus. Older ones are stored elsewhere.",
            ],
            [
              "A patient shows no fear of a snake crawling toward her.",
              1,
              "The amygdala processes fear.",
            ],
            [
              "A rat with damage to one area keeps eating even when it is full.",
              2,
              "The hypothalamus regulates hunger.",
            ],
            [
              "A gymnast suddenly cannot keep her balance on the beam.",
              3,
              "The cerebellum coordinates movement and balance.",
            ],
            [
              "You feel your heart race at the sight of an angry face.",
              1,
              "The amygdala helps detect emotional threats.",
            ],
          ],
        ),
      ],
      "Hippocampus forms memories, amygdala handles fear, hypothalamus regulates drives, and thalamus relays the senses.",
    ),
    section(
      "cortex",
      "The cortex has four lobes with different work.",
      [
        "The cerebral cortex is the wrinkled outer layer of the brain. Each hemisphere has four lobes.",
        {
          type: "image",
          assetId: "psych-brain-lobes",
          alt: "A side view of the brain with the front of the head on the left. The frontal lobe is blue, the parietal lobe yellow, the temporal lobe green, and the occipital lobe pink.",
          caption:
            "The four lobes of the cortex, from an illustration in Gray's Anatomy. The front of the head is on the left. The striped area below is the cerebellum.",
          look: {
            ask: "Without reading ahead, which lobe is farthest from the eyes? What do you think it does?",
            answer:
              "The occipital lobe, at the very back. It processes vision, even though it is the farthest lobe from the eyes.",
          },
        },
        table(
          "The lobes and their jobs",
          ["Lobe", "Main jobs", "Area to know"],
          [
            [
              "Frontal",
              "Planning, judgment, and movement",
              "Prefrontal cortex for decisions; motor cortex for movement",
            ],
            [
              "Parietal",
              "Touch and combining information",
              "Somatosensory cortex for touch",
            ],
            [
              "Temporal",
              "Hearing and language",
              "Auditory areas; Wernicke's area, usually on the left",
            ],
            ["Occipital", "Vision", "Visual areas"],
          ],
        ),
        "The motor cortex, at the back of the frontal lobe, sits next to the somatosensory cortex, at the front of the parietal lobe. One sends movement out, and the other takes touch in.",
      ],
      "Frontal plans and moves, parietal feels, temporal hears, and occipital sees.",
    ),
    section(
      "hemispheres",
      "Two hemispheres, connected by the corpus callosum.",
      [
        "Each hemisphere controls the opposite side of the body. This is called contralateral organization. Moving your right hand uses the left motor cortex.",
        "In most people, the left hemisphere leads in language. Broca's area, in the left frontal lobe, helps produce speech. Wernicke's area, in the left temporal lobe, helps understand it. Damage to either can cause aphasia, a loss of language ability.",
        [
          "Broca or Wernicke?",
          "Halting, effortful speech with good understanding suggests Broca's area. Smooth speech that makes little sense suggests Wernicke's area.",
        ],
        "The corpus callosum is the bundle of fibers that lets the hemispheres share information. In split-brain patients, surgeons cut it to control severe epilepsy. In lab tests, a word shown only in the left visual field goes to the right hemisphere. The patient often cannot say the word, because speech is usually on the left, but the left hand can pick out the matching object.",
        "The brain can also change. Plasticity is its ability to reorganize after damage or experience by building new connections. It is strongest in children but continues through life.",
      ],
      "The left hemisphere usually leads in language and controls the right side of the body. The corpus callosum lets the two sides talk.",
    ),
    section(
      "research-tools",
      "Scientists use different tools for different questions.",
      [
        table(
          "Ways to study the brain",
          ["Method", "What it shows", "Main limit"],
          [
            [
              "EEG",
              "Electrical activity over time, such as sleep stages",
              "Poor at showing exactly where activity happens",
            ],
            [
              "fMRI",
              "Which areas use more oxygen during a task",
              "Slower than the brain's actual activity",
            ],
            [
              "Case study",
              "Detailed effects of a rare injury",
              "May not apply to other people",
            ],
            [
              "Lesion",
              "What changes when tissue is destroyed",
              "Ethical limits; used mostly with animals or as treatment",
            ],
          ],
        ),
        "In 1848 a blast drove an iron rod through the skull of a railroad foreman named Phineas Gage. He survived, but people who knew him reported changes in his personality. His case is an early example of what an injury can suggest about the frontal lobes, and of how little a single case can prove.",
      ],
      "EEG is best for when. fMRI is best for where. Case studies are rich in detail but hard to generalize.",
    ),
  ],
  terms: {
    Medulla: "The part of the brain stem that controls heartbeat and breathing.",
    "Reticular activating system": "A network in the brain stem that controls alertness.",
    Cerebellum: "The structure that coordinates movement and balance.",
    Thalamus: "The relay station for every sense except smell.",
    Hypothalamus: "The structure that regulates hunger, thirst, and body temperature.",
    Hippocampus: "The structure that helps form new memories of facts and events.",
    Amygdala: "The structure that processes emotions such as fear.",
    "Corpus callosum": "The band of fibers that connects the two hemispheres.",
    "Broca's area": "A left frontal area that helps produce speech.",
    "Wernicke's area": "A left temporal area that helps understand speech.",
    Plasticity: "The brain's ability to reorganize after damage or experience.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Brain areas return in every unit",
      body: "Unit 2 connects the hippocampus to memory. Unit 3 connects the frontal lobes to teenage decisions. Unit 5 connects brain activity to disorders.",
      transferQuestion:
        "The frontal lobes mature later than many other areas. What teenage behavior might this help explain?",
      feedback:
        "Impulsive choices. The prefrontal cortex supports planning and judgment, and it is still developing in the teen years.",
    },
  ],
  sourceIds: ["fiveable-unit-1", "albert-brain", "albert-topics"],
});
