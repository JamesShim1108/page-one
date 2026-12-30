// Free-response practice in the AP Environmental Science format (10 points for each question).
// Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "A brown sky by afternoon",
    headline:
      "Explain a smog event, test a hypothesis about it, and propose a way to reduce it.",
    kind: "Design an investigation",
    prompt:
      "A student thinks that ozone in her city is higher on hot days. She records the highest temperature and the highest ozone level at the same station on five weekdays in July.",
    blocks: [
      table(
        "Five July days (hypothetical data)",
        ["Day", "Highest temperature (°C)", "Highest ozone (ppb)"],
        [
          ["1", "24", "42"],
          ["2", "28", "60"],
          ["3", "31", "75"],
          ["4", "35", "96"],
          ["5", "37", "105"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the hypothesis that the student is testing.",
        points: [
          [
            "Hypothesis",
            "Earn the point for stating that ozone is higher when the temperature is higher.",
          ],
        ],
        answer: "If the temperature is higher, then the level of ozone will be higher.",
        review: ["7.2", "recipe", "The recipe"],
      },
      {
        id: "a2",
        ask: "Describe the relationship that the data show.",
        points: [
          [
            "Relationship",
            "Earn the point for stating that ozone rises as temperature rises, with values from the table.",
          ],
        ],
        answer:
          "As the temperature rose from 24°C to 37°C, ozone rose from 42 to 105 ppb.",
        review: ["7.2", "day", "Read the graph of a day"],
      },
      {
        id: "a3",
        ask: "Explain why it was important to use only weekdays.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that traffic is different on weekends, so emissions of NOₓ and VOCs would also change.",
          ],
        ],
        answer:
          "There is less traffic on weekends, so there would be less NOₓ. If she mixed weekdays and weekends, she could not tell whether temperature or traffic caused a difference.",
        review: ["7.2", "recipe", "The recipe"],
      },
      {
        id: "a4",
        ask: "Describe one change that would make the conclusion more reliable.",
        points: [
          [
            "Change",
            "Earn the point for using more days, more summers, or several stations.",
          ],
        ],
        answer:
          "She could record data for every weekday of the summer and not only five, so one unusual day would matter less.",
        review: ["7.4", "measure", "Design a measurement"],
      },
      {
        id: "b1",
        ask: "Identify the TWO types of primary pollutant that react to form photochemical smog.",
        points: [
          [
            "Pollutants",
            "Earn the point for nitrogen oxides and volatile organic compounds (or hydrocarbons).",
          ],
        ],
        answer: "Nitrogen oxides and volatile organic compounds.",
        review: ["7.2", "recipe", "The recipe"],
      },
      {
        id: "b2",
        ask: "Explain why ozone is highest in the afternoon although traffic is heaviest in the morning.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that sunlight is needed for the reactions, so ozone accumulates after the primary pollutants have been released.",
          ],
        ],
        answer:
          "Cars release nitrogen oxides in the morning, but sunlight has to break them apart before ozone can form. The sun is strongest later, so ozone accumulates until the afternoon.",
        review: ["7.2", "day", "Read the graph of a day"],
      },
      {
        id: "b3",
        ask: "Describe one effect of ozone near the ground on human health.",
        points: [
          [
            "Effect",
            "Earn the point for irritated lungs, worse asthma, or irritated eyes.",
          ],
        ],
        answer: "It inflames the lungs and can cause an asthma attack.",
        review: ["7.2", "harm", "Harm and help"],
      },
      {
        id: "c1",
        ask: "Calculate the percent increase in ozone from Day 1 to Day 5. Show your work.",
        points: [
          ["Setup and answer", "Earn the point for (105 − 42) ÷ 42 × 100 = 150%."],
        ],
        answer: "(105 − 42) ÷ 42 × 100 = 150%.",
        review: ["7.1", "law", "A law that worked"],
      },
      {
        id: "c2",
        ask: "Propose a step that the city could take to reduce ozone, and explain how it would work.",
        points: [
          [
            "Step",
            "Earn the point for a step that cuts NOₓ or VOCs, such as better public transport, vapor recovery nozzles, or tests of car exhaust.",
          ],
          [
            "Explanation",
            "Earn the point for linking the step to less NOₓ or fewer VOCs and so to less ozone.",
          ],
        ],
        answer:
          "The city could make buses and trains free on hot days. Fewer people would drive, so cars would release less NOₓ, and less ozone would form.",
        review: ["7.2", "harm", "Harm and help"],
      },
    ],
    alternate:
      "In (a3), you could also state that using the same type of day keeps other variables constant.",
    errors: [
      "Writing a hypothesis as a question in (a1).",
      "Naming ozone as a primary pollutant in (b1).",
      "Stating in (b2) that traffic is heaviest in the afternoon. The prompt says that it is heaviest in the morning.",
      "Proposing a scrubber on a coal plant in (c2) without linking it to NOₓ. Scrubbers mainly remove SO₂.",
    ],
  }),
  frq(7, 2, {
    title: "Dead fish in a mountain lake",
    headline: "Trace acid from a chimney to a lake, and choose a solution.",
    kind: "Analyze a problem and propose a solution",
    prompt:
      "A coal-burning power plant lies 200 km upwind of a mountain region. Lake Pine lies on granite, and Lake Cove lies on limestone. Over 40 years, the pH of Lake Pine fell from 6.8 to 4.8, and its trout disappeared. The pH of Lake Cove did not change.",
    parts: [
      {
        id: "a1",
        ask: "Identify one primary pollutant from the plant that leads to acid deposition.",
        points: [["Pollutant", "Earn the point for sulfur dioxide or nitrogen oxides."]],
        answer: "Sulfur dioxide.",
        review: ["7.7", "form", "How it forms"],
      },
      {
        id: "a2",
        ask: "Describe how this pollutant becomes an acid.",
        points: [
          [
            "Description",
            "Earn the point for stating that it reacts with water and oxygen in the air to form sulfuric or nitric acid.",
          ],
        ],
        answer:
          "Sulfur dioxide reacts with oxygen and water in the air and forms sulfuric acid, which falls with the rain.",
        review: ["7.7", "form", "How it forms"],
      },
      {
        id: "a3",
        ask: "Explain why the lakes are affected although the plant is 200 km away.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that wind carries the gases or acids before they fall.",
          ],
        ],
        answer:
          "The lakes are downwind. The gases travel with the wind for a day or more, and they become acid on the way.",
        review: ["7.7", "form", "How it forms"],
      },
      {
        id: "b1",
        ask: "Calculate how many times more acidic Lake Pine is now than it was 40 years ago.",
        points: [["Answer", "Earn the point for 100 times."]],
        answer:
          "The pH fell by 6.8 − 4.8 = 2. Each step is a factor of 10, so the lake is 10 × 10 = 100 times as acidic.",
        review: ["7.7", "form", "How it forms"],
      },
      {
        id: "b2",
        ask: "Explain why the pH of Lake Cove did not change.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that limestone, or calcium carbonate, neutralizes the acid.",
          ],
        ],
        answer:
          "Lake Cove lies on limestone. The calcium carbonate in the rock reacts with the acid and neutralizes it.",
        review: ["7.7", "rock", "Why one lake dies and another does not"],
      },
      {
        id: "c1",
        ask: "Describe one effect of acid deposition on land, other than its effect on lakes.",
        points: [
          [
            "Effect",
            "Earn the point for nutrients washed from the soil, toxic aluminum released, harm to trees, or damage to buildings and statues.",
          ],
        ],
        answer: "Acid washes calcium out of the soil, so the trees grow poorly.",
        review: ["7.7", "effects", "What it does"],
      },
      {
        id: "d1",
        ask: "Identify a device that the plant could use to reduce the pollutant that you named in part (a1), and describe how it works.",
        points: [
          [
            "Device",
            "Earn the point for a scrubber (or a fluidized bed for sulfur dioxide).",
          ],
          [
            "How it works",
            "Earn the point for stating that the smoke passes through a spray or powder, often lime, that reacts with the gas and removes it.",
          ],
        ],
        answer:
          "The plant could install a wet scrubber. The smoke passes through a spray of water and lime, which reacts with the sulfur dioxide and takes it out of the smoke.",
        review: ["7.6", "plants", "At the power plant"],
      },
      {
        id: "d2",
        ask: "Describe one disadvantage of the device.",
        points: [
          [
            "Disadvantage",
            "Earn the point for its cost, or the sludge that has to be disposed of.",
          ],
        ],
        answer: "It makes a wet sludge that has to be stored safely, which costs money.",
        review: ["7.6", "plants", "At the power plant"],
      },
      {
        id: "d3",
        ask: "A resident suggests adding limestone to Lake Pine each year. Explain why this would not solve the problem for good.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that acid would keep falling, because the source has not changed, so the limestone would have to be added again and again.",
          ],
        ],
        answer:
          "The limestone would raise the pH for a time, but the plant would still release sulfur dioxide, and acid rain would keep falling. The lake would become acidic again when the limestone was used up.",
        review: ["7.7", "rock", "Why one lake dies and another does not"],
      },
    ],
    alternate:
      "In (a1), nitrogen oxides earn the point. Then (a2) must describe nitric acid, and the device in (d1) must remove NOₓ.",
    errors: [
      "Naming carbon dioxide in (a1). It makes rain slightly acidic but is not the cause of acid rain.",
      "Writing “2 times” in (b1).",
      "Naming an electrostatic precipitator in (d1). It removes particulates and not gases.",
      "Stating that limestone “absorbs” acid without naming the reaction. “Neutralizes” is the word to use.",
    ],
  }),
];
