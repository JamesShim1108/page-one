// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "A sign on a beam",
    headline: "Balance torques on a beam, and predict what happens when a rope is cut.",
    kind: "Mathematical routines",
    prompt:
      "A uniform beam of mass M and length L is attached to a wall by a hinge at its left end. A light vertical rope at its right end holds the beam level. A sign of mass m hangs from the beam at a distance x from the hinge. The rotational inertia of the beam about the hinge is ⅓ML².",
    parts: [
      {
        id: "a1",
        ask: "Describe a force diagram of the beam. Name each force, its direction, and the point where it acts.",
        points: [
          ["Weight of the beam", "Earn the point for Mg down at the middle of the beam."],
          [
            "Other forces",
            "Earn the point for the pull of the sign down at x, the tension up at the right end, and a force of the hinge at the left end.",
          ],
        ],
        answer:
          "The weight of the beam, Mg, points down at L/2. The sign pulls down with mg at x. The rope pulls up at the right end. The hinge pushes on the left end (up, if x is not at the very end).",
        review: ["5.3", "diagram", "Force diagrams"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the tension F_T in the rope in terms of M, m, L, x, and g. Begin with a fundamental principle.",
        points: [
          [
            "Principle",
            "Earn the point for stating that the net torque on the beam is zero.",
          ],
          ["Torques", "Earn the point for F_T L = MgL/2 + mgx."],
          ["Answer", "Earn the point for F_T = Mg/2 + mgx/L."],
        ],
        answer:
          "The beam is at rest, so the net torque about the hinge is zero: F_T L − Mg(L/2) − mgx = 0. Therefore, F_T = Mg/2 + mgx/L.",
        review: ["5.5", "solve", "Choose a clever axis"],
      },
      {
        id: "c1",
        ask: "Calculate F_T for M = 10 kg, m = 6 kg, L = 3.0 m, and x = 2.0 m.",
        points: [["Answer", "Earn the point for 90 N, with units."]],
        answer: "F_T = 10(10)/2 + 6(10)(2.0)/3.0 = 50 + 40 = 90 N.",
        review: ["5.5", "solve", "Choose a clever axis"],
      },
      {
        id: "d1",
        ask: "The sign is moved closer to the wall. Does the tension grow, fall, or remain the same? Use your expression from (b).",
        points: [
          [
            "Falls, with a reason",
            "Earn the point for stating that the tension falls because x is smaller in the term mgx/L.",
          ],
        ],
        answer:
          "It falls. The term mgx/L becomes smaller as x becomes smaller. The lever arm of the sign is shorter, so the rope needs less torque.",
        review: ["5.3", "lever", "The lever arm"],
      },
      {
        id: "e1",
        ask: "The sign is removed, and then the rope is cut. Derive the angular acceleration of the beam just after the cut, in terms of g and L.",
        points: [
          ["Net torque", "Earn the point for τ = MgL/2."],
          ["Second law", "Earn the point for α = τ/I with I = ⅓ML²."],
          ["Answer", "Earn the point for α = 3g/(2L)."],
        ],
        answer:
          "Only the weight of the beam has a torque about the hinge: τ = MgL/2. Therefore, α = (MgL/2)/(⅓ML²) = 3g/(2L).",
        review: ["5.6", "law", "The rotational second law"],
      },
    ],
    alternate:
      "In (b), you may take torques about the right end first to find the force of the hinge, and then use ΣF = 0.",
    errors: [
      "Omitting the weight of the beam.",
      "Putting the weight of the beam at its end.",
      "Using ΣF = 0 alone in (b). The hinge also exerts an unknown force.",
    ],
  }),
  frq(5, 2, {
    title: "The inertia of a wheel",
    headline: "Use a falling mass to measure rotational inertia.",
    kind: "Experimental design and analysis",
    prompt:
      "A wheel of radius R = 0.10 m can turn with almost no friction. A string is wrapped around its rim, and a hanging mass m pulls on the string. When the mass is released, it falls and turns the wheel. Students want to find the rotational inertia I of the wheel. A sensor shows the tension in the string, and a video shows the motion.",
    blocks: [
      table(
        "Data for part (c)",
        ["Tension (N)", "Torque (N·m)", "Angular acceleration (rad/s²)"],
        [
          ["0.50", "0.050", "2.6"],
          ["1.0", "0.10", "4.9"],
          ["1.5", "0.15", "7.6"],
          ["2.0", "0.20", "10.1"],
          ["2.5", "0.25", "12.4"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Describe a procedure to collect data that can be used to find I. Explain how you determine the angular acceleration of the wheel.",
        points: [
          [
            "Vary the mass",
            "Earn the point for using several different hanging masses and recording the tension for each.",
          ],
          [
            "Angular acceleration",
            "Earn the point for measuring the distance and the time of the fall, finding a = 2d/t², and dividing by R, or another method that works.",
          ],
        ],
        answer:
          "Hang a mass and record the tension while it falls. Use the video to measure the time t for a fall of distance d from rest. Then a = 2d/t², and α = a/R. Repeat with at least five masses.",
        review: ["5.2", "contact", "Belts, strings, and wheels"],
      },
      {
        id: "a2",
        ask: "Give one step that reduces the uncertainty of the result.",
        points: [
          [
            "Uncertainty",
            "Earn the point for a sensible step, such as several trials for each mass, or a longer fall.",
          ],
        ],
        answer: "Do three trials for each mass, and average the times.",
        review: ["1.3", "equations", "Three equations for constant acceleration"],
      },
      {
        id: "b1",
        ask: "The students graph the torque (vertical axis) against the angular acceleration (horizontal axis). What does the slope of the line represent? Explain.",
        points: [
          ["Slope", "Earn the point for the rotational inertia I."],
          ["Reason", "Earn the point for using τ = Iα."],
        ],
        answer:
          "τ_net = Iα, so a graph of τ against α is a straight line through the origin, and its slope is I.",
        review: ["5.6", "law", "The rotational second law"],
      },
      {
        id: "c1",
        ask: "Plot the data and draw a line of best fit. Find I from your line.",
        points: [
          [
            "Graph",
            "Earn the point for labeled axes with units, an even scale, and correct points.",
          ],
          ["Line", "Earn the point for a straight line that follows the points."],
          ["Value", "Earn the point for a slope of about 0.020 kg·m²."],
        ],
        answer:
          "The points lie close to a line through the origin. From (0, 0) and (12.5, 0.25), the slope is 0.25 ÷ 12.5 = 0.020 kg·m².",
        review: ["5.6", "law", "The rotational second law"],
      },
      {
        id: "d1",
        ask: "A student says that the torque can be found without the sensor, as τ = mgR. Is this torque larger than, smaller than, or equal to the true torque on the wheel? Justify your answer.",
        points: [
          [
            "Too large",
            "Earn the point for stating that mgR is larger than the true torque.",
          ],
          [
            "Reason",
            "Earn the point for stating that the hanging mass accelerates down, so the tension is less than mg.",
          ],
        ],
        answer:
          "It is larger than the true torque. The hanging mass speeds up as it falls, so the tension in the string is less than mg. The torque on the wheel is F_T R, not mgR.",
        review: ["5.6", "pulley", "A pulley with mass"],
      },
    ],
    alternate:
      "In (c), any two points that are far apart on the line of best fit will do. A slope from 0.019 to 0.021 kg·m² is acceptable.",
    errors: [
      "Using mg for the tension.",
      "Forgetting to divide the acceleration of the mass by R.",
      "Using a single data point in place of the slope.",
    ],
  }),
];
