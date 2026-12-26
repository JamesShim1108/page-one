// Reusable source records. Lessons, questions, and writing prompts refer to
// these IDs instead of copying URLs. Course content is built from the CED and
// College Board materials first, then Khan Academy, The Princeton Review,
// Fiveable, and Albert. Add a record here when content first cites it.

export const sources = [
  {
    id: "ced",
    label:
      "College Board: AP U.S. History Course and Exam Description (effective fall 2026)",
    url: "https://apcentral.collegeboard.org/media/pdf/ap-us-history-course-and-exam-description.pdf",
    note: "Course framework, learning objectives, key concepts, exam format, and scoring rubrics. Recorded for checking in ced.js, skills.js, framework.js, and exam-format.js.",
  },
  {
    id: "ced-clarifications",
    label:
      "College Board: AP U.S. History Course and Exam Description clarifications (effective fall 2026)",
    url: "https://apcentral.collegeboard.org/media/pdf/ap-us-history-course-and-exam-description-clarifications-effective-fall-2026.pdf",
    note: "Corrects Key Concept 2.1.II.D (cash crops) and confirms the May 2027 short-answer and long essay format.",
  },
  {
    id: "exam",
    label: "College Board: AP history exam updates for 2027",
    url: "https://apcentral.collegeboard.org/courses/ap-history-exam-updates",
    note: "Three required short-answer questions with sources and one required long essay question, starting with the May 2027 exam.",
  },
  {
    id: "exam-page",
    label: "College Board: AP United States History exam (AP Central)",
    url: "https://apcentral.collegeboard.org/courses/ap-united-states-history/exam",
    note: "Released free-response questions and scoring guidelines.",
  },
  {
    id: "fiveable-apush-unit-1",
    label: "Fiveable: AP U.S. History Unit 1, Contact & Colonization, 1491-1607",
    url: "https://fiveable.me/apush/unit-1",
    note: "Topic-by-topic overview used to cross-check the coverage and examples in Unit 1.",
  },
  {
    id: "albert-apush-contextualization-p1",
    label: "Albert: Contextualization in Period 1 (AP U.S. History review)",
    url: "https://www.albert.io/blog/contextualization-in-period-1-ap-us-history-review/",
    note: "Used to cross-check the context for Topic 1.1.",
  },
  {
    id: "albert-apush-european-exploration",
    label: "Albert: European Exploration in the Americas (AP U.S. History review)",
    url: "https://www.albert.io/blog/ap-us-history-european-exploration-americas/",
    note: "Used to cross-check motives, navigation technology, and the Treaty of Tordesillas in Topic 1.3.",
  },
  {
    id: "albert-apush-columbian-exchange",
    label:
      "Albert: The Columbian Exchange, Spanish Exploration, and Conquest (AP U.S. History study guide)",
    url: "https://www.albert.io/blog/the-columbian-exchange-spanish-exploration-and-conquest-an-ap-us-history-study-guide/",
    note: "Used to cross-check the exchange, epidemics, conquest, and silver in Topic 1.4.",
  },
  {
    id: "albert-apush-labor-slavery-caste",
    label:
      "Albert: Labor, Slavery, and Caste in the Spanish Colonial System (AP U.S. History review)",
    url: "https://www.albert.io/blog/ap-us-history-labor-slavery-caste-spanish-colonial/",
    note: "Used to cross-check the encomienda, the mita, enslaved African labor, and the casta ranks in Topic 1.5.",
  },
  {
    id: "albert-apush-cultural-interactions",
    label:
      "Albert: Topic 1.6, Cultural Interactions Between Europeans, Native Americans, and Africans",
    url: "https://www.albert.io/blog/ap-us-history-topic-1-6-cultural-interactions-between-europeans-native-americans-and-africans/",
    note: "Used to cross-check borrowing, resistance, and justifications for subjugation in Topic 1.6.",
  },
  {
    id: "harriot-1588",
    label:
      "Thomas Harriot, A Briefe and True Report of the New Found Land of Virginia (1588), Project Gutenberg eBook #4247",
    url: "https://www.gutenberg.org/ebooks/4247",
    note: "Public-domain text of the primary source quoted in the Unit 1 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "fiveable-apush-unit-2",
    label: "Fiveable: AP U.S. History Unit 2, Colonial America, 1607-1754",
    url: "https://fiveable.me/apush/unit-2",
    note: "Topic-by-topic overview used to cross-check the coverage and examples in Unit 2.",
  },
  {
    id: "rowlandson-1682",
    label:
      "Mary Rowlandson, The Sovereignty and Goodness of God, or Narrative of the Captivity and Restoration of Mrs. Mary Rowlandson (1682), Project Gutenberg eBook #851",
    url: "https://www.gutenberg.org/ebooks/851",
    note: "Public-domain text of the primary source quoted in the Unit 2 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "equiano-1789",
    label:
      "Olaudah Equiano, The Interesting Narrative of the Life of Olaudah Equiano (1789), Standard Ebooks edition",
    url: "https://standardebooks.org/ebooks/olaudah-equiano/the-interesting-narrative-of-the-life-of-olaudah-equiano",
    note: "Public-domain text of the primary source quoted in the Unit 2 Practice Test. Quotations are checked against this edition.",
  },
  {
    id: "edwards-1741",
    label:
      "Jonathan Edwards, Sinners in the Hands of an Angry God (1741), in Selected Sermons of Jonathan Edwards, ed. H. Norman Gardiner (1904), Project Gutenberg eBook #34632",
    url: "https://www.gutenberg.org/ebooks/34632",
    note: "Public-domain text of the primary source quoted in the Unit 2 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "declaration-1776",
    label:
      "The Declaration of Independence of the United States of America (1776), Project Gutenberg eBook #16780",
    url: "https://www.gutenberg.org/ebooks/16780",
    note: "Public-domain text of the primary source quoted in the Unit 3 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "paine-1776",
    label: "Thomas Paine, Common Sense (1776), Project Gutenberg eBook #147",
    url: "https://www.gutenberg.org/ebooks/147",
    note: "Public-domain text of the primary source quoted in the Unit 3 Practice Test. Quotations are checked against this edition.",
  },
  {
    id: "federalist-1787",
    label:
      "Alexander Hamilton, James Madison, and John Jay, The Federalist Papers (1787-1788), Project Gutenberg eBook #1404",
    url: "https://www.gutenberg.org/ebooks/1404",
    note: "Public-domain text of the primary source quoted in the Unit 3 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "constitution-1787",
    label: "The Constitution of the United States (1787), Project Gutenberg eBook #5",
    url: "https://www.gutenberg.org/ebooks/5",
    note: "Public-domain text of the primary source quoted in the Unit 3 Practice Test. Quotations are checked against this edition.",
  },
  {
    id: "jefferson-1801",
    label:
      "Thomas Jefferson, First Inaugural Address (1801), NLTK inaugural corpus transcript",
    url: "https://github.com/nltk/nltk_data",
    note: "Public-domain presidential address quoted in the Unit 4 Practice Test. Quotations are checked against the corpus transcript.",
  },
  {
    id: "monroe-1823",
    label:
      "James Monroe, Seventh Annual Message to Congress (1823), in State of the Union Addresses of James Monroe, Project Gutenberg eBook #5014",
    url: "https://www.gutenberg.org/ebooks/5014",
    note: "Public-domain text of the message that contains the Monroe Doctrine, quoted in the Unit 4 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "tocqueville-1835",
    label:
      "Alexis de Tocqueville, Democracy in America, vol. 1 (1835), Reeve translation, Project Gutenberg eBook #815",
    url: "https://www.gutenberg.org/ebooks/815",
    note: "Public-domain text of the primary source quoted in the Unit 4 Practice Test. Quotations are checked against this edition.",
  },
  {
    id: "jackson-1830",
    label:
      "Andrew Jackson, Second Annual Message to Congress (1830), in State of the Union Addresses of Andrew Jackson, Project Gutenberg eBook #5016",
    url: "https://www.gutenberg.org/ebooks/5016",
    note: "Public-domain text of the primary source quoted in the Unit 4 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "seneca-falls-1848",
    label:
      "Declaration of Sentiments (1848), in History of Woman Suffrage, vol. 1, Project Gutenberg eBook #28020",
    url: "https://www.gutenberg.org/ebooks/28020",
    note: "Public-domain text of the primary source quoted in the Unit 4 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "douglass-1845",
    label:
      "Frederick Douglass, Narrative of the Life of Frederick Douglass, an American Slave (1845), Project Gutenberg eBook #23",
    url: "https://www.gutenberg.org/ebooks/23",
    note: "Public-domain text of the primary source quoted in the Unit 4 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "polk-1845",
    label: "James K. Polk, Inaugural Address (1845), NLTK inaugural corpus transcript",
    url: "https://github.com/nltk/nltk_data",
    note: "Public-domain presidential address quoted in the Unit 5 Practice Test and short-answer questions. Quotations are checked against the corpus transcript.",
  },
  {
    id: "polk-1846",
    label:
      "James K. Polk, Second Annual Message to Congress (1846), in State of the Union Addresses of James Polk, Project Gutenberg eBook #5019",
    url: "https://www.gutenberg.org/ebooks/5019",
    note: "Public-domain text of the primary source quoted in the Unit 5 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "thoreau-1849",
    label:
      "Henry David Thoreau, Resistance to Civil Government, later titled On the Duty of Civil Disobedience (1849), Project Gutenberg eBook #71",
    url: "https://www.gutenberg.org/ebooks/71",
    note: "Public-domain text of the primary source quoted in the Unit 5 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "lincoln-speeches",
    label:
      "Abraham Lincoln, speeches and the Lincoln-Douglas debates, in Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate, Project Gutenberg eBook #48364",
    url: "https://www.gutenberg.org/ebooks/48364",
    note: "Public-domain text of the primary source quoted in the Unit 5 Practice Test and short-answer questions. Quotations are checked against this edition.",
  },
  {
    id: "lincoln-1861",
    label:
      "Abraham Lincoln, First Inaugural Address (1861), NLTK inaugural corpus transcript",
    url: "https://github.com/nltk/nltk_data",
    note: "Public-domain presidential address quoted in the Unit 5 Practice Test and short-answer questions. Quotations are checked against the corpus transcript.",
  },
  {
    id: "hayes-1877",
    label:
      "Rutherford B. Hayes, Inaugural Address (1877), NLTK inaugural corpus transcript",
    url: "https://github.com/nltk/nltk_data",
    note: "Public-domain presidential address quoted in the Unit 5 Practice Test and short-answer questions. Quotations are checked against the corpus transcript.",
  },
  {
    id: "fiveable-apush-unit-6",
    label: "Fiveable: AP U.S. History Unit 6 review",
    url: "https://fiveable.me/apush/unit-6",
    note: "Checked for coverage, common mistakes, and the topics that students miss most.",
  },
  {
    id: "historical-statistics",
    label:
      "U.S. Census Bureau: Historical Statistics of the United States, Colonial Times to 1970",
    url: "https://www.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970.html",
    note: "Railroad mileage (series Q 321), steel production (P 265), wheat harvests and prices (K 507–508), unemployment (D 86), automobiles (Q 153), and households with radios (R 104).",
  },
  {
    id: "dhs-yearbook",
    label:
      "U.S. Department of Homeland Security: Yearbook of Immigration Statistics, Table 1",
    url: "https://ohss.dhs.gov/topics/immigration/yearbook/2022/table1",
    note: "Number of immigrants in each year.",
  },
  {
    id: "zitkala-1921",
    label: "Zitkala-Sa, American Indian Stories (1921), Project Gutenberg eBook #10376",
    url: "https://www.gutenberg.org/ebooks/10376",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "jackson-1881",
    label:
      "Helen Hunt Jackson, A Century of Dishonor (1881), Project Gutenberg eBook #50560",
    url: "https://www.gutenberg.org/ebooks/50560",
    note: "Used for Jackson’s argument about broken treaties in Topic 6.3.",
  },
  {
    id: "grady-1886",
    label: "Henry W. Grady, “The New South” (1886), in the American Yawp Reader",
    url: "https://www.americanyawp.com/reader/18-industrial-america/henry-grady-on-the-new-south-1886/",
    note: "Text of the speech quoted in Topic 6.4.",
  },
  {
    id: "washington-1901",
    label: "Booker T. Washington, Up from Slavery (1901), Project Gutenberg eBook #2376",
    url: "https://www.gutenberg.org/ebooks/2376",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "wells-1892",
    label:
      "Ida B. Wells, Southern Horrors: Lynch Law in All Its Phases (1892), Project Gutenberg eBook #14975",
    url: "https://www.gutenberg.org/ebooks/14975",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "plessy-1896",
    label:
      "Legal Information Institute, Cornell Law School: Plessy v. Ferguson, 163 U.S. 537 (1896)",
    url: "https://www.law.cornell.edu/supremecourt/text/163/537",
    note: "The majority opinion and Justice Harlan’s dissent.",
  },
  {
    id: "carnegie-1889",
    label:
      "Andrew Carnegie, “Wealth,” North American Review (June 1889), Swarthmore College",
    url: "https://www.swarthmore.edu/SocSci/rbannis1/AIH19th/Carnegie.html",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "riis-1890",
    label:
      "Jacob A. Riis, How the Other Half Lives (1890), Project Gutenberg eBook #45502",
    url: "https://www.gutenberg.org/ebooks/45502",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "addams-1910",
    label:
      "Jane Addams, Twenty Years at Hull-House (1910), Project Gutenberg eBook #1325",
    url: "https://www.gutenberg.org/ebooks/1325",
    note: "Used for the work of Hull House in Topic 6.9.",
  },
  {
    id: "sumner-1883",
    label:
      "William Graham Sumner, What Social Classes Owe to Each Other (1883), Project Gutenberg eBook #18603",
    url: "https://www.gutenberg.org/ebooks/18603",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "bellamy-1888",
    label:
      "Edward Bellamy, Looking Backward, 2000 to 1887 (1888), Project Gutenberg eBook #624",
    url: "https://www.gutenberg.org/ebooks/624",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "george-1879",
    label: "Henry George, Progress and Poverty (1879), Project Gutenberg eBook #55308",
    url: "https://www.gutenberg.org/ebooks/55308",
    note: "Used for George’s question about poverty and progress in Topic 6.11.",
  },
  {
    id: "cleveland-1887",
    label:
      "Grover Cleveland, Veto Message (February 16, 1887), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/veto-message-237",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "omaha-1892",
    label: "Populist Party Platform of 1892, The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/populist-party-platform-1892",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "plunkitt-1905",
    label:
      "William L. Riordon, Plunkitt of Tammany Hall (1905), Project Gutenberg eBook #2810",
    url: "https://www.gutenberg.org/ebooks/2810",
    note: "Public-domain text of a primary source quoted in Unit 6. Quotations are checked against this edition.",
  },
  {
    id: "fiveable-apush-unit-7",
    label: "Fiveable: AP U.S. History, Unit 7",
    url: "https://fiveable.me/apush/unit-7",
    note: "Used to check the order and scope of topics. No text was copied.",
  },
  {
    id: "anti-imperialist-1899",
    label:
      "Platform of the American Anti-Imperialist League (1899), Internet Modern History Sourcebook",
    url: "https://sourcebooks.fordham.edu/mod/1899antiimp.asp",
    note: "Public-domain text of a primary source quoted in Unit 7. Quotations are checked against this edition.",
  },
  {
    id: "sinclair-1906",
    label: "Upton Sinclair, The Jungle (1906), Project Gutenberg eBook #140",
    url: "https://www.gutenberg.org/ebooks/140",
    note: "Public-domain text of a primary source quoted in Unit 7. Quotations are checked against this edition.",
  },
  {
    id: "wilson-1917",
    label:
      "Woodrow Wilson, Address to a Joint Session of Congress (April 2, 1917), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/address-joint-session-congress-requesting-declaration-war-against-germany",
    note: "Public-domain text of a primary source quoted in Unit 7. Quotations are checked against this edition.",
  },
  {
    id: "fdr-1937-inaugural",
    label: "Franklin D. Roosevelt, Second Inaugural Address (1937), The Avalon Project",
    url: "https://avalon.law.yale.edu/20th_century/froos2.asp",
    note: "Public-domain text of a primary source quoted in Unit 7. Quotations are checked against this edition.",
  },
  {
    id: "fdr-1937-chicago",
    label:
      "Franklin D. Roosevelt, Address at Chicago (October 5, 1937), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/address-chicago",
    note: "Public-domain text of a primary source quoted in Unit 7. Quotations are checked against this edition.",
  },
  {
    id: "korematsu-1944",
    label: "Korematsu v. United States, 323 U.S. 214 (1944), Legal Information Institute",
    url: "https://www.law.cornell.edu/supremecourt/text/323/214",
    note: "Public-domain text of a primary source quoted in Unit 7. Quotations are checked against this edition.",
  },
  {
    id: "eo-8802",
    label: "Executive Order 8802 (1941), National Archives",
    url: "https://www.archives.gov/milestone-documents/executive-order-8802",
    note: "Public-domain text of a primary source quoted in Unit 7. Quotations are checked against this edition.",
  },
  {
    id: "census-large-cities",
    label:
      "Gibson and Jung, Historical Census Statistics on Population Totals by Race for Large Cities (U.S. Census Bureau, 2005)",
    url: "https://www.census.gov/library/working-papers/2005/demo/POP-twps0076.html",
    note: "Black population of Chicago, Detroit, and New York, 1910–1930.",
  },
  {
    id: "fiveable-apush-unit-8",
    label: "Fiveable: AP U.S. History, Unit 8",
    url: "https://fiveable.me/apush/unit-8",
    note: "Used to check the order and scope of topics. No text was copied.",
  },
  {
    id: "truman-1947",
    label: "Harry S. Truman, Address to Congress (March 12, 1947), The Avalon Project",
    url: "https://avalon.law.yale.edu/20th_century/trudoc.asp",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "brown-1954",
    label: "Brown v. Board of Education (1954), National Archives",
    url: "https://www.archives.gov/milestone-documents/brown-v-board-of-education",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "eisenhower-1961",
    label: "Dwight D. Eisenhower, Farewell Address (1961), The Avalon Project",
    url: "https://avalon.law.yale.edu/20th_century/eisenhower001.asp",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "johnson-1964",
    label:
      "Lyndon B. Johnson, Remarks at the University of Michigan (1964), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/remarks-the-university-michigan",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "johnson-1965",
    label:
      "Lyndon B. Johnson, The American Promise (1965), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/special-message-the-congress-the-american-promise",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "johnson-immigration",
    label:
      "Lyndon B. Johnson, Remarks at the Signing of the Immigration Bill (1965), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/remarks-the-signing-the-immigration-bill-liberty-island-new-york",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "nixon-1970",
    label: "Richard Nixon, State of the Union (1970), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/annual-message-the-congress-the-state-the-union-2",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "carter-1979",
    label:
      "Jimmy Carter, Address on Energy and National Goals (1979), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/address-the-nation-energy-and-national-goals-the-malaise-speech",
    note: "Public-domain text of a primary source quoted in Unit 8. Quotations are checked against this edition.",
  },
  {
    id: "fiveable-apush-unit-9",
    label: "Fiveable: AP U.S. History, Unit 9",
    url: "https://fiveable.me/apush/unit-9",
    note: "Used to check the order and scope of topics. No text was copied.",
  },
  {
    id: "reagan-1981",
    label: "Ronald Reagan, First Inaugural Address (1981), The Avalon Project",
    url: "https://avalon.law.yale.edu/20th_century/reagan1.asp",
    note: "Public-domain text of a primary source quoted in Unit 9. Quotations are checked against this edition.",
  },
  {
    id: "reagan-1987",
    label:
      "Ronald Reagan, Remarks at the Brandenburg Gate (1987), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/remarks-east-west-relations-the-brandenburg-gate-west-berlin",
    note: "Public-domain text of a primary source quoted in Unit 9. Quotations are checked against this edition.",
  },
  {
    id: "bush-2001",
    label:
      "George W. Bush, Address to Congress (September 20, 2001), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/address-before-joint-session-the-congress-the-united-states-response-the-terrorist-attacks",
    note: "Public-domain text of a primary source quoted in Unit 9. Quotations are checked against this edition.",
  },
  {
    id: "clinton-1996",
    label: "Bill Clinton, State of the Union (1996), The American Presidency Project",
    url: "https://www.presidency.ucsb.edu/documents/address-before-joint-session-the-congress-the-state-the-union-10",
    note: "Public-domain text of a primary source quoted in Unit 9. Quotations are checked against this edition.",
  },
  {
    id: "census-foreign-born",
    label: "U.S. Census Bureau, The Foreign-Born Population in the United States: 2022",
    url: "https://www.census.gov/library/publications/2024/acs/acsbr-019.html",
    note: "Number and share of people born in another country, 1970–2022, with Census Working Papers 81 and 96.",
  },
];
