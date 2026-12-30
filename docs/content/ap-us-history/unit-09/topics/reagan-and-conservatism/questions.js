// Original practice questions for Topic 9.2. t-numbered items belong to the Unit 9
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.reaganGovernment };

export const bank = topicBank("9.2", [
  mc(
    "q01",
    "reagan",
    "1.A",
    "President Reagan’s economic program of 1981 was based on the idea that",
    0,
    "lower taxes would lead people to invest and make the economy grow",
    [
      [
        "the government should hire everyone who was out of work",
        "This was closer to the New Deal.",
      ],
      ["higher taxes on companies would balance the budget", "He cut such taxes."],
      [
        "prices should be set by a board in Washington, as they had been in World War II",
        "He wanted less control.",
      ],
    ],
    "Supporters called this supply-side economics, and critics called it “trickle-down.”",
    "The “hire everyone” choice is plausible because unemployment was a central problem of 1981 and 1982, but his answer was tax cuts.",
  ),
  mc(
    "q02",
    "reagan",
    "5.B",
    "Why did the federal debt grow so quickly in the 1980s?",
    3,
    "Taxes were cut while spending on defense went up",
    [
      ["Social Security was ended", "It went on."],
      [
        "The government bought most of the nation’s railroads and factories",
        "These remained in private hands.",
      ],
      [
        "Congress had refused to let the president spend any money at all on the armed forces",
        "Defense spending rose sharply.",
      ],
    ],
    "The debt almost tripled in eight years.",
    "The “Social Security” choice is plausible because it is one of the largest programs, but it was kept, and in 1983 it was strengthened.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "limits-of-cuts",
    "3.B",
    "Which evidence best supports the claim that conservatives had trouble making the government smaller?",
    1,
    "Spending on Social Security and Medicare kept growing under Reagan",
    [
      ["Reagan won forty-nine states in 1984", "This shows his popularity."],
      [
        "Many conservatives wrote books on the free market",
        "Books do not show the size of government.",
      ],
      [
        "The top rate of the income tax fell from 70 to 28 percent",
        "This shows success on taxes.",
      ],
    ],
    "These programs were popular with voters of both parties.",
    "The “top rate” choice is plausible because it is a real result of the period, but it is about taxes rather than about the size of programs.",
    { kc: ["KC-9.1.I.B"] },
  ),
  mc(
    "q04",
    "limits-of-cuts",
    "1.B",
    "The welfare law of 1996, signed by President Clinton,",
    2,
    "set time limits and work rules for people who received aid",
    [
      ["doubled the amount of aid to each family", "It reduced aid in many cases."],
      ["ended Social Security for older Americans", "It did not touch this program."],
      [
        "was opposed by every Republican member of Congress because it cost too much",
        "Most Republicans supported it.",
      ],
    ],
    "A Democratic president had promised to “end welfare as we know it.”",
    "The “doubled” choice is plausible because some spending on child care did rise, but the main point was to limit aid.",
    { kc: ["KC-9.1.I.C"] },
  ),
  mc(
    "q05",
    "limits-of-cuts",
    "5.A",
    "The Affordable Care Act of 2010 shows continuity with the Great Society because it",
    0,
    "used federal power to help more people get health insurance",
    [
      [
        "was passed with strong support from both parties",
        "It passed without Republican votes.",
      ],
      ["ended Medicare and Medicaid", "It built on them."],
      [
        "put all hospitals under the ownership of the federal government, as in Britain",
        "Most hospitals remained private.",
      ],
    ],
    "Democrats had tried to widen health coverage since the time of Truman.",
    "The “both parties” choice is plausible because Medicare had won some Republican votes in 1965, but this law did not.",
    { r: "continuity", kc: ["KC-9.1.I.C"] },
  ),
  mc(
    "q06",
    "culture",
    "1.A",
    "The phrase “culture wars” refers to conflicts in the 1980s and after over",
    3,
    "matters such as abortion, family, religion, and art",
    [
      ["the best way to defend Europe from attack", "This was a military question."],
      [
        "trade in films between the United States and Japan",
        "This is not what it means.",
      ],
      [
        "the use of nuclear weapons by the armed forces against the Soviet Union",
        "This belonged to the Cold War.",
      ],
    ],
    "Each side thought that the nation’s basic values were at stake.",
    "The “films” choice is plausible because films and music were often the target of complaints, but the quarrel was among Americans.",
    { kc: ["KC-9.2.II.C"] },
  ),
  mc(
    "q07",
    "reagan",
    "5.B",
    "What was one effect of President Reagan’s decision to dismiss striking air traffic controllers in 1981?",
    1,
    "Employers became more willing to replace workers who went on strike",
    [
      ["Union membership rose to its highest level", "It continued to fall."],
      [
        "All airports in the nation were closed for two years",
        "Flights were cut for a time but went on.",
      ],
      [
        "Congress gave government workers the right to strike",
        "Federal workers still may not strike.",
      ],
    ],
    "The number of large strikes fell sharply in the years after.",
    "The “union membership” choice is plausible because workers might have joined in answer, but the decline went on.",
    { r: "causation" },
  ),
  mc(
    "q08",
    "culture",
    "5.B",
    "Which feature of American politics after 1980 was a continuity with the 1970s?",
    2,
    "The activity of religious conservatives in elections",
    [
      [
        "The high level of trust in the federal government",
        "Trust had already fallen by then.",
      ],
      [
        "The support of most white Southerners for the Democratic Party in elections for president",
        "Most had moved to the Republicans.",
      ],
      ["The use of social media in campaigns", "This was new in the 2000s."],
    ],
    "Groups such as the Moral Majority were founded at the end of the 1970s.",
    "The “Southerners” choice is plausible because it had been true for a century, but it was a pattern that ended.",
    { r: "continuity", kc: ["KC-9.1.I"] },
  ),
  mc(
    "t01",
    "reagan",
    "3.A",
    "Which of the following best states Reagan’s main claim in the excerpt?",
    1,
    "Government had become a cause of the nation’s economic troubles",
    [
      [
        "The nation had no serious economic problems",
        "He speaks of “economic ills” and a “crisis.”",
      ],
      [
        "The troubles of the economy could be ended within a few weeks",
        "He says that they will not go away in days, weeks, or months.",
      ],
      [
        "Only a small group of experts should be trusted to run the government",
        "He rejects “government by an elite group.”",
      ],
    ],
    "He says that “government is not the solution to our problem; government is the problem.”",
    "The “weeks” choice is plausible because he does promise to act at once, but he warns that results will take time.",
    { ...T },
  ),
  mc(
    "t02",
    "reagan",
    "4.B",
    "The view in the excerpt marks the greatest change from the ideas of",
    3,
    "Lyndon Johnson, who had used federal programs to fight poverty",
    [
      ["Barry Goldwater, who had run for president in 1964", "Reagan had supported him."],
      [
        "Grover Cleveland, who had vetoed aid to farmers in 1887",
        "He also believed in limited government.",
      ],
      [
        "Calvin Coolidge, who had favored low taxes and few rules for business in the 1920s",
        "Reagan admired him.",
      ],
    ],
    "The Great Society had rested on the belief that government could solve such problems.",
    "The “Goldwater” choice is plausible because he is the name most often linked with this speech, but as someone who agreed with it.",
    { ...T },
  ),
  mc(
    "t03",
    "limits-of-cuts",
    "5.B",
    "Which policy most directly followed from the view in the excerpt?",
    0,
    "Large cuts in income taxes in 1981",
    [
      ["The creation of Medicaid", "This was in 1965."],
      [
        "A new federal program to give jobs to people out of work",
        "This does not fit his view.",
      ],
      [
        "The creation of the Environmental Protection Agency and the passage of the Clean Air Act",
        "These were in 1970.",
      ],
    ],
    "Reagan thought that people would use the money better than Washington.",
    "The “jobs program” choice is plausible because unemployment was high, but such a program would have made government larger.",
    { ...T, r: "causation", kc: ["KC-9.1.I.A"] },
  ),
]);
