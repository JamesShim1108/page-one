// Original practice questions for Topic 3.13. q-numbered items are topic practice.
import { topicBank } from "../../../kit.js";

export const bank = topicBank("3.13", [
  {
    id: "q01",
    s: "politics-and-government",
    sub: "5.A",
    r: "continuity",
    kc: ["KC-3.1", "KC-3.2.II"],
    q: "Which of the following was a continuity in American government between 1754 and 1800?",
    right:
      "Colonial assemblies became state legislatures, and traditions of local self-government continued",
    at: 1,
    wrong: [
      [
        "The Crown continued to appoint the governors of the states and to approve the laws that they passed",
        "The Crown's authority over the states ended with independence.",
      ],
      [
        "Parliament continued to tax the states and to regulate their trade after the Treaty of Paris",
        "Parliament's authority ended with independence.",
      ],
      [
        "Hereditary rulers continued to hold the highest offices in the national and state governments",
        "The new governments were republics without hereditary rulers.",
      ],
    ],
    why: "Colonists carried their experience of elected assemblies into the new state governments.",
    d: "The “Crown-appoints” choice is plausible because royal governors had been common in the colonies, but independence ended that practice.",
  },
  {
    id: "q02",
    s: "politics-and-government",
    sub: "5.A",
    r: "continuity",
    kc: ["KC-3.2", "KC-3.2.II"],
    q: "Which of the following was a major change in American government between 1754 and 1800?",
    right:
      "Colonists who had been subjects of a monarch built republics with written constitutions",
    at: 0,
    wrong: [
      [
        "Colonists who had been governed by assemblies placed all power in the hands of a single executive",
        "States gave the most power to legislatures, and the Constitution divided power among three branches.",
      ],
      [
        "Colonists who had been governed by Parliament chose a permanent monarch to rule the new nation",
        "Americans rejected monarchy.",
      ],
      [
        "Colonists who had held no elections began voting for their leaders for the first time in 1789",
        "Colonists had elected their assemblies for generations.",
      ],
    ],
    why: "The Revolution replaced rule by a king and Parliament with republican governments based on written constitutions.",
    d: "The “single-executive” choice is plausible because the Constitution created a president, but it divided power among three branches.",
  },
  {
    id: "q03",
    s: "society-and-ideas",
    sub: "5.A",
    r: "continuity",
    kc: ["KC-3.2.I", "KC-3.2.III.i"],
    q: "Which of the following was a continuity in American society from the colonial period to 1800?",
    right:
      "Slavery remained legal and grew in the South, despite the Revolution's ideals of liberty",
    at: 3,
    wrong: [
      [
        "Slavery had ended in every state by 1800, as the Declaration of Independence had required",
        "Slavery continued in the South and the Declaration did not require its end.",
      ],
      [
        "Women gained the right to vote in every state by 1800, because of their role in the Revolution",
        "Women could not vote in most states.",
      ],
      [
        "Property requirements for voting were abolished in every state by 1800, as republican ideals required",
        "Property qualifications remained common.",
      ],
    ],
    why: "The Revolution inspired antislavery action in the North, yet slavery remained central to the Southern economy and grew with cotton.",
    d: "The “slavery-ended” choice is plausible because the northern states did act, but slavery continued across the South.",
  },
  {
    id: "q04",
    s: "how-to-reason",
    sub: "1.B",
    kc: ["KC-3.1", "KC-3.2"],
    q: "Which of the following would be the strongest claim about continuity and change in Period 3?",
    right:
      "Independence changed the form of government, but slavery and property qualifications continued, limiting the Revolution's effects",
    at: 2,
    wrong: [
      [
        "The Revolution changed nothing, because the colonists already had governments and elected assemblies before independence began",
        "This overlooks changes such as republican government and the Constitution.",
      ],
      [
        "The Revolution changed everything in American society, including the status of enslaved people, of women, and of Native nations",
        "This overlooks the limits of the Revolution for enslaved people and women.",
      ],
      [
        "The colonists were loyal to Britain until 1776, and then they suddenly became a united nation",
        "This overlooks the earlier colonial resistance and the later divisions within the new nation.",
      ],
    ],
    why: "A strong claim names both the change and the continuity and explains the limits of change.",
    d: "The “changed-nothing” choice is plausible because some patterns continued, but it ignores the major changes in government.",
  },
  {
    id: "q05",
    s: "politics-and-government",
    sub: "5.A",
    r: "continuity",
    kc: ["KC-3.2.II"],
    q: "Which of the following represents a continuity in voting in the states during the Revolutionary era?",
    right:
      "Property requirements for voting remained common, and women could not vote in most states",
    at: 1,
    wrong: [
      [
        "Voting was extended to all adult residents of the states, regardless of property or sex",
        "Voting remained limited in most states.",
      ],
      [
        "Voting was limited to members of the established church in each state, as in the colonial period",
        "Many states ended religious tests and official churches.",
      ],
      [
        "Voting for members of Congress was controlled by the king, who appointed the Senate",
        "Senators were chosen by state legislatures.",
      ],
    ],
    why: "Republican ideals did not immediately produce universal suffrage, and property qualifications continued in most states.",
    d: "The “all-residents” choice is plausible because the Revolution encouraged ideas of democracy, but voting rights remained limited.",
  },
  {
    id: "q06",
    s: "society-and-ideas",
    sub: "5.A",
    r: "continuity",
    kc: ["KC-3.3.I"],
    q: "Which of the following was a continuity in the experience of American Indians from 1754 to 1800?",
    right:
      "Native nations kept losing land as settlers moved west, and allied with outside powers to resist",
    at: 0,
    wrong: [
      [
        "Native nations gained control of the land east of the Appalachians through treaties with the Congress",
        "Native nations lost land and did not gain control of the East.",
      ],
      [
        "Native nations avoided all conflict with settlers by moving to the Pacific coast in large numbers",
        "Native nations resisted and fought to keep their lands.",
      ],
      [
        "Native nations became citizens of the United States with the right to vote after the Constitution",
        "Native people were not citizens under the Constitution.",
      ],
    ],
    why: "Settlers continued to move into Native lands, from the Proclamation of 1763 through the Treaty of Greenville.",
    d: "The “land-gain” choice is plausible because treaties were signed, but treaties more often transferred land to the United States.",
  },
  {
    id: "q07",
    s: "society-and-ideas",
    sub: "5.A",
    r: "continuity",
    kc: ["KC-3.3.II"],
    q: "Which of the following was a continuity in the international position of North America from 1754 to 1800?",
    right:
      "European powers remained in North America, which challenged the nation's borders and trade",
    at: 2,
    wrong: [
      [
        "European powers withdrew from North America after 1763, which ended all disputes over borders",
        "European powers remained present after 1763 and after 1783.",
      ],
      [
        "Spain and Britain became allies of the United States and ended their claims in North America",
        "Spain and Britain kept claims and forts that created conflicts with the United States.",
      ],
      [
        "France regained control of the Ohio Valley, which restored the French trade networks",
        "France gave up its claims east of the Mississippi in 1763.",
      ],
    ],
    why: "Europe remained a factor from the Seven Years' War through the 1790s, when the United States dealt with Britain and Spain on borders and with Britain and France on trade.",
    d: "The “withdrawal” choice is plausible because France left the East, but Britain and Spain stayed.",
  },
  {
    id: "q08",
    s: "politics-and-government",
    sub: "5.B",
    r: "causation",
    kc: ["KC-3.2.II"],
    q: "Which of the following best explains why the Constitution of 1787 can be seen as both a change and a continuity?",
    right:
      "It strengthened the national government while keeping republican government and separated powers",
    at: 3,
    wrong: [
      [
        "It ended the power of the states and restored a system in which a king chose the national officials",
        "The Constitution kept the states and rejected monarchy.",
      ],
      [
        "It copied the Articles of Confederation without any changes in the structure or powers of the government",
        "The Constitution changed the structure and powers of the national government.",
      ],
      [
        "It gave all power to the Congress and eliminated both the president and the national courts",
        "The Constitution created a president and a national court system.",
      ],
    ],
    why: "The Constitution changed the structure and powers of the national government, while it preserved republican principles and limits on power.",
    d: "The “copied-Articles” choice is plausible because the Constitution kept some features, but it made important changes.",
  },
  {
    id: "q09",
    s: "how-to-reason",
    sub: "5.B",
    r: "causation",
    kc: ["KC-3.1.II", "KC-3.2"],
    q: "Which of the following best explains why the American independence movement had effects on society beyond politics?",
    right:
      "Revolutionary ideals of liberty and equality led people to question slavery and inherited privilege",
    at: 1,
    wrong: [
      [
        "British officials required the new states to reform their societies as a condition of the peace treaty of 1783",
        "The treaty did not require social reforms.",
      ],
      [
        "The Constitution required the states to adopt laws ending slavery and giving women the vote",
        "The Constitution did not require these changes.",
      ],
      [
        "The war ended all inequalities, and the new nation therefore needed no further reforms",
        "Many inequalities continued after the war.",
      ],
    ],
    why: "The language of the Revolution encouraged groups to ask whether its ideals applied to them.",
    d: "The “Constitution” choice is plausible because it shaped later reforms, but it did not require these changes.",
  },
]);
