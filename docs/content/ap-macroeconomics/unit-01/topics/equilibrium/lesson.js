import {
  graph,
  lesson as build,
  order,
  section,
  sketch,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "How supply and demand determine equilibrium price and quantity, and how markets respond to change.",
  minutes: 11,
  learningGoals: [
    "MKT-2.E Define market equilibrium.",
    "MKT-2.F Define surplus and shortage, calculate them, and explain how prices remove them.",
    "MKT-2.G Explain how changes in demand and supply change the equilibrium price and quantity.",
  ],
  bigIdea:
    "The market settles where quantity demanded equals quantity supplied, and it moves when a curve shifts.",
  context:
    "This graph has two curves, one equilibrium, and a shift. You will draw it again for output, money, loans, and currencies.",
  sections: [
    section(
      "balance",
      "Where the curves cross",
      [
        graph(
          "The market for movie tickets. Move each curve, and watch the equilibrium.",
          "A downward-sloping demand line and an upward-sloping supply line that cross at 70 tickets and a price of $9.",
          [0, 140],
          [0, 18],
          {
            ticks: { x: 20, y: 2 },
            axisLabels: { x: "Tickets each day", y: "Price ($)" },
            height: 330,
            sliders: [
              {
                name: "a",
                label: "Shift demand (tickets)",
                min: -30,
                max: 30,
                step: 10,
                value: 0,
              },
              {
                name: "b",
                label: "Shift supply (tickets)",
                min: -30,
                max: 30,
                step: 10,
                value: 0,
              },
            ],
            functions: [
              {
                expr: "16 - 0.1(x - a)",
                domain: [5, 135],
                label: "D",
                labelAt: 128,
                labelPosition: "ne",
              },
              {
                expr: "2 + 0.1(x - b)",
                domain: [5, 135],
                label: "S",
                labelAt: 128,
                labelPosition: "nw",
                color: 2,
              },
            ],
            points: [
              {
                at: ["70 + (a + b)/2", "9 + (a - b)/20"],
                label: "${9 + (a - b)/20}, {70 + (a + b)/2}",
                position: "e",
              },
            ],
          },
        ),
        "At $9, buyers want 70 tickets, and sellers offer 70. This is equilibrium. No one has a reason to change the price.",
      ],
      "Quantity demanded = quantity supplied.",
    ),
    section(
      "gaps",
      "Surplus and shortage",
      [
        table(
          "The same market at three prices",
          ["Price", "Quantity demanded", "Quantity supplied", "Result"],
          [
            ["$12", "40", "100", "Surplus of 60"],
            ["$9", "70", "70", "Equilibrium"],
            ["$6", "100", "40", "Shortage of 60"],
          ],
        ),
        "At $12, there is a surplus. Seats are empty, so theaters cut their prices. As the price falls, people buy more tickets, and theaters offer fewer, until the surplus is gone.",
        "At $6, there is a shortage. The line goes around the block, and theaters see that they can charge more. The price rises until the shortage is gone.",
        order(
          "How does a surplus go away?",
          "Put the steps in order.",
          [
            "The price is above equilibrium.",
            "Sellers offer more than buyers want.",
            "Unsold goods pile up.",
            "Sellers cut the price.",
            "Quantity demanded rises, and quantity supplied falls.",
            "The two are equal again.",
          ],
          "Notice that no curve shifted. The price moved along both curves.",
        ),
      ],
      "Surplus: price falls. Shortage: price rises.",
    ),
    section(
      "one",
      "When one curve shifts",
      [
        table(
          "Four shifts to know by heart",
          ["Shift", "Price", "Quantity"],
          [
            ["Demand right", "Up", "Up"],
            ["Demand left", "Down", "Down"],
            ["Supply right", "Down", "Up"],
            ["Supply left", "Up", "Down"],
          ],
        ),
        sketch(
          "Demand increases: price and quantity both rise",
          "Supply slopes up. Demand shifts right from D₁ to D₂. The equilibrium moves up along the supply curve, from P₁ and Q₁ to P₂ and Q₂.",
          ["Quantity", "Price"],
          [
            ["S", "up", 0],
            ["D₁", "down", 7],
            ["D₂", "down", 11, { color: 2, dashed: true }],
          ],
          [
            ["S", "D₁", "", "Q₁", "P₁"],
            ["S", "D₂", "", "Q₂", "P₂"],
          ],
        ),
        "After demand shifts, sellers respond to the higher price by moving along their own curve. Supply does not shift. Only one curve moves for each event.",
        sort(
          "Does the price go up or down?",
          "One curve shifts in the market for strawberries.",
          [
            "Price up, quantity up",
            "Price down, quantity down",
            "Price down, quantity up",
            "Price up, quantity down",
          ],
          [
            ["A frost kills half of the plants.", 3, "Supply shifts left."],
            [
              "A popular show makes strawberry cake the dessert of the year.",
              0,
              "Demand shifts right.",
            ],
            [
              "A new machine picks strawberries for half the cost.",
              2,
              "Supply shifts right.",
            ],
            ["News of a health problem scares buyers away.", 1, "Demand shifts left."],
          ],
        ),
      ],
      "Ask who changed: the buyers or the sellers?",
    ),
    section(
      "two",
      "When both curves shift",
      [
        "If demand and supply both shift right, the quantity surely rises. But demand pushes the price up, and supply pushes it down. Unless you know which shift is larger, you cannot tell what happens to the price. It is indeterminate, and that is the right answer.",
        "Try it on the first graph. Move both sliders to 20, and the price does not change. Move demand to 30 and supply to 10, and it rises.",
      ],
      "Two shifts: one answer is certain, and one is not.",
    ),
  ],
  terms: {
    Equilibrium:
      "The price and quantity at which quantity demanded equals quantity supplied.",
    Surplus:
      "The amount by which quantity supplied is greater than quantity demanded, when the price is above equilibrium.",
    Shortage:
      "The amount by which quantity demanded is greater than quantity supplied, when the price is below equilibrium.",
    Indeterminate:
      "Not possible to know from the information given, as when two shifts push a price in opposite directions.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Same picture, new names",
      body: "In Unit 4, the vertical axis will be an interest rate, and the horizontal axis will be money.",
      transferQuestion:
        "If people suddenly want to hold more money and the amount of money is fixed, what do you expect to happen to its price, the interest rate?",
      feedback:
        "It rises. Demand has shifted right, just as it did for movie tickets. The logic of this lesson carries over to every market in the course.",
    },
  ],
  sourceIds: ["princeton", "fiveable", "albert"],
});
