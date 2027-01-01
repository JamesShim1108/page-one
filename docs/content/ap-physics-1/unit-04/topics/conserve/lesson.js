import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.3", {
  summary: "How to apply conservation of linear momentum to interacting objects.",
  minutes: 10,
  learningGoals: [
    "4.3.A Use the conservation of linear momentum to describe a system.",
    "4.3.B Explain how the choice of a system decides whether its momentum changes.",
  ],
  bigIdea:
    "If the net external force on a system is zero, its total momentum stays the same.",
  context:
    "The third law says that two objects push each other equally for the same time. So their impulses are equal and opposite, and the total cannot change.",
  sections: [
    section(
      "law",
      "Before equals after",
      [
        "When A and B collide, A gives B an impulse, and B gives A an impulse of the same size in the opposite direction. One gains exactly the momentum that the other loses. For the pair, m₁v₁ + m₂v₂ is the same before and after.",
        "A 2 kg cart at +6 m/s hits a 1 kg cart at rest, and they stick together. Before: p = 12 kg·m/s. After: 3v = 12, so v = +4 m/s.",
        "Two skaters stand still and push off. Their total momentum is zero before, so it is zero after: (60)(−2) + (40)v = 0, and v = +3 m/s.",
        order(
          "Solve a collision",
          "Put the steps in order.",
          [
            "Choose the system, and check that the net external force is zero or can be ignored",
            "Choose a positive direction",
            "Write the total momentum before, with signs",
            "Write the total momentum after, with signs",
            "Set the two equal, and solve",
          ],
          "Name the system first. For one of the two objects alone, momentum is not conserved, because the other one pushes on it.",
        ),
      ],
      "Total p before = total p after.",
    ),
    section(
      "choose",
      "Conserved for whom?",
      [
        "The momentum of a system changes only when a net external force acts on it. The change equals the impulse of that force.",
        sort(
          "Is the momentum of the system constant?",
          "Look for a net external force along the direction of motion.",
          ["Constant", "Changes"],
          [
            [
              "Two carts collide on a smooth track. System: both carts.",
              0,
              "The forces between the carts are internal.",
            ],
            [
              "Two carts collide on a smooth track. System: the first cart.",
              1,
              "The second cart pushes on it from outside.",
            ],
            [
              "A ball falls. System: the ball.",
              1,
              "Gravity from Earth is an external force.",
            ],
            [
              "A ball falls. System: the ball and Earth.",
              0,
              "Now gravity is internal. Earth’s momentum changes by the same amount the other way.",
            ],
            [
              "A car brakes. System: the car.",
              1,
              "The road pushes on the car from outside.",
            ],
          ],
        ),
        [
          "“Conserved” does not mean “constant for my system”",
          "Momentum is conserved in every interaction in nature: none is made or destroyed. But it can move into or out of the system that you chose.",
        ],
      ],
      "No net external force, no change.",
    ),
    section(
      "center",
      "The center of mass moves on",
      [
        "The velocity of the center of mass is the total momentum divided by the total mass: v_cm = (m₁v₁ + m₂v₂)/(m₁ + m₂). If the total momentum is constant, so is this velocity. It is the same before, during, and after a collision.",
        "In the first example, v_cm = 12/3 = 4 m/s the whole time. After the carts stick together, they simply move with it.",
      ],
      "A collision does not change v_cm.",
    ),
    section(
      "two",
      "In two dimensions",
      [
        "Momentum is a vector, so it is conserved along each axis separately. The total p_x stays the same, and the total p_y stays the same.",
        graph(
          "A glancing collision, seen from above",
          "Before the collision, ball 1 moves to the right along a dashed line. After it, ball 1 moves up and to the right, and ball 2 moves down and to the right. The vertical parts of the two arrows have the same length.",
          [-5.5, 6],
          [-3.4, 3.4],
          {
            height: 290,
            axes: false,
            tickLabels: false,
            grid: false,
            segments: [
              {
                from: [-5, 0],
                to: [-1.2, 0],
                arrow: true,
                label: "p before",
                labelAt: -3.4,
                labelPosition: "n",
              },
              { from: [-1, 0], to: [5.6, 0], dashed: true, color: 4 },
              {
                from: [0, 0],
                to: [2.2, 2],
                arrow: true,
                color: 2,
                label: "ball 1 after",
                labelAt: 2.2,
                labelPosition: "ne",
              },
              {
                from: [0, 0],
                to: [1.6, -2],
                arrow: true,
                color: 3,
                label: "ball 2 after",
                labelAt: 1.6,
                labelPosition: "se",
              },
            ],
            points: [{ at: [0, 0] }],
            interactive: false,
          },
        ),
        "Before the collision there was no momentum up or down. So afterward, the upward momentum of ball 1 has to match the downward momentum of ball 2. On the exam you set up such equations and reason about them. You do not have to solve two equations at once.",
        [
          "Never add speeds across directions",
          "Add the x-components, and then add the y-components. Only at the end combine them.",
        ],
      ],
      "Conserve p_x and p_y separately.",
    ),
  ],
  terms: {
    "Conservation of momentum":
      "The total momentum of a system stays constant if the net external force on it is zero.",
    "Velocity of the center of mass":
      "A system’s total momentum divided by its total mass.",
  },
  connections: [
    {
      type: "Try it",
      title: "Rain in a wagon",
      body: "A wagon rolls freely on a level, smooth track. Rain falls straight down into it.",
      transferQuestion: "What happens to the wagon’s speed?",
      feedback:
        "It gets smaller. The rain brings no horizontal momentum. The same horizontal momentum is now shared by more mass.",
    },
  ],
  sourceIds: ["ced", "albert4", "princeton"],
});
