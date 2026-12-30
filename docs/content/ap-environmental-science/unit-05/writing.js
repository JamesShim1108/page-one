// Free-response practice in the AP Environmental Science format (10 points for each question).
// Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "A farm on a falling aquifer",
    headline: "Describe a problem, propose solutions, and weigh their costs.",
    kind: "Analyze a problem and propose a solution",
    prompt:
      "A farming region in a dry plain grows corn with furrow irrigation. All of the water comes from an aquifer that is shared by 2,000 farms. The water table has fallen 30 m in 40 years. Some fields have a white crust, and the wind carries away topsoil each spring.",
    parts: [
      {
        id: "a1",
        ask: "Identify the concept that explains why each farmer keeps pumping although the aquifer is shrinking.",
        points: [["Concept", "Earn the point for the tragedy of the commons."]],
        answer: "The tragedy of the commons.",
        review: ["5.1", "idea", "One pasture, ten families"],
      },
      {
        id: "a2",
        ask: "Explain how this concept applies to the aquifer.",
        points: [
          [
            "Application",
            "Earn the point for stating that each farmer gains from pumping more, and that the loss of water is shared by all.",
          ],
        ],
        answer:
          "Each farmer keeps the income from the extra water, but the drop in the water table is shared by all 2,000 farms, so no one has a reason to pump less alone.",
        review: ["5.1", "idea", "One pasture, ten families"],
      },
      {
        id: "b1",
        ask: "Identify the process that caused the white crust, and describe how it harms crops.",
        points: [
          ["Process", "Earn the point for salinization."],
          [
            "Harm",
            "Earn the point for stating that salt in the soil becomes toxic to plants or makes it difficult for roots to take up water.",
          ],
        ],
        answer:
          "The process is salinization. As water evaporates, it leaves its salt in the soil. The salt becomes toxic to the plants, and their roots have trouble taking up water.",
        review: ["5.5", "harm", "Drowned or salted"],
      },
      {
        id: "c1",
        ask: "Propose one other method of irrigation that would slow the loss of groundwater.",
        points: [["Solution", "Earn the point for drip irrigation or spray irrigation."]],
        answer: "The farms could use drip irrigation.",
        review: ["5.5", "methods", "Four methods"],
      },
      {
        id: "c2",
        ask: "Explain how this method would reduce the amount of water that is pumped.",
        points: [
          [
            "Explanation",
            "Earn the point for linking the method to less evaporation or runoff, so that less must be pumped for the same crop.",
          ],
        ],
        answer:
          "Drip hoses release water at the roots, so only about 5% is lost to evaporation and runoff, compared with about one third for furrows. The farm can pump less and still give its corn the same amount of water.",
        review: ["5.5", "methods", "Four methods"],
      },
      {
        id: "c3",
        ask: "Describe one disadvantage of the method that you proposed in part (c1).",
        points: [
          [
            "Disadvantage",
            "Earn the point for a real cost, such as the high price of the system, or energy to run the pumps for spray irrigation.",
          ],
        ],
        answer:
          "Drip systems are expensive to buy and install, so small farms may not be able to pay for them.",
        review: ["5.5", "methods", "Four methods"],
      },
      {
        id: "d1",
        ask: "Describe one practice that would reduce the loss of topsoil to the wind.",
        points: [
          [
            "Practice",
            "Earn the point for a practice that slows wind or covers soil, such as windbreaks, no-till agriculture, cover crops, or strip cropping.",
          ],
        ],
        answer:
          "Farmers could plant rows of trees along the edges of the fields as windbreaks.",
        review: ["5.15", "hold", "Keep the soil in place"],
      },
      {
        id: "d2",
        ask: "Explain how this practice prevents erosion.",
        points: [
          [
            "Explanation",
            "Earn the point for stating what the practice does to the wind or the soil.",
          ],
        ],
        answer:
          "The trees slow the wind, so it has less force to lift and carry the soil.",
        review: ["5.15", "hold", "Keep the soil in place"],
      },
      {
        id: "e1",
        ask: "Propose one policy, other than a change in the method of irrigation, that would protect the aquifer for the entire region.",
        points: [
          [
            "Policy",
            "Earn the point for a realistic policy, such as a limit on pumping, a price for each liter, or payments to farmers who grow crops that need less water.",
          ],
        ],
        answer:
          "The region could set a yearly limit on how much each farm may pump, and use meters to check it.",
        review: ["5.1", "fixes", "How to prevent it"],
      },
    ],
    alternate:
      "In (c1), spray irrigation earns the point too, but then the disadvantage in (c3) should match it. Spray systems cost more than furrows and need energy to run.",
    errors: [
      "Calling the white crust waterlogging. A crust means that water has left and salt has stayed.",
      "Naming saltwater intrusion in (b1). That happens to aquifers near a coast.",
      "Writing “it uses less water” in (c2) without explaining why less is lost.",
      "Proposing terraces in (d1). They slow water on a slope, and this land is flat and windy.",
    ],
  }),
  frq(5, 2, {
    title: "How much forest, how much fish?",
    headline:
      "Show each step of the calculation, and use the results to evaluate what is sustainable.",
    kind: "Analyze a problem and do the calculations",
    prompt:
      "An island has a forest of 12,000 hectares that holds 200 m³ of wood in each hectare. The forest grows by 2.5% each year. The island also has a fishery and imports beef from the mainland.",
    parts: [
      {
        id: "a1",
        ask: "Calculate the volume of wood in the entire forest. Show your work.",
        points: [
          [
            "Setup and answer",
            "Earn the point for 12,000 ha × 200 m³/ha = 2,400,000 m³.",
          ],
        ],
        answer: "12,000 ha × 200 m³/ha = 2,400,000 m³.",
        review: ["5.12", "idea", "Live on the interest"],
      },
      {
        id: "a2",
        ask: "Calculate the volume of wood that can be harvested each year without reducing the supply. Show your work.",
        points: [
          [
            "Setup",
            "Earn the point for multiplying your answer from part (a1) by 0.025.",
          ],
          ["Answer", "Earn the point for 60,000 m³ per year."],
        ],
        answer: "2,400,000 m³ × 0.025 = 60,000 m³ per year.",
        review: ["5.12", "idea", "Live on the interest"],
      },
      {
        id: "a3",
        ask: "The island’s timber company harvests 84,000 m³ each year. Calculate the number of hectares that it clearcuts each year.",
        points: [["Answer", "Earn the point for 84,000 ÷ 200 = 420 hectares."]],
        answer: "84,000 m³ ÷ 200 m³/ha = 420 ha.",
        review: ["5.2", "what", "What it is, and why companies do it"],
      },
      {
        id: "a4",
        ask: "Explain whether this harvest is sustainable. Use your answers.",
        points: [
          [
            "Explanation",
            "Earn the point for comparing 84,000 with 60,000 and concluding that it is not sustainable.",
          ],
        ],
        answer:
          "It is not sustainable. The company cuts 84,000 m³ a year, and only 60,000 m³ grow, so the forest loses wood each year.",
        review: ["5.12", "idea", "Live on the interest"],
      },
      {
        id: "b1",
        ask: "Describe one effect of the clearcuts on the streams that cross the island.",
        points: [
          [
            "Effect",
            "Earn the point for a clear link, such as warmer water from less shade or more sediment from erosion.",
          ],
        ],
        answer:
          "Without shade, more sunlight reaches the streams, so the water becomes warmer and holds less dissolved oxygen.",
        review: ["5.2", "effects", "What happens next"],
      },
      {
        id: "b2",
        ask: "Propose one practice that would let the company harvest wood with less harm, and explain how it helps.",
        points: [
          [
            "Practice",
            "Earn the point for a practice such as selective cutting, strip cutting, replanting, or leaving trees beside streams.",
          ],
          [
            "Explanation",
            "Earn the point for stating how the practice protects soil, water, or habitat.",
          ],
        ],
        answer:
          "The company could use selective cutting. The trees that are left keep holding the soil with their roots and shading the streams.",
        review: ["5.17", "wood", "Wood without the damage"],
      },
      {
        id: "c1",
        ask: "The fishery began to use larger ships, and its catch per ship fell each year. Explain what this suggests about the fish population.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that the population is shrinking, because the same or greater effort finds fewer fish.",
          ],
        ],
        answer:
          "The population is probably shrinking. Larger ships should catch more, so a falling catch for each ship means that there are fewer fish to find.",
        review: ["5.8", "why", "How we caught too many"],
      },
      {
        id: "c2",
        ask: "Explain how eating less imported beef could reduce the ecological footprint of the people on the island.",
        points: [
          [
            "Explanation",
            "Earn the point for linking beef to land, water, or greenhouse gases that would no longer be needed or released.",
          ],
        ],
        answer:
          "Beef needs a great deal of land for grazing and feed. If people ate beans in its place, less land would be needed to feed them, so their footprint would be smaller.",
        review: ["5.7", "energy", "Why meat costs more land"],
      },
    ],
    alternate:
      "In (a4), you can also compare areas. A harvest of 60,000 m³ would clear 300 hectares a year, and the company clears 420.",
    errors: [
      "Using 2.5 in place of 0.025 in (a2).",
      "Omitting units.",
      "Answering (a4) with “no” and no numbers.",
      "Naming the practice in (b2) without stating what it protects. That earns one point and not two.",
    ],
  }),
];
