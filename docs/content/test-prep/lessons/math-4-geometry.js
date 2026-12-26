// Lessons for Geometry and Trigonometry. Every example and number is original.
import { check, example, lesson, part, shapes, sort, table } from "./kit.js";

const label = (x, y, text) => ({
  at: [x, y],
  text,
  ...(/^[A-Za-z]$/.test(text) ? { italic: true } : {}),
});
const line = (from, to) => ({ from, to });

export const lessons = [
  lesson("math-area-volume", {
    minutes: 8,
    lead: "Most formulas are on the reference sheet, so these questions reward careful reading more than memory.",
    parts: [
      part(
        "Find each piece before you calculate.",
        [
          "Copy the formula, list what each letter equals, and only then plug in. The most common slip is using the diameter as the radius.",
          example(
            "A water tank",
            "A cylinder has a diameter of 6 feet and a height of 10 feet. What is its volume?",
            [
              ["Copy the formula.", "V = πr²h"],
              ["List the letters.", "The diameter is 6, so r = 3. Also, h = 10."],
              ["Plug in.", "V = π(3)²(10) = 90π cubic feet"],
              [
                "Read the choices.",
                "Some leave π in the answer. Others round to 282.7. Do not calculate a decimal until you know.",
              ],
            ],
          ),
        ],
        check(
          "A cone has a base with diameter 12 and a height of 5. What is its volume? (V = (1/3)πr²h)",
          [
            ["240π", "This uses 12 as the radius."],
            ["180π", "The 1/3 is missing."],
            ["60π", null],
          ],
          "r = 6, so V = (1/3)π(36)(5) = 60π.",
        ),
      ),
      part(
        "Break up a strange shape.",
        [
          "A shape with no formula is made of shapes that have one. Add the pieces, or take a piece away from a larger shape.",
          shapes(
            "An L-shaped floor. The outside is 10 by 8, and a 6 by 4 corner is missing at the top right.",
            12,
            10,
            {
              polygons: [
                {
                  points: [
                    [1, 1],
                    [11, 1],
                    [11, 5],
                    [5, 5],
                    [5, 9],
                    [1, 9],
                  ],
                },
              ],
              segments: [
                { ...line([5, 9], [11, 9]), dashed: true },
                { ...line([11, 9], [11, 5]), dashed: true },
              ],
              labels: [
                label(6, 0.4, "10"),
                label(0.5, 5, "8"),
                label(8, 9.5, "6"),
                label(11.5, 7, "4"),
              ],
            },
          ),
          "The full rectangle is 10 × 8 = 80. The missing corner is 6 × 4 = 24. The floor is 80 − 24 = 56 square units.",
        ],
        check(
          "A square with side 10 has a circle of radius 5 cut out of it. What area is left?",
          [
            ["100 − 25π", null],
            ["100 − 10π", "That uses the circle’s circumference."],
            ["25π − 100", "This is negative. Take the small shape from the large one."],
          ],
          "The square is 100 and the circle is π(5)² = 25π.",
        ),
      ),
      part(
        "Scale factors.",
        [
          "If every length is multiplied by k, then areas are multiplied by k² and volumes by k³. Area has two lengths in it, and volume has three.",
          table(
            "Triple every length",
            ["Measure", "Multiply by", "Example"],
            [
              ["Side, height, perimeter", "3", "4 cm becomes 12 cm"],
              ["Area, surface area", "3² = 9", "10 cm² becomes 90 cm²"],
              ["Volume", "3³ = 27", "8 cm³ becomes 216 cm³"],
            ],
          ),
          sort(
            "Which power of k?",
            "A model is made larger by a scale factor k. How does each measure change?",
            ["× k", "× k²", "× k³"],
            [
              ["The height of the door", 0, "A height is one length."],
              ["The paint needed for the walls", 1, "Paint covers an area."],
              ["The water that fills the pool", 2, "Water fills a volume."],
              ["The fence around the yard", 0, "A perimeter is a length."],
              ["The carpet on the floor", 1, "Carpet covers an area."],
            ],
          ),
        ],
        check(
          "Two similar rectangles have areas 20 and 180. The shorter side of the small one is 4. What is the shorter side of the large one?",
          [
            ["36", "9 is the area factor. Lengths grow by its square root."],
            ["12", null],
            ["7", "Scale factors multiply. They do not add."],
          ],
          "The areas have a ratio of 9, so the lengths have a ratio of 3, and 4 · 3 = 12.",
          () => 4 * Math.sqrt(180 / 20),
        ),
      ),
    ],
    recap: [
      "Copy the formula and list the letters before you plug in.",
      "Halve the diameter to get the radius.",
      "Lengths × k, areas × k², volumes × k³.",
    ],
  }),

  lesson("math-lines-angles-triangles", {
    minutes: 9,
    lead: "Angle questions are a chain. Fill in one angle, and it gives you the next. Similar triangles turn angles into lengths.",
    parts: [
      part(
        "Two angles you get for free.",
        [
          "Where two lines cross, the angles across from each other are equal, and the angles side by side add to 180°. When a line crosses two parallel lines, there are only two sizes of angle in the whole picture.",
          shapes(
            "Two parallel horizontal lines crossed by one slanted line. At each crossing, two angles are marked 65° and two are marked 115°.",
            12,
            8,
            {
              segments: [
                line([0.5, 6], [11.5, 6]),
                line([0.5, 2], [11.5, 2]),
                line([3.2, 0.2], [6.9, 7.8]),
              ],
              labels: [
                label(7.3, 6.6, "65°"),
                label(4.6, 6.6, "115°"),
                label(4.6, 5.3, "65°"),
                label(7.1, 5.3, "115°"),
                label(5.3, 2.6, "65°"),
                label(2.7, 2.6, "115°"),
                label(2.8, 1.3, "65°"),
                label(5.2, 1.3, "115°"),
              ],
            },
          ),
          "All the small angles are equal, all the large ones are equal, and one of each adds to 180°.",
        ],
        check(
          "A line crosses two parallel lines. One of the angles is 128°. Which size also appears?",
          [
            ["38°", "That adds to 166°. Side-by-side angles add to 180°."],
            ["62°", "Check the subtraction from 180°."],
            ["52°", null],
          ],
          "An angle next to it on the same line is 180° − 128°.",
          () => 180 - 128,
        ),
      ),
      part(
        "Inside a triangle.",
        [
          "The three angles add to 180°. If two sides are equal, the angles across from them are equal too. An outside angle equals the sum of the two inside angles that do not touch it.",
          [
            "More than three sides",
            "Draw lines from one corner to all the others, and the shape falls into triangles. A shape with n sides makes n − 2 of them, so its angles add to (n − 2)180°. A hexagon has 4(180°) = 720°, and if all six angles are equal, each one is 120°.",
          ],
          example(
            "A chain of two steps",
            "In triangle ABC, AB = BC, and angle B is 44°. Side AC is extended past C to D. What is angle BCD?",
            [
              [
                "Use the equal sides.",
                "Angles A and C are across from equal sides, so they are equal.",
              ],
              ["Add to 180°.", "A + C = 180° − 44° = 136°, so each one is 68°."],
              [
                "Go outside.",
                "Angle BCD and angle C make a straight line: 180° − 68° = 112°.",
              ],
              ["Check another way.", "The outside angle is A + B = 68° + 44° = 112° ✓"],
            ],
          ),
        ],
        check(
          "The angles of a triangle are x°, 2x°, and 3x°. What is the largest angle?",
          [
            ["90°", null],
            ["30°", "That is x. The largest angle is 3x."],
            ["60°", "That is 2x, the middle one."],
          ],
          "6x = 180, so x = 30 and 3x = 90.",
          () => 3 * (180 / 6),
        ),
      ),
      part(
        "Similar triangles.",
        [
          "If two angles match, the triangles are similar, and matching sides have the same ratio. A line drawn parallel to one side of a triangle always makes a smaller similar triangle.",
          shapes(
            "Triangle ABC with D on side AB and E on side AC. DE is parallel to BC. AD is 4, DB is 6, and DE is 5.",
            12,
            9,
            {
              polygons: [
                {
                  points: [
                    [5, 8.2],
                    [1, 1],
                    [11, 1],
                  ],
                },
              ],
              segments: [line([3.4, 5.32], [7.4, 5.32])],
              labels: [
                label(5, 8.7, "A"),
                label(0.5, 0.8, "B"),
                label(11.5, 0.8, "C"),
                label(2.9, 5.5, "D"),
                label(7.9, 5.5, "E"),
                label(3.7, 7, "4"),
                label(1.6, 3.4, "6"),
                label(5.4, 5.8, "5"),
              ],
            },
          ),
          example("Find BC", "DE is parallel to BC, AD = 4, DB = 6, and DE = 5.", [
            ["Match the triangles.", "Triangle ADE is similar to triangle ABC."],
            ["Use whole sides.", "AB is AD + DB = 10, not 6."],
            ["Write one proportion.", "AD/AB = DE/BC, so 4/10 = 5/BC."],
            ["Solve.", "BC = 50/4 = 12.5"],
          ]),
        ],
        check(
          "In the same figure, AE = 6. What is AC?",
          [
            ["9", "That is EC. Add AE to get all of AC."],
            ["15", null],
            ["12", "The ratio is 4 to 10, not a difference of 6."],
          ],
          "4/10 = 6/AC, so AC = 60/4.",
          () => (6 * 10) / 4,
        ),
      ),
    ],
    recap: [
      "Parallel lines: only two angle sizes, and they add to 180°.",
      "Equal sides face equal angles.",
      "In a proportion, use the whole side and match the letters in order.",
    ],
  }),

  lesson("math-right-triangles-trig", {
    minutes: 10,
    lead: "Right triangles need three tools: the Pythagorean theorem, two special triangles, and sine, cosine, and tangent.",
    parts: [
      part(
        "Two sides give the third.",
        [
          "In a right triangle, a² + b² = c², where c is the hypotenuse, the side across from the right angle. It is always the longest side.",
          table(
            "Whole-number sides worth knowing",
            ["Triple", "Multiples you will see"],
            [
              ["3, 4, 5", "6, 8, 10 and 9, 12, 15"],
              ["5, 12, 13", "10, 24, 26"],
              ["8, 15, 17", "16, 30, 34"],
            ],
          ),
          "If you see legs of 9 and 12, you can write 15 at once. If you see a hypotenuse of 13 and a leg of 5, the other leg is 12.",
        ],
        check(
          "A right triangle has a hypotenuse of 26 and one leg of 10. What is the other leg?",
          [
            ["16", "Square the sides before you subtract."],
            ["24", null],
            ["√776", "This treats both known sides as legs. 26 is the hypotenuse."],
          ],
          "26² − 10² = 676 − 100 = 576, and √576 = 24.",
          () => Math.sqrt(26 ** 2 - 10 ** 2),
        ),
      ),
      part(
        "Two special triangles.",
        [
          "These two are on the reference sheet. One known side gives you the other two.",
          shapes(
            "Left: a right triangle with angles of 45°, legs x and x, and hypotenuse x√2. Right: a right triangle with a 30° angle and a 60° angle, short leg x, long leg x√3, and hypotenuse 2x.",
            16,
            8,
            {
              polygons: [
                {
                  points: [
                    [1, 1],
                    [6, 1],
                    [1, 6],
                  ],
                },
                {
                  points: [
                    [9, 1],
                    [12.2, 1],
                    [9, 6.54],
                  ],
                },
              ],
              rightAngles: [
                {
                  at: [1, 1],
                  toward: [
                    [6, 1],
                    [1, 6],
                  ],
                },
                {
                  at: [9, 1],
                  toward: [
                    [12.2, 1],
                    [9, 6.54],
                  ],
                },
              ],
              labels: [
                label(3.4, 0.4, "x"),
                label(0.5, 3.4, "x"),
                label(4.5, 4, "x√2"),
                label(4.4, 1.45, "45°"),
                label(1.65, 4.2, "45°"),
                label(10.6, 0.4, "x"),
                label(8.2, 3.6, "x√3"),
                label(11.6, 4, "2x"),
                label(11.05, 1.5, "60°"),
                label(9.65, 4, "30°"),
              ],
            },
          ),
          "In the 30-60-90 triangle, the short leg is across from 30°. The hypotenuse is twice the short leg, and the long leg is √3 times the short leg.",
        ],
        check(
          "In a 30-60-90 triangle, the hypotenuse is 14. How long is the side across from the 60° angle?",
          [
            ["7", "That is the short leg, across from 30°."],
            ["14√3", "Find the short leg first, and then multiply it by √3."],
            ["7√3", null],
          ],
          "The short leg is 14 ÷ 2 = 7, and the long leg is 7√3.",
        ),
      ),
      part(
        "Sine, cosine, tangent.",
        [
          "Stand at the angle. The side across from you is opposite, the leg beside you is adjacent, and the longest side is the hypotenuse.",
          table(
            "SOH-CAH-TOA",
            ["Ratio", "Means", "3-4-5 triangle, angle across from 3"],
            [
              ["sin", "opposite / hypotenuse", "3/5"],
              ["cos", "adjacent / hypotenuse", "4/5"],
              ["tan", "opposite / adjacent", "3/4"],
            ],
          ),
          example(
            "One ratio gives the others",
            "In a right triangle, tan A = 5/12. What is sin A?",
            [
              ["Draw it.", "Opposite is 5 and adjacent is 12."],
              ["Find the third side.", "5, 12, 13: the hypotenuse is 13."],
              ["Read the new ratio.", "sin A = opposite/hypotenuse = 5/13"],
            ],
          ),
        ],
        check(
          "In a right triangle, cos B = 8/17. What is tan B?",
          [
            ["15/8", null],
            ["8/15", "Tangent is opposite over adjacent, and 8 is adjacent."],
            ["15/17", "That is sin B."],
          ],
          "The sides are 8, 15, and 17. Opposite is 15, and adjacent is 8.",
          () => Math.sqrt(17 ** 2 - 8 ** 2) / 8,
        ),
      ),
      part(
        "Why sin x° = cos (90 − x)°.",
        [
          "The two small angles of a right triangle add to 90°. The side opposite one of them is adjacent to the other. So the sine of one is the cosine of the other.",
          sort(
            "Always equal, or not?",
            "In a right triangle, angles P and Q are the two acute angles.",
            ["Always equal", "Not always"],
            [
              ["sin P and cos Q", 0, "The side opposite P is adjacent to Q."],
              ["sin P and sin Q", 1, "They are equal only when both angles are 45°."],
              ["cos P and sin Q", 0, "The side adjacent to P is opposite Q."],
              ["tan P and tan Q", 1, "They are reciprocals of each other."],
            ],
          ),
        ],
        check(
          "If sin 32° = cos k° and k is between 0 and 90, what is k?",
          [
            ["32", "The two angles add to 90°. They are not the same."],
            ["58", null],
            ["148", "Subtract from 90, not from 180."],
          ],
          "The angles add to 90°, so k = 90 − 32.",
          () => 90 - 32,
        ),
      ),
    ],
    recap: [
      "Two sides known: a² + b² = c². Watch which side is the hypotenuse.",
      "Label the sides from the angle in the question.",
      "sin x° = cos (90 − x)°.",
    ],
  }),

  lesson("math-circles", {
    minutes: 9,
    lead: "Circle questions come in two kinds: equations on a grid, and parts of a circle such as arcs and sectors.",
    parts: [
      part(
        "The equation of a circle.",
        [
          "(x − h)² + (y − k)² = r² is a circle with center (h, k) and radius r. The signs are opposite to what you see, and the number on the right is the radius squared.",
          shapes(
            "A circle with its center marked (3, −1) and a radius marked 4.",
            10,
            9,
            {
              circles: [{ center: [5, 4.5], r: 3.6 }],
              segments: [line([5, 4.5], [8.6, 4.5])],
              points: [[5, 4.5]],
              labels: [label(4.9, 3.8, "(3, −1)"), label(6.9, 5, "4")],
            },
          ),
          "This circle is (x − 3)² + (y + 1)² = 16. The center has −1, so the equation has + 1.",
        ],
        check(
          "What are the center and radius of (x + 2)² + (y − 5)² = 49?",
          [
            ["(2, −5), radius 7", "Both signs of the center should be the other way."],
            ["(−2, 5), radius 49", "49 is the radius squared."],
            ["(−2, 5), radius 7", null],
          ],
          "x + 2 is x − (−2), and √49 = 7.",
        ),
      ),
      part(
        "Complete the square.",
        [
          "When the squares are already multiplied out, rebuild them. Take half of the number in front of x, square it, and add it to both sides. Do the same for y.",
          example("Rebuild the circle", "x² + y² − 6x + 4y = 12", [
            ["Group.", "(x² − 6x) + (y² + 4y) = 12"],
            [
              "Half and square.",
              "Half of −6 is −3, and its square is 9. Half of 4 is 2, and its square is 4.",
            ],
            ["Add both to both sides.", "(x² − 6x + 9) + (y² + 4y + 4) = 12 + 9 + 4"],
            [
              "Factor.",
              "(x − 3)² + (y + 2)² = 25. The center is (3, −2), and the radius is 5.",
            ],
          ]),
        ],
        check(
          "What is the radius of x² + y² + 10x = 11?",
          [
            ["6", null],
            ["√11", "Complete the square first. That changes the right side."],
            ["36", "That is the radius squared."],
          ],
          "Add 25 to both sides: (x + 5)² + y² = 36.",
          () => Math.sqrt(11 + 25),
        ),
      ),
      part(
        "A slice is a fraction of the whole.",
        [
          "A central angle of 90° is 90/360, or 1/4, of the circle. So its arc is 1/4 of the circumference, 2πr, and its sector is 1/4 of the area, πr².",
          example(
            "An arc and a sector",
            "A circle has radius 9. A central angle is 80°.",
            [
              ["Find the fraction.", "80/360 = 2/9"],
              ["Arc length.", "2/9 of 2π(9) = 2/9 · 18π = 4π"],
              ["Sector area.", "2/9 of π(9)² = 2/9 · 81π = 18π"],
            ],
          ),
        ],
        check(
          "A sector has a central angle of 60° in a circle of radius 6. What is its area?",
          [
            ["2π", "That is the length of the arc."],
            ["6π", null],
            ["36π", "That is the area of the whole circle."],
          ],
          "60/360 = 1/6, and 1/6 of 36π is 6π.",
        ),
      ),
      part(
        "Radians and tangents.",
        [
          "A full circle is 2π radians, so 180° is π radians. To change degrees to radians, multiply by π/180. With an angle in radians, arc length is just s = rθ.",
          table(
            "Angles that come up most",
            ["Degrees", "Radians"],
            [
              ["30°", "π/6"],
              ["45°", "π/4"],
              ["60°", "π/3"],
              ["90°", "π/2"],
              ["180°", "π"],
            ],
          ),
          [
            "Tangent lines",
            "A line that touches a circle at one point makes a right angle with the radius there. That gives you a right triangle to work with.",
          ],
        ],
        check(
          "An angle measures 2π/3 radians. How many degrees is that?",
          [
            ["60°", "That is π/3. This angle is twice as large."],
            ["240°", "That is 4π/3."],
            ["120°", null],
          ],
          "π radians is 180°, and 2/3 of 180° is 120°.",
          () => (2 / 3) * 180,
        ),
      ),
    ],
    recap: [
      "Opposite signs for the center. Square root for the radius.",
      "Half of the middle number, squared, added to both sides.",
      "Arc and sector: angle ÷ 360, times the whole.",
    ],
  }),
];
