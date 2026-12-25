import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "How the senses turn light, sound, chemicals, pressure, and movement into signals the brain can use, and where their limits lie.",
  minutes: 18,
  learningGoals: [
    "1.6.A Describe the process of sensation and its relation to detecting stimuli in the environment.",
    "1.6.B Explain how the structures and functions of the visual, auditory, chemical, touch, pain, balance, and movement systems relate to behavior and mental processes.",
  ],
  bigIdea:
    "Every sense does the same basic job. It detects energy or chemicals and turns them into neural messages. This change is called transduction.",
  context:
    "Sensation is detecting. Perception, in Unit 2, is interpreting. Keep them apart: the eye senses light, and the brain perceives a face.",
  sections: [
    section(
      "thresholds",
      "Senses have limits.",
      [
        "The absolute threshold is the weakest stimulus a person can detect at least half the time. The just-noticeable difference is the smallest change a person can detect.",
        "Weber's law says that a change must be a constant proportion of the original, not a constant amount. Adding one candle to a room with two is obvious. Adding one to a room with two hundred is not.",
        "Sensory adaptation is a drop in sensitivity to something that does not change. You stop noticing the smell of your own house and the feel of your socks.",
        sort(
          "Which idea explains it?",
          "Match each everyday moment to one idea about thresholds.",
          ["Absolute threshold", "Just-noticeable difference", "Sensory adaptation"],
          [
            [
              "A cook can just detect one drop of vanilla in a gallon of water half the time.",
              0,
              "This is the weakest amount that can be detected at all.",
            ],
            [
              "You turn the volume from 10 to 11 and hear no change, but from 10 to 13 you do.",
              1,
              "This is about the smallest change you can notice.",
            ],
            [
              "A pool feels freezing at first and fine ten minutes later.",
              2,
              "The water did not change, but your sensitivity did.",
            ],
            [
              "A jogger does not notice one more ounce in a ten-pound pack.",
              1,
              "The change is too small a proportion of the original weight.",
            ],
            [
              "You forget that you are wearing a watch.",
              2,
              "The steady touch stops drawing a response.",
            ],
          ],
        ),
      ],
      "Absolute threshold: can I detect it at all? Just-noticeable difference: can I detect the change? Adaptation: it stopped changing, so I stopped noticing.",
    ),
    section(
      "vision",
      "Vision turns light into neural signals.",
      [
        "Light enters the eye, and the lens changes shape to focus it on the retina at the back. This focusing is called accommodation. If the image focuses in front of the retina, the person is nearsighted. If it would focus behind the retina, the person is farsighted.",
        table(
          "Two kinds of receptors in the retina",
          ["Feature", "Rods", "Cones"],
          [
            ["Work best in", "Dim light", "Bright light"],
            ["Detect", "Shades of gray and movement", "Color and fine detail"],
            [
              "Location",
              "Mostly away from the center",
              "Mostly at the center, in the fovea",
            ],
          ],
        ),
        "Where the optic nerve leaves the eye there are no receptors, so each eye has a blind spot. You rarely notice, because the brain fills in the gap.",
        {
          type: "image",
          assetId: "psych-blind-spot",
          alt: "A wide white strip with a plus sign on the left and a solid dot on the right.",
          caption:
            "A blind spot test, drawn by Page One. It works best with the screen about four times as far away as the space between the two marks.",
          look: {
            ask: "Cover your left eye. Look at the plus sign with your right eye, and slowly move closer or farther away. What happens to the dot?",
            answer:
              "At one distance the dot disappears. Its image has landed on the spot where the optic nerve leaves the eye. Your brain fills the gap with white.",
          },
        },
        "Two theories explain color, and both are right at different stages. The trichromatic theory says that three types of cones, for blue, green, and red light, work together. The opponent-process theory says that later cells work in pairs: red and green, blue and yellow, black and white. That explains afterimages. Stare at red and then look at white, and you see green.",
        "People with dichromatism are missing one type of cone, so they confuse certain colors. People with monochromatism see little or no color. Damage to the brain can also affect vision. In prosopagnosia, a person cannot recognize faces. In blindsight, a person responds to things they say they cannot see.",
      ],
      "Cones handle color and detail, and rods handle dim light. Trichromatic theory explains the cones, and opponent-process theory explains afterimages.",
    ),
    section(
      "hearing",
      "Hearing turns vibrations into neural signals.",
      [
        "Sound is a wave. Its wavelength gives pitch, and its amplitude gives loudness. A shorter wave has a higher frequency, so it sounds higher.",
        table(
          "Three theories of pitch",
          ["Theory", "How we hear pitch"],
          [
            [
              "Place",
              "Different pitches activate different spots in the cochlea. Best for high pitches.",
            ],
            [
              "Frequency",
              "Neurons fire at the same rate as the sound wave. Works for low pitches.",
            ],
            [
              "Volley",
              "Groups of neurons take turns firing, so together they keep up with faster waves.",
            ],
          ],
        ),
        "You locate a sound by comparing your ears. A sound from the right reaches the right ear slightly sooner and is slightly louder there.",
        "Conduction deafness happens when sound cannot travel well through the outer or middle ear, for example because of a damaged eardrum. Sensorineural deafness happens when the hair cells in the inner ear or the auditory nerve are damaged, often by age or loud noise.",
      ],
      "Wavelength gives pitch, and amplitude gives loudness. A blocked path causes conduction loss, and damaged hair cells or nerves cause sensorineural loss.",
    ),
    section(
      "chemical-senses",
      "Smell and taste detect chemicals.",
      [
        "Smell, or olfaction, is the only sense that does not pass through the thalamus first. Its signals go quickly to areas linked with emotion and memory, which may help explain why a scent can bring back a vivid moment.",
        "Pheromones are chemical signals between members of the same species. They shape mating and other behavior in many animals.",
        "Taste, or gustation, has six basic qualities: sweet, sour, salty, bitter, umami, and oleogustus, the taste of fats. People with many taste receptors, called supertasters, find flavors stronger than most people do.",
        "Smell and taste work together, an example of sensory interaction. In a rarer case, synesthesia, one sense sets off another, so a person may see colors when hearing music. Food seems bland during a cold because your nose, not your tongue, is blocked.",
      ],
      "Smell skips the thalamus at first. Taste has six qualities, and flavor depends on smell too.",
    ),
    section(
      "body-senses",
      "Touch, pain, balance, and movement keep you aware of your body.",
      [
        "The skin senses pressure, warmth, cold, and pain. When warm and cold receptors are active together, you feel hot.",
        "Pain is not simply the amount of damage. The gate-control theory says that the spinal cord has a kind of gate that can let pain signals through or hold them back. Rubbing a bumped elbow sends touch signals that help close the gate. Phantom limb sensation, a feeling that seems to come from a missing limb, shows that the brain takes part too.",
        table(
          "Two senses that are easy to mix up",
          ["Sense", "What it tells you", "Where it begins"],
          [
            [
              "Vestibular",
              "Balance and the position of your head",
              "Semicircular canals in the inner ear",
            ],
            [
              "Kinesthetic",
              "Position and movement of body parts",
              "Receptors in muscles and joints",
            ],
          ],
        ),
        order(
          "From a sound to a signal",
          "One last process. Put the path of a sound in order.",
          [
            "Sound waves enter the outer ear",
            "The eardrum vibrates",
            "Tiny bones in the middle ear pass the vibration on",
            "Hair cells in the cochlea bend",
            "The auditory nerve carries a signal to the brain",
          ],
          "The bending of the hair cells is transduction, the step where vibration becomes a neural message.",
        ),
      ],
      "The vestibular sense is about balance. The kinesthetic sense is about where your body parts are. Pain can be turned up or down.",
    ),
  ],
  terms: {
    Transduction: "The change of outside energy or chemicals into neural messages.",
    "Absolute threshold": "The weakest stimulus a person can detect half the time.",
    "Just-noticeable difference":
      "The smallest change in a stimulus that a person can detect.",
    "Weber's law":
      "To be noticed, a change must be a constant proportion of the original stimulus.",
    "Sensory adaptation": "A drop in sensitivity to a stimulus that does not change.",
    Synesthesia:
      "An experience in which one sense triggers another, such as seeing colors when hearing music.",
    "Opponent-process theory":
      "The idea that color is processed in opposing pairs, which explains afterimages.",
    "Conduction deafness": "Hearing loss from a problem in the outer or middle ear.",
    "Sensorineural deafness":
      "Hearing loss from damage to the hair cells or the auditory nerve.",
    "Gate-control theory":
      "The idea that the spinal cord can block or let through pain signals.",
    "Vestibular sense": "The sense of balance and head position.",
    "Kinesthetic sense": "The sense of the position and movement of body parts.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "From sensing to perceiving",
      body: "Unit 2 begins with perception. The same signals can be read in more than one way, and expectations and context decide which reading wins.",
      transferQuestion:
        "Your eyes send the same signals each time you look at an optical illusion. Why might you see it differently the second time?",
      feedback:
        "Sensation stays the same, but perception depends on how the brain organizes and interprets the signals.",
    },
  ],
  sourceIds: ["fiveable-unit-1", "albert-topics"],
});
