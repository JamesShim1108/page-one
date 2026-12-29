// Original Page One lesson for CED Topic 7.6.
import { image, order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.6", {
  summary:
    "At home, the war opened factory gates to Black Southerners, sent critics to prison, and helped to close the door on immigrants.",
  minutes: 9,
  goals: [
    "Explain how and why the government limited speech during the war.",
    "Explain the causes and effects of the Great Migration.",
    "Explain how the war strengthened the movement against immigration.",
  ],
  bigIdea:
    "The war created a demand for workers and a demand for loyalty. The first pulled people into cities. The second was used against radicals, immigrants, and critics.",
  context:
    "Look for a chain in this topic: war, then a shortage of workers, then migration, then conflict and new culture in the cities.",
  sections: [
    section(
      "speech",
      "Loyalty and its limits",
      ["PCE", "NAT"],
      [
        image(
          "i-want-you",
          "A poster of Uncle Sam, an older man with a white beard, a blue coat, a red tie, and a tall hat with a star. He points straight at the viewer. The words read: I want you for U.S. Army, nearest recruiting station.",
          "James Montgomery Flagg, recruiting poster, 1917.",
          [
            "How does the artist make it hard to look away?",
            "Uncle Sam stares and points at the viewer, so the nation’s call becomes a personal one. Millions of copies were printed. A government that asked in this way also found it easy to treat silence or doubt as disloyalty.",
          ],
        ),
        "Congress went further than posters. The Espionage Act of 1917 and the Sedition Act of 1918 made it a crime to interfere with the draft or to use “disloyal” language about the government. More than two thousand people were charged. In Schenck v. United States, the Supreme Court agreed that wartime speech could be punished if it was “a clear and present danger.”",
        "The fear did not end with the war. In 1919 there were great strikes, bombs sent by mail, and a new Communist government in Russia. Attorney General A. Mitchell Palmer ordered raids on thousands of suspected radicals, many of them immigrants, and often without warrants. This was the first Red Scare.",
      ],
      "War and fear of revolution brought sharp limits on speech.",
    ),
    section(
      "great-migration",
      "The Great Migration",
      ["MIG", "SOC"],
      [
        table(
          "Black population of three cities",
          ["City", "1910", "1930"],
          [
            ["Chicago", "44,103", "233,903"],
            ["Detroit", "5,741", "120,066"],
            ["New York", "91,709", "327,706"],
          ],
        ),
        sort(
          "Push or pull?",
          "Decide whether each fact pushed people out of the South or pulled them north.",
          ["Push", "Pull"],
          [
            [
              "Sharecroppers stay in debt from year to year.",
              0,
              "Hard work did not lead to land.",
            ],
            [
              "Factories in Chicago need workers.",
              1,
              "Immigration had been cut off, and soldiers had left.",
            ],
            ["Lynch mobs go unpunished.", 0, "The threat of violence was constant."],
            [
              "The Chicago Defender prints letters about good wages.",
              1,
              "Train porters carried this Black newspaper through the South.",
            ],
            [
              "An insect called the boll weevil ruins the cotton.",
              0,
              "Planters needed fewer workers.",
            ],
            [
              "Black men and women can vote in Northern cities.",
              1,
              "Within ten years, Chicago sent a Black member to Congress.",
            ],
          ],
        ),
        "The North was not free of racism. Landlords and white neighbors kept Black families in a few crowded districts. In the summer of 1919, white mobs attacked Black people in more than twenty places. In Chicago, 38 people were killed.",
      ],
      "Migrants found better pay and new power, and they also met discrimination.",
    ),
    section(
      "quotas",
      "Closing the door",
      ["MIG", "NAT"],
      [
        "European immigration had reached its peak just before the war, with about a million people a year. The war stopped it and gave nativists a new argument: could people with ties to enemy nations be trusted? German books were burned, and sauerkraut was sold as “liberty cabbage.”",
        order(
          "From suspicion to quotas",
          "Put the steps in order.",
          [
            "Immigration reaches its peak.",
            "War turns ties to Europe into a reason for suspicion.",
            "Congress requires immigrants to pass a reading test.",
            "The Red Scare links immigrants with revolution.",
            "Congress sets the first quotas by nation.",
          ],
          "The reading test became law in 1917, and the first quotas came in 1921. Topic 7.8 takes up the stricter law of 1924.",
        ),
      ],
      "The war gave nativism the force that it had lacked.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Speech in wartime",
      body: "In 1798, during a conflict with France, Congress made it a crime to publish false attacks on the government.",
      transferQuestion: "What pattern do the laws of 1798 and 1918 suggest?",
      feedback:
        "In both cases, fear of a foreign enemy led to limits on critics at home, and the people charged were mostly political opponents. The laws of 1798 helped to turn voters against the party that had passed them. In 1918, the courts supported the government.",
      links: [
        {
          topicId: "apush-3-10",
          sectionId: "parties-and-foreign-policy",
          label: "Review the Alien and Sedition Acts",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "census-large-cities"],
});
