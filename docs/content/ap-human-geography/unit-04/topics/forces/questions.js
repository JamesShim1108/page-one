import { bank as build, question, stimulus, table } from "../../../kit.js";

const cases = stimulus(
  table(
    "Three countries (made up for practice)",
    ["Country", "Government", "Links between regions", "Differences in income"],
    [
      [
        "P",
        "A constitution that most people respect",
        "Railways reach every region",
        "Small",
      ],
      ["Q", "Four parties, each for one language group", "Poor", "Large"],
      [
        "R",
        "Most people outside the capital distrust it",
        "All roads lead to the capital",
        "Very large",
      ],
    ],
  ),
);

export const bank = build("4.10", [
  question(
    "two-forces",
    1,
    "easy",
    "What is a centripetal force?",
    [
      ["One that pulls a state apart", "This is a centrifugal force."],
      ["One that holds a state together", null],
      ["One that moves people from farms to cities", "This is urbanization."],
      [
        "One that comes from another country",
        "A centripetal force can come from anywhere.",
      ],
    ],
    "A",
    "A shared language, a trusted government, or a national team can bring people together.",
    "Consider a petal, which is attached to the center of a flower.",
  ),
  question(
    "two-forces",
    1,
    "easy",
    "Which of the following is a centrifugal force?",
    [
      ["A national holiday that everyone enjoys", "This brings people together."],
      [
        "A railway that links all of the regions to one another",
        "Contact between regions helps to unite them.",
      ],
      ["A constitution that is widely respected", "This brings people together."],
      ["Great differences in wealth between regions", null],
    ],
    "B",
    "People in a poor region may feel that the state does not care about them, and those in a rich one may not want to share.",
    "Which one gives people a reason to be angry with the rest of the country?",
  ),
  question(
    "apart",
    1,
    "easy",
    "What is a failed state?",
    [
      ["One whose government has lost control", null],
      [
        "A state with a small economy and few exports",
        "Many small economies are well governed.",
      ],
      [
        "A state that leaves the United Nations or another group",
        "This would not mean that its government had failed.",
      ],
      ["A state that loses a war", "It may still govern itself."],
    ],
    "C",
    "It may be unable to keep people safe, collect taxes, or provide schools and clinics. Somalia in the 1990s is an example.",
    "What is a government supposed to be able to do?",
  ),
  question(
    "together",
    1,
    "medium",
    "How can building roads and schools in a poor region act as a centripetal force?",
    [
      [
        "It makes the region richer than the capital within a few years.",
        "This is unlikely and is not the reason.",
      ],
      ["It forces people to give up their language.", "Building roads does not do this."],
      ["It shows people that the state serves them as well.", null],
      ["It lets the region become independent.", "This would be the reverse."],
    ],
    "A",
    "More equal development gives people a stake in the country and connects them with other regions.",
    "How would you feel if the state had built nothing where you live?",
  ),
  question(
    "two-forces",
    1,
    "medium",
    "In one country, religion unites 95 percent of the people. In another, two religions compete for power. What does this demonstrate?",
    [
      [
        "Religion always acts as a centripetal force within a state.",
        "The second country shows that it is not.",
      ],
      [
        "Religion is always a centrifugal force.",
        "The first country shows that it is not.",
      ],
      ["Religion has no effect on states.", "Both cases show an effect."],
      ["The same factor can unite one state and divide another.", null],
    ],
    "C",
    "What matters is whether most people share it, and how it is used.",
    "Compare what religion does in each country.",
  ),
  question(
    "apart",
    1,
    "medium",
    "Which is a possible result of strong centrifugal forces?",
    [
      [
        "More equal roads, schools, and services in all of the regions",
        "This is a result of centripetal forces.",
      ],
      ["An ethnic movement that calls for its own state", null],
      ["Greater trust in the national government", "Centrifugal forces reduce trust."],
      ["A stronger sense of a shared culture", "This is a result of centripetal forces."],
    ],
    "D",
    "If a group feels excluded, it may turn to its own identity and leaders.",
    "What might people do if they no longer feel that they belong?",
  ),
  question(
    "together",
    1,
    "hard",
    "What is ethnonationalism, and why can it be a danger, though it can unite people?",
    [
      [
        "A belief in open borders, which some people reject",
        "The term is not about migration policy.",
      ],
      [
        "Love of one’s hometown, which weakens loyalty to the state",
        "This is local pride.",
      ],
      ["Loyalty to one ethnic group, which may leave others out", null],
      [
        "A trade policy that protects local goods, which raises prices",
        "The term is not about trade.",
      ],
    ],
    "A",
    "It can bring the main group together. Minorities may then be treated as if they do not belong.",
    "Who is united by it, and who is not?",
  ),
  question(
    "together",
    5,
    "hard",
    "Which country in the table is most likely to remain together, and why?",
    [
      ["Country P, because it has several forces that unite it", null],
      [
        "Country R, because its capital has the most jobs",
        "This leaves other regions behind.",
      ],
      ["Neither, because all states break up in time", "Many have lasted for centuries."],
      [
        "Country Q, because it has the most languages",
        "Many languages can make unity harder.",
      ],
    ],
    "C",
    "It has a respected constitution, good links between regions, and small differences in income.",
    "Count the forces of each kind in each row.",
    cases,
  ),
]);
