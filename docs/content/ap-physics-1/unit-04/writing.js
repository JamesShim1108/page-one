// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "Clay on a cart",
    headline:
      "Translate a description of an inelastic collision into graphs and equations.",
    kind: "Translation between representations",
    prompt:
      "A cart of mass 2M rolls to the right at speed v₀ on a level, smooth track. It hits a second cart of mass M that is at rest. The two stick together. The collision lasts a short time, from t₁ to t₂.",
    parts: [
      {
        id: "a1",
        ask: "Describe a graph of the momentum of each cart against time, on the same axes, from before t₁ until after t₂. Take right as positive.",
        points: [
          [
            "Before",
            "Earn the point for 2Mv₀ for the first cart and zero for the second, as horizontal lines.",
          ],
          [
            "During",
            "Earn the point for one curve that falls and one that rises between t₁ and t₂, by the same amount.",
          ],
          [
            "After",
            "Earn the point for horizontal lines again, with the first cart at twice the momentum of the second.",
          ],
        ],
        answer:
          "Before t₁, the first cart is at 2Mv₀, and the second is at zero. Between t₁ and t₂ the first line falls and the second rises by the same amount, (2/3)Mv₀. After t₂ both are horizontal, at (4/3)Mv₀ and (2/3)Mv₀.",
        review: ["4.3", "law", "Before equals after"],
      },
      {
        id: "a2",
        ask: "Describe the graph of the total momentum of the two carts on the same axes.",
        points: [
          [
            "Total",
            "Earn the point for one horizontal line at 2Mv₀ for the entire time.",
          ],
        ],
        answer:
          "The total is a horizontal line at 2Mv₀ for the entire time, because no external force acts along the track.",
        review: ["4.3", "choose", "Conserved for whom?"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the final speed v of the carts in terms of v₀. Begin with a fundamental principle.",
        points: [
          [
            "Principle",
            "Earn the point for stating that the total momentum of the two carts is conserved.",
          ],
          ["Equation", "Earn the point for 2Mv₀ = 3Mv."],
          ["Answer", "Earn the point for v = (2/3)v₀."],
        ],
        answer:
          "The total momentum of the two carts is conserved: 2Mv₀ + 0 = (2M + M)v. Therefore, v = (2/3)v₀.",
        review: ["4.3", "law", "Before equals after"],
      },
      {
        id: "b2",
        ask: "Derive an expression for the fraction of the kinetic energy that remains.",
        points: [
          ["Energies", "Earn the point for K₀ = ½(2M)v₀² and K = ½(3M)(4/9)v₀²."],
          ["Fraction", "Earn the point for 2/3."],
        ],
        answer:
          "K₀ = Mv₀². K = ½(3M)(4/9)v₀² = (2/3)Mv₀². The fraction that remains is 2/3.",
        review: ["4.4", "test", "Test a collision"],
      },
      {
        id: "c1",
        ask: "During the collision, how does the magnitude of the force on the first cart compare with the magnitude of the force on the second? Explain.",
        points: [
          [
            "Equal",
            "Earn the point for stating that the forces have the same size at every moment.",
          ],
          [
            "Reason",
            "Earn the point for naming Newton’s third law, or stating that the momentum lost by one equals the momentum gained by the other in the same time.",
          ],
        ],
        answer:
          "The forces have the same size at every moment. They are a third-law pair. That is why the momentum graph of one cart falls exactly as much as the other rises.",
        review: ["2.3", "twins", "Forces come in pairs"],
      },
      {
        id: "d1",
        ask: "The experiment is repeated with soft bumpers, so the collision lasts longer. The carts still stick together. What changes: the final speed, the average force, both, or neither?",
        points: [
          [
            "Force only",
            "Earn the point for stating that the average force is smaller and the final speed is the same, because the total momentum does not depend on the time.",
          ],
        ],
        answer:
          "Only the average force changes. It is smaller, because the same change in momentum takes a longer time. The final speed is fixed by the conservation of momentum.",
        review: ["4.2", "time", "Buy more time"],
      },
    ],
    alternate:
      "In (b) (i), you may use the center of mass: it moves at (2/3)v₀ the entire time, and the joined carts move with it.",
    errors: [
      "Using conservation of kinetic energy in (b). The carts stick, so kinetic energy is not conserved.",
      "Stating that the lighter cart feels the larger force.",
      "Drawing the total momentum lower after the collision.",
    ],
  }),
  frq(4, 2, {
    title: "Which ball knocks over the block?",
    headline: "Compare a ball that bounces with a ball that sticks.",
    kind: "Qualitative and quantitative translation",
    prompt:
      "A tall wooden block stands on a table. A student wants to knock it over by rolling a ball into it. She has a rubber ball and a clay ball with the same mass m. Both hit the block horizontally with the same speed v. The rubber ball bounces back, and the clay ball sticks to the block.",
    parts: [
      {
        id: "a1",
        ask: "Which ball delivers the larger impulse to the block? Justify your answer in words, without equations.",
        points: [
          ["Rubber ball", "Earn the point for choosing the rubber ball."],
          [
            "Reason",
            "Earn the point for stating that the rubber ball reverses its direction, so its velocity changes by more than that of the clay ball.",
          ],
          [
            "Pair",
            "Earn the point for stating that the impulse on the block has the same size as the impulse on the ball.",
          ],
        ],
        answer:
          "The rubber ball. The clay ball only has to stop, more or less. The rubber ball stops and is then sent back, so its momentum changes more. The impulse of the ball on the block has the same size as the impulse of the block on the ball.",
        review: ["4.2", "theorem", "Impulse changes momentum"],
      },
      {
        id: "b1",
        ask: "Suppose that the block hardly moves during the collision, and that the rubber ball bounces back at speed 0.8v. Derive an expression for the magnitude of the impulse on the block for each ball, in terms of m and v.",
        points: [
          ["Theorem", "Earn the point for writing J = Δp, or an equal statement."],
          ["Clay", "Earn the point for mv."],
          ["Rubber", "Earn the point for 1.8mv."],
        ],
        answer:
          "J = Δp = m(v_f − v_i). Clay: v_f is about 0, so the size is mv. Rubber: v_f = −0.8v, so the size is m(0.8v + v) = 1.8mv.",
        review: ["4.2", "theorem", "Impulse changes momentum"],
      },
      {
        id: "c1",
        ask: "Do your expressions agree with your answer to (a)? Explain.",
        points: [
          [
            "Agreement",
            "Earn the point for pointing out that 1.8mv is larger than mv because of the term for the velocity after the bounce.",
          ],
        ],
        answer:
          "Yes. 1.8mv is larger than mv. The additional 0.8mv comes from sending the ball back, which is the reason given in (a).",
        review: ["4.2", "theorem", "Impulse changes momentum"],
      },
      {
        id: "d1",
        ask: "A classmate says: “The clay ball should win, because it gives all of its kinetic energy to the block.” What is wrong with this argument?",
        points: [
          [
            "Energy",
            "Earn the point for stating that the collision with the clay is inelastic, so its kinetic energy turns mostly into thermal energy and not into motion of the block.",
          ],
        ],
        answer:
          "The collision with the clay is inelastic. Most of the kinetic energy of the clay turns into thermal energy as the clay deforms. It is not given to the block as motion.",
        review: ["4.4", "kinds", "Elastic or not"],
      },
    ],
    alternate:
      "In (a), you may argue with the average force: if the two hits last equally long, the ball with the larger change in momentum exerts the larger force.",
    errors: [
      "Subtracting 0.8v from v for the rubber ball. The velocities have opposite signs, so the sizes add.",
      "Answering (a) with an equation only. The question asks for words.",
      "Stating that momentum is lost when the clay sticks.",
    ],
  }),
];
