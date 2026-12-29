// Primary-source excerpts and Page One practice passages used as stimuli in
// AP U.S. History questions, SAQs, and DBQs. One record per source; questions
// import it so a correction reaches every use. The rules are the same as World
// History's excerpts.js (see handbook/ap-practice.md and handbook/ap-us-history.md):
//
// - Text quotations (`medium` omitted) copy a public-domain edition exactly and
//   register their ID prefix in scripts/lib/excerpt-sources.mjs.
// - Images (`medium: "image"`) are cartoons, posters, photographs, paintings,
//   or maps listed in this course's assets.js, with `alt`, `description`, and an
//   archive `citation` such as a Library of Congress call number.
// - Data tables (`medium: "table"`) give `caption`, `columns`, and `rows`.
// - Every record names its CED key concept or source record in `source` and a
//   `ced_review` of "pending" or "complete".
// - Practice passages (`sourceType: "original"`) are written by Page One to
//   summarize how historians describe a development. They are labeled as such
//   when shown and are never presented as quotations.
//
// Paired sources (two historians, or two primary voices) are two records used
// together in one set's stimulusBlocks.

export const excerpts = {
  originalNativeSocieties: {
    id: "original-native-societies",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 1.2, KC-1.1.I: Different native societies adapted to and transformed their environments through innovations in agriculture, resource use, and social structure",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing how historians describe Native American societies before European contact",
    text: "Before 1491, Native peoples across North America lived in societies shaped by the land they used. In the Southwest, the spread of maize from present-day Mexico supported farming villages, irrigation, and growing differences in social roles. On the Great Plains and in the Great Basin, where water was scarce, many groups moved with the seasons to hunt, gather, and trade. In the Northeast and the Mississippi River Valley, societies combined farming with hunting and gathering and built permanent villages. Along the Pacific Northwest coast, communities lived well on fish and other resources of the ocean without relying on farming.\n\nHistorians note that these societies did more than adjust to their surroundings. Farmers cleared and burned land, built irrigation systems, and carried crops from one region to another, so Native peoples also reshaped their environments.",
  },
  originalVoyagesTable: {
    id: "original-voyages-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 1.3, KC-1.2.I.A: European efforts to explore and conquer the New World stemmed from a search for wealth, competition, and a desire to spread Christianity",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of European exploration",
    caption: "Selected European voyages of exploration, 1488–1534",
    columns: ["Year", "Explorer", "Sponsoring kingdom", "Region reached"],
    rows: [
      ["1488", "Bartolomeu Dias", "Portugal", "Southern tip of Africa"],
      ["1492", "Christopher Columbus", "Spain", "Caribbean islands"],
      ["1497", "John Cabot", "England", "Coast of North America"],
      ["1498", "Vasco da Gama", "Portugal", "India"],
      ["1524", "Giovanni da Verrazzano", "France", "Atlantic coast of North America"],
      ["1534", "Jacques Cartier", "France", "Gulf of St. Lawrence"],
    ],
    citation: "Compiled by Page One; see the Topic 1.3 reading.",
  },
  originalColumbianExchange: {
    id: "original-columbian-exchange",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 1.4, KC-1.2.II.A: Spanish conquest was accompanied by deadly epidemics and by the introduction of crops and animals",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing how historians describe the Columbian Exchange",
    text: "The Columbian Exchange did not affect the two sides of the Atlantic equally. In Europe, potatoes and maize gave farmers more food from the same land, and silver from mines in Mexico and the Andes enriched monarchs and merchants. In the Americas, smallpox and other Old World diseases spread among peoples with no earlier exposure to them, and in many regions most of the population died within a few generations.\n\nHistorians differ about how much weight to give disease in explaining Spanish conquest. Some argue that epidemics did more than weapons to make conquest possible. Others emphasize that Spanish forces also relied on Indigenous allies who opposed Aztec rule, and on rivalries that already divided Native peoples. Most agree, however, that the Exchange transformed the Americas more suddenly than it transformed Europe.",
  },
  originalSpanishLabor: {
    id: "original-spanish-labor",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 1.5, KC-1.2.II.B, KC-1.2.II.C, and KC-1.2.II.D: the encomienda, enslaved African labor, and the Spanish caste system",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing how historians describe labor and rank in the Spanish empire",
    text: "By the late 1500s, the silver mines of Potosí in the Andes and Zacatecas in Mexico were among the most valuable in the world. Spanish officials adapted the labor draft of the Inca, called the mita, to supply thousands of Native workers to the mines, and colonists who held encomienda grants received labor and tribute from Native villages. As epidemics reduced Native populations, colonists imported growing numbers of enslaved Africans to work on sugar plantations and in mines.\n\nSpanish officials also ranked the empire's people by ancestry. Peninsulares, born in Spain, held the highest offices, and criollos, born in the Americas, held wealth and land but were largely shut out of the top positions. Mestizos, mulattoes, Native peoples, and enslaved Africans held lower ranks. A person's rank affected taxes, occupations, and legal rights.",
  },
  harriotDisease: {
    id: "harriot-disease",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 1.4, KC-1.2.II.A, and Topic 1.6, KC-1.2.III.A: epidemics among Native peoples and the beliefs each side formed about the other",
    ced_review: "pending",
    attribution:
      "Thomas Harriot, English scientist and member of the 1585 Roanoke expedition, A Briefe and True Report of the New Found Land of Virginia, 1588",
    citation:
      "Thomas Harriot, A Briefe and True Report of the New Found Land of Virginia (London, 1588), section on the nature and manners of the people. Project Gutenberg eBook #4247.",
    note: "Spelling is as printed in 1588: “vs” means “us,” “euerie” means “every,” and “wee” means “we.” “Wiroans” was Harriot’s word for a chief.",
    text: "There was no towne where we had any subtile deuise practised against vs, we leauing it vnpunished or not reuenged (because wee sought by all meanes possible to win them by gentlenesse) but that within a few dayes after our departure from euerie such towne, the people began to die very fast, and many in short space; in some townes about twentie, in some fourtie, in some sixtie, & in one sixe score, which in trueth was very manie in respect of their numbers. . . . The disease also so strange, that they neither knew what it was, nor how to cure it; the like by the report of the oldest men in the countrey neuer happened before, time out of minde.\n\nInsomuch that when some of the inhabitantes which were our friends & especially the 'Wiroans Wingina' had obserued such effects in foure or fiue towns to follow their wicked practises, they were preswaded that it was the worke of our God through our meanes, and that wee by him might kil and slai whom we would without weapons and not come neere them.",
  },
  harriotReligion: {
    id: "harriot-religion",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 1.6, KC-1.2.III.A: mutual misunderstandings and the beliefs each side formed about the other",
    ced_review: "pending",
    attribution:
      "Thomas Harriot, English scientist and member of the 1585 Roanoke expedition, A Briefe and True Report of the New Found Land of Virginia, 1588",
    citation:
      "Thomas Harriot, A Briefe and True Report of the New Found Land of Virginia (London, 1588), section on the nature and manners of the people. Project Gutenberg eBook #4247.",
    note: "Spelling is as printed in 1588: “vs” means “us,” “vnto” means “unto,” and “woorkes” means “works.”",
    text: "Most thinges they sawe with vs, as Mathematicall instruments, sea compasses, the vertue of the loadstone in drawing yron, a perspectiue glasse whereby was shewed manie strange sightes, burning glasses, wildefire woorkes, gunnes, bookes, writing and reading, spring clocks that seeme to goe of themselues, and manie other thinges that wee had, were so straunge vnto them, and so farre exceeded their capacities to comprehend the reason and meanes how they should be made and done, that they thought they were rather the works of gods then of men, or at the leastwise they had bin giuen and taught vs of the gods. Which made manie of them to haue such opinions of vs, as that if they knew not the trueth of god and religion already, it was rather to be had from vs, whom God so specially loued then from a people that were so simple, as they found themselues to be in comparison of vs. Whereupon greater credite was giuen vnto that we spake of concerning such matters.",
  },
  originalConquestDisease: {
    id: "original-conquest-disease",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 1.7 and Topic 1.4, KC-1.2.II.A: epidemics devastated Native populations during Spanish conquest",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing historians who emphasize disease in the Spanish conquest",
    text: "Interpretation A. The conquest of the Americas succeeded above all because of disease. Smallpox and other Old World illnesses spread among Native peoples who had no immunity, and in many regions most of the population died within a few generations. Epidemics broke the armies and governments of the Aztec and Inca Empires, so small Spanish forces could take advantage of societies already in crisis.",
  },
  originalConquestAllies: {
    id: "original-conquest-allies",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 1.7 and Topic 1.6, KC-1.2.III.B: Native peoples acted through alliance, negotiation, and resistance",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing historians who emphasize Native allies in the Spanish conquest",
    text: "Interpretation B. The conquest of the Americas depended on Native allies. Cortés's few hundred soldiers could not have taken Tenochtitlan without thousands of Tlaxcalan and other warriors who wanted to end Aztec tribute demands. Conquest was also a long process in which Native leaders negotiated, fought, and formed alliances to pursue their own goals.",
  },
  originalColoniesTable: {
    id: "original-colonies-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 2.2, KC-2.1.I: Spanish, French, Dutch, and British colonizers had different economic and imperial goals that shaped their colonies",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of European colonization",
    caption: "Selected European settlements in North America, 1565–1630",
    columns: ["Year", "Settlement", "Founding empire", "Main purpose"],
    rows: [
      [
        "1565",
        "St. Augustine, Florida",
        "Spain",
        "Military base to defend Spanish claims",
      ],
      [
        "1607",
        "Jamestown, Virginia",
        "England",
        "Profit for the investors of a joint-stock company",
      ],
      ["1608", "Quebec", "France", "Trading post for the fur trade"],
      ["1610", "Santa Fe, New Mexico", "Spain", "Royal government and Catholic missions"],
      ["1620", "Plymouth, Massachusetts", "England", "Religious freedom for Separatists"],
      ["1625", "New Amsterdam", "Netherlands", "Trading post for the fur trade"],
      [
        "1630",
        "Boston, Massachusetts Bay",
        "England",
        "Religious community for Puritans",
      ],
    ],
    citation: "Compiled by Page One; see the Topic 2.2 reading.",
  },
  originalRegionsTable: {
    id: "original-regions-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 2.3, KC-2.1.II: regional differences in the British colonies reflected environmental, economic, cultural, and demographic factors",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of the British colonies",
    caption: "British colonial regions, c. 1700–1750",
    columns: ["Region", "Main exports", "Main source of labor", "Society"],
    rows: [
      [
        "Chesapeake",
        "Tobacco",
        "Indentured servants, then enslaved Africans",
        "Scattered plantations and farms",
      ],
      [
        "New England",
        "Fish, lumber, and ships",
        "Family farms, with some hired and enslaved workers",
        "Small towns with town meetings",
      ],
      [
        "Middle colonies",
        "Wheat and flour",
        "Family farms, with hired, indentured, and enslaved workers",
        "Settlers of many ethnic and religious backgrounds",
      ],
      [
        "Lower South",
        "Rice and indigo",
        "Enslaved Africans",
        "Large plantations, with enslaved people often a majority",
      ],
    ],
    citation: "Compiled by Page One; see the Topic 2.3 reading.",
  },
  originalMercantilism: {
    id: "original-mercantilism",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 2.4, KC-2.2.I.C: the British government tried to incorporate its colonies into an imperial structure to pursue mercantilist aims, but enforcement was erratic",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing how historians describe mercantilism and the Navigation Acts",
    text: "English leaders in the 1600s believed that a nation grew stronger when it exported more than it imported, and they expected colonies to help by supplying raw materials and buying English manufactured goods. Historians call this approach mercantilism.\n\nTo put these ideas into practice, Parliament passed a series of Navigation Acts beginning in 1651 and 1660. The laws required that colonial goods travel on English or colonial ships and that valuable products, such as tobacco and sugar, be shipped only to England or other English colonies. Colonial merchants and shipbuilders gained protected markets, but planters and farmers had fewer places to sell their goods and often paid more for imports.\n\nBritain was far from North America and was often busy with problems at home and in Europe, so enforcement was uneven. Many colonists ignored the rules or smuggled goods, and attempts to tighten control, such as the Dominion of New England in the 1680s, met resistance.",
  },
  rowlandsonLancaster: {
    id: "rowlandson-lancaster",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 2.5, KC-2.1.III.E: British conflicts with American Indians over land, resources, and political boundaries led to military confrontations such as Metacom's War",
    ced_review: "pending",
    attribution:
      "Mary Rowlandson, a Puritan colonist captured in the attack on Lancaster, Massachusetts, during Metacom's War, in her narrative first published in 1682",
    citation:
      "Mary Rowlandson, The Sovereignty and Goodness of God, or Narrative of the Captivity and Restoration of Mrs. Mary Rowlandson (1682). Project Gutenberg eBook #851.",
    note: "Rowlandson dated the attack by the older English calendar, which began the year in March. By the modern calendar it took place in February 1676.",
    text: "On the tenth of February 1675, came the Indians with great numbers upon Lancaster: their first coming was about sunrising; hearing the noise of some guns, we looked out; several houses were burning, and the smoke ascending to heaven. There were five persons taken in one house; the father, and the mother and a sucking child, they knocked on the head; the other two they took and carried away alive. . . . Thus these murderous wretches went on, burning, and destroying before them.\n\nAt length they came and beset our own house, and quickly it was the dolefulest day that ever mine eyes saw.",
  },
  equianoMiddlePassage: {
    id: "equiano-middle-passage",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 2.6, KC-2.2.II.A and KC-2.2.II.C: the Atlantic slave trade and the dehumanizing nature of slavery",
    ced_review: "pending",
    attribution:
      "Olaudah Equiano, a formerly enslaved man living in Britain, in his autobiography published in London in 1789 during the campaign to end the slave trade",
    citation:
      "Olaudah Equiano, The Interesting Narrative of the Life of Olaudah Equiano, or Gustavus Vassa, the African (London, 1789), chapter 2. Standard Ebooks edition.",
    text: "The first object which saluted my eyes when I arrived on the coast was the sea, and a slave ship, which was then riding at anchor, and waiting for its cargo. These filled me with astonishment, which was soon converted into terror when I was carried on board. I was immediately handled and tossed up to see if I were sound by some of the crew; and I was now persuaded that I had gotten into a world of bad spirits, and that they were going to kill me. . . . When I looked round the ship too and saw a large furnace or copper boiling, and a multitude of black people of every description chained together, every one of their countenances expressing dejection and sorrow, I no longer doubted of my fate; and, quite overpowered with horror and anguish, I fell motionless on the deck and fainted.",
  },
  originalSlaveryEconomic: {
    id: "original-slavery-economic",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 2.6, KC-2.2.II.B: as chattel slavery became the dominant labor system, new laws created a strict racial system",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing historians who emphasize planters' demand for labor in the origins of racial slavery",
    text: "Interpretation A. Racial slavery took hold in the English colonies mainly because of labor needs. In the early 1600s, Chesapeake planters depended on English indentured servants. As fewer servants arrived from England, and as more of those who did arrive survived to demand land of their own, planters turned to enslaved Africans, who could be held for life and whose children could be held as well. Colonial legislatures then wrote slave codes that protected this investment by making slavery lifelong, hereditary, and tied to race. On this view, planters' demand for a permanent workforce produced racial slavery, and racial ideas were used to justify it afterward.",
  },
  originalSlaveryPrejudice: {
    id: "original-slavery-prejudice",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 2.6, KC-2.2.II.B: as chattel slavery became the dominant labor system, new laws created a strict racial system",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing historians who emphasize English attitudes toward Africans in the origins of racial slavery",
    text: "Interpretation B. Racial slavery took hold in the English colonies mainly because of English attitudes toward Africans. Before slavery was widespread, English colonists already described Africans as different and inferior because of their color, their religion, and their origins. Courts in the 1640s sometimes punished Africans more harshly than white servants, and later laws banned marriage between the groups and made slavery pass from mother to child. On this view, prejudice made it easy for planters to hold Africans in permanent bondage, and the laws that made slavery racial grew out of those beliefs, not only out of economic demand.",
  },
  edwardsEnfield: {
    id: "edwards-enfield",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 2.7, KC-2.2.I.A: religious pluralism and intellectual exchange, later enhanced by the First Great Awakening",
    ced_review: "pending",
    attribution:
      "Jonathan Edwards, a Congregationalist minister, in a sermon preached to his congregation at Enfield, Connecticut, in July 1741, during the Great Awakening",
    citation:
      "Jonathan Edwards, Sinners in the Hands of an Angry God (1741), in Selected Sermons of Jonathan Edwards, ed. H. Norman Gardiner (New York: Macmillan, 1904). Project Gutenberg eBook #34632.",
    text: "The God that holds you over the pit of hell, much as one holds a spider or some loathsome insect over the fire, abhors you, and is dreadfully provoked; his wrath towards you burns like fire; he looks upon you as worthy of nothing else, but to be cast into the fire; he is of purer eyes than to bear to have you in his sight; you are ten thousand times so abominable in his eyes, as the most hateful and venomous serpent is in ours. You have offended him infinitely more than ever a stubborn rebel did his prince: and yet it is nothing but his hand that holds you from falling into the fire every moment.",
  },
  originalSevenYearsWar: {
    id: "original-seven-years-war",
    type: "source",
    sourceType: "original",
    source:
      "CED Topic 3.2, KC-3.1.I.B and KC-3.1.I.C: Britain's victory brought territory at great expense, and attempts to restrict western settlement generated colonial opposition",
    ced_review: "pending",
    attribution:
      "Practice passage written for Page One, summarizing how historians describe the results of the Seven Years' War in North America",
    text: "The Seven Years' War ended in 1763 with a great British victory. In the Treaty of Paris, France gave up Canada and its claims east of the Mississippi River, and Spain gave Florida to Britain. The victory removed the French threat to the colonies, but it left Britain deeply in debt and responsible for a much larger empire.\n\nBritish officials decided that the colonies should help pay for their own defense. They also wanted to avoid new wars with American Indians, many of whom had fought beside the French and now feared the loss of their land. In the Proclamation of 1763, the Crown forbade colonists from settling west of the Appalachian Mountains. Many colonists, who had expected to move onto western lands after the war, resented the order, and many ignored it.",
  },
  declarationGrievances: {
    id: "declaration-grievances",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 3.3, KC-3.1.II.A and KC-3.1.II.B: colonial leaders based resistance on the rights of British subjects and objected to taxes imposed without colonial consent",
    ced_review: "pending",
    attribution:
      "The Declaration of Independence, adopted by the Second Continental Congress on July 4, 1776, from the list of complaints against King George III",
    citation:
      "The Declaration of Independence (1776), list of grievances. Project Gutenberg eBook #16780.",
    note: "“Others” refers to Parliament, whose authority over the colonies the Declaration rejects. “Pretended” means “claimed.”",
    text: "He has combined with others to subject us to a jurisdiction foreign to our constitution, and unacknowledged by our laws; giving his Assent to their Acts of pretended legislation: For quartering large bodies of armed troops among us: For protecting them, by a mock Trial, from Punishment for any Murders which they should commit on the Inhabitants of these States: For cutting off our Trade with all parts of the world: For imposing taxes on us without our Consent: For depriving us, in many cases, of the benefits of Trial by Jury:",
  },
  paineDistance: {
    id: "paine-distance",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 3.4, KC-3.2.I.B: the colonists' belief in republican forms of government found expression in Thomas Paine's Common Sense",
    ced_review: "pending",
    attribution:
      "Thomas Paine, an English-born writer living in Philadelphia, in the pamphlet Common Sense, published in January 1776",
    citation:
      "Thomas Paine, Common Sense (Philadelphia, 1776), “Thoughts on the Present State of American Affairs.” Project Gutenberg eBook #147.",
    note: "“The continent” is the thirteen British colonies in North America, and “the island” is Great Britain.",
    text: "As to government matters, it is not in the power of Britain to do this continent justice: The business of it will soon be too weighty, and intricate, to be managed with any tolerable degree of convenience, by a power so distant from us, and so very ignorant of us; for if they cannot conquer us, they cannot govern us. To be always running three or four thousand miles with a tale or a petition, waiting four or five months for an answer, which when obtained requires five or six more to explain it in, will in a few years be looked upon as folly and childishness . . . .\n\nSmall islands not capable of protecting themselves, are the proper objects for kingdoms to take under their care; but there is something very absurd, in supposing a continent to be perpetually governed by an island.",
  },
  originalRevolutionTable: {
    id: "original-revolution-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 3.5, KC-3.1.II.E: the Patriot cause succeeded because of militias, the Continental Army, Washington's leadership, ideological commitment, and assistance from European allies",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of the American Revolution",
    caption: "Selected turning points in the American Revolution, 1775–1783",
    columns: ["Year", "Event", "Outcome"],
    rows: [
      [
        "1775",
        "Lexington and Concord",
        "Massachusetts militia forced British troops to retreat to Boston",
      ],
      [
        "1776",
        "Trenton",
        "Washington's army surprised German soldiers hired by Britain and raised Patriot morale",
      ],
      ["1777", "Saratoga", "A British army under General Burgoyne surrendered"],
      [
        "1778",
        "Franco-American alliance",
        "France agreed to fight Britain alongside the United States",
      ],
      [
        "1781",
        "Yorktown",
        "American and French forces trapped a British army, which surrendered",
      ],
      ["1783", "Treaty of Paris", "Britain recognized American independence"],
    ],
    citation: "Compiled by Page One; see the Topic 3.5 reading.",
  },
  declarationEquality: {
    id: "declaration-equality",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 3.6, KC-3.2.I.C: an increased awareness of inequalities in society motivated calls for the abolition of slavery and greater political democracy",
    ced_review: "pending",
    attribution:
      "The Declaration of Independence, adopted by the Second Continental Congress on July 4, 1776",
    citation:
      "The Declaration of Independence (1776), second paragraph. Project Gutenberg eBook #16780.",
    text: "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty, and the pursuit of Happiness.",
  },
  originalArticlesTable: {
    id: "original-articles-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 3.7, KC-3.2.II.B: the Articles of Confederation created a central government with limited power",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of the Articles of Confederation",
    caption: "The national government under the Articles of Confederation, 1781–1788",
    columns: ["Feature", "Under the Articles"],
    rows: [
      ["Legislature", "One house (Congress), with one vote for each state"],
      ["Executive", "No president or executive branch"],
      ["National courts", "No national court system"],
      ["Taxes", "Congress could ask the states for money but could not tax citizens"],
      [
        "Trade",
        "Congress could not regulate trade among the states or with other countries",
      ],
      ["Passing laws", "Nine of the thirteen states had to approve important laws"],
      ["Amendments", "All thirteen states had to approve any change"],
    ],
    citation: "Compiled by Page One; see the Topic 3.7 reading.",
  },
  federalistTen: {
    id: "federalist-10",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 3.8, KC-3.2.II.E: Federalists, whose principles were articulated in the Federalist Papers, argued for ratification of the Constitution",
    ced_review: "pending",
    attribution:
      "James Madison, writing as “Publius” in support of ratification of the Constitution, The Federalist No. 10, November 1787",
    citation:
      "James Madison, The Federalist No. 10 (1787), in The Federalist Papers. Project Gutenberg eBook #1404.",
    note: "In Madison's use, a “faction” is any group of citizens, whether a majority or a minority, united by a shared interest or passion that threatens the rights of others or the good of the community.",
    text: "By a faction, I understand a number of citizens, whether amounting to a majority or a minority of the whole, who are united and actuated by some common impulse of passion, or of interest, adversed to the rights of other citizens, or to the permanent and aggregate interests of the community. . . .\n\nExtend the sphere, and you take in a greater variety of parties and interests; you make it less probable that a majority of the whole will have a common motive to invade the rights of other citizens; or if such a common motive exists, it will be more difficult for all who feel it to discover their own strength, and to act in unison with each other.",
  },
  constitutionPowers: {
    id: "constitution-powers",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 3.9, KC-3.2.II.C.ii: the Constitution created a limited but dynamic central government embodying federalism and a separation of powers",
    ced_review: "pending",
    attribution:
      "The Constitution of the United States, drafted by the Constitutional Convention in 1787, Article I, Section 8",
    citation:
      "Constitution of the United States (1787), Article I, Section 8. Project Gutenberg eBook #5.",
    text: "The Congress shall have Power to lay and collect Taxes, Duties, Imposts and Excises, to pay the Debts and provide for the common Defence and general Welfare of the United States; but all Duties, Imposts and Excises shall be uniform throughout the United States; To borrow Money on the credit of the United States; To regulate Commerce with foreign Nations, and among the several States, and with the Indian Tribes;",
  },
  originalPartiesTable: {
    id: "original-parties-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 3.10, KC-3.2.III.B: political leaders in the 1790s took differing positions that led to the formation of political parties",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of the early republic",
    caption: "Positions of the first political parties, 1790s",
    columns: ["Issue", "Federalists", "Democratic-Republicans"],
    rows: [
      [
        "Role of the national government",
        "Favored a strong national government",
        "Favored limiting national power and protecting the states",
      ],
      [
        "Economy",
        "Supported a national bank and policies that helped commerce and manufacturing",
        "Opposed the national bank and favored an economy of small farmers",
      ],
      [
        "Foreign policy",
        "Favored closer ties with Britain",
        "Favored closer ties with France",
      ],
      [
        "Reading of the Constitution",
        "Interpreted the Constitution broadly",
        "Interpreted the Constitution strictly",
      ],
    ],
    citation: "Compiled by Page One; see the Topic 3.10 reading.",
  },
  jeffersonInaugural: {
    id: "jefferson-inaugural-1801-unity",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 4.2, KC-4.1.I.A and KC-4.3.I.A.i: national political parties continued to debate the powers of the federal government and relations with European powers in the early 1800s",
    ced_review: "pending",
    attribution:
      "Thomas Jefferson, delivering his First Inaugural Address on March 4, 1801, after the contested election of 1800 in which he defeated the incumbent, John Adams",
    citation:
      "Thomas Jefferson, First Inaugural Address (March 4, 1801). NLTK inaugural corpus, 1801-Jefferson.txt.",
    note: "Jefferson uses “Republicans” and “Federalists” as the names of the two parties and also as words for principles that he says all Americans share: republican government and a federal union.",
    text: "But every difference of opinion is not a difference of principle. We have called by different names brethren of the same principle. We are all Republicans, we are all Federalists.\n\nEqual and exact justice to all men, of whatever state or persuasion, religious or political; peace, commerce, and honest friendship with all nations, entangling alliances with none; the support of the State governments in all their rights, as the most competent administrations for our domestic concerns and the surest bulwarks against antirepublican tendencies; . . . .",
  },
  originalMissouriTable: {
    id: "original-missouri-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 4.3, KC-4.3.II.C: congressional attempts at political compromise, such as the Missouri Compromise, only temporarily stemmed growing tensions between opponents and defenders of slavery",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of the Missouri Compromise",
    caption: "The Missouri Compromise, 1820–1821",
    columns: ["Provision", "What it did"],
    rows: [
      ["Missouri", "Admitted as a slave state"],
      ["Maine", "Admitted as a free state, separated from Massachusetts"],
      [
        "Louisiana Purchase north of 36°30′",
        "Slavery prohibited, except within Missouri",
      ],
      [
        "Louisiana Purchase south of 36°30′",
        "Slavery remained legal (the Arkansas Territory)",
      ],
      [
        "Balance in the Senate",
        "Kept the numbers of free and slave states equal at twelve each",
      ],
    ],
    citation: "Compiled by Page One; see the Topic 4.3 reading.",
  },
  monroeDoctrine: {
    id: "monroe-annual-message-1823",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 4.4, KC-4.3.I.A.ii: the U.S. government sought influence and control over the Western Hemisphere through a variety of means, including diplomatic efforts such as the Monroe Doctrine",
    ced_review: "pending",
    attribution:
      "President James Monroe, in his annual message to Congress, December 2, 1823, after Spain's American colonies had won independence and European monarchies had talked of restoring royal rule",
    citation:
      "James Monroe, Seventh Annual Message to Congress (December 2, 1823), in State of the Union Addresses of James Monroe. Project Gutenberg eBook #5014.",
    note: "“The allied powers” are the monarchies of Europe, especially the Holy Alliance of Russia, Austria, and Prussia. “This hemisphere” is the Western Hemisphere.",
    text: "In the wars of the European powers in matters relating to themselves we have never taken any part, nor does it comport with our policy so to do.\n\nWe owe it, therefore, to candor and to the amicable relations existing between the United States and those powers to declare that we should consider any attempt on their part to extend their system to any portion of this hemisphere as dangerous to our peace and safety. With the existing colonies or dependencies of any European power we have not interfered and shall not interfere, but with the Governments who have declared their independence and maintained it, and whose independence we have, on great consideration and on just principles, acknowledged, we could not view any interposition for the purpose of oppressing them, or controlling in any other manner their destiny, by any European power in any other light than as the manifestation of an unfriendly disposition toward the United States.",
  },
  originalTransportTable: {
    id: "original-transport-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 4.5, KC-4.2.I.B and KC-4.2.I.C: innovations in technology and new transportation networks increased the efficiency of production, extended markets, and fostered regional interdependence",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from standard histories of the market revolution",
    caption:
      "Selected innovations in transportation, agriculture, and communication, 1807–1844",
    columns: ["Year", "Innovation", "Effect"],
    rows: [
      [
        "1807",
        "Steamboat (Robert Fulton’s Clermont)",
        "Allowed boats to travel upstream on rivers, which sped river commerce",
      ],
      [
        "1825",
        "Erie Canal",
        "Linked the Hudson River with Lake Erie and lowered the cost of shipping goods between New York City and the Great Lakes region",
      ],
      [
        "1830",
        "Railroad (Baltimore and Ohio)",
        "Began regular rail service in the United States; railroad networks later linked the North and Midwest closely",
      ],
      [
        "1834",
        "Mechanical reaper (Cyrus McCormick)",
        "Allowed farmers to harvest much more grain with less labor",
      ],
      [
        "1844",
        "Telegraph (Samuel Morse)",
        "Sent messages over wires almost instantly, which sped the flow of news and business information",
      ],
    ],
    citation: "Compiled by Page One; see the Topic 4.5 reading.",
  },
  tocquevilleSuffrage: {
    id: "tocqueville-suffrage",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 4.7, KC-4.1.I: the nation moved to a more participatory democracy by expanding suffrage from a system based on property ownership to one based on voting by all adult white men",
    ced_review: "pending",
    attribution:
      "Alexis de Tocqueville, a French writer who traveled in the United States in 1831–1832, in Democracy in America, published in 1835",
    citation:
      "Alexis de Tocqueville, Democracy in America, vol. 1 (1835), chap. 4, translated by Henry Reeve. Project Gutenberg eBook #815.",
    note: "The “elective qualification” is the requirement that voters own property or pay taxes. By “universal suffrage” Tocqueville means voting by all adult white men, because women, most African Americans, and American Indians could not vote in most states.",
    text: "When a nation modifies the elective qualification, it may easily be foreseen that sooner or later that qualification will be entirely abolished. There is no more invariable rule in the history of society: the further electoral rights are extended, the greater is the need of extending them; for after each concession the strength of the democracy increases, and its demands increase with its strength. The ambition of those who are below the appointed rate is irritated in exact proportion to the great number of those who are above it. The exception at last becomes the rule, concession follows concession, and no stop can be made short of universal suffrage.",
  },
  jacksonRemoval: {
    id: "jackson-removal-1830",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 4.8, KC-4.3.I.B: American Indian resistance led to a sequence of wars and federal efforts to control and relocate American Indian populations",
    ced_review: "pending",
    attribution:
      "President Andrew Jackson, in his Second Annual Message to Congress, December 6, 1830, six months after Congress passed the Indian Removal Act",
    citation:
      "Andrew Jackson, Second Annual Message to Congress (December 6, 1830), in State of the Union Addresses of Andrew Jackson. Project Gutenberg eBook #5016.",
    note: "The “provision made for their removal at the last session of Congress” is the Indian Removal Act of 1830, which authorized the president to negotiate exchanges of Indian lands in the East for lands west of the Mississippi River. The language about Native peoples reflects the president’s view and the prejudices of his time, not the view of the Native nations.",
    text: "It gives me pleasure to announce to Congress that the benevolent policy of the Government, steadily pursued for nearly 30 years, in relation to the removal of the Indians beyond the white settlements is approaching to a happy consummation. Two important tribes have accepted the provision made for their removal at the last session of Congress, and it is believed that their example will induce the remaining tribes also to seek the same obvious advantages.\n\nThe consequences of a speedy removal will be important to the United States, to individual States, and to the Indians themselves. . . . It puts an end to all possible danger of collision between the authorities of the General and State Governments on account of the Indians. It will place a dense and civilized population in large tracts of country now occupied by a few savage hunters.",
  },
  senecaSentiments: {
    id: "seneca-falls-sentiments",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 4.11, KC-4.1.III.C: a women's rights movement sought to create greater equality and opportunities for women, expressing its ideals at the Seneca Falls Convention",
    ced_review: "pending",
    attribution:
      "The Declaration of Sentiments, adopted at the Seneca Falls Convention in New York on July 19–20, 1848, and written chiefly by Elizabeth Cady Stanton",
    citation:
      "Declaration of Sentiments (1848), as printed in Elizabeth Cady Stanton, Susan B. Anthony, and Matilda Joslyn Gage, eds., History of Woman Suffrage, vol. 1 (1881). Project Gutenberg eBook #28020.",
    note: "The Declaration of Sentiments follows the wording and structure of the Declaration of Independence of 1776. “Franchise” means the right to vote.",
    text: "We hold these truths to be self-evident: that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness; . . . .\n\nThe history of mankind is a history of repeated injuries and usurpations on the part of man toward woman, having in direct object the establishment of an absolute tyranny over her.\n\nHe has never permitted her to exercise her inalienable right to the elective franchise. He has compelled her to submit to laws, in the formation of which she had no voice. He has withheld from her rights which are given to the most ignorant and degraded men--both natives and foreigners.",
  },
  douglassPathway: {
    id: "douglass-pathway",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 4.12, KC-4.1.II.D: enslaved and free African Americans created strategies to protect their dignity and joined efforts aimed at changing their status",
    ced_review: "pending",
    attribution:
      "Frederick Douglass, who escaped from slavery in 1838, writing about his time as an enslaved boy in Baltimore, in his Narrative of the Life of Frederick Douglass, an American Slave, published in 1845",
    citation:
      "Frederick Douglass, Narrative of the Life of Frederick Douglass, an American Slave (Boston, 1845), chap. 6. Project Gutenberg eBook #23.",
    note: "“These words” are the objections of Hugh Auld, Douglass’s master in Baltimore, to his wife Sophia Auld teaching the young Douglass to read.",
    text: "These words sank deep into my heart, stirred up sentiments within that lay slumbering, and called into existence an entirely new train of thought. It was a new and special revelation, explaining dark and mysterious things, with which my youthful understanding had struggled, but struggled in vain. I now understood what had been to me a most perplexing difficulty--to wit, the white man's power to enslave the black man. It was a grand achievement, and I prized it highly. From that moment, I understood the pathway from slavery to freedom. It was just what I wanted, and I got it at a time when I the least expected it.",
  },

  polkAnnexation: {
    id: "polk-inaugural-annexation",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.2, KC-5.1.I.B: advocates of annexing western lands argued that Manifest Destiny and the superiority of American institutions compelled the United States to expand its borders westward to the Pacific Ocean",
    ced_review: "pending",
    attribution:
      "President James K. Polk, in his Inaugural Address on March 4, 1845, three months after Congress voted to invite Texas into the Union",
    citation:
      "James K. Polk, Inaugural Address (March 4, 1845). NLTK inaugural corpus, 1845-Polk.txt.",
    note: "Texas had been an independent republic since 1836. “The Oregon” was the region west of the Rocky Mountains that both the United States and Britain claimed.",
    text: "Foreign powers should therefore look on the annexation of Texas to the United States not as the conquest of a nation seeking to extend her dominions by arms and violence, but as the peaceful acquisition of a territory once her own, by adding another member to our confederation, with the consent of that member, thereby diminishing the chances of war and opening to them new and ever-increasing markets for their products.\n\nNor will it become in a less degree my duty to assert and maintain by all constitutional means the right of the United States to that portion of our territory which lies beyond the Rocky Mountains. Our title to the country of the Oregon is “clear and unquestionable,” and already are our people preparing to perfect that title by occupying it with their wives and children. . . . The jurisdiction of our laws and the benefits of our republican institutions should be extended over them in the distant regions which they have selected for their homes.",
  },
  polkWar: {
    id: "polk-message-mexico-1846",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.3, KC-5.1.I.C: the United States added large territories in the West through victory in the Mexican–American War and diplomatic negotiations",
    ced_review: "pending",
    attribution:
      "President James K. Polk, in his Second Annual Message to Congress on December 8, 1846, while the United States was at war with Mexico",
    citation:
      "James K. Polk, Second Annual Message to Congress (December 8, 1846), in State of the Union Addresses of James Polk. Project Gutenberg eBook #5019.",
    note: "Mexico did not accept the Rio Grande as the border of Texas and claimed the land north of the Rio Grande as far as the Nueces River. Polk was explaining why the United States was at war.",
    text: "Whilst occupying his position on the east bank of the Rio Grande, within the limits of Texas, then recently admitted as one of the States of our Union, the commanding general of the Mexican forces, who, in pursuance of the orders of his Government, had collected a large army on the opposite shore of the Rio Grande, crossed the river, invaded our territory, and commenced hostilities by attacking our forces. Thus, after all the injuries which we had received and borne from Mexico, and after she had insultingly rejected a minister sent to her on a mission of peace, and whom she had solemnly agreed to receive, she consummated her long course of outrage against our country by commencing an offensive war and shedding the blood of our citizens on our own soil.",
  },
  thoreauWar: {
    id: "thoreau-mexican-war",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.3, KC-5.1.I.C: the Mexican–American War raised questions about the status of slavery in the newly acquired lands",
    ced_review: "pending",
    attribution:
      "Henry David Thoreau, a writer from Massachusetts who spent a night in jail in 1846 for refusing to pay a tax, in his essay “Resistance to Civil Government,” published in 1849 and later called “Civil Disobedience”",
    citation:
      "Henry David Thoreau, “Resistance to Civil Government” (1849), later titled On the Duty of Civil Disobedience. Project Gutenberg eBook #71.",
    note: "By “the standing government,” Thoreau means the government of the United States as it was run from day to day.",
    text: "Witness the present Mexican war, the work of comparatively a few individuals using the standing government as their tool; for, in the outset, the people would not have consented to this measure.\n\n. . . This people must cease to hold slaves, and to make war on Mexico, though it cost them their existence as a people.",
  },
  lincolnCooper: {
    id: "lincoln-cooper-union-1860",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.5, KC-5.2.I.A and KC-5.2.I.C: Northerners who joined the free-soil movement portrayed the expansion of slavery as incompatible with free labor, while defenders of slavery called it a positive social good",
    ced_review: "pending",
    attribution:
      "Abraham Lincoln, a Republican from Illinois who had not yet been nominated for president, in a speech to an audience of New York Republicans at Cooper Institute on February 27, 1860",
    citation:
      "Abraham Lincoln, Cooper Institute Speech (February 27, 1860), in Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate. Project Gutenberg eBook #48364.",
    note: "In this part of the speech, Lincoln speaks to Southerners, and “they” and “their” refer to the defenders of slavery.",
    text: "Holding, as they do, that slavery is morally right and socially elevating, they cannot cease to demand a full national recognition of it as a legal right and a social blessing.\n\nTheir thinking it right and our thinking it wrong is the precise fact upon which depends the whole controversy.\n\nWrong as we think slavery is, we can yet afford to let it alone where it is, because that much is due to the necessity arising from its actual presence in the nation; but can we, while our votes will prevent it, allow it to spread into the national Territories, and to overrun us here in these free States?",
  },
  lincolnOttawa: {
    id: "lincoln-ottawa-1858",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.6, KC-5.2.II.B.ii: the Kansas–Nebraska Act and the Dred Scott decision failed to reduce conflict over slavery in the territories",
    ced_review: "pending",
    attribution:
      "Abraham Lincoln, the Republican candidate for the U.S. Senate in Illinois, replying to Stephen A. Douglas in their first debate at Ottawa, Illinois, on August 21, 1858",
    citation:
      "Abraham Lincoln, reply in the first Lincoln–Douglas debate (Ottawa, Illinois, August 21, 1858), in Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate. Project Gutenberg eBook #48364.",
    note: "Lincoln is defending his earlier statement, in his “House Divided” speech, that “a house divided against itself cannot stand.” “He” is Douglas, the Democratic senator who wrote the Kansas–Nebraska Act and supported popular sovereignty.",
    text: "I leave it to you to say whether, in the history of our government, this institution of slavery has not always failed to be a bond of union, and on the contrary been an apple of discord and an element of division in the house. . . .\n\nlately, I think that he, and those acting with him, have placed that institution on a new basis, which looks to the perpetuity and nationalization of slavery. And while it is placed upon this new basis, I say and I have said that I believe we shall not have peace upon the question until the opponents of slavery arrest the further spread of it, and place it where the public mind shall rest in the belief that it is in the course of ultimate extinction; or, on the other hand, that its advocates will push it forward until it shall become alike lawful in all the States, old as well as new, North as well as South.",
  },
  lincolnFirstInaugural: {
    id: "lincoln-first-inaugural-1861",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.7, KC-5.2.II.D: after a series of contested debates about secession, most slave states voted to secede from the Union",
    ced_review: "pending",
    attribution:
      "President Abraham Lincoln, in his First Inaugural Address on March 4, 1861, after seven Southern states had declared that they had left the Union",
    citation:
      "Abraham Lincoln, First Inaugural Address (March 4, 1861). NLTK inaugural corpus, 1861-Lincoln.txt.",
    note: "By “the institution of slavery in the States where it exists,” Lincoln means slavery in the Southern states, as opposed to slavery in the territories.",
    text: "I have no purpose, directly or indirectly, to interfere with the institution of slavery in the States where it exists. I believe I have no lawful right to do so, and I have no inclination to do so.\n\nI hold that in contemplation of universal law and of the Constitution the Union of these States is perpetual.\n\nIn your hands, my dissatisfied fellow-countrymen, and not in mine, is the momentous issue of civil war. The Government will not assail you. You can have no conflict without being yourselves the aggressors. You have no oath registered in heaven to destroy the Government, while I shall have the most solemn one to “preserve, protect, and defend it.”",
  },
  originalResourcesTable: {
    id: "original-resources-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 5.8, KC-5.3.I.D: the Union ultimately succeeded due to improvements in leadership and strategy, key victories, greater resources, and the wartime destruction of the South's infrastructure",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from rounded figures commonly reported for the United States in 1860–1861",
    caption: "The Union and the Confederacy at the start of the Civil War, 1861",
    columns: ["Resource", "Union", "Confederacy"],
    rows: [
      [
        "Population",
        "About 22 million",
        "About 9 million, including about 3.5 million enslaved people",
      ],
      ["Railroad mileage", "About 22,000 miles", "About 9,000 miles"],
      ["Share of the nation's manufacturing", "Roughly nine-tenths", "Roughly one-tenth"],
      ["Cotton", "Little grown", "Nearly all of the nation's cotton, a leading export"],
      ["Navy", "Held nearly all of the U.S. Navy's ships", "Had to build or buy a navy"],
    ],
    citation:
      "Compiled by Page One; figures are rounded approximations of those usually reported from the 1860 census. See the Topic 5.8 reading.",
  },
  emancipationProclamation: {
    id: "emancipation-proclamation-1863",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.9, KC-5.3.I.B: Lincoln's decision to issue the Emancipation Proclamation reframed the purpose of the war",
    ced_review: "pending",
    attribution:
      "President Abraham Lincoln, in the Emancipation Proclamation, issued on January 1, 1863, during the Civil War",
    citation:
      "Abraham Lincoln, Proclamation of Emancipation (January 1, 1863), in Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate. Project Gutenberg eBook #48364.",
    note: "The proclamation applied to the areas that the president named as being “in rebellion.” It did not name the four slave states that had stayed in the Union.",
    text: "I, ABRAHAM LINCOLN, President of the United States, by virtue of the power in me vested as Commander-in-Chief of the army and navy of the United States in time of actual armed rebellion against the authority and government of the United States, and as a fit and necessary war measure for suppressing said rebellion, do . . . order and designate, as the States and parts of States wherein the people thereof respectively are this day in rebellion against the United States, the following, to wit: . . . .\n\nAnd, by virtue of the power and for the purpose aforesaid, I do order and declare that all persons held as slaves within said designated States and parts of States are and henceforth shall be free; and that the Executive Government of the United States, including the military and naval authorities thereof, will recognize and maintain the freedom of said persons.\n\nAnd I further declare and make known that such persons of suitable condition will be received into the armed service of the United States, to garrison forts, positions, stations, and other places, and to man vessels of all sorts in said service.",
  },
  gettysburgAddress: {
    id: "gettysburg-address-1863",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.9, KC-5.3.I.C: Lincoln used speeches such as the Gettysburg Address to portray the struggle against slavery as the fulfillment of America's founding democratic ideals",
    ced_review: "pending",
    attribution:
      "President Abraham Lincoln, at the dedication of the national cemetery at Gettysburg, Pennsylvania, on November 19, 1863, four months after the battle there",
    citation:
      "Abraham Lincoln, Gettysburg Address (1863), in Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate. Project Gutenberg eBook #48364.",
    note: "“Fourscore and seven years ago” points back to 1776, the year of the Declaration of Independence.",
    text: "Fourscore and seven years ago our fathers brought forth upon this continent a new nation, conceived in liberty, and dedicated to the proposition that all men are created equal. Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure. We are met on a great battle-field of that war. We have come to dedicate a portion of that field as a final resting-place for those who here gave their lives that that nation might live. It is altogether fitting and proper that we should do this. But in a larger sense we cannot dedicate, we cannot consecrate, we cannot hallow this ground. The brave men, living and dead, who struggled here, have consecrated it far above our power to add or detract. The world will little note, nor long remember, what we say here; but it can never forget what they did here. It is for us, the living, rather to be dedicated here to the unfinished work which they who fought here have thus far so nobly advanced. It is rather for us to be here dedicated to the great task remaining before us, that from these honored dead we take increased devotion to that cause for which they gave the last full measure of devotion; that we here highly resolve that these dead shall not have died in vain; that this nation, under God, shall have a new birth of freedom, and that government of the people, by the people, and for the people, shall not perish from the earth.",
  },
  originalAmendmentsTable: {
    id: "original-amendments-table",
    type: "source",
    medium: "table",
    sourceType: "original",
    source:
      "CED Topic 5.10, KC-5.3.II.A: the 13th Amendment abolished slavery, while the 14th and 15th amendments granted African Americans citizenship, equal protection under the laws, and voting rights",
    ced_review: "pending",
    attribution:
      "Table compiled by Page One from the text of the Thirteenth, Fourteenth, and Fifteenth Amendments",
    caption: "The Reconstruction amendments, 1865–1870",
    columns: ["Amendment", "Ratified", "What it did", "What it left open"],
    rows: [
      [
        "Thirteenth",
        "1865",
        "Abolished slavery throughout the United States",
        "Permitted forced labor as a punishment for crime, which Southern states used in the Black Codes",
      ],
      [
        "Fourteenth",
        "1868",
        "Made all persons born or naturalized in the United States citizens and barred states from denying equal protection of the laws",
        "Did not guarantee the vote to African Americans, and it wrote the word “male” into the Constitution in setting penalties for denying the vote",
      ],
      [
        "Fifteenth",
        "1870",
        "Barred the national government and the states from denying the vote on account of race, color, or previous condition of servitude",
        "Said nothing about sex, and states found other ways to limit Black voting, such as poll taxes and literacy tests",
      ],
    ],
    citation: "Compiled by Page One; see the Topic 5.10 reading.",
  },
  hayesInaugural: {
    id: "hayes-inaugural-1877",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 5.11, KC-5.3.II.E: segregation, violence, Supreme Court decisions, and local political tactics progressively stripped away African American rights",
    ced_review: "pending",
    attribution:
      "President Rutherford B. Hayes, in his Inaugural Address on March 5, 1877, after a disputed election and as federal troops were leaving the last Southern states they occupied",
    citation:
      "Rutherford B. Hayes, Inaugural Address (March 5, 1877). NLTK inaugural corpus, 1877-Hayes.txt.",
    note: "Hayes uses “local self-government” to mean that Southern states would run their own affairs without federal troops. “The white and … the colored people” means white and Black Southerners.",
    text: "The people of those States are still impoverished, and the inestimable blessing of wise, honest, and peaceful local self-government is not fully enjoyed. Whatever difference of opinion may exist as to the cause of this condition of things, the fact is clear that in the progress of events the time has come when such government is the imperative necessity required by all the varied interests, public and private, of those States. But it must not be forgotten that only a local government which recognizes and maintains inviolate the rights of all is a true self-government.\n\nLet me assure my countrymen of the Southern States that it is my earnest desire to regard and promote their truest interest -- the interests of the white and of the colored people both and equally -- and to put forth my best efforts in behalf of a civil policy which will forever wipe out in our political affairs the color line and the distinction between North and South, to the end that we may have not merely a united North or a united South, but a united country.",
  },

  // ---------- Unit 6 ----------
  wheatTable: {
    id: "wheat-1870-1895",
    type: "source",
    medium: "table",
    sourceType: "secondary",
    source:
      "CED Topic 6.2, KC-6.1.III.A: improvements in mechanization helped agricultural production to increase and contributed to declines in food prices",
    ced_review: "pending",
    attribution: "Wheat harvests and prices, compiled by the U.S. Census Bureau",
    caption: "Wheat in the United States, 1870–1895",
    columns: ["Year", "Harvest, in millions of bushels", "Average price per bushel"],
    rows: [
      ["1870", "254", "$1.04"],
      ["1875", "314", "$1.01"],
      ["1880", "502", "$0.95"],
      ["1885", "400", "$0.77"],
      ["1890", "449", "$0.84"],
      ["1895", "542", "$0.51"],
    ],
    citation:
      "U.S. Census Bureau, Historical Statistics of the United States, Colonial Times to 1970 (1975), series K 507 and K 508.",
  },
  railSteelTable: {
    id: "rail-steel-1865-1890",
    type: "source",
    medium: "table",
    sourceType: "secondary",
    source:
      "CED Topic 6.6, KC-6.1.I: large-scale industrial production, technological change, and pro-growth government policies generated rapid economic development",
    ced_review: "pending",
    attribution:
      "Railroad mileage and steel production, compiled by the U.S. Census Bureau",
    caption: "Railroads and steel in the United States, 1865–1890",
    columns: ["Year", "Miles of railroad in operation", "Steel produced, in short tons"],
    rows: [
      ["1865", "35,085", "15,000"],
      ["1870", "52,922", "77,000"],
      ["1875", "74,096", "437,000"],
      ["1880", "93,262", "1,397,000"],
      ["1885", "128,320", "1,917,000"],
      ["1890", "166,703", "4,779,000"],
    ],
    citation:
      "U.S. Census Bureau, Historical Statistics of the United States, Colonial Times to 1970 (1975), series Q 321 and P 265.",
  },
  zitkalaSchool: {
    id: "zitkala-braids",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.3, KC-6.2.II.E: many American Indians preserved their cultures and tribal identities despite government policies promoting assimilation",
    ced_review: "pending",
    attribution:
      "Zitkála-Šá (Gertrude Bonnin), a Yankton Dakota writer, remembering the boarding school that she entered in Indiana as a child in 1884. She first published this account in a national magazine in 1900",
    citation:
      "Zitkala-Sa, American Indian Stories (Washington, 1921). Project Gutenberg eBook #10376.",
    note: "“Shingled” means cut short.",
    text: "I cried aloud, shaking my head all the while until I felt the cold blades of the scissors against my neck, and heard them gnaw off one of my thick braids. Then I lost my spirit. Since the day I was taken from my mother I had suffered extreme indignities. People had stared at me. I had been tossed about in the air like a wooden puppet. And now my long hair was shingled like a coward's! In my anguish I moaned for my mother, but no one came to comfort me. Not a soul reasoned quietly with me, as my own mother used to do; for now I was only one of many little animals driven by a herder.",
  },
  washingtonAtlanta: {
    id: "up-from-slavery-atlanta",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.4, KC-6.3.II.C: African American reformers continued to fight for political and social equality",
    ced_review: "pending",
    attribution:
      "Booker T. Washington, principal of the Tuskegee Institute, in a speech to a mostly white audience at the Cotton States Exposition in Atlanta, Georgia, 1895",
    citation:
      "Booker T. Washington, Up from Slavery (New York, 1901). Project Gutenberg eBook #2376.",
    note: "“Bettering their condition in a foreign land” refers to plans for Black Americans to move to Africa.",
    text: 'To those of my race who depend on bettering their condition in a foreign land or who underestimate the importance of cultivating friendly relations with the Southern white man, who is their next-door neighbour, I would say: "Cast down your bucket where you are"--cast it down in making friends in every manly way of the people of all races by whom we are surrounded.\n\nNo race can prosper till it learns that there is as much dignity in tilling a field as in writing a poem. It is at the bottom of life we must begin, and not at the top. Nor should we permit our grievances to overshadow our opportunities.',
  },
  wellsHorrors: {
    id: "wells-horrors",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.4, KC-6.3.II.C: facing increased violence and discrimination, African American reformers continued to fight for political and social equality",
    ced_review: "pending",
    attribution:
      "Ida B. Wells, a journalist who had been driven out of Memphis, Tennessee, for her reports on lynching, in a pamphlet published in New York, 1892",
    citation:
      "Ida B. Wells, Southern Horrors: Lynch Law in All Its Phases (New York, 1892). Project Gutenberg eBook #14975.",
    note: "Here “the race” means African Americans.",
    text: "Thoughtful Afro-Americans with the strong arm of the government withdrawn and with the hope to stop such wholesale massacres urged the race to sacrifice its political rights for sake of peace. They honestly believed the race should fit itself for government, and when that should be done, the objection to race participation in politics would be removed. But the sacrifice did not remove the trouble, nor move the South to justice.",
  },
  carnegieWealth: {
    id: "carnegie-wealth",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.6 and 6.10, KC-6.3.I.B: some business leaders argued that the wealthy had a moral obligation to help the less fortunate and improve society",
    ced_review: "pending",
    attribution:
      "Andrew Carnegie, owner of the largest steel company in the United States, in a magazine article, 1889",
    citation:
      "Andrew Carnegie, “Wealth,” North American Review 148, no. 391 (June 1889). Text from Swarthmore College.",
    note: "“Unostentatious” means without showing off.",
    text: "This, then, is held to be the duty of the man of Wealth: First, to set an example of modest, unostentatious living, shunning display or extravagance; to provide moderately for the legitimate wants of those dependent upon him; and after doing so to consider all surplus revenues which come to him simply as trust funds, which he is called upon to administer, and strictly bound as a matter of duty to administer in the manner which, in his judgment, is best calculated to produce the most beneficial results for the community--the man of wealth thus becoming the mere agent and trustee for his poorer brethren, bringing to their service his superior wisdom, experience and ability to administer, doing for them better than they would or could do for themselves.",
  },
  riisTenements: {
    id: "riis-boundary",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.8, KC-6.2.I.A: as cities became areas of economic growth, they attracted immigrants and migrants",
    ced_review: "pending",
    attribution:
      "Jacob Riis, a newspaper reporter and Danish immigrant, in the introduction to a book of words and pictures about New York City, 1890",
    citation:
      "Jacob A. Riis, How the Other Half Lives (New York, 1890). Project Gutenberg eBook #45502.",
    note: "“Pauperism” means deep poverty.",
    text: ". . . because they are the hot-beds of the epidemics that carry death to rich and poor alike; the nurseries of pauperism and crime that fill our jails and police courts; that throw off a scum of forty thousand human wrecks to the island asylums and workhouses year by year; that turned out in the last eight years a round half million beggars to prey upon our charities; that maintain a standing army of ten thousand tramps with all that that implies; because, above all, they touch the family life with deadly moral contagion. This is their worst crime, inseparable from the system.\n\nThat we have to own it the child of our own wrong does not excuse it, even though it gives it claim upon our utmost patience and tenderest charity. What are you going to do about it? is the question of to-day.",
  },
  sumnerForgotten: {
    id: "sumner-forgotten",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.9, KC-6.3.I.A: social commentators advocated theories later described as Social Darwinism",
    ced_review: "pending",
    attribution:
      "William Graham Sumner, professor of political and social science at Yale, in a book, 1883",
    citation:
      "William Graham Sumner, What Social Classes Owe to Each Other (New York, 1883). Project Gutenberg eBook #18603.",
    note: "A “maxim” is a short rule for living. Sumner is being sarcastic when he gives the maxim.",
    text: 'Their schemes, therefore, may always be reduced to this type--that A and B decide what C shall do for D.\n\nIn all the discussions attention is concentrated on A and B, the noble social reformers, and on D, the "poor man." I call C the Forgotten Man, because I have never seen that any notice was taken of him in any of the discussions.\n\nPoverty is the best policy. If you get wealth, you will have to support other people; if you do not get wealth, it will be the duty of other people to support you.',
  },
  clevelandTexasSeed: {
    id: "cleveland-texas-seed",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.12, KC-6.1.II.A: some argued that laissez-faire policies promoted economic growth and opposed government intervention during economic downturns",
    ced_review: "pending",
    attribution:
      "President Grover Cleveland, in a message to the House of Representatives, vetoing a bill to buy seeds for farmers in Texas after a drought, 1887",
    citation:
      "Grover Cleveland, Veto Message, February 16, 1887. The American Presidency Project, University of California, Santa Barbara.",
    note: "A “warrant” is a permission or a legal basis. The “General Government” is the national government.",
    text: "I can find no warrant for such an appropriation in the Constitution, and I do not believe that the power and duty of the General Government ought to be extended to the relief of individual suffering which is in no manner properly related to the public service or benefit. A prevalent tendency to disregard the limited mission of this power and duty should, I think, be steadfastly resisted, to the end that the lesson should be constantly enforced that though the people support the Government the Government should not support the people.\n\nThe friendliness and charity of our countrymen can always be relied upon to relieve their fellow-citizens in misfortune. This has been repeatedly and quite lately demonstrated. Federal aid in such cases encourages the expectation of paternal care on the part of the Government and weakens the sturdiness of our national character, while it prevents the indulgence among our people of that kindly sentiment and conduct which strengthens the bonds of a common brotherhood.",
  },
  omahaPlatform: {
    id: "omaha-platform",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.13, KC-6.1.III.C: economic instability inspired agrarian activists to create the People’s (Populist) Party",
    ced_review: "pending",
    attribution:
      "Preamble to the platform of the People’s Party, adopted at a convention in Omaha, Nebraska, July 4, 1892",
    citation:
      "People’s Party Platform (July 4, 1892). The American Presidency Project, University of California, Santa Barbara.",
    note: "“Ermine” is the fur on a judge’s robe and stands for the courts. “Subsidized” here means paid to take a side.",
    text: ". . . we meet in the midst of a nation brought to the verge of moral, political, and material ruin. Corruption dominates the ballot-box, the Legislatures, the Congress, and touches even the ermine of the bench. The people are demoralized; most of the States have been compelled to isolate the voters at the polling places to prevent universal intimidation and bribery. The newspapers are largely subsidized or muzzled, public opinion silenced, business prostrated, homes covered with mortgages, labor impoverished, and the land concentrating in the hands of capitalists. The urban workmen are denied the right to organize for self-protection; imported pauperized labor beats down their wages . . .\n\nThe fruits of the toil of millions are boldly stolen to build up colossal fortunes for a few, unprecedented in the history of mankind; and the possessors of these, in turn despise the Republic and endanger liberty. From the same prolific womb of governmental injustice we breed the two great classes—tramps and millionaires.",
  },
  plunkittHelp: {
    id: "plunkitt-fire",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.13, KC-6.2.I.D: political machines thrived, in part by providing immigrants and the poor with social services",
    ced_review: "pending",
    attribution:
      "George Washington Plunkitt, a district leader of Tammany Hall in New York City, talking with a reporter about his long career, published in 1905",
    citation:
      "William L. Riordon, Plunkitt of Tammany Hall (New York, 1905). Project Gutenberg eBook #2810.",
    note: "The Charity Organization Society was a private group that studied each family before it gave help.",
    text: "If there's a fire in Ninth, Tenth, or Eleventh Avenue, for example, any hour of the day or night, I'm usually there with some of my election district captains as soon as the fire engines. If a family is burned out I don't ask whether they are Republicans or Democrats, and I don't refer them to the Charity Organization Society, which would investigate their case in a month or two and decide they were worthy of help about the time they are dead from starvation. I just get quarters for them, buy clothes for them if their clothes were burned up, and fix them up till they get things runnin' again. It's philanthropy, but it's politics, too--mighty good politics. Who can tell how many votes one of these fires bring me?",
  },
  bellamyCoach: {
    id: "bellamy-coach",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 6.11, KC-6.3.I.C: critics, including utopians and socialists, championed alternative visions for the economy and U.S. society",
    ced_review: "pending",
    attribution:
      "Edward Bellamy, in a novel whose narrator lives in the year 2000 and looks back on the society of the 1880s, 1888",
    citation:
      "Edward Bellamy, Looking Backward, 2000 to 1887 (Boston, 1888). Project Gutenberg eBook #624.",
    note: "“Prodigious” means huge.",
    text: ". . . to compare society as it then was to a prodigious coach which the masses of humanity were harnessed to and dragged toilsomely along a very hilly and sandy road. The driver was hunger, and permitted no lagging, though the pace was necessarily very slow.\n\nBy the rule of the coach a man could leave his seat to whom he wished, but on the other hand there were many accidents by which it might at any time be wholly lost.",
  },
  antiImperialistPlatform: {
    id: "anti-imperialist-1899",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 7.2, KC-7.3.I.B: anti-imperialists cited principles of self-determination",
    ced_review: "pending",
    attribution:
      "Platform of the American Anti-Imperialist League, adopted in Chicago, October 1899, during the war in the Philippines",
    citation:
      "Platform of the American Anti-Imperialist League (1899). Internet Modern History Sourcebook, Fordham University.",
    note: "“Subjugation” means bringing people under control by force. “Extinguish” means put out.",
    text: 'We hold that the policy known as imperialism is hostile to liberty and tends toward militarism, an evil from which it has been our glory to be free. We regret that it has become necessary in the land of Washington and Lincoln to reaffirm that all men, of whatever race or color, are entitled to life, liberty and the pursuit of happiness. We maintain that governments derive their just powers from the consent of the governed. We insist that the subjugation of any people is "criminal aggression" and open disloyalty to the distinctive principles of our Government.\n\nWe earnestly condemn the policy of the present National Administration in the Philippines. It seeks to extinguish the spirit of 1776 in those islands. We deplore the sacrifice of our soldiers and sailors, whose bravery deserves admiration even in an unjust war.',
  },
  sinclairJungle: {
    id: "sinclair-jungle-sausage",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 7.4, KC-7.1.II.A: Progressive Era journalists attacked what they saw as political corruption, social injustice, and economic inequality",
    ced_review: "pending",
    attribution:
      "Upton Sinclair, The Jungle, a novel about workers in the meatpacking plants of Chicago, 1906",
    citation:
      "Upton Sinclair, The Jungle (New York, 1906). Project Gutenberg eBook #140.",
    note: "“Consumption” is an old name for tuberculosis. “Borax and glycerine” are chemicals that hid the smell and color of bad meat.",
    text: "There was never the least attention paid to what was cut up for sausage; there would come all the way back from Europe old sausage that had been rejected, and that was moldy and white—it would be dosed with borax and glycerine, and dumped into the hoppers, and made over again for home consumption. There would be meat that had tumbled out on the floor, in the dirt and sawdust, where the workers had tramped and spit uncounted billions of consumption germs. There would be meat stored in great piles in rooms; and the water from leaky roofs would drip over it, and thousands of rats would race about on it. It was too dark in these storage places to see well, but a man could run his hand over these piles of meat and sweep off handfuls of the dried dung of rats. These rats were nuisances, and the packers would put poisoned bread out for them; they would die, and then rats, bread, and meat would go into the hoppers together.",
  },
  wilsonWarMessage: {
    id: "wilson-war-message-1917",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 7.5, KC-7.3.II.A: the nation entered the conflict in response to Wilson’s call for the defense of humanitarian and democratic principles",
    ced_review: "pending",
    attribution:
      "Woodrow Wilson, asking Congress to declare war on Germany, April 2, 1917",
    citation:
      "Woodrow Wilson, Address to a Joint Session of Congress (April 2, 1917). The American Presidency Project, University of California, Santa Barbara.",
    note: "A “dominion of right” means a world ruled by what is right. A “concert” here is an agreement to act together.",
    text: "It is a fearful thing to lead this great peaceful people into war, into the most terrible and disastrous of all wars, civilization itself seeming to be in the balance. But the right is more precious than peace, and we shall fight for the things which we have always carried nearest our hearts--for democracy, for the right of those who submit to authority to have a voice in their own Governments, for the rights and liberties of small nations, for a universal dominion of right by such a concert of free peoples as shall bring peace and safety to all nations and make the world itself at last free.",
  },
  rooseveltSecondInaugural: {
    id: "fdr-one-third-1937",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 7.10, KC-7.1.III.A: the New Deal used government power to provide relief to the poor, stimulate recovery, and reform the American economy",
    ced_review: "pending",
    attribution: "Franklin D. Roosevelt, second inaugural address, January 20, 1937",
    citation:
      "Franklin D. Roosevelt, Second Inaugural Address (January 20, 1937). The Avalon Project, Yale Law School.",
    note: "“Meager” means very small.",
    text: "I see millions of families trying to live on incomes so meager that the pall of family disaster hangs over them day by day. . . .\n\nI see millions denied education, recreation, and the opportunity to better their lot and the lot of their children.\n\nI see millions lacking the means to buy the products of farm and factory and by their poverty denying work and productiveness to many other millions.\n\nI see one-third of a nation ill-housed, ill-clad, ill-nourished.\n\nIt is not in despair that I paint you that picture. I paint it for you in hope--because the Nation, seeing and understanding the injustice in it, proposes to paint it out. . . . The test of our progress is not whether we add more to the abundance of those who have much; it is whether we provide enough for those who have too little.",
  },
  quarantineSpeech: {
    id: "fdr-quarantine-1937",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 7.11, KC-7.3.II.E: many Americans were concerned about the rise of fascism and totalitarianism, yet most opposed taking military action",
    ced_review: "pending",
    attribution: "Franklin D. Roosevelt, speech in Chicago, October 5, 1937",
    citation:
      "Franklin D. Roosevelt, Address at Chicago (October 5, 1937). The American Presidency Project, University of California, Santa Barbara.",
    note: "A “quarantine” keeps sick people apart from others so that a disease does not spread. “Contagion” is the spread of a disease.",
    text: "It seems to be unfortunately true that the epidemic of world lawlessness is spreading.\n\nWhen an epidemic of physical disease starts to spread, the community approves and joins in a quarantine of the patients in order to protect the health of the community against the spread of the disease.\n\nIt is my determination to pursue a policy of peace. It is my determination to adopt every practicable measure to avoid involvement in war. . . .\n\nWar is a contagion, whether it be declared or undeclared.",
  },
  murphyDissent: {
    id: "korematsu-murphy-1944",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 7.12, KC-7.3.III.C.i: wartime experiences generated challenges to civil liberties, such as the internment of Japanese Americans",
    ced_review: "pending",
    attribution:
      "Justice Frank Murphy, disagreeing with the Supreme Court’s decision in Korematsu v. United States, 1944",
    citation:
      "Korematsu v. United States, 323 U.S. 214 (1944) (Murphy, J., dissenting). Legal Information Institute, Cornell Law School.",
    note: "“Martial law” is rule by the army in place of the usual courts. “Discretion” is the freedom to decide.",
    text: "This exclusion of 'all persons of Japanese ancestry, both alien and non-alien,' from the Pacific Coast area on a plea of military necessity in the absence of martial law ought not to be approved. Such exclusion goes over 'the very brink of constitutional power' and falls into the ugly abyss of racism. . . .\n\nAt the same time, however, it is essential that there be definite limits to military discretion, especially where martial law has not been declared. Individuals must not be left impoverished of their constitutional rights on a plea of military necessity that has neither substance nor support.",
  },
  executiveOrder8802: {
    id: "eo-8802-1941",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 7.12, KC-7.3.III.C.i: mobilization provided opportunities for women and minorities while also leading to debates over racial segregation",
    ced_review: "pending",
    attribution: "Franklin D. Roosevelt, Executive Order 8802, June 25, 1941",
    citation:
      "Executive Order 8802, Prohibition of Discrimination in the Defense Industry (June 25, 1941). National Archives.",
    note: "“Detriment” means harm. “Morale” is the spirit of a group. A “creed” is a religious faith.",
    text: "WHEREAS it is the policy of the United States to encourage full participation in the national defense program by all citizens of the United States, regardless of race, creed, color, or national origin, in the firm belief that the democratic way of life within the Nation can be defended successfully only with the help and support of all groups within its borders; and\n\nWHEREAS there is evidence that available and needed workers have been barred from employment in industries engaged in defense production solely because of considerations of race, creed, color, or national origin, to the detriment of workers' morale and of national unity . . .\n\nI do hereby reaffirm the policy of the United States that there shall be no discrimination in the employment of workers in defense industries or government because of race, creed, color, or national origin . . .",
  },
  greatMigrationTable: {
    id: "great-migration-1910-1930",
    type: "source",
    medium: "table",
    sourceType: "secondary",
    source:
      "CED Topic 7.6, KC-7.2.II.C: in the Great Migration, African Americans moved to the North and West",
    ced_review: "pending",
    attribution: "Census counts of the Black population of three cities",
    caption: "Black population of three cities, 1910–1930",
    columns: ["Year", "Chicago", "Detroit", "New York"],
    rows: [
      ["1910", "44,103", "5,741", "91,709"],
      ["1920", "109,458", "40,838", "152,467"],
      ["1930", "233,903", "120,066", "327,706"],
    ],
    citation:
      "Campbell Gibson and Kay Jung, Historical Census Statistics on Population Totals by Race for Large Cities (U.S. Census Bureau, 2005).",
  },
  unemploymentTable: {
    id: "unemployment-1929-1944",
    type: "source",
    medium: "table",
    sourceType: "secondary",
    source:
      "CED Topic 7.9, KC-7.1.III: policymakers responded to the mass unemployment of the Great Depression",
    ced_review: "pending",
    attribution: "Unemployment, compiled by the U.S. Census Bureau",
    caption: "Unemployed share of the civilian labor force, 1929–1944",
    columns: ["Year", "Percent unemployed"],
    rows: [
      ["1929", "3.2"],
      ["1931", "15.9"],
      ["1933", "24.9"],
      ["1935", "20.1"],
      ["1937", "14.3"],
      ["1938", "19.0"],
      ["1940", "14.6"],
      ["1942", "4.7"],
      ["1944", "1.2"],
    ],
    citation:
      "U.S. Census Bureau, Historical Statistics of the United States, Colonial Times to 1970 (1975), series D 86.",
  },
  carsRadiosTable: {
    id: "cars-radios-1920-1929",
    type: "source",
    medium: "table",
    sourceType: "secondary",
    source:
      "CED Topic 7.7, KC-7.1.I.A: new technologies and manufacturing techniques helped focus the economy on consumer goods",
    ced_review: "pending",
    attribution: "Automobiles and radios, compiled by the U.S. Census Bureau",
    caption: "Cars and radios in the United States, 1922–1929",
    columns: ["Year", "Registered automobiles", "Households with a radio"],
    rows: [
      ["1922", "10,704,000", "60,000"],
      ["1925", "17,481,000", "2,750,000"],
      ["1927", "20,193,000", "6,750,000"],
      ["1929", "23,121,000", "10,250,000"],
    ],
    citation:
      "U.S. Census Bureau, Historical Statistics of the United States, Colonial Times to 1970 (1975), series Q 153 and R 104.",
  },
  trumanDoctrine: {
    id: "truman-doctrine-1947",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.2, KC-8.1.I.B.i: the United States sought to contain communism through a variety of measures",
    ced_review: "pending",
    attribution:
      "Harry S. Truman, asking Congress for aid to Greece and Turkey, March 12, 1947",
    citation:
      "Harry S. Truman, Address to a Joint Session of Congress (March 12, 1947). The Avalon Project, Yale Law School.",
    note: "“Subjugation” means bringing people under control by force.",
    text: "At the present moment in world history nearly every nation must choose between alternative ways of life. The choice is too often not a free one.\n\nOne way of life is based upon the will of the majority, and is distinguished by free institutions, representative government, free elections, guarantees of individual liberty, freedom of speech and religion, and freedom from political oppression.\n\nThe second way of life is based upon the will of a minority forcibly imposed upon the majority. It relies upon terror and oppression, a controlled press and radio; fixed elections, and the suppression of personal freedoms.\n\nI believe that it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures.",
  },
  brownDecision: {
    id: "brown-v-board-1954",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.6, KC-8.2.I.B.i: the three branches of the federal government used measures including Brown v. Board of Education (1954) to promote greater racial equality",
    ced_review: "pending",
    attribution:
      "Chief Justice Earl Warren, for a unanimous Supreme Court, Brown v. Board of Education of Topeka, May 17, 1954",
    citation:
      "Brown v. Board of Education of Topeka, 347 U.S. 483 (1954). National Archives.",
    note: "“Inherently” means by its nature. “Facilities” here means schools.",
    text: 'To separate them from others of similar age and qualifications solely because of their race generates a feeling of inferiority as to their status in the community that may affect their hearts and minds in a way unlikely ever to be undone. . . .\n\nWe conclude that, in the field of public education, the doctrine of "separate but equal" has no place. Separate educational facilities are inherently unequal.',
  },
  eisenhowerFarewell: {
    id: "eisenhower-farewell-1961",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.7, KC-8.1.II.C.i: Americans debated the merits of a large nuclear arsenal and the military–industrial complex",
    ced_review: "pending",
    attribution: "Dwight D. Eisenhower, farewell address to the nation, January 17, 1961",
    citation:
      "Dwight D. Eisenhower, Farewell Address (January 17, 1961). The Avalon Project, Yale Law School.",
    note: "“Imperative” means necessary. “Conjunction” means joining together. The source prints “military-industrial” as one word.",
    text: "This conjunction of an immense military establishment and a large arms industry is new in the American experience. The total influence -- economic, political, even spiritual -- is felt in every city, every State house, every office of the Federal government. We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications. . . .\n\nIn the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the militaryindustrial complex. The potential for the disastrous rise of misplaced power exists and will persist.\n\nWe must never let the weight of this combination endanger our liberties or democratic processes.",
  },
  johnsonGreatSociety: {
    id: "johnson-michigan-1964",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.9, KC-8.2.III.B.i: liberal ideas found expression in Lyndon Johnson’s Great Society",
    ced_review: "pending",
    attribution: "Lyndon B. Johnson, speech at the University of Michigan, May 22, 1964",
    citation:
      "Lyndon B. Johnson, Remarks at the University of Michigan (May 22, 1964). The American Presidency Project, University of California, Santa Barbara.",
    note: "“Abundance” means having plenty.",
    text: "The Great Society rests on abundance and liberty for all. It demands an end to poverty and racial injustice, to which we are totally committed in our time. But that is just the beginning.\n\nThe Great Society is a place where every child can find knowledge to enrich his mind and to enlarge his talents. . . . It is a place where the city of man serves not only the needs of the body and the demands of commerce but the desire for beauty and the hunger for community.\n\nIt is a place where man can renew contact with nature. . . . It is a place where men are more concerned with the quality of their goals than the quantity of their goods.",
  },
  johnsonVotingRights: {
    id: "johnson-promise-1965",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.10, KC-8.2.I.A: civil rights activists and leaders combated racial discrimination using a variety of strategies",
    ced_review: "pending",
    attribution: "Lyndon B. Johnson, speech to Congress, March 15, 1965",
    citation:
      "Lyndon B. Johnson, Special Message to the Congress: The American Promise (March 15, 1965). The American Presidency Project, University of California, Santa Barbara.",
    note: "The speaker uses “Negro,” a common word for Black Americans at the time.",
    text: "The real hero of this struggle is the American Negro. His actions and protests, his courage to risk safety and even to risk his life, have awakened the conscience of this Nation. His demonstrations have been designed to call attention to injustice, designed to provoke change, designed to stir reform.\n\nHe has called upon us to make good the promise of America. And who among us can say that we would have made the same progress were it not for his persistent bravery, and his faith in American democracy.\n\nFor at the real heart of battle for equality is a deep-seated belief in the democratic process. Equality depends not on the force of arms or tear gas but upon the force of moral right; not on recourse to violence but on respect for law and order.",
  },
  nixonEnvironment: {
    id: "nixon-environment-1970",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.13, KC-8.2.II.D: the federal government established new environmental programs and regulations",
    ced_review: "pending",
    attribution: "Richard Nixon, State of the Union message, January 22, 1970",
    citation:
      "Richard Nixon, Annual Message to the Congress on the State of the Union (January 22, 1970). The American Presidency Project, University of California, Santa Barbara.",
    note: "A “birthright” is something that a person is entitled to from birth.",
    text: "Clean air, clean water, open spaces-these should once again be the birthright of every American. If we act now, they can be.\n\nWe still think of air as free. But clean air is not free, and neither is clean water. The price tag on pollution control is high. Through our years of past carelessness we incurred a debt to nature, and now that debt is being called.\n\nThe program I shall propose to Congress will be the most comprehensive and costly program in this field in America's history.\n\nIt is not a program for just one year. A year's plan in this field is no plan at all.",
  },
  carterConfidence: {
    id: "carter-confidence-1979",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.14, KC-8.2.III.E: public confidence and trust in government’s ability to solve social and economic problems declined in the 1970s",
    ced_review: "pending",
    attribution: "Jimmy Carter, speech to the nation on television, July 15, 1979",
    citation:
      "Jimmy Carter, Address to the Nation on Energy and National Goals (July 15, 1979). The American Presidency Project, University of California, Santa Barbara.",
    note: "“Erosion” means a slow wearing away.",
    text: "The threat is nearly invisible in ordinary ways. It is a crisis of confidence. It is a crisis that strikes at the very heart and soul and spirit of our national will. We can see this crisis in the growing doubt about the meaning of our own lives and in the loss of a unity of purpose for our Nation.\n\nThe erosion of our confidence in the future is threatening to destroy the social and the political fabric of America. . . .\n\nOur people are losing that faith, not only in government itself but in the ability as citizens to serve as the ultimate rulers and shapers of our democracy.",
  },
  johnsonImmigration: {
    id: "johnson-immigration-1965",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 8.9, KC-8.3.I.C: immigrants sought access to opportunities in the United States, especially after new immigration laws in 1965",
    ced_review: "pending",
    attribution:
      "Lyndon B. Johnson, speech at the Statue of Liberty when he signed the Immigration and Nationality Act, October 3, 1965",
    citation:
      "Lyndon B. Johnson, Remarks at the Signing of the Immigration Bill (October 3, 1965). The American Presidency Project, University of California, Santa Barbara.",
    note: "“Merit” means worth or ability.",
    text: "Yet the fact is that for over four decades the immigration policy of the United States has been twisted and has been distorted by the harsh injustice of the national origins quota system.\n\nUnder that system the ability of new immigrants to come to America depended upon the country of their birth. Only 3 countries were allowed to supply 70 percent of all the immigrants.\n\nFamilies were kept apart because a husband or a wife or a child had been born in the wrong place. . . .\n\nThis system violated the basic principle of American democracy--the principle that values and rewards each man on the basis of his merit as a man.",
  },
  birthsAndTelevision: {
    id: "births-television-1940-1970",
    type: "source",
    medium: "table",
    sourceType: "secondary",
    source:
      "CED Topic 8.4, KC-8.3.I.A: a burgeoning private sector, federal spending, the baby boom, and technological developments helped spur economic growth",
    ced_review: "pending",
    attribution: "Births and televisions, compiled by the U.S. Census Bureau",
    caption: "Births and televisions in the United States, 1940–1970",
    columns: ["Year", "Births in the year", "Homes with a television"],
    rows: [
      ["1940", "2,559,000", "None"],
      ["1945", "2,858,000", "Almost none"],
      ["1950", "3,632,000", "3,875,000"],
      ["1955", "4,104,000", "30,700,000"],
      ["1960", "4,258,000", "45,750,000"],
      ["1965", "3,760,000", "52,700,000"],
      ["1970", "3,731,000", "59,550,000"],
    ],
    citation:
      "U.S. Census Bureau, Historical Statistics of the United States, Colonial Times to 1970 (1975), series B 1 and R 105.",
  },
  littleRockPhoto: {
    id: "little-rock-photo-1959",
    type: "source",
    medium: "image",
    sourceType: "primary",
    assetId: "apush-little-rock-rally",
    source: "CED Topic 8.6, KC-8.2.I: progress toward racial equality was slow",
    ced_review: "pending",
    attribution:
      "John T. Bledsoe, photograph of a rally at the Arkansas state capitol, Little Rock, 1959, for U.S. News and World Report",
    alt: "A crowd of white people, mostly men, stands on the steps of a large stone building with columns. Some carry American flags. Their signs read: Race mixing is communism, and Stop the race mixing.",
    description:
      "A crowd of white men, women, and a few young people stands on the steps of the state capitol, a stone building with tall columns. Several hold American flags. Two signs read “Race mixing is communism.” Another reads “Stop the race mixing.” A man in a checked shirt speaks into a microphone.",
    citation:
      "Library of Congress, Prints and Photographs Division, U.S. News and World Report Magazine Collection, LC-DIG-ppmsca-19754.",
  },
  reaganGovernment: {
    id: "reagan-1981-government",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 9.2, KC-9.1.I.A: Ronald Reagan’s victory in the election of 1980 allowed conservatives to enact significant tax cuts and continue the deregulation of many industries",
    ced_review: "pending",
    attribution: "Ronald Reagan, first inaugural address, January 20, 1981",
    citation:
      "Ronald Reagan, First Inaugural Address (January 20, 1981). The Avalon Project, Yale Law School.",
    note: "An “elite” is a small group with special power or knowledge.",
    text: "The economic ills we suffer have come upon us over several decades. They will not go away in days, weeks, or months, but they will go away. . . .\n\nIn this present crisis, government is not the solution to our problem; government is the problem. From time to time, we have been tempted to believe that society has become too complex to be managed by self-rule, that government by an elite group is superior to government for, by, and of the people. But if no one among us is capable of governing himself, then who among us has the capacity to govern someone else?",
  },
  reaganBerlin: {
    id: "reagan-berlin-1987",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 9.3, KC-9.3.I.A: Reagan asserted U.S. opposition to communism through speeches, diplomatic efforts, and a buildup of weapons",
    ced_review: "pending",
    attribution:
      "Ronald Reagan, speech at the Brandenburg Gate in West Berlin, June 12, 1987",
    citation:
      "Ronald Reagan, Remarks on East-West Relations at the Brandenburg Gate (June 12, 1987). The American Presidency Project, University of California, Santa Barbara.",
    note: "“Token gestures” are small acts that change little. “Liberalization” means giving people more freedom.",
    text: "Are these the beginnings of profound changes in the Soviet state? Or are they token gestures, intended to raise false hopes in the West, or to strengthen the Soviet system without changing it? We welcome change and openness; for we believe that freedom and security go together, that the advance of human liberty can only strengthen the cause of world peace. There is one sign the Soviets can make that would be unmistakable, that would advance dramatically the cause of freedom and peace.\n\nGeneral Secretary Gorbachev, if you seek peace, if you seek prosperity for the Soviet Union and Eastern Europe, if you seek liberalization: Come here to this gate! Mr. Gorbachev, open this gate! Mr. Gorbachev, tear down this wall!",
  },
  bushTerror: {
    id: "bush-2001-terror",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 9.6, KC-9.3.II.A: in the wake of the attacks of 2001, the United States launched military efforts against terrorism",
    ced_review: "pending",
    attribution: "George W. Bush, speech to Congress, September 20, 2001",
    citation:
      "George W. Bush, Address Before a Joint Session of the Congress (September 20, 2001). The American Presidency Project, University of California, Santa Barbara.",
    note: "Al Qaida is another spelling of Al Qaeda, the group that carried out the attacks of September 11.",
    text: "The enemy of America is not our many Muslim friends; it is not our many Arab friends. Our enemy is a radical network of terrorists and every government that supports them.\n\nOur war on terror begins with Al Qaida, but it does not end there. It will not end until every terrorist group of global reach has been found, stopped, and defeated.\n\nAmericans are asking, why do they hate us? They hate what we see right here in this Chamber, a democratically elected government. Their leaders are self-appointed. They hate our freedoms—our freedom of religion, our freedom of speech, our freedom to vote and assemble and disagree with each other.",
  },
  clintonBigGovernment: {
    id: "clinton-1996-government",
    type: "source",
    sourceType: "primary",
    source:
      "CED Topic 9.2, KC-9.1.I.B: some efforts to reduce the size and scope of government met with inertia and liberal opposition",
    ced_review: "pending",
    attribution: "Bill Clinton, State of the Union address, January 23, 1996",
    citation:
      "Bill Clinton, Address Before a Joint Session of the Congress on the State of the Union (January 23, 1996). The American Presidency Project, University of California, Santa Barbara.",
    note: "“Bureaucratic” means full of offices and rules. “To fend for themselves” means to look after themselves with no help.",
    text: "We know big Government does not have all the answers. We know there's not a program for every problem. We know, and we have worked to give the American people a smaller, less bureaucratic Government in Washington. And we have to give the American people one that lives within its means. The era of big Government is over.\n\nBut we cannot go back to the time when our citizens were left to fend for themselves. Instead, we must go forward as one America, one nation working together to meet the challenges we face together. Self-reliance and teamwork are not opposing virtues; we must have both.",
  },
  foreignBornTable: {
    id: "foreign-born-1970-2022",
    type: "source",
    medium: "table",
    sourceType: "secondary",
    source:
      "CED Topic 9.5, KC-9.2.II.B: international migration from Latin America and Asia increased dramatically",
    ced_review: "pending",
    attribution: "People born in another country, counted by the U.S. Census Bureau",
    caption: "Foreign-born population of the United States, 1970–2022",
    columns: ["Year", "Number of people", "Share of the population"],
    rows: [
      ["1970", "9.6 million", "4.7 percent"],
      ["1980", "14.1 million", "6.2 percent"],
      ["1990", "19.8 million", "7.9 percent"],
      ["2000", "31.1 million", "11.1 percent"],
      ["2010", "40.0 million", "12.9 percent"],
      ["2022", "46.2 million", "13.9 percent"],
    ],
    citation:
      "U.S. Census Bureau, Working Papers 81 and 96, and The Foreign-Born Population in the United States: 2022 (2024).",
  },
};
