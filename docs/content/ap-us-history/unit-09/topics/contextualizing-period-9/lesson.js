// Original Page One lesson for CED Topic 9.1.
import { order, section, sort, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("9.1", {
  summary:
    "From 1980 to today: a conservative turn, a world with one superpower, and a computer in every pocket. How do you study a period that has not ended?",
  minutes: 7,
  goals: [
    "Name three large shifts since 1980.",
    "Explain what in the 1970s prepared the way.",
    "Use context from Period 8 in an essay on Period 9.",
  ],
  bigIdea:
    "Since 1980, Americans have argued over the size of government, adjusted to a digital and global economy, and looked for a role in a world without the Soviet Union.",
  context:
    "This is the shortest unit, and it is a small part of the exam. No document-based question comes from it, because the DBQ stops at 1980. Learn the large causes well.",
  sections: [
    section(
      "three-shifts",
      "Three shifts",
      ["PCE", "WXT", "WOR"],
      [
        sort(
          "Which shift?",
          "Match each event with one of three shifts since 1980.",
          [
            "Politics turns to the right",
            "The economy goes digital and global",
            "A new role in the world",
          ],
          [
            [
              "Congress cuts income taxes in 1981.",
              0,
              "It was the center of Reagan’s program.",
            ],
            ["The Soviet Union breaks up.", 2, "The rival of forty years was gone."],
            ["Factory jobs move overseas.", 1, "Service jobs took their place."],
            [
              "American troops enter Afghanistan.",
              2,
              "The war on terrorism began there.",
            ],
            [
              "A Democratic president signs a law to limit welfare.",
              0,
              "Conservative ideas reached both parties.",
            ],
            ["Most families go online.", 1, "This took only about fifteen years."],
          ],
        ),
        "The shifts are connected. Trade agreements and the internet spread after the Cold War opened new markets. The loss of factory jobs then shaped elections.",
      ],
      "Politics, the economy, and foreign policy all changed direction.",
    ),
    section(
      "using-context",
      "What the 1970s left behind",
      ["PCE"],
      [
        order(
          "The road to 1980",
          "Put the events in order.",
          [
            "Barry Goldwater loses but builds a movement.",
            "Nixon resigns after Watergate.",
            "California voters cut property taxes.",
            "Iranian students take American hostages.",
            "Ronald Reagan is elected.",
          ],
          "The years are 1964, 1974, 1978, 1979, and 1980.",
        ),
        [
          "A period that is still going on",
          "Historians disagree more about recent events, because the results are not all in. Be careful with claims about what something “led to.” Say what the evidence shows so far.",
        ],
      ],
      "Inflation, distrust, and organizing prepared the way for 1980.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Look back",
      title: "An old question",
      body: "Hamilton and Jefferson argued over the power of the federal government in the 1790s. Cleveland, Roosevelt, Johnson, and Reagan each gave an answer of their own.",
      transferQuestion: "Why has this debate never been settled?",
      feedback:
        "Each generation has met a new problem, such as railroads, a depression, or poverty in the middle of plenty, and asked again who should solve it. Americans value both freedom from government and help from it. This is one of the best continuities to use on the exam, because you can support it from any period.",
      links: [
        {
          topicId: "apush-8-14",
          sectionId: "conservatives",
          label: "Review the rise of the right",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-9"],
});
