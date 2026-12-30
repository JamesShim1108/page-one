// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "An enzyme from a stomach",
    headline:
      "Interpret a pH experiment, explain a result, and predict the effect of an inhibitor.",
    kind: "Long question",
    prompt:
      "Pepsin is an enzyme that breaks down protein in the stomach. Students mixed pepsin with egg white, a protein, at five values of pH. All tubes were kept at 37 °C and had the same amounts of enzyme and egg white. After 10 minutes, the students measured how much protein had been broken down. (The data are hypothetical.)",
    blocks: [
      table(
        "Protein broken down by pepsin",
        ["pH", "Protein broken down (mg)", "±2 SE"],
        [
          ["1", "21", "2"],
          ["2", "30", "2"],
          ["4", "17", "3"],
          ["6", "4", "1"],
          ["8", "0", "0"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe how an enzyme such as pepsin speeds up a reaction.",
        points: [
          [
            "Activation energy",
            "Earn the point for stating that the enzyme lowers the activation energy of the reaction.",
          ],
        ],
        answer:
          "The substrate binds to the active site of the enzyme, and this lowers the activation energy, so more molecules react each second.",
        review: ["3.1", "hill", "Lower the hill"],
      },
      {
        id: "b1",
        ask: "Identify the independent variable and one variable that the students kept constant.",
        points: [
          ["Independent variable", "Earn the point for pH."],
          [
            "Constant",
            "Earn the point for temperature, the amount of enzyme, the amount of egg white, or the time.",
          ],
        ],
        answer:
          "The independent variable is pH. The students kept the temperature constant at 37 °C.",
        review: ["3.2", "temperature-ph", "Temperature and pH"],
      },
      {
        id: "b2",
        ask: "Describe a control that would show that the pepsin, and not the acid, broke down the protein.",
        points: [
          [
            "Control",
            "Earn the point for a tube with egg white at the same pH and temperature but with no pepsin, or with boiled pepsin.",
          ],
        ],
        answer:
          "Set up a tube with the same amount of egg white at pH 2 and 37 °C but with no pepsin. If little protein is broken down, the acid alone was not responsible.",
        review: ["3.1", "check", "True of enzymes, or not?"],
      },
      {
        id: "c1",
        ask: "Identify the pH at which pepsin was most active, and use the data to support your answer.",
        points: [
          [
            "Optimum",
            "Earn the point for pH 2, with the value 30 mg, which is higher than at any other pH tested.",
          ],
        ],
        answer:
          "Pepsin was most active at pH 2. It broke down 30 mg of protein, more than at any other pH, and the error bars do not overlap with those at pH 1 or pH 4.",
        review: ["3.2", "temperature-ph", "Temperature and pH"],
      },
      {
        id: "c2",
        ask: "Explain why no protein was broken down at pH 8.",
        points: [
          [
            "Shape",
            "Earn the point for stating that the pH changed the shape of the enzyme (denatured it) by changing bonds or charges.",
          ],
          [
            "Function",
            "Earn the point for stating that the substrate could then no longer bind to the active site.",
          ],
        ],
        answer:
          "At pH 8, there are far fewer H⁺ ions than in the stomach. This changes the charges on the enzyme’s R groups and breaks the bonds that hold its shape. The enzyme is denatured. Its active site no longer fits the protein, so no reaction occurs.",
        review: ["3.2", "temperature-ph", "Temperature and pH"],
      },
      {
        id: "d1",
        ask: "The students repeat the test at pH 2 and add a competitive inhibitor of pepsin. Predict the effect on the amount of protein broken down.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that less protein will be broken down.",
          ],
        ],
        answer: "Less than 30 mg of protein will be broken down in 10 minutes.",
        review: ["3.2", "inhibitors", "Two types of inhibitors"],
      },
      {
        id: "d2",
        ask: "Justify your prediction.",
        points: [
          [
            "Justification",
            "Earn the point for stating that the inhibitor binds to the active site, so the protein cannot bind there.",
          ],
        ],
        answer:
          "A competitive inhibitor binds to the active site. While it is there, the egg white protein cannot bind, so fewer molecules of pepsin are at work at any moment.",
        review: ["3.2", "inhibitors", "Two types of inhibitors"],
      },
    ],
    alternate:
      "In (b2), boiled pepsin at pH 2 also works as a control. It has the same molecules as the working enzyme but not the shape.",
    errors: [
      "Stating that the enzyme “dies” at pH 8. Enzymes are not alive. Write that it is denatured.",
      "Stating that the enzyme gives energy to the reaction in part (a).",
      "Stopping at “it is denatured” in part (c2). Link the shape to the binding of the substrate.",
      "Confusing the active site and an allosteric site in part (d2).",
    ],
  }),
  frq(3, 2, {
    title: "A leaky membrane",
    headline: "Trace the effect of a lost gradient through a mitochondrion.",
    kind: "Short question",
    prompt:
      "In the 1930s, some people took a drug called DNP to lose weight. DNP carries protons across the inner membrane of a mitochondrion, so that they do not pass through ATP synthase. The drug was banned after it caused deaths.",
    parts: [
      {
        id: "a",
        ask: "Describe the normal role of the proton gradient across the inner membrane of a mitochondrion.",
        points: [
          [
            "Role",
            "Earn the point for stating that protons flow down the gradient through ATP synthase, and this drives the making of ATP.",
          ],
        ],
        answer:
          "Protons are more concentrated outside the matrix. They flow back in through ATP synthase, and the flow provides the energy to make ATP from ADP and phosphate.",
        review: ["3.5", "chain", "The electron transport chain"],
      },
      {
        id: "b",
        ask: "Explain why a person who has taken DNP makes less ATP from the same amount of food.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that the gradient is reduced, so fewer protons pass through ATP synthase.",
          ],
        ],
        answer:
          "DNP lets protons go back into the matrix by another route. The gradient becomes weaker, and fewer protons pass through ATP synthase, so less ATP is made for each glucose.",
        review: ["3.5", "chain", "The electron transport chain"],
      },
      {
        id: "c",
        ask: "Predict the effect of DNP on the person’s body temperature.",
        points: [["Prediction", "Earn the point for stating that it will rise."]],
        answer: "The person’s body temperature will rise.",
        review: ["3.5", "chain", "The electron transport chain"],
      },
      {
        id: "d",
        ask: "Justify your prediction.",
        points: [
          [
            "Justification",
            "Earn the point for stating that energy that would have been stored in ATP is released as heat.",
          ],
        ],
        answer:
          "The electron transport chain keeps running and releasing energy from food. Because the energy of the gradient is not stored in ATP, it is released as heat. This overheating is what made the drug deadly.",
        review: ["3.5", "chain", "The electron transport chain"],
      },
    ],
    alternate:
      "In (d), you can compare DNP with the protein that hibernating animals use to remain warm. Both let protons pass without making ATP. The animal can control its protein, and a person cannot control the drug.",
    errors: [
      "Stating that DNP stops the electron transport chain. It does the reverse: the chain runs faster.",
      "Stating that ATP synthase pumps protons. In a mitochondrion, protons flow through it down their gradient.",
      "Predicting a temperature in (c) with no link to energy in (d).",
    ],
  }),
];
