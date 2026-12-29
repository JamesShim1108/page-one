import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "From printed letters to phone alerts: how presidents go around Congress and talk to you.",
  minutes: 5,
  learningGoals: [
    "2.7.A Explain how communication technology has changed the president’s relationship with the national constituency and the other branches.",
  ],
  bigIdea:
    "Congress has 535 voices. The president has one. When everyone is listening to one voice, it can set the subject.",
  context:
    "Persuasion was one of the informal powers in Topic 2.4. This topic asks how technology has made it stronger.",
  sections: [
    section(
      "tools",
      "New tools, larger rooms.",
      [
        order(
          "Reaching the public",
          "Put these in the order in which they first happened.",
          [
            "Lincoln speaks for about two minutes at Gettysburg, and newspapers print his words",
            "Theodore Roosevelt calls the presidency a “bully pulpit”",
            "Franklin Roosevelt speaks into living rooms by radio in his “fireside chats”",
            "John F. Kennedy answers reporters live on television",
            "Presidents post messages that reach millions of phones in seconds",
          ],
          "Each step let presidents reach more people, faster, with fewer others in between.",
        ),
        "The Gettysburg Address (1863), one of the course’s required documents, shows what words from a president can do. Lincoln gave the war a larger meaning: a test of whether a nation built on equality could last. He asked for no law, and he changed how people saw what they were fighting for.",
      ],
      "Each new tool put fewer people between the president and the public.",
    ),
    section(
      "agenda",
      "Setting the agenda.",
      [
        "“Bully” meant “excellent” in 1900. A bully pulpit is an excellent place from which to preach. When a president talks about one problem for a week, reporters cover it, voters ask about it, and members of Congress have to answer.",
        "The Constitution says that the president shall give Congress information on the state of the Union “from time to time.” For more than a century, it was mostly a written report. Now it is an evening speech on national television. The audience in the room is Congress. The audience that matters is at home.",
        table(
          "How it puts pressure on Congress",
          ["Step", "What happens"],
          [
            ["1", "The president speaks to the public about a bill"],
            ["2", "Voters call and write to their members of Congress"],
            ["3", "Members worry about the next election"],
            ["4", "Some of them change their votes"],
          ],
        ),
      ],
      "Set the subject, and let voters do the pushing.",
    ),
    section(
      "limits",
      "Fast is not always strong.",
      [
        "Social media lets a president answer events in minutes. It also spreads mistakes in minutes. And since people can choose what they see, a president may reach mostly those who already agree.",
        sort(
          "Help or harm?",
          "For the president’s influence, is each one more of a help or a limit?",
          ["Help", "Limit"],
          [
            [
              "A speech is shown live on every network.",
              0,
              "It reaches people of all views.",
            ],
            [
              "Voters read only news that they agree with.",
              1,
              "The message does not reach the rest.",
            ],
            ["A post answers a rumor within five minutes.", 0, "It is fast."],
            ["A careless post angers an important senator.", 1, "It costs a vote."],
          ],
        ),
        [
          "Persuasion still has to work",
          "A popular president can move Congress. An unpopular one can speak every day and change nothing. The pulpit is only as strong as the preacher.",
        ],
      ],
      "Reaching people is not the same as persuading them.",
    ),
  ],
  terms: {
    "Bully pulpit":
      "The president’s position as a place from which to speak and be heard by everyone.",
    "Agenda setting":
      "Shaping which issues the public and the government pay attention to.",
    "State of the Union":
      "The president’s yearly address to Congress about the nation and its needs.",
    "Fireside chats":
      "Franklin Roosevelt’s radio talks to the public in the 1930s and 1940s.",
  },
  connections: [
    {
      type: "Primary source",
      title: "A sentence to know",
      body: "Lincoln ended the Gettysburg Address with the hope “that government of the people, by the people, for the people, shall not perish from the earth.” Newspapers across the country printed it.",
      transferQuestion: "Which democratic ideal from Unit 1 does this phrase express?",
      feedback:
        "It expresses popular sovereignty, or the idea that a government’s power comes from the people. It also fits republicanism, because the government acts for them.",
    },
  ],
  sourceIds: ["clarifications", "fiveable-2"],
});
