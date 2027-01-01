// Free-response practice in the AP Environmental Science format (10 points for each question).
// Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "Heating a town",
    headline: "Calculate energy use, and apply the results to select a system.",
    kind: "Analyze a problem and do the calculations",
    prompt:
      "A town of 4,000 homes uses electricity from a coal plant. Each home uses 900 kWh of electricity per month. The plant burns 0.45 kg of coal to make 1 kWh, and each kilogram of coal releases 2.4 kg of carbon dioxide.",
    parts: [
      {
        id: "a1",
        ask: "Calculate the electricity that the town uses in one year, in kWh. Show your work.",
        points: [
          [
            "Setup",
            "Earn the point for multiplying 4,000 homes by 900 kWh and by 12 months.",
          ],
          ["Answer", "Earn the point for 43,200,000 kWh (4.32 × 10⁷ kWh)."],
        ],
        answer: "4,000 homes × 900 kWh/month × 12 months = 43,200,000 kWh.",
        review: ["6.2", "math", "Do the math"],
      },
      {
        id: "a2",
        ask: "Calculate the mass of coal that is burned for the town in one year, in metric tons. (1 metric ton = 1,000 kg) Show your work.",
        points: [
          [
            "Setup",
            "Earn the point for multiplying your answer from part (a1) by 0.45 and dividing by 1,000.",
          ],
          ["Answer", "Earn the point for 19,440 metric tons."],
        ],
        answer:
          "43,200,000 kWh × 0.45 kg/kWh = 19,440,000 kg. 19,440,000 ÷ 1,000 = 19,440 metric tons.",
        review: ["6.5", "plant", "How a power plant works"],
      },
      {
        id: "a3",
        ask: "Calculate the mass of carbon dioxide that is released in one year, in metric tons. Show your work.",
        points: [["Answer", "Earn the point for 19,440 × 2.4 = 46,656 metric tons."]],
        answer: "19,440 metric tons of coal × 2.4 = 46,656 metric tons of CO₂.",
        review: ["6.5", "costs", "What it does to the environment"],
      },
      {
        id: "b1",
        ask: "Describe how heat from burning coal is turned into electricity.",
        points: [
          [
            "Description",
            "Earn the point for stating that heat boils water, and that steam spins a turbine, which turns a generator.",
          ],
        ],
        answer:
          "The heat turns water into steam. The steam spins a turbine, and the turbine turns a generator, which makes electricity.",
        review: ["6.5", "plant", "How a power plant works"],
      },
      {
        id: "b2",
        ask: "The plant is near the town. Explain how cogeneration could reduce the total amount of fuel that the town uses.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that heat that is now wasted could warm homes, so less fuel would be needed for heating.",
          ],
        ],
        answer:
          "The plant now wastes most of its heat. If it sent the heat to homes through pipes, the homes would burn less fuel in their own furnaces.",
        review: ["6.3", "cogen", "Two uses from one fire"],
      },
      {
        id: "c1",
        ask: "The town could replace the coal plant with wind turbines. Each one would make 7,200,000 kWh per year. Calculate the number of turbines that the town would need.",
        points: [["Answer", "Earn the point for 43,200,000 ÷ 7,200,000 = 6 turbines."]],
        answer: "43,200,000 kWh ÷ 7,200,000 kWh per turbine = 6 turbines.",
        review: ["6.12", "judge", "Good and bad"],
      },
      {
        id: "c2",
        ask: "Describe one environmental disadvantage of the wind turbines.",
        points: [
          [
            "Disadvantage",
            "Earn the point for stating that birds or bats can be killed by the blades, or that habitat is cleared for roads and towers.",
          ],
        ],
        answer: "Birds and bats can be killed if they fly into the spinning blades.",
        review: ["6.12", "judge", "Good and bad"],
      },
      {
        id: "c3",
        ask: "Explain why the town would still need another source of electricity or a way to store it.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that wind is intermittent, so the turbines make no electricity when the air is still.",
          ],
        ],
        answer:
          "Wind does not blow all of the time. On a still day, the turbines would make no electricity, and people would still need it.",
        review: ["6.12", "judge", "Good and bad"],
      },
    ],
    alternate:
      "In (a3), you can also multiply 43,200,000 kWh by 0.45 and 2.4 to obtain 46,656,000 kg, and then divide by 1,000.",
    errors: [
      "Stopping at one month in (a1).",
      "Leaving the answer to (a2) in kilograms when the question asks for metric tons.",
      "Writing “steam makes electricity” in (b1). Name the turbine and the generator.",
      "Giving noise or looks as the environmental disadvantage in (c2).",
    ],
  }),
  frq(6, 2, {
    title: "A nuclear plant and its river",
    headline: "Explain how the plant operates, and weigh its benefits against its waste.",
    kind: "Analyze a problem and propose a solution",
    prompt:
      "A nuclear power plant has run beside a river for 40 years. The river is 6°C warmer below the plant than above it, and there are fewer trout there. Used fuel is stored in pools and steel containers at the plant.",
    parts: [
      {
        id: "a1",
        ask: "Identify the process that releases energy in the plant’s reactor.",
        points: [["Process", "Earn the point for nuclear fission."]],
        answer: "Nuclear fission.",
        review: ["6.6", "fission", "How it works"],
      },
      {
        id: "a2",
        ask: "Describe the role of control rods in the reactor.",
        points: [
          [
            "Role",
            "Earn the point for stating that they absorb neutrons and so slow or stop the reaction.",
          ],
        ],
        answer:
          "Control rods absorb neutrons. With fewer free neutrons, fewer uranium atoms split, so the reaction slows down.",
        review: ["6.6", "fission", "How it works"],
      },
      {
        id: "b1",
        ask: "Identify the type of pollution that warms the river.",
        points: [["Type", "Earn the point for thermal pollution."]],
        answer: "Thermal pollution.",
        review: ["6.5", "plant", "How a power plant works"],
      },
      {
        id: "b2",
        ask: "Explain why there are fewer trout below the plant.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that warm water holds less dissolved oxygen, and that trout need a great deal of oxygen.",
          ],
        ],
        answer:
          "Warm water holds less dissolved oxygen than cold water does. Trout need water that is rich in oxygen, so they die or move away.",
        review: ["5.2", "effects", "What happens next"],
      },
      {
        id: "b3",
        ask: "Propose one solution that would reduce the warming of the river, and explain how it would work.",
        points: [
          [
            "Solution",
            "Earn the point for a cooling tower or a cooling pond, or using the warm water to heat buildings.",
          ],
          [
            "Explanation",
            "Earn the point for stating that the water loses heat before it returns to the river.",
          ],
        ],
        answer:
          "The plant could build a cooling tower. The water would lose its heat to the air there, so it would be cooler when it returned to the river.",
        review: ["6.5", "costs", "What it does to the environment"],
      },
      {
        id: "c1",
        ask: "One substance in the used fuel has a half-life of 30 years. Calculate the percentage that is left after 120 years. Show your work.",
        points: [
          ["Setup", "Earn the point for finding 120 ÷ 30 = 4 half-lives."],
          ["Answer", "Earn the point for 6.25%."],
        ],
        answer: "120 ÷ 30 = 4 half-lives. 100% → 50% → 25% → 12.5% → 6.25%.",
        review: ["6.6", "halflife", "Half-life"],
      },
      {
        id: "c2",
        ask: "Some members of the community want to replace the plant with one that burns natural gas. Provide one environmental argument against this change.",
        points: [
          [
            "Argument",
            "Earn the point for stating that burning gas releases carbon dioxide, which adds to climate change, while the nuclear plant releases none as it runs.",
          ],
        ],
        answer:
          "A plant that burns natural gas releases carbon dioxide, a greenhouse gas. The nuclear plant releases none while it runs, so the change would increase the town’s effect on the climate.",
        review: ["6.6", "judge", "Clean air, dangerous waste"],
      },
      {
        id: "c3",
        ask: "Provide one environmental argument for the change.",
        points: [
          [
            "Argument",
            "Earn the point for stating that no more radioactive waste would be made, or that the risk of an accident that releases radiation would end.",
          ],
        ],
        answer:
          "The plant would stop making radioactive waste, which has to be kept safe for thousands of years.",
        review: ["6.6", "judge", "Clean air, dangerous waste"],
      },
    ],
    alternate:
      "In (b3), you could also propose to use the warm water to heat nearby buildings, which is a form of cogeneration.",
    errors: [
      "Writing fusion in (a1).",
      "Stating in (b2) that the fish were killed by radiation. The prompt gives a change in temperature.",
      "Stopping after three half-lives in (c1).",
      "Stating that nuclear power is renewable in (c2).",
    ],
  }),
];
