// Original practice questions for Topic 3.1. q-numbered items are topic practice.
import { topicBank } from "../../../kit.js";

export const bank = topicBank("3.1", [
  {
    id: "q01",
    s: "colonies-in-1754",
    sub: "4.A",
    kc: ["KC-3.1.I"],
    q: "Which of the following best describes the British colonies in North America in 1754?",
    right:
      "Growing, self-governing colonies that were expanding into the interior and meeting French and Native claims",
    at: 2,
    wrong: [
      [
        "Small, struggling settlements that depended on Britain for nearly all of their government and defense",
        "By 1754 the colonies had elected assemblies and a rapidly growing population.",
      ],
      [
        "A united federation of colonies with a common legislature that governed all colonial affairs from the city of Philadelphia",
        "The colonies had separate governments, and a plan of union proposed at Albany in 1754 was not approved.",
      ],
      [
        "Isolated coastal colonies with no contact with American Indian nations or with French settlements",
        "Colonists were expanding into the interior and trading and competing with Native nations and the French.",
      ],
    ],
    why: "By 1754 the colonies were growing, they governed themselves through assemblies, and their expansion brought them into conflict with France and Native nations in the interior.",
    d: "The “dependence” choice is plausible because Britain still ruled the colonies, but colonial assemblies already handled taxes and local government.",
  },
  {
    id: "q02",
    s: "colonies-in-1754",
    sub: "1.A",
    kc: ["KC-3.1.I"],
    q: "The competition among Britain, France, and American Indians for economic and political advantage in North America culminated in which of the following?",
    right:
      "The Seven Years' War, which Britain won and which removed France from eastern North America",
    at: 0,
    wrong: [
      [
        "King George's War, which ended with Britain returning the fortress of Louisbourg to France in 1748",
        "King George's War was an earlier conflict that ended without settling the contest for the interior.",
      ],
      [
        "King Philip's War, in which Native nations in New England attacked English towns in the 1670s",
        "King Philip's War occurred in New England nearly a century earlier.",
      ],
      [
        "The American Revolution, in which French and British forces fought over the Ohio River Valley",
        "The Revolution was a war between Britain and its colonies, and it came after the Seven Years' War.",
      ],
    ],
    why: "The rivalry over the interior led to the Seven Years' War, in which Britain defeated France and its Native allies.",
    d: "King George's War is the closest incorrect choice because it was also an imperial conflict, but the Seven Years' War is the one that decided the contest.",
  },
  {
    id: "q03",
    s: "control-and-self-government",
    sub: "5.B",
    r: "causation",
    kc: ["KC-3.1", "KC-3.1.II"],
    q: "Which of the following best explains why British attempts to tighten control over the colonies after 1763 led to resistance?",
    right:
      "Colonists who had long governed themselves through assemblies saw new taxes and controls as threats to their rights",
    at: 3,
    wrong: [
      [
        "Colonial leaders had already decided in 1763 to seek independence and used new taxes as a pretext",
        "Most colonists first sought to protect their rights as British subjects, not independence.",
      ],
      [
        "British officials had banned all colonial trade with the Caribbean, which ended the colonial economy",
        "Britain regulated trade, but it did not end the colonial economy.",
      ],
      [
        "The colonies wanted Parliament to take over their government because their assemblies had failed",
        "Colonial assemblies had a long record of governing, and colonists wanted to keep them.",
      ],
    ],
    why: "Colonists expected to govern themselves and tax themselves through their assemblies, so measures imposed from London collided with long-held expectations.",
    d: "The “independence” choice is plausible because the resistance ended in independence, but in 1763 colonists were still claiming the rights of British subjects.",
  },
  {
    id: "q04",
    s: "colonies-in-1754",
    sub: "1.B",
    kc: ["KC-3.1.I"],
    q: "Which of the following was a long-term consequence of Britain's victory in the Seven Years' War?",
    right:
      "Britain gained a large empire and a large debt, which led it to seek revenue and tighter control over the colonies",
    at: 1,
    wrong: [
      [
        "France kept its claims east of the Mississippi River, so colonists remained dependent on British protection",
        "France gave up Canada and its claims east of the Mississippi in 1763.",
      ],
      [
        "Britain cut its military spending in North America, which left the colonies free of British regulation",
        "Britain kept troops in North America and tried to increase its regulation of the colonies.",
      ],
      [
        "American Indian nations gained a powerful European ally that helped them keep control of the interior",
        "Native nations lost the French as a counterweight to British expansion.",
      ],
    ],
    why: "Victory removed France but left Britain with new costs, so officials looked to the colonies for revenue and enforcement of imperial rules.",
    d: "The “reduced-spending” choice is plausible because Britain wanted to save money, but it responded by taxing the colonies rather than ending control.",
  },
  {
    id: "q05",
    s: "building-a-republic",
    sub: "4.B",
    kc: ["KC-3.2.II"],
    q: "The writing of the Constitution in 1787 is best understood in the context of which of the following?",
    right:
      "Problems under the Articles of Confederation, such as war debt, trade disputes, and Shays' Rebellion",
    at: 2,
    wrong: [
      [
        "A plan by Britain to reorganize the American state governments after the Treaty of Paris of 1783 ended the war",
        "The Treaty of Paris recognized independence, and Americans designed their own government.",
      ],
      [
        "Demands from the western settlers that their territories be given power over the eastern states",
        "Western settlers wanted better access to markets and protection, not control over the East.",
      ],
      [
        "Public demand for a king to replace the elected legislatures that had governed the states",
        "Americans were committed to republican government and rejected monarchy.",
      ],
    ],
    why: "Many leaders concluded that the Articles gave Congress too little power to handle the nation's debts, trade, and order, so they met in Philadelphia.",
    d: "The “Treaty of Paris” choice is plausible because the treaty ended the war, but it did not shape the design of the new government.",
  },
  {
    id: "q06",
    s: "building-a-republic",
    sub: "5.A",
    r: "continuity",
    kc: ["KC-3.2.II", "KC-3.2.III.i"],
    q: "Which of the following was a continuity from the colonial period into the early republic?",
    right: "Slavery remained legal and economically important in much of the South",
    at: 0,
    wrong: [
      [
        "Colonial governors appointed by the Crown continued to hold executive power in the new states",
        "Most states limited their governors and removed the Crown's power to appoint them.",
      ],
      [
        "Parliament continued to regulate trade among the states under the Navigation Acts",
        "Parliament no longer governed the states after independence.",
      ],
      [
        "The national government continued to collect taxes directly from the colonists as it had since 1764",
        "Parliament's taxes ended with independence, and the Articles gave Congress no power to tax citizens.",
      ],
    ],
    why: "The Revolution ended Crown rule, but it left slavery in place, and slavery remained central to the economy of the South.",
    d: "The “governor” choice is plausible because states kept executives, but the Crown's appointment of governors ended.",
  },
  {
    id: "q07",
    s: "building-a-republic",
    sub: "1.A",
    kc: ["KC-3.2.III.i"],
    q: "Which of the following developments in the 1790s reflected disagreement over the power of the national government, economic policy, and foreign policy?",
    right:
      "The formation of the first political parties, Federalists and Democratic-Republicans",
    at: 1,
    wrong: [
      [
        "The creation of the Articles of Confederation as the first government for the newly independent states",
        "The Articles were adopted in the 1770s and went into force in 1781.",
      ],
      [
        "The settlement of Jamestown as the first permanent English colony in North America",
        "Jamestown was founded in 1607, long before the 1790s.",
      ],
      [
        "The passage of the Stamp Act as a tax on printed materials in the colonies",
        "The Stamp Act was passed in 1765, before independence.",
      ],
    ],
    why: "Leaders disagreed about federal power, the economy, and relations with Britain and France, and the disagreements produced the first two parties.",
    d: "The “Articles” choice is plausible because it involved the power of the national government, but it belonged to the 1780s.",
  },
  {
    id: "q08",
    s: "building-a-republic",
    sub: "5.B",
    r: "causation",
    kc: ["KC-3.3", "KC-3.3.II"],
    q: "Which of the following best explains why the new United States had difficulty protecting its borders and trade in the 1780s and 1790s?",
    right:
      "British and Spanish power remained in North America, and Britain and France disrupted American shipping",
    at: 3,
    wrong: [
      [
        "France had taken over the Ohio country and refused to allow Americans to travel west of the Appalachians",
        "France had given up its claims east of the Mississippi in 1763.",
      ],
      [
        "American Indian nations had united into a single nation that controlled the Atlantic coast and the ports",
        "Native nations resisted expansion in the interior but did not control the coast.",
      ],
      [
        "The Constitution forbade the national government from making treaties or conducting foreign policy",
        "The Constitution gave the national government power over treaties and foreign affairs.",
      ],
    ],
    why: "Britain kept forts in the Northwest, Spain controlled New Orleans and the lower Mississippi, and the wars of the French Revolution threatened neutral trade.",
    d: "The “France” choice is plausible because France was involved in the 1790s, but its involvement was at sea, not in the Ohio country.",
  },
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "control-and-self-government",
    sub: "1.B",
    lo: "A",
    kc: ["KC-3.1", "KC-3.1.II"],
    q: "Which of the following shows the order in which colonial resistance developed between 1763 and 1776?",
    right:
      "Petitions and boycotts, then armed conflict, then a declaration of independence",
    at: 1,
    wrong: [
      [
        "Armed conflict, then petitions and boycotts, then a declaration of independence",
        "Colonists protested for years before the fighting began.",
      ],
      [
        "A declaration of independence, then petitions and boycotts, then armed conflict",
        "Independence was the last step, not the first.",
      ],
      [
        "Petitions and boycotts, then a declaration of independence, then armed conflict",
        "Fighting began in 1775, and independence was declared in 1776.",
      ],
    ],
    why: "Protest began peacefully, turned to fighting in 1775, and led to independence in 1776.",
    d: "The choice that puts independence before the fighting reverses 1775 and 1776.",
    near: 3,
  },
]);
