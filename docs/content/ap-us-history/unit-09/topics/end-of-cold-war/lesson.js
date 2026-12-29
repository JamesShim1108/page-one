// Original Page One lesson for CED Topic 9.3.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("9.3", {
  summary:
    "The Berlin Wall fell because of a crowd, a mistake at a press conference, and forty years of history. Who gets the credit?",
  minutes: 8,
  goals: [
    "Explain Reagan’s policy toward the Soviet Union.",
    "Weigh the causes of the end of the Cold War.",
    "Describe the American role in the world in the 1990s.",
  ],
  bigIdea:
    "American pressure and diplomacy mattered. So did a failing Soviet economy, a reforming leader, and brave people in eastern Europe. The victory left the United States powerful and unsure of its purpose.",
  context:
    "Never give a single cause. The CED lists three: American military spending, Reagan’s diplomacy, and change inside the Soviet bloc.",
  sections: [
    section(
      "pressure",
      "Pressure, then talks",
      ["WOR"],
      [
        "Reagan came to office saying that the Soviet Union was an “evil empire.” He raised military spending, sent weapons to people who were fighting Communist governments in Afghanistan and Nicaragua, and announced a plan for a shield against missiles in space. When Congress banned aid to the rebels in Nicaragua, his staff paid for it in secret with money from weapons sold to Iran. This was the Iran-Contra affair.",
        "In 1985, Mikhail Gorbachev became the leader of the Soviet Union. Reagan met him four times in three years. In 1987, the two men signed a treaty that destroyed every one of their medium-range missiles.",
      ],
      "Reagan moved from harsh words to a real agreement.",
    ),
    section(
      "why-it-ended",
      "Why it ended",
      ["WOR"],
      [
        order(
          "1985 to 1991",
          "Put the events in order.",
          [
            "Gorbachev begins to open and reform the Soviet system.",
            "Poland holds a partly free election, and Communists lose.",
            "The Berlin Wall is opened.",
            "Germany is united.",
            "The Soviet Union breaks up into fifteen nations.",
          ],
          "Poland voted in June 1989, and the wall opened in November.",
        ),
        sort(
          "Which kind of cause?",
          "Sort the causes.",
          ["American policy", "Inside the Soviet bloc"],
          [
            [
              "The Soviet economy cannot feed and supply its people.",
              1,
              "Oil prices had also fallen.",
            ],
            [
              "The United States spends far more on defense.",
              0,
              "The Soviet Union could not keep up.",
            ],
            [
              "Workers in Poland form a free union called Solidarity.",
              1,
              "It won the election of 1989.",
            ],
            [
              "Reagan and Gorbachev sign a treaty.",
              0,
              "Trust made it easier for Gorbachev to cut his army.",
            ],
            [
              "Gorbachev refuses to send tanks to stop the protests.",
              1,
              "In 1956 and 1968, earlier leaders had done so.",
            ],
          ],
        ),
      ],
      "Pressure from outside met collapse from within.",
    ),
    section(
      "after",
      "One superpower",
      ["WOR"],
      [
        "In 1990, Iraq invaded Kuwait. President George H. W. Bush built a group of more than thirty nations and drove the Iraqi army out in early 1991. He spoke of a “new world order.”",
        table(
          "American forces abroad in the 1990s",
          ["Place", "Purpose"],
          [
            ["Kuwait and Iraq, 1991", "To undo an invasion"],
            ["Somalia, 1992–1994", "To protect food for starving people"],
            ["Bosnia, 1995, and Kosovo, 1999", "To stop the killing of civilians"],
          ],
        ),
        "In 1994, the United States did not act while about 800,000 people were murdered in Rwanda. President Clinton later called this one of his greatest regrets. With no Soviet Union to contain, Americans argued over when to use force, and for whom.",
      ],
      "Without a rival, the question became when to step in.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Weigh the causes",
      body: "Some writers say that Reagan won the Cold War. Others give the credit to Gorbachev, or to the people of Poland and East Germany.",
      transferQuestion:
        "How would you write a thesis that gives credit to more than one cause and still takes a position?",
      feedback:
        "Try “Although American pressure raised the cost of the Cold War, Gorbachev’s decision not to use force was the more important cause of its peaceful end, because earlier protests had been crushed.” The sentence names two causes, ranks them, and gives a reason.",
      links: [{ topicId: "apush-8-2", sectionId: "detente", label: "Review détente" }],
    },
  ],
  sourceIds: ["fiveable-apush-unit-9", "reagan-1987"],
});
