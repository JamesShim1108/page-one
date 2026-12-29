// Original Page One lesson for CED Topic 8.2.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.2", {
  summary:
    "For almost fifty years, two nations with enough bombs to destroy the world never fought each other directly. How did the Cold War work?",
  minutes: 11,
  goals: [
    "Explain containment and the main tools it used.",
    "Explain how the Cold War moved between danger and calm.",
    "Name what stayed the same in American policy and what changed.",
  ],
  bigIdea:
    "The aim of American policy was to stop the spread of communism. The tools ranged from food and loans to armies and missiles, and tension rose and fell.",
  context:
    "Many questions ask about continuity and change in Cold War policy. Learn one early example, one from the 1960s, and one from the 1970s.",
  sections: [
    section(
      "containment",
      "Holding the line",
      ["WOR"],
      [
        table(
          "Three tools of containment, 1947–1949",
          ["Tool", "What it was", "Kind of help"],
          [
            [
              "Truman Doctrine",
              "A promise to aid nations that resist communism, first used in Greece and Turkey",
              "Money and weapons",
            ],
            ["Marshall Plan", "About $13 billion to rebuild western Europe", "Economic"],
            [
              "NATO",
              "An alliance in which an attack on one member is an attack on all",
              "Military",
            ],
          ],
        ),
        "The idea came from George Kennan, a diplomat in Moscow. The Soviet Union would push outward wherever it found a weak spot, he wrote, so the United States should meet that pressure each time with patience and firmness. In time, the Soviet system would soften or fall apart.",
      ],
      "Aid, loans, and alliances were meant to stop communism where it was.",
    ),
    section(
      "hot-and-cold",
      "When it turned hot",
      ["WOR"],
      [
        order(
          "From Berlin to Cuba",
          "Put the events in order.",
          [
            "The Soviet Union blocks the roads to West Berlin, and the Allies fly in food.",
            "The Soviet Union tests its first atomic bomb.",
            "North Korea invades South Korea.",
            "The Soviet Union puts the first satellite in space.",
            "Soviet missiles are found in Cuba.",
          ],
          "The years are 1948, 1949, 1950, 1957, and 1962.",
        ),
        "In Korea, American and South Korean troops, fighting for the United Nations, were almost pushed into the sea, and then almost reached China. China sent hundreds of thousands of soldiers. When General Douglas MacArthur called in public for a wider war, Truman dismissed him. The fighting stopped in 1953 near the line where it had begun.",
        "In October 1962, the two powers came closer to nuclear war than ever before or since. For thirteen days, American ships blocked Cuba while the leaders traded messages. The Soviet Union took its missiles out. The United States promised not to invade Cuba, and in secret it agreed to remove its own missiles from Turkey.",
      ],
      "The superpowers fought through other nations, and once came to the edge of war.",
    ),
    section(
      "detente",
      "A thaw",
      ["WOR"],
      [
        "After Cuba, both sides wanted to lower the risk. In 1963, they set up a direct line between the two capitals and banned nuclear tests in the air. In 1972, President Nixon went to China, which the United States had refused to recognize since 1949. China and the Soviet Union had become rivals, and Nixon used the split. The same year, he signed a treaty in Moscow to limit some missiles. This easing of tension was called détente.",
        sort(
          "Tension or thaw?",
          "Decide which way each event moved relations.",
          ["Raised tension", "Lowered tension"],
          [
            [
              "The Berlin Wall goes up in 1961.",
              0,
              "It stopped East Germans from leaving.",
            ],
            ["Nixon visits Beijing.", 1, "Trade and talks followed."],
            [
              "The two sides sign the SALT I treaty.",
              1,
              "It put limits on some kinds of missiles.",
            ],
            ["The Soviet Union invades Afghanistan in 1979.", 0, "This ended détente."],
            [
              "A hot line links Washington and Moscow.",
              1,
              "It was meant to prevent a war by mistake.",
            ],
          ],
        ),
      ],
      "Tension fell in the early 1970s and rose again at the end of the decade.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Continuity and change",
      body: "Truman spent money in Greece, Eisenhower relied on nuclear threats, Kennedy and Johnson sent advisers and troops, and Nixon talked.",
      transferQuestion: "What was the continuity across these five presidents?",
      feedback:
        "All of them wanted to limit Soviet power and thought that the United States had to lead. They differed over cost and method. A good thesis would put the change in methods beside the continuity in the goal.",
      links: [
        {
          topicId: "apush-7-14",
          sectionId: "wartime-meetings",
          label: "Review how the alliance broke",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "truman-1947"],
});
