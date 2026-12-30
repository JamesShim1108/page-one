// Original practice questions for Topic 6.8. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.riisTenements, kc: ["KC-6.2.I.A"] };

export const bank = topicBank("6.8", [
  mc(
    "q01",
    "old-and-new",
    "1.A",
    "After 1880, a growing share of immigrants to the United States came from",
    1,
    "southern and eastern Europe",
    [
      ["Ireland and Germany", "They constituted most of the earlier arrivals."],
      ["West Africa and the Caribbean", "Few people came from there in this period."],
      ["England and Scotland", "People still came, but their share fell."],
    ],
    "Italians, Poles, Russian Jews, and others came in large numbers.",
    "The “Ireland and Germany” choice is plausible because both still sent many people, but their share was falling.",
  ),
  mc(
    "q02",
    "push-and-pull",
    "5.B",
    "Which of the following was a push factor for Jews who left the Russian Empire after 1881?",
    2,
    "Violent attacks and laws against them",
    [
      ["Jobs in the clothing trade of New York", "This was a pull factor."],
      [
        "An offer of free land from the Russian government",
        "The government limited where they could live.",
      ],
      [
        "A shortage of ships to the United States",
        "Cheaper and faster ships made travel easier.",
      ],
    ],
    "Pogroms and harsh laws made life dangerous.",
    "The “jobs” choice is plausible because it did draw people to New York, but it pulled them and did not push them.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "neighborhoods",
    "1.B",
    "Ethnic neighborhoods helped newcomers mainly by offering",
    0,
    "jobs, churches, and aid in a familiar language",
    [
      [
        "large houses with yards at a low price",
        "Most people lived in crowded tenements.",
      ],
      [
        "protection from all contact with other groups in the city",
        "Groups lived close together and mixed at work.",
      ],
      [
        "free passage back to Europe for each family",
        "People paid for their own travel.",
      ],
    ],
    "Newspapers, shops, and mutual aid societies eased the move to a new country.",
    "The “protection” choice is plausible because the neighborhoods did keep languages and customs alive, but they were not closed off.",
    { kc: ["KC-6.2.I.B"] },
  ),
  mc(
    "q04",
    "push-and-pull",
    "5.A",
    "Black Southerners who left rural areas in the 1880s and immigrants from eastern Europe were similar in that many of them",
    3,
    "moved to escape poverty and persecution",
    [
      [
        "were recruited by the government to settle the West",
        "Neither group was recruited in this way.",
      ],
      [
        "planned to return home after a few years",
        "This was more common among some Italian workers.",
      ],
      ["were barred by law from working in cities", "Both groups found work in cities."],
    ],
    "The CED names poverty, persecution, and a lack of opportunity as causes for both.",
    "The “return home” choice is plausible because some migrants did plan to go back, but few of these did.",
    { r: "comparison" },
  ),
  mc(
    "q05",
    "push-and-pull",
    "4.B",
    "Which development in the United States best explains the timing of the increase in immigration?",
    1,
    "The growth of industry and of its demand for labor",
    [
      ["The end of the Homestead Act", "The law remained in force."],
      [
        "The passage of state laws that paid immigrants to come",
        "Immigrants paid their own way.",
      ],
      ["The decline of cities on the East Coast", "They grew quickly."],
    ],
    "Mills, mines, and railroads needed workers who would accept low pay.",
    "The “Homestead Act” choice is plausible because land did attract some immigrants, but it did not end and most newcomers went to cities.",
    { kc: ["KC-6.1.II.B.ii"] },
  ),
  mc(
    "q06",
    "old-and-new",
    "3.A",
    "In 1882, 788,992 immigrants arrived. In 1892, 579,663 did. Which of the following conclusions do these two figures support?",
    2,
    "More immigrants arrived in 1882 than in 1892",
    [
      [
        "The number of immigrants fell in every year from 1882 to 1892",
        "Two years cannot show what happened in between.",
      ],
      [
        "Fewer than a million immigrants arrived in the entire decade",
        "The two years alone add up to more.",
      ],
      [
        "Chinese exclusion was the only cause of the change",
        "The figures do not show causes.",
      ],
    ],
    "Only the comparison between the two years is given.",
    "The “every year” choice is plausible because the later number is lower, but immigration rose and fell in between.",
  ),
  mc(
    "q07",
    "neighborhoods",
    "5.B",
    "Which of the following was an effect of rapid migration to cities?",
    0,
    "Overcrowded housing and poor sanitation",
    [
      ["Lower rents in the centers of cities", "Demand pushed rents up."],
      ["A fall in the number of factory workers", "The number grew."],
      [
        "The end of political machines",
        "Machines grew stronger with the help of new voters.",
      ],
    ],
    "Cities could not build housing, water, and sewer lines as fast as people came.",
    "The “political machines” choice is plausible because cities and machines are linked, but migration strengthened them.",
    { r: "causation" },
  ),
  mc(
    "q08",
    "push-and-pull",
    "1.B",
    "The term “birds of passage” was used for immigrants who",
    3,
    "worked for a time and then went home",
    [
      [
        "moved from the city to a farm in the West",
        "The term was about a return to the home country.",
      ],
      [
        "came with their whole family to stay permanently",
        "This was the opposite pattern.",
      ],
      ["were sent back at the port for illness", "They had not been allowed to enter."],
    ],
    "Many Italian men saved their wages and returned to buy land.",
    "The “farm” choice is plausible because it describes a second move, but these workers went back across the ocean.",
  ),
  mc(
    "t01",
    "neighborhoods",
    "3.A",
    "Which of the following best states Riis’s argument in the excerpt?",
    2,
    "Conditions in the tenements harm the entire city, and so the city must act",
    [
      [
        "Conditions in the tenements are the fault of the poor alone",
        "He calls the tenements the result of “our own wrong.”",
      ],
      [
        "Conditions in the tenements are better than most readers think",
        "He describes disease, crime, and misery.",
      ],
      [
        "Conditions in the tenements will improve without any action",
        "He asks what readers are going to do.",
      ],
    ],
    "He says that disease reaches “rich and poor alike” and ends with a question to the reader.",
    "The “fault of the poor” choice is plausible because he does write about crime and begging, but he blames the system.",
    T,
  ),
  mc(
    "t02",
    "neighborhoods",
    "2.B",
    "Riis most likely stressed that epidemics carried death “to rich and poor alike” in order to",
    1,
    "persuade wealthier readers that reform was in their own interest",
    [
      [
        "persuade poor readers to move out of the city",
        "His readers were mostly from the middle and upper classes.",
      ],
      [
        "prove that doctors had found the cause of all diseases",
        "He does not discuss medicine.",
      ],
      [
        "show that rich and poor families often lived in the same buildings",
        "He describes a line between the two.",
      ],
    ],
    "A reader who did not care about the poor might still fear for his or her own family.",
    "The “same buildings” choice is plausible because the phrase puts rich and poor together, but disease crossed the line between them.",
    T,
  ),
  mc(
    "t03",
    "neighborhoods",
    "5.B",
    "The conditions that Riis describes contributed most directly to which of the following?",
    3,
    "The growth of settlement houses and housing reform",
    [
      [
        "The passage of the Homestead Act",
        "This law was passed almost thirty years before.",
      ],
      ["The founding of the Grange", "The Grange was a farmers’ group."],
      ["The end of immigration from Italy", "Immigration from Italy grew after 1890."],
    ],
    "Reformers opened settlement houses, and New York passed new housing laws.",
    "The “Homestead Act” choice is plausible because some hoped that the West would relieve the cities, but the date does not fit.",
    { ...T, r: "causation" },
  ),
]);
