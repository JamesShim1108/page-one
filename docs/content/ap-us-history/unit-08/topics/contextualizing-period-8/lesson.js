// Original Page One lesson for CED Topic 8.1.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.1", {
  summary:
    "In 1945, the United States was the richest and strongest nation on Earth. The next thirty-five years were an argument over how to use that strength, abroad and at home.",
  minutes: 8,
  goals: [
    "Explain how World War II set up the period that followed.",
    "Name the three threads of the period and connect them.",
    "Write context for an essay on the Cold War or on civil rights.",
  ],
  bigIdea:
    "From 1945 to 1980, the Cold War, a long economic boom, and movements for equal rights shaped one another. By the end, confidence in government had given way to doubt.",
  context:
    "The unit is large. When a question gives you a date, ask first which president was in office and what was happening in the Cold War.",
  sections: [
    section(
      "what-1945-left",
      "What 1945 left behind",
      ["WOR", "WXT"],
      [
        "The war had ruined Europe and much of Asia, and it had doubled American production. It also left two powers with very different systems facing each other across a divided Germany.",
        "At home, veterans came back to the G.I. Bill, which paid for college and backed loans for houses. Black veterans came back to Jim Crow. Both facts would matter for the next thirty years.",
      ],
      "The war left power, prosperity, and unfinished business.",
    ),
    section(
      "three-threads",
      "Three threads",
      ["WOR", "PCE", "SOC"],
      [
        sort(
          "Which thread?",
          "Match each event with a thread of the period.",
          ["The Cold War", "Rights and liberalism", "The boom and mass culture"],
          [
            [
              "The United States joins NATO.",
              0,
              "It was the first peacetime alliance since the 1700s.",
            ],
            [
              "Levittown sells its first houses.",
              2,
              "Mass-produced suburbs came with the boom.",
            ],
            [
              "Congress passes the Voting Rights Act.",
              1,
              "This was one of the high points of 1960s liberalism.",
            ],
            [
              "American troops fight in Korea.",
              0,
              "Containment turned into a shooting war.",
            ],
            [
              "Nine homes in ten have a television.",
              2,
              "Three networks spoke to the whole nation.",
            ],
            ["Medicare begins.", 1, "The Great Society added to the New Deal."],
          ],
        ),
        "The threads touch. The Cold War made segregation an embarrassment abroad. Prosperity paid for the Great Society. Vietnam ate up its money and its support.",
      ],
      "Each thread pulls on the others.",
    ),
    section(
      "using-context",
      "Context for two essays",
      ["SOC", "WOR"],
      [
        table(
          "What came before?",
          ["Essay topic", "Useful context"],
          [
            [
              "The civil rights movement",
              "Black service in World War II, the Great Migration, and the growth of the NAACP",
            ],
            [
              "American policy in the Cold War",
              "The failure to stop aggression in the 1930s, and the ruin of Europe in 1945",
            ],
          ],
        ),
        order(
          "Five presidents, five moments",
          "Put the events in order.",
          [
            "Truman announces that the nation will help free peoples resist communism.",
            "Eisenhower sends troops to Little Rock.",
            "Kennedy faces the Soviet Union over missiles in Cuba.",
            "Johnson signs the law that creates Medicare.",
            "Nixon resigns.",
          ],
          "The years are 1947, 1957, 1962, 1965, and 1974.",
        ),
      ],
      "Good context names a cause that came first.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Look back",
      title: "The lesson of the 1930s",
      body: "Many leaders of the 1940s and 1950s thought that war had come because Britain, France, and the United States had not stopped Hitler early.",
      transferQuestion:
        "How might this belief have shaped American policy in Korea and Vietnam?",
      feedback:
        "Leaders who thought that giving way to Hitler had caused a world war were quick to see each Communist advance as another test. This helps to explain why they sent troops to places that few Americans knew. Critics said that the comparison was wrong, because Vietnam was not Germany.",
      links: [
        { topicId: "apush-7-11", sectionId: "staying-out", label: "Review the 1930s" },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8"],
});
