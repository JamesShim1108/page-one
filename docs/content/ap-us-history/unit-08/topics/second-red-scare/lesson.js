// Original Page One lesson for CED Topic 8.3.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.3", {
  summary:
    "There were real spies. There were also thousands of people who lost their jobs for a meeting they had gone to twenty years before.",
  minutes: 8,
  goals: [
    "Explain why fear of communism rose after 1945.",
    "Describe how suspected Communists were found and punished.",
    "Explain how McCarthy rose and fell.",
  ],
  bigIdea:
    "Real events abroad and a few real spies fed a fear that went far beyond the danger. Both parties took part, and the search did lasting harm to many people and to open debate.",
  context:
    "Do not let McCarthy stand for the whole topic. The search for Communists began before him, and Democrats started it.",
  sections: [
    section(
      "fear",
      "What people were afraid of",
      ["NAT", "WOR"],
      [
        "Three shocks came within a year. In August 1949, the Soviet Union tested an atomic bomb, years earlier than expected. In October, Communists won the civil war in China. In June 1950, North Korea invaded the South. How could this have happened, people asked, unless someone had helped?",
        "Some people had. Klaus Fuchs, a British scientist at Los Alamos, had passed bomb secrets to Moscow. Julius and Ethel Rosenberg were convicted of spying and put to death in 1953. Records opened in the 1990s show that Julius did spy. The case against Ethel was much weaker.",
      ],
      "Events abroad made the danger at home seem greater than it was.",
    ),
    section(
      "hunting",
      "The search",
      ["PCE", "NAT"],
      [
        order(
          "How the search grew",
          "Put the steps in order.",
          [
            "Truman orders loyalty checks on federal workers.",
            "A House committee questions writers and actors in Hollywood.",
            "McCarthy claims to have a list of Communists in the State Department.",
            "McCarthy accuses the army.",
            "The Senate votes to condemn McCarthy.",
          ],
          "The years run from 1947 to 1954.",
        ),
        table(
          "Who did what?",
          ["Group", "What it did"],
          [
            [
              "The Truman administration",
              "Checked millions of workers for loyalty, and dismissed several thousand or let them resign",
            ],
            [
              "The House Un-American Activities Committee",
              "Asked witnesses, “Are you now or have you ever been a member of the Communist Party?”",
            ],
            ["Movie studios", "Kept a blacklist of people who would not be hired"],
            [
              "States, cities, and schools",
              "Made teachers and others sign loyalty oaths",
            ],
          ],
        ),
        "Being accused was often enough. Many people were punished for beliefs, for old friends, or for refusing to name others.",
      ],
      "Government, business, and schools all joined the search.",
    ),
    section(
      "backlash",
      "The end of McCarthy",
      ["PCE"],
      [
        "Joseph McCarthy, a senator from Wisconsin, never proved that a single person he named was a spy. His power came from fear. In 1954, he took on the army, and the hearings were on television for thirty-six days. About 20 million people watched. When he attacked a young lawyer, the army’s counsel, Joseph Welch, asked him, “Have you no sense of decency, sir, at long last?” The room applauded.",
        sort(
          "The first Red Scare or the second?",
          "Decide which one each fact belongs to.",
          ["After World War I", "After World War II"],
          [
            [
              "Attorney General Palmer orders raids on radicals.",
              0,
              "The raids came in 1919 and 1920.",
            ],
            [
              "Hollywood writers are blacklisted.",
              1,
              "The Hollywood Ten were cited in 1947.",
            ],
            [
              "Many of the targets are recent immigrants from Europe.",
              0,
              "Hundreds were sent out of the country.",
            ],
            [
              "Congressional hearings are shown on television.",
              1,
              "This helped to bring McCarthy down.",
            ],
            [
              "The Soviet Union has an atomic bomb.",
              1,
              "The danger seemed much greater the second time.",
            ],
          ],
        ),
      ],
      "Television showed the public how McCarthy worked.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Use it as evidence",
      body: "Opponents of civil rights and of unions often called their enemies Communists. A sign at a protest in Little Rock in 1959 read, “Race mixing is communism.”",
      transferQuestion:
        "How could you use the Red Scare as evidence in an essay about civil rights?",
      feedback:
        "You could show that Cold War fear worked in two directions. It gave segregationists a weapon, because the charge of communism could ruin a leader. It also pushed the government to act, because segregation hurt the nation’s image abroad. Using one fact on both sides is a good way to show complexity.",
      links: [
        {
          topicId: "apush-8-6",
          sectionId: "resistance",
          label: "Go to the resistance to desegregation",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8"],
});
