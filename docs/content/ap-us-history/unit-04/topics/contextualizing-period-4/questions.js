// Original practice questions for Topic 4.1. q-numbered items are topic practice.
import { topicBank } from "../../../kit.js";

export const bank = topicBank("4.1", [
  {
    id: "q01",
    s: "democracy-and-national-culture",
    sub: "1.A",
    kc: ["KC-4.1.I"],
    q: "Which of the following developments in voting occurred in the United States between 1800 and 1848?",
    right:
      "Most states dropped property requirements, so nearly all adult white men could vote",
    at: 1,
    wrong: [
      [
        "States extended the vote to women who owned property and to all free Black men in the North",
        "Women could not vote anywhere in this period, and some states took the vote from free Black men.",
      ],
      [
        "Congress passed a law that required every state to grant the vote to all adult citizens",
        "Voting qualifications remained a matter for the states.",
      ],
      [
        "States raised property requirements, which reduced the number of men who could take part in elections",
        "Property requirements were lowered or dropped in most states.",
      ],
    ],
    why: "As new western states entered the Union and older states revised their constitutions, property requirements for white men ended in most places.",
    d: "The “women and Black men” choice is plausible because suffrage was a major reform topic, but the expansion in this period applied to white men.",
  },
  {
    id: "q02",
    s: "market-revolution-overview",
    sub: "4.A",
    kc: ["KC-4.2"],
    q: "The growth of factories, canals, and steamboats in the early 1800s is best understood in the context of which of the following?",
    right:
      "An economic shift in which more Americans produced goods for sale in distant markets",
    at: 3,
    wrong: [
      [
        "A decline in foreign trade that forced farmers to raise crops for their own families only",
        "Trade and commercial production increased in this period.",
      ],
      [
        "A federal program that made every factory and canal the property of the national government",
        "Most factories and many canals were privately owned or built by the states.",
      ],
      [
        "A drop in immigration that left American employers unable to hire workers in any city",
        "Immigration to Northern cities increased in these decades.",
      ],
    ],
    why: "The market revolution replaced much household production with production for sale, and new transportation helped to link producers and consumers.",
    d: "The “foreign trade” choice is plausible because trade disruptions affected merchants, but the long-term trend was toward more commercial production.",
  },
  {
    id: "q03",
    s: "expansion-and-slavery",
    sub: "1.A",
    kc: ["KC-4.3.II"],
    q: "How did the acquisition of lands in the West affect the politics of slavery between 1800 and 1848?",
    right:
      "It gave rise to contests over whether slavery would be allowed to spread into new territories",
    at: 0,
    wrong: [
      [
        "It ended the debate because every new territory was closed to slavery by federal law",
        "Congress did not close every territory to slavery, and the debate grew.",
      ],
      [
        "It united the sections because the North and South agreed on the rules for new territories",
        "The sections disagreed over the extension of slavery.",
      ],
      [
        "It removed the issue from Congress because the territories alone decided about slavery",
        "Congress took part in decisions about slavery in the territories.",
      ],
    ],
    why: "Each new addition of land raised the question of whether slavery would spread, and Congress and the sections struggled over the answer.",
    d: "The “closed-to-slavery” choice is plausible because the Missouri Compromise banned slavery in part of the Louisiana Purchase, but it did not settle the issue.",
  },
  {
    id: "q04",
    s: "democracy-and-national-culture",
    sub: "1.B",
    kc: ["KC-4.1.III"],
    q: "Which of the following best describes how many Americans worked to improve their society between 1800 and 1848?",
    right:
      "They formed voluntary organizations outside of government to change behavior and institutions",
    at: 2,
    wrong: [
      [
        "They relied mainly on federal agencies that Congress created to carry out reform programs",
        "Reformers worked mainly through private organizations rather than federal agencies.",
      ],
      [
        "They withdrew from public life and avoided joining groups that tried to influence others",
        "Many reformers formed groups and sought to influence public opinion.",
      ],
      [
        "They waited for state legislatures to appoint boards that would carry out each reform",
        "Most reform groups began as private associations.",
      ],
    ],
    why: "Inspired by new religious and intellectual movements, many Americans joined voluntary associations for temperance, abolition, and women's rights.",
    d: "The “federal agencies” choice is plausible because reformers sometimes asked for new laws, but their main work was done by voluntary groups.",
  },
  {
    id: "q05",
    s: "market-revolution-overview",
    sub: "5.B",
    r: "causation",
    kc: ["KC-4.2.I"],
    q: "Which of the following best explains why manufacturing and agricultural production expanded dramatically in the early 1800s?",
    right:
      "Canals, steamboats, and other new transportation enlarged the markets for goods",
    at: 1,
    wrong: [
      [
        "A permanent federal ban on imports that gave American farmers control of world markets",
        "No permanent ban on imports gave American farmers control of world markets.",
      ],
      [
        "A fall in the size of the average farm, which raised the price of food in every region",
        "Production grew because markets expanded, not because farms became smaller.",
      ],
      [
        "A national tax on European goods that paid directly for the construction of every factory",
        "Factories were mainly financed by private investors.",
      ],
    ],
    why: "Canals, steamboats, and later railroads lowered the cost of moving goods and extended the reach of producers.",
    d: "The “import ban” choice is plausible because the Embargo Act briefly encouraged domestic manufacturing, but it did not give farmers control of world markets.",
  },
  {
    id: "q06",
    s: "expansion-and-slavery",
    sub: "1.B",
    kc: ["KC-4.3.I"],
    q: "Which of the following was a goal of United States foreign policy in the early 1800s?",
    right: "Expanding the nation's borders and promoting foreign trade",
    at: 0,
    wrong: [
      [
        "Joining permanent military alliances with the leading European powers to defend American trade",
        "American leaders avoided permanent alliances with European powers.",
      ],
      [
        "Reducing trade with the rest of the world so that the nation could rely on its own farms",
        "The government sought to protect and increase foreign trade.",
      ],
      [
        "Acquiring overseas colonies in Asia and the Pacific in order to build a naval empire",
        "Overseas colonies in Asia came later, in the 1890s.",
      ],
    ],
    why: "The United States tried to claim territory throughout North America and to promote foreign trade while avoiding European conflicts.",
    d: "The “permanent alliance” choice is plausible because the United States had been allied with France in the 1770s, but later policy avoided alliances.",
  },
  {
    id: "q07",
    s: "democracy-and-national-culture",
    sub: "4.A",
    kc: ["KC-4.1.II"],
    q: "The emergence of a new national culture in the early 1800s is best understood in the context of which of the following?",
    right:
      "A growing desire to define an American identity, shaped by European and Romantic ideas",
    at: 3,
    wrong: [
      [
        "A European refusal to export books, art, and ideas to the United States after the War of 1812",
        "European books, art, and ideas continued to reach the United States.",
      ],
      [
        "A federal program that required every region to adopt a single set of customs and beliefs",
        "Regions kept distinct cultures, and the federal government did not impose one.",
      ],
      [
        "A decline in religious life after the Revolution, which left few Americans with shared beliefs",
        "Religious life grew in the early 1800s, especially during the Second Great Awakening.",
      ],
    ],
    why: "Americans wanted a culture of their own, but they drew on European Romanticism, liberal ideas, and regional traditions.",
    d: "The “European refusal” choice is plausible because the war strained relations, but cultural and commercial ties continued.",
  },
  {
    id: "q08",
    s: "market-revolution-overview",
    sub: "5.A",
    r: "comparison",
    kc: ["KC-4.2.III"],
    q: "Which of the following describes a difference between the North and the South by the 1840s?",
    right:
      "The North built factories, banks, and cities, while the South relied on exporting cotton",
    at: 2,
    wrong: [
      [
        "The South built more canals and railroads than the North, which linked its farms to its factories",
        "The North built far more canals and railroads than the South.",
      ],
      [
        "The North relied on enslaved labor for most work, while the South relied on wage labor",
        "Slavery was concentrated in the South, and the North ended or reduced slavery.",
      ],
      [
        "The South received most of the new immigrants, while the North attracted almost none",
        "Most immigrants settled in the North and Midwest.",
      ],
    ],
    why: "Economic development encouraged the growth of different regions, with Northern industry and commerce and a Southern economy based on staple crops.",
    d: "The “canals and railroads” choice is plausible because both regions used transportation, but the North built much more of it.",
  },
  {
    id: "q09",
    s: "expansion-and-slavery",
    sub: "5.B",
    r: "causation",
    kc: ["KC-4.3.II"],
    q: "Which of the following best explains why westward expansion increased tensions between the North and the South?",
    right:
      "New territories raised the issue of slavery's spread and the balance of power in Congress",
    at: 1,
    wrong: [
      [
        "Westerners refused to pay federal taxes that would finance roads and canals in the East",
        "The conflict between the North and South centered on slavery.",
      ],
      [
        "Northern manufacturers wanted to stop all western settlement in order to protect their workers",
        "Northern leaders did not seek to stop western settlement as a whole.",
      ],
      [
        "Southern planters wanted western lands for factories that the North had refused to build",
        "Southern planters sought western lands for farming and slave labor.",
      ],
    ],
    why: "Admitting new states and organizing territories could shift the balance of free and slave states, so every addition of land raised the stakes for both sections.",
    d: "The “tax” choice is plausible because westerners cared about federal spending, but the main sectional conflict concerned slavery.",
  },
]);
