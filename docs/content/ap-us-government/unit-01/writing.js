// Free-response practice in the AP U.S. Government format: Concept Application (3
// points) and SCOTUS Comparison (4 points).
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "A bridge and a condition",
    headline: "Use federalism to explain a dispute over highway funding.",
    kind: "Concept Application",
    prompt:
      "Congress passes a law that gives money to states for repairing old bridges. To receive the money, a state must also lower the speed limit on certain highways. The governor of one state objects. She says that speed limits have always been set by the states, and that the condition is “a rule with a price tag.” Several other states accept the money and change their limits. (The law and the state are made up for practice.)",
    parts: [
      {
        id: "a",
        ask: "Describe the type of grant in the scenario.",
        points: [
          [
            "Type of grant",
            "Earn the point for describing a categorical grant, or a grant with conditions: national money for a specific purpose that comes with rules the state must follow.",
          ],
        ],
        answer:
          "This is a categorical grant. The national government gives the states money for a narrow purpose, repairing bridges, and it attaches conditions that a state must meet.",
        review: ["1.7", "money", "Money with strings"],
      },
      {
        id: "b",
        ask: "In the context of the scenario, explain how the condition in part (a) affects the balance of power between the national government and the states.",
        points: [
          [
            "Effect on power",
            "Earn the point for explaining that the condition lets the national government influence a policy that is usually left to the states, such as speed limits.",
          ],
        ],
        answer:
          "Setting speed limits is usually a reserved power of the states. By tying bridge money to lower limits, Congress induces states to adopt the policy that it wants. Its influence grows in an area where it did not simply give an order.",
        review: ["1.7", "kinds-of-power", "Types of power"],
      },
      {
        id: "c",
        ask: "In the context of the scenario, explain how the governor could use an access point in the federal system to challenge the law.",
        points: [
          [
            "Access point",
            "Earn the point for naming an access point, such as the courts, members of Congress, or an agency, and explaining how the governor could use it against this condition.",
          ],
        ],
        answer:
          "The governor could have the state sue in federal court. She could argue that the condition goes past the powers of Congress and enters an area that the Tenth Amendment reserves to the states. A court could then block the condition.",
        review: ["1.9", "many-doors", "Many doors"],
      },
    ],
    alternate:
      "In (c), another strong answer is that the governor could lobby her state’s senators and representatives to change the law, because Congress is also an access point.",
    errors: [
      "Calling it a block grant. A block grant has few rules and covers a broad area.",
      "Defining federalism in part (b) without mentioning speed limits or bridges. The question says “in the context of the scenario.”",
      "Writing only “she could go to court” in part (c). Explain what she would argue or what the court could do.",
    ],
  }),
  frq(1, 2, {
    title: "Two cases, one clause",
    headline: "Compare United States v. Lopez with a case you may not know.",
    kind: "SCOTUS Comparison",
    prompt:
      "In 1996, California voters allowed people to use marijuana for medical reasons with a doctor’s approval. Angel Raich used marijuana that was grown for her at no charge, inside the state. National law did not allow any use of marijuana. Raich sued, and she argued that Congress had no power to stop people from growing and using it within one state for their own medical needs. In Gonzales v. Raich (2005), the Supreme Court ruled 6–3 for the national government. It reasoned that there is a national market for marijuana, and that home growing, taken as a whole, could have a strong effect on that market.",
    parts: [
      {
        id: "a",
        ask: "Identify the constitutional clause that is common to both Gonzales v. Raich (2005) and United States v. Lopez (1995).",
        points: [["Clause", "Earn the point for the Commerce Clause."]],
        answer: "Both cases turn on the Commerce Clause.",
        review: ["1.8", "four-clauses", "Four clauses"],
      },
      {
        id: "b",
        ask: "Explain how the facts of the two cases led to different holdings.",
        points: [
          [
            "Facts of Lopez",
            "Earn the point for a relevant fact or holding of Lopez: the law banned guns in school zones, and the Court said that this was not an economic activity.",
          ],
          [
            "Different holdings",
            "Earn the point for explaining that growing marijuana is part of a national market, so Congress could regulate it, but having a gun near a school had no strong link to trade.",
          ],
        ],
        answer:
          "In Lopez, the law banned having a gun in a school zone. The Court held that this is not an economic activity and has too weak a link to trade among the states, so Congress had gone past its power. In Raich, marijuana is a product that people buy and sell in a national market. The Court held that home growing, taken as a whole, could affect that market, so Congress could regulate it.",
        review: ["1.8", "lopez", "United States v. Lopez"],
      },
      {
        id: "c",
        ask: "Explain how the decision in Gonzales v. Raich affects the balance of power between the national and state governments.",
        points: [
          [
            "Effect",
            "Earn the point for explaining that national law can override a state’s choice to allow an activity, which strengthens the national government compared with the states.",
          ],
        ],
        answer:
          "The decision strengthens the national government. California had chosen to allow medical marijuana, but the ruling meant that national law could still be enforced there. A state cannot protect its citizens from a valid national law.",
        review: ["1.8", "four-clauses", "Four clauses"],
      },
    ],
    alternate:
      "In (c), you can also mention the Supremacy Clause, because a valid national law is above a state law that conflicts with it.",
    errors: [
      "Naming the Necessary and Proper Clause as the shared clause. The clause that decides Lopez is the Commerce Clause.",
      "Describing only one of the two cases in part (b). A comparison needs facts from both.",
      "Giving an opinion on marijuana or guns. The points are for the constitutional reasoning.",
    ],
  }),
];
