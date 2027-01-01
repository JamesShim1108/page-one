import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary:
    "How signaling pathways change cell activity, and how mutations or chemicals can disrupt them.",
  minutes: 9,
  learningGoals: [
    "4.3.A Describe the different types of cellular responses elicited by a signal transduction pathway.",
    "4.3.B Explain how a change in the structure of any signaling molecule affects the activity of the signaling pathway.",
  ],
  bigIdea:
    "A pathway is a row of dominoes. If you know the order, you can predict what happens when one is removed or glued in place.",
  context:
    "This is where the exam likes to ask “predict and justify.” The pathway will often be one that you have never seen. The question will give you all that you need.",
  sections: [
    section(
      "responses",
      "Three kinds of answer.",
      [
        table(
          "What a cell can do",
          ["Response", "What happens", "Example"],
          [
            [
              "Change what the cell is doing now",
              "Enzymes that already exist are switched on or off",
              "Epinephrine makes a liver cell break glycogen into glucose",
            ],
            [
              "Change which genes are used",
              "The cell makes new proteins, or stops making old ones",
              "Ethylene makes a fruit cell produce enzymes that soften it",
            ],
            [
              "Die on purpose",
              "The cell takes itself apart in an orderly way (apoptosis)",
              "The skin between your fingers disappeared before you were born",
            ],
          ],
        ),
        "The first kind is fast, because the tools are already there. The second takes longer and lasts longer. The third is final, and it is healthy. Without it, you would have mittens for hands.",
      ],
      "Switch on enzymes, switch on genes, or shut down for good.",
    ),
    section(
      "epinephrine",
      "Follow one all the way.",
      [
        "You are walking home, and a dog barks behind a fence. Your adrenal glands release epinephrine, and your liver answers.",
        order(
          "From a bark to a burst of sugar",
          "Put the steps in the liver cell in order.",
          [
            "Epinephrine binds to a G protein-coupled receptor.",
            "The G protein switches on an enzyme in the membrane.",
            "The enzyme turns ATP into cAMP.",
            "cAMP switches on a kinase, which switches on other enzymes.",
            "Glycogen is broken down, and glucose goes into the blood.",
          ],
          "The muscles get their fuel, although the hormone never entered a liver cell.",
        ),
      ],
      "Epinephrine → receptor → G protein → cAMP → kinases → glucose.",
    ),
    section(
      "broken",
      "Break one link.",
      [
        "A mutation or a chemical can jam a pathway in two ways. It can be stuck off, so that the signal never gets through. Or it can be stuck on, so that the cell responds all the time, even when there is no signal.",
        "The bacteria that cause cholera make a toxin that locks a G protein in its “on” shape in the cells of the intestine. cAMP keeps rising. The cells pump salt out and will not stop, and water follows by osmosis. The patient can lose many liters of water in a day.",
        sort(
          "Stuck on or stuck off?",
          "Predict the effect on the pathway.",
          ["No response, even with the signal", "Response, even without the signal"],
          [
            [
              "A mutation changes the binding site so that the ligand no longer fits.",
              0,
              "The signal cannot be received.",
            ],
            ["A kinase is always active.", 1, "Everything after it is switched on."],
            ["A drug blocks the enzyme that makes cAMP.", 0, "The message stops there."],
            [
              "A receptor stays in its active shape with nothing bound to it.",
              1,
              "It acts as if the ligand were always there.",
            ],
          ],
        ),
        [
          "How to answer “predict”",
          "Find the changed part. Ask whether it is stuck on or off. Everything after it follows. Everything before it still works as usual.",
        ],
      ],
      "Find the broken step, and then follow the dominoes after it.",
    ),
  ],
  terms: {
    Apoptosis:
      "Programmed cell death, in which a cell takes itself apart in an orderly way.",
    "Gene expression": "The use of a gene to make its product, usually a protein.",
    Inhibitor: "A chemical that blocks or slows one step of a pathway.",
    Epinephrine:
      "A hormone, also called adrenaline, that prepares the body for quick action.",
  },
  connections: [
    {
      type: "Medicine",
      title: "Drinking your way out",
      body: "Cholera kills by drying a person out. The cure that has saved millions of lives is water with a little sugar and salt. A protein in the intestine carries sodium and glucose into the cell together, and this protein is not affected by the toxin.",
      transferQuestion: "Why does the drink need sugar? Would salt water do the same?",
      feedback:
        "No. The protein needs both glucose and sodium to work. With both, they enter the cells, and water follows them by osmosis. Salt water alone would not be taken up in this way, and it could make the loss of water worse.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
