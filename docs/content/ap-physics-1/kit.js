// AP Physics 1 topic titles and practices, passed to the shared course kit, and a builder
// for free-body diagrams.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "phys1",
  learn: "Understand the physics.",
  topics: {
    1.1: "Scalars and Vectors in One Dimension",
    1.2: "Displacement, Velocity, and Acceleration",
    1.3: "Representing Motion",
    1.4: "Reference Frames and Relative Motion",
    1.5: "Vectors and Motion in Two Dimensions",
    2.1: "Systems and Center of Mass",
    2.2: "Forces and Free-Body Diagrams",
    2.3: "Newton’s Third Law",
    2.4: "Newton’s First Law",
    2.5: "Newton’s Second Law",
    2.6: "Gravitational Force",
    2.7: "Kinetic and Static Friction",
    2.8: "Spring Forces",
    2.9: "Circular Motion",
    3.1: "Translational Kinetic Energy",
    3.2: "Work",
    3.3: "Potential Energy",
    3.4: "Conservation of Energy",
    3.5: "Power",
    4.1: "Linear Momentum",
    4.2: "Change in Momentum and Impulse",
    4.3: "Conservation of Linear Momentum",
    4.4: "Elastic and Inelastic Collisions",
    5.1: "Rotational Kinematics",
    5.2: "Connecting Linear and Rotational Motion",
    5.3: "Torque",
    5.4: "Rotational Inertia",
    5.5: "Rotational Equilibrium and Newton’s First Law in Rotational Form",
    5.6: "Newton’s Second Law in Rotational Form",
    6.1: "Rotational Kinetic Energy",
    6.2: "Torque and Work",
    6.3: "Angular Momentum and Angular Impulse",
    6.4: "Conservation of Angular Momentum",
    6.5: "Rolling",
    6.6: "Motion of Orbiting Satellites",
    7.1: "Defining Simple Harmonic Motion (SHM)",
    7.2: "Frequency and Period of SHM",
    7.3: "Representing and Analyzing SHM",
    7.4: "Energy of Simple Harmonic Oscillators",
    8.1: "Internal Structure and Density",
    8.2: "Pressure",
    8.3: "Fluids and Newton’s Laws",
    8.4: "Fluids and Conservation Laws",
  },
  frqStyle: {
    exam: "AP Physics 1",
    instructions:
      "The exam gives you 95 minutes for four questions. Allow about 24 minutes for each one. A calculator and the equation sheet are allowed. Use g = 10 m/s². Draw on paper, and describe your drawing here.",
    placeholder: "Show your steps with units, or explain in one or two sentences.",
    scaffold: [
      [
        "Start from a principle",
        "Name the law or definition that you use, or begin with an equation from the sheet.",
      ],
      [
        "Keep the symbols",
        "Solve with letters first, and put in the numbers at the end.",
      ],
      [
        "Say why",
        "A claim earns little by itself. Link it to an equation, a graph, or a law.",
      ],
    ],
  },
  skills: {
    1: "representations",
    2: "mathematical-routines",
    3: "questioning-and-argument",
  },
});
export const { lesson, bank, mix, frq } = kit;

// graph(caption, alt, x window, y window, drawing)
export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});

/**
 * A free-body diagram: arrows that start at a dot.
 *   arrows: [[label, direction in degrees, length, label position, sideways offset], ...]
 *     0 degrees points right, and 90 points up. The offset sets two arrows in the same
 *     direction side by side, as the exam asks.
 *   surface: the angle of a surface under the object, drawn as a dashed line
 */
export const forces = (caption, alt, arrows, { surface, height, reach = 3.5 } = {}) => {
  const turn = (angle) => (angle * Math.PI) / 180;
  const place = (x, y) => [Number(x.toFixed(3)), Number(y.toFixed(3))];
  const segments = arrows.map(([label, angle, length, position, offset = 0]) => {
    const [c, s] = [Math.cos(turn(angle)), Math.sin(turn(angle))];
    const from = place(-s * offset, c * offset);
    const to = place(-s * offset + c * length, c * offset + s * length);
    return {
      from,
      to,
      arrow: true,
      label,
      labelAt: to[0],
      labelPosition:
        position ||
        (Math.abs(c) < 0.3 ? "e" : c > 0 ? (s < 0 ? "se" : "ne") : s < 0 ? "sw" : "nw"),
    };
  });
  // A vertical arrow has one x-value, so its label goes to the first point drawn.
  for (const segment of segments)
    if (Math.abs(segment.from[0] - segment.to[0]) < 0.001) {
      segment.labelAt = undefined;
      delete segment.labelAt;
    }
  if (surface !== undefined) {
    const [c, s] = [Math.cos(turn(surface)), Math.sin(turn(surface))];
    segments.push({
      from: place(-c * reach * 0.85, -s * reach * 0.85),
      to: place(c * reach * 0.85, s * reach * 0.85),
      dashed: true,
      color: 4,
    });
  }
  const tall = height || 280;
  const wide = (reach * 392) / (tall - 40);
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [-wide, wide].map((v) => Number(v.toFixed(3))), y: [-reach, reach] },
    axes: false,
    tickLabels: false,
    grid: false,
    height: tall,
    segments,
    points: [{ at: [0, 0] }],
    interactive: false,
  };
};
