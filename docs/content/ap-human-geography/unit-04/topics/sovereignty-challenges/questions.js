import { bank as build, question, stimulus, table } from "../../../kit.js";

const groups = stimulus(
  table(
    "Two organizations (made up for practice)",
    ["Organization", "What members agree to"],
    [
      ["1", "Each will help to defend any member that is attacked"],
      [
        "2",
        "No tariffs on goods among its 30 members, which have 300 million people in all",
      ],
    ],
  ),
);

export const bank = build("4.9", [
  question(
    "up",
    1,
    "easy",
    "What is a supranational organization?",
    [
      [
        "A company that has offices and factories in several countries",
        "This is a transnational corporation.",
      ],
      ["A group of states that give up some power to work together", null],
      ["A region that wants to break away and form its own state", "This is separatism."],
      ["A national government that rules one people", "This is a national government."],
    ],
    "A",
    "“Supra-” means above. Its rules can apply to all of the member states.",
    "Is it above the state or below it?",
  ),
  question(
    "up",
    1,
    "easy",
    "Which organization is mainly a military alliance?",
    [
      ["ASEAN", "It is mainly about trade and cooperation in Southeast Asia."],
      ["The Arctic Council", "It concerns the environment and people of the Arctic."],
      ["The European Union", "It is mainly economic and political."],
      ["NATO", null],
    ],
    "C",
    "Members agree that an attack on one is an attack on all.",
    "The T stands for treaty. What did the members promise one another?",
  ),
  question(
    "down",
    1,
    "easy",
    "In 2011, the southern part of Sudan voted to leave and became South Sudan. What does this demonstrate?",
    [
      ["The breakup of a state through devolution", null],
      ["Neocolonialism", "No outside power took economic control."],
      ["The gerrymandering of voting districts", "This concerns voting districts."],
      ["Supranationalism", "No states joined together."],
    ],
    "B",
    "After decades of civil war between a mostly Arab and Muslim north and a south with many other groups, the state split.",
    "Did the state join something, or come apart?",
  ),
  question(
    "up",
    1,
    "medium",
    "How does membership in the European Union limit a state’s sovereignty?",
    [
      [
        "It must give up its own language in public life.",
        "The EU has 24 official languages.",
      ],
      [
        "It must have the same head of state as the other members.",
        "Members choose their own.",
      ],
      ["It must follow some rules made by the entire group.", null],
      ["It may not have a parliament of its own.", "Every member has one."],
    ],
    "A",
    "Members accept common rules on trade, competition, and the environment. In return, they get open markets and more influence.",
    "What does each member give up in exchange for what it gets?",
  ),
  question(
    "tools",
    1,
    "medium",
    "How can social media help both devolution and democratization?",
    [
      ["It makes everyone in a state agree.", "It often makes disagreements louder."],
      [
        "It lets a government know nothing about protests.",
        "Governments can watch it as well.",
      ],
      ["It prevents people from sharing a culture.", "It can help them to do so."],
      ["It allows people to organize and spread their message cheaply.", null],
    ],
    "C",
    "During the Arab Spring of 2010–2012, people used it to plan protests. Separatist groups use it to reach supporters.",
    "What did people need before, in order to reach thousands of others?",
  ),
  question(
    "up",
    2,
    "medium",
    "Which reason for joining together does Organization 2 in the table show?",
    [
      [
        "Defense against a common enemy",
        "Its members made no promise to defend one another.",
      ],
      ["Economies of scale through trade", null],
      ["The end of its members’ independence", "They remain sovereign states."],
      ["A shared religion and a shared history", "The table does not mention one."],
    ],
    "D",
    "With no tariffs among members, companies can sell to a market of 300 million people and produce at a lower cost.",
    "What can a factory do when it can sell to 300 million people rather than 10 million?",
    groups,
  ),
  question(
    "tools",
    5,
    "hard",
    "Which problem is hardest for one state to solve by itself?",
    [
      [
        "Repairing an old bridge in the middle of its capital",
        "The state controls the bridge.",
      ],
      ["Choosing its own flag, anthem, and holidays", "This is within its power."],
      ["Reducing air pollution that crosses borders", null],
      ["Opening more schools in the countryside", "This is a domestic matter."],
    ],
    "A",
    "Air does not stop at borders. Problems such as this one push states to work together, though they may have to accept rules made by others.",
    "Which one depends on what the neighbors do?",
  ),
  question(
    "down",
    5,
    "hard",
    "A student says, “Devolution and supranationalism are opposites, so they cannot happen in the same state.” Which example best refutes this claim?",
    [
      ["Belgium has strong regions and also belongs to the EU.", null],
      [
        "NATO has added more than a dozen members since 1999.",
        "This shows only one of the two.",
      ],
      ["Japan is a unitary state with a powerful capital.", "This shows neither one."],
      [
        "In 1991, the Soviet Union broke up into 15 states.",
        "This shows only one of the two.",
      ],
    ],
    "C",
    "Both take power from the central government. One moves it down to regions, and the other moves it up to a larger group.",
    "Identify one state in which power moves in both directions.",
  ),
]);
