import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.9", {
  summary:
    "How to apply Le Châtelier’s principle to predict the response of a system at equilibrium.",
  minutes: 8,
  learningGoals: [
    "7.9.A Identify the response of a system at equilibrium to an external stress, using Le Châtelier’s principle.",
  ],
  bigIdea: "A system at equilibrium shifts in the direction that partly undoes a change.",
  context: "At equilibrium, nothing changes until you change something.",
  sections: [
    section(
      "stress",
      "Four kinds of change",
      [
        table(
          "N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), ΔH < 0",
          ["Change", "Shift", "Reason"],
          [
            ["Add N₂", "right", "it uses up some of the N₂"],
            ["Remove NH₃", "right", "it makes more NH₃"],
            ["Raise the temperature", "left", "the reverse reaction absorbs heat"],
            ["Make the container smaller", "right", "4 mol of gas become 2 mol"],
          ],
        ),
        "For temperature, treat heat like a substance in the equation. In an exothermic reaction, heat is a product. Adding heat then shifts the reaction to the left.",
        "For volume, count the moles of gas on each side. A smaller container favors the side with fewer moles of gas. If the two sides are equal, nothing happens.",
      ],
      "It shifts to undo part of the change.",
    ),
    section(
      "nothing",
      "Changes that do nothing",
      [
        sort(
          "Which way does it shift?",
          "The reaction is 2 NO₂(g) ⇌ N₂O₄(g), ΔH < 0.",
          ["Right", "Left", "No shift"],
          [
            ["The volume is cut in half.", 0, "There is less gas on the right."],
            ["The mixture is heated.", 1, "Heat is a product of the forward reaction."],
            ["A catalyst is added.", 2, "It speeds up both directions equally."],
            [
              "Argon is added at constant volume.",
              2,
              "The partial pressures of NO₂ and N₂O₄ do not change.",
            ],
          ],
        ),
        "Adding more of a solid also does nothing, because a solid is not in the expression for K.",
        [
          "It never undoes all of the change",
          "Add N₂, and the system uses up some of it. In the end, there is still more N₂ than before.",
        ],
      ],
      "Catalysts and solids do not shift anything.",
    ),
    section(
      "see",
      "What you can see",
      [
        "NO₂ is brown, and N₂O₄ has no color. Put a tube of the mixture into ice water, and it becomes pale. Put it into hot water, and it turns dark brown. The color tells you which way it shifted.",
        "Diluting a solution favors the side with more dissolved particles. The effect is like that of a larger volume on gases.",
      ],
      "Color, pH, and temperature show the shift.",
    ),
  ],
  terms: {
    "Le Châtelier’s principle":
      "When a system at equilibrium is disturbed, it shifts in the direction that partly undoes the change.",
    Stress:
      "A change in concentration, pressure, volume, or temperature that disturbs an equilibrium.",
    Shift:
      "A net reaction toward the products (right) or the reactants (left) after a stress.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not say that the system “wants” to",
      body: "“The reaction wants to get rid of the extra N₂” does not explain anything.",
      transferQuestion: "How would you explain it better?",
      feedback:
        "Use rates, or Q and K. Adding N₂ raises the forward rate above the reverse rate, so there is a net reaction to the right until the rates are equal again. Or: adding N₂ makes Q smaller than K.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
