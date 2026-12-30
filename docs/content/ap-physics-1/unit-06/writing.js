// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "A child steps onto a platform",
    headline:
      "Determine what is conserved, derive an angular velocity, and account for the lost energy.",
    kind: "Qualitative and quantitative translation",
    prompt:
      "A platform with the rotational inertia I turns freely at the angular velocity ω₀. A child of mass m, who stands on the ground beside it, steps straight onto the edge, at the distance R from the axis, and moves around with the platform. Treat the child as a small object.",
    parts: [
      {
        id: "a1",
        ask: "Is the final angular velocity larger than, smaller than, or equal to ω₀? Explain in words, without an equation.",
        points: [
          ["Smaller", "Earn the point for stating that it is smaller."],
          [
            "Reason",
            "Earn the point for stating that no outside torque acts on the child and the platform, so the angular momentum remains the same while the rotational inertia grows.",
          ],
        ],
        answer:
          "It is smaller. No outside torque acts on the child and the platform, so their angular momentum remains the same. The child adds rotational inertia, so the platform has to turn more slowly.",
        review: ["6.4", "collide", "Rotational collisions"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the final angular velocity ω in terms of I, m, R, and ω₀.",
        points: [
          [
            "Principle",
            "Earn the point for stating that the angular momentum of the system is conserved.",
          ],
          [
            "Inertia",
            "Earn the point for using I + mR² for the final rotational inertia.",
          ],
          ["Answer", "Earn the point for ω = Iω₀/(I + mR²)."],
        ],
        answer:
          "The angular momentum is conserved: Iω₀ = (I + mR²)ω. Therefore, ω = Iω₀/(I + mR²).",
        review: ["6.4", "collide", "Rotational collisions"],
      },
      {
        id: "c1",
        ask: "Does your expression agree with your answer to (a)? Explain.",
        points: [
          [
            "Agreement",
            "Earn the point for pointing out that I/(I + mR²) is less than 1.",
          ],
        ],
        answer: "Yes. The fraction I/(I + mR²) is less than 1, so ω is smaller than ω₀.",
        review: ["6.4", "shape", "Change the shape"],
      },
      {
        id: "d1",
        ask: "Is the total kinetic energy after the child steps on larger than, smaller than, or equal to the energy before? Explain.",
        points: [
          ["Smaller", "Earn the point for stating that it is smaller."],
          [
            "Reason",
            "Earn the point for stating that friction between the shoes and the platform dissipates energy, or using K = L²/(2I) with a larger inertia.",
          ],
        ],
        answer:
          "It is smaller. While the platform drags the child up to its speed, kinetic friction acts between the shoes and the platform and turns kinetic energy into thermal energy. Also, K = L²/(2I), and I has grown.",
        review: ["6.4", "shape", "Change the shape"],
      },
    ],
    alternate:
      "In (a), you may state that the platform exerts a torque on the child to make her turn, so the child exerts an opposite torque on the platform, which slows it.",
    errors: [
      "Stating that the kinetic energy is conserved because the angular momentum is.",
      "Using mR for the inertia of the child.",
      "Stating that an outside force of the axle changes the angular momentum. It has no torque about the axis.",
    ],
  }),
  frq(6, 2, {
    title: "A disk rolls down a hill",
    headline: "Relate energy bar charts, equations, and graphs for a rolling object.",
    kind: "Translation between representations",
    prompt:
      "A solid disk of mass M and radius R (I = ½MR²) starts from rest at the top of a hill of height h and rolls without slipping to the bottom.",
    parts: [
      {
        id: "a1",
        ask: "The system is the disk and Earth. Describe an energy bar chart with bars for U_g, K_trans, and K_rot at the top and at the bottom.",
        points: [
          ["Top", "Earn the point for only a bar for U_g at the top."],
          [
            "Bottom",
            "Earn the point for bars for both types of kinetic energy and none for U_g.",
          ],
          [
            "Sizes",
            "Earn the point for at the bottom, a bar for K_trans that is twice as high as the bar for K_rot, with the same total as at the top.",
          ],
        ],
        answer:
          "At the top there is only U_g = Mgh. At the bottom U_g is zero. K_trans is (2/3)Mgh, and K_rot is (1/3)Mgh. The total is the same.",
        review: ["6.5", "race", "The race down the ramp"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the speed v of the center of the disk at the bottom in terms of g and h. Begin with a fundamental principle.",
        points: [
          [
            "Principle",
            "Earn the point for stating that the mechanical energy is conserved.",
          ],
          ["Both energies", "Earn the point for Mgh = ½Mv² + ½Iω²."],
          ["Link", "Earn the point for ω = v/R."],
          ["Answer", "Earn the point for v = √(4gh/3)."],
        ],
        answer:
          "The mechanical energy is conserved: Mgh = ½Mv² + ½(½MR²)(v/R)² = ¾Mv². Therefore, v = √(4gh/3).",
        review: ["6.5", "race", "The race down the ramp"],
      },
      {
        id: "c1",
        ask: "The hill is a straight ramp. Describe a graph of the angular velocity of the disk against time while it rolls down, and say what its slope is.",
        points: [
          [
            "Straight line",
            "Earn the point for a straight line that starts at the origin.",
          ],
          ["Slope", "Earn the point for the angular acceleration."],
        ],
        answer:
          "The graph is a straight line that starts at the origin. The forces are constant, so the angular acceleration is constant, and it is the slope.",
        review: ["5.1", "solve", "Solve it like Unit 1"],
      },
      {
        id: "d1",
        ask: "A hoop with the same mass and radius rolls down the same hill. Is its bar for K_rot at the bottom higher than, lower than, or equal to that of the disk?",
        points: [["Higher", "Earn the point for stating that it is higher."]],
        answer: "It is higher.",
        review: ["6.5", "race", "The race down the ramp"],
      },
      {
        id: "d2",
        ask: "Justify your answer to (d) (i), and explain what it means for the speed of the hoop.",
        points: [
          [
            "Reason",
            "Earn the point for stating that the hoop has a larger rotational inertia for the same mass and radius, so a larger share of the energy goes into the spin.",
          ],
          [
            "Speed",
            "Earn the point for stating that less energy is left for K_trans, so the hoop is slower.",
          ],
        ],
        answer:
          "All of the hoop’s mass is at the edge, so its rotational inertia is larger, and one half of its energy goes into the spin, compared with one third for the disk. Less is left for the motion of the center, so the hoop is slower at the bottom.",
        review: ["6.5", "race", "The race down the ramp"],
      },
    ],
    alternate:
      "In (b), you may use forces: a = (2/3)g sin θ on a ramp with the angle θ, and then v² = 2a(h/sin θ).",
    errors: [
      "Omitting the rotational kinetic energy. Then v = √(2gh), which is right only for sliding without friction.",
      "Stating that friction takes energy from the disk. The contact point does not slide.",
      "Stating that the heavier object always arrives first.",
    ],
  }),
];
