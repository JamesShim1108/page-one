// One short guide per skill: how to recognize the question, what to do, the trap,
// and a worked example the student steps through by choosing each next move.
// Everything here is original. Skill names and question types follow the official
// SAT Suite descriptions listed in sources.js.
//
//   step(ask, options, correctIndex, why)
//     options: two or three possible moves; `why` explains the right one

const step = (ask, options, correct, why) => ({ ask, options, correct, why });

export const guides = [
  // ---------- Information and Ideas ----------
  {
    skillId: "rw-central-ideas",
    spot: "The question asks for the main idea, or for one detail “according to the text.”",
    moves: [
      "Read the entire text once, then summarize its point in eight words or fewer.",
      "Identify the sentence that all of the others support. It is often the first, the last, or the one after “but.”",
      "Choose the answer that covers the entire text and claims nothing beyond it.",
    ],
    trap: "A choice that is true but covers only one sentence. Consider whether it explains why the other sentences are included.",
    example: {
      prompt:
        "Lighthouse keepers once logged the weather every few hours simply to pass the time. Those casual notes now help scientists: because they recorded storms so regularly and for so long, they reveal patterns that official records miss.",
      steps: [
        step(
          "Which sentence do the others support?",
          ["The first, about passing the time", "The second, about helping scientists"],
          1,
          "The first sentence prepares a contrast. The second states its significance.",
        ),
        step(
          "Summarize the point in a few words.",
          [
            "Keepers’ casual logs became useful science",
            "Lighthouse keepers were often bored",
            "Official weather records are unreliable",
          ],
          0,
          "It covers both sentences. Each of the other two overstates one small part of the text.",
        ),
      ],
    },
  },
  {
    skillId: "rw-command-of-evidence",
    spot: "The question gives a claim and asks which finding, quotation, or number supports or weakens it.",
    moves: [
      "Underline the claim. Circle its two parts: who or what, and what happens.",
      "Predict what evidence would look like before you read the choices.",
      "Match both parts. With a table or graph, check the row, the column, and the units.",
    ],
    trap: "A choice that is accurate and on topic but does not touch the claim. True is not the same as relevant.",
    example: {
      prompt:
        "Claim: Seedlings grown near mature trees survive drought better because they share water through root fungi.",
      steps: [
        step(
          "What are the two parts of the claim?",
          [
            "Near mature trees, better drought survival",
            "Mature trees, taller seedlings",
            "Root fungi, faster growth",
          ],
          0,
          "The claim links a cause (sharing water near mature trees) to an outcome (surviving drought).",
        ),
        step(
          "Which finding supports it best?",
          [
            "Mature trees have deeper roots than seedlings",
            "Seedlings cut off from the fungi died sooner in drought than connected ones nearby",
            "Seedlings near mature trees received less sunlight",
          ],
          1,
          "It changes only the fungal link and measures drought survival, so it tests both parts of the claim.",
        ),
      ],
    },
  },
  {
    skillId: "rw-inferences",
    spot: "The text stops with a blank at the end, and you choose what “most logically completes” it.",
    moves: [
      "List the facts the text gives, in order.",
      "Determine what must follow if all of them are true.",
      "Choose the smallest inference. The correct answer is usually the most cautious one.",
    ],
    trap: "A choice that overstates the conclusion with words such as “all,” “only,” or “never.”",
    example: {
      prompt:
        "A clay pot found inland contains traces of sea salt. The clay itself matches soil from the inland village, and no salt deposits lie within a hundred miles. This suggests that ______",
      steps: [
        step(
          "What do the facts say?",
          [
            "Pot made inland, salt from far away",
            "Pot made on the coast, salt from inland",
          ],
          0,
          "The clay is local. The salt is not.",
        ),
        step(
          "Which conclusion requires the smallest inference?",
          [
            "the villagers moved to the coast every year.",
            "the village obtained salt from somewhere beyond its own region.",
            "the village was the largest salt market of its time.",
          ],
          1,
          "It uses both facts and adds nothing. The others assume travel or rank the village without evidence.",
        ),
      ],
    },
  },
  // ---------- Craft and Structure ----------
  {
    skillId: "rw-words-in-context",
    spot: "There is a blank to fill, or a question about what one word means “as used in the text.”",
    moves: [
      "Cover the choices, and supply a simple word of your own for the blank.",
      "Identify the clue that supports it: a contrast, an example, or a restatement.",
      "Select the choice closest to your word, then reread the full sentence.",
    ],
    trap: "The word’s most common meaning. “Pronounced” can mean “spoken,” but a pronounced limp is one you notice.",
    example: {
      prompt:
        "Far from being ______, the committee’s decision came only after nine months of hearings and three revised drafts.",
      steps: [
        step(
          "Which clue matters most?",
          ["“committee’s decision”", "“Far from being … nine months of hearings”"],
          1,
          "“Far from” reverses the meaning, and nine months shows the decision was slow and careful.",
        ),
        step(
          "The blank must therefore mean the opposite of slow and careful. Which choice fits?",
          ["hasty", "unpopular", "thorough"],
          0,
          "“Thorough” describes the decision itself, but “far from being” needs the opposite. Nothing mentions popularity.",
        ),
      ],
    },
  },
  {
    skillId: "rw-text-structure",
    spot: "The question asks for the main purpose, the overall structure, or what an underlined part does.",
    moves: [
      "Label each sentence by its function: claim, example, contrast, cause, result.",
      "For an underlined part, read the sentence before and after it.",
      "Check the verb in each choice first. “Challenges” and “illustrates” describe different functions.",
    ],
    trap: "A choice with the correct topic and an incorrect verb. If the text explains, an answer that says “criticizes” can be eliminated.",
    example: {
      prompt:
        "Maps of the seafloor look complete, but most were made from satellites that sense only large features. Ships with sonar have measured about a quarter of the ocean bottom directly.",
      steps: [
        step(
          "What function does the first sentence serve?",
          ["Corrects an impression", "Tells a story", "Gives a definition"],
          0,
          "“Look complete, but” introduces an impression and then corrects it.",
        ),
        step(
          "What function does the second sentence serve?",
          ["Changes the subject", "Gives a fact that supports the correction"],
          1,
          "The quarter figure shows how incomplete the direct measurements are.",
        ),
      ],
    },
  },
  {
    skillId: "rw-cross-text",
    spot: "There are two short texts, and the question asks how one author would respond to the other.",
    moves: [
      "After Text 1, write its claim in five words.",
      "After Text 2, mark it: agrees, disagrees, or adds a condition.",
      "Choose the answer that fits both marks. Reject any that would surprise either author.",
    ],
    trap: "Confusing the two authors. A choice can state a view found in Text 1 and attribute it to the author of Text 2.",
    example: {
      prompt:
        "Text 1: City trees cool streets, so cities should plant as many as they can.\nText 2: Trees do cool streets, but in dry cities the water they need can cost more than the cooling is worth.",
      steps: [
        step(
          "How does Text 2 relate to Text 1?",
          [
            "It fully disagrees",
            "It agrees on the fact and adds a condition",
            "It repeats the same view",
          ],
          1,
          "Text 2 accepts the cooling and then limits where planting makes sense.",
        ),
        step(
          "How would the author of Text 2 respond to “plant as many as they can”?",
          [
            "By asking whether the local climate can support it",
            "By denying that trees lower temperatures",
          ],
          0,
          "The second choice contradicts what Text 2 says in its first words.",
        ),
      ],
    },
  },
  // ---------- Expression of Ideas ----------
  {
    skillId: "rw-rhetorical-synthesis",
    spot: "The question provides bulleted notes and a goal: “The student wants to…”",
    moves: [
      "Read the goal first. Underline its key verb: compare, emphasize, introduce.",
      "Set the notes aside at first. Compare each choice with the goal.",
      "Use the notes only to confirm that the selected choice is accurate.",
    ],
    trap: "Every choice is usually true. Only one accomplishes the stated goal.",
    example: {
      prompt:
        "Notes: The kakapo is a parrot. It cannot fly. It lives in New Zealand. It can weigh over 2 kilograms.\nGoal: emphasize how the kakapo differs from most parrots.",
      steps: [
        step(
          "What must the answer include?",
          ["Where it lives", "Something most parrots do not share", "How much it weighs"],
          1,
          "The goal is a difference, so a plain fact is not enough.",
        ),
        step(
          "Which sentence meets the goal?",
          [
            "The kakapo is a parrot that lives in New Zealand.",
            "Unlike most parrots, the kakapo cannot fly.",
            "A New Zealand parrot, the kakapo can weigh over 2 kilograms.",
          ],
          1,
          "It is the only one that contrasts the kakapo with other parrots.",
        ),
      ],
    },
  },
  {
    skillId: "rw-transitions",
    lab: "transitions",
    spot: "The blank falls between two ideas, and the choices are transition words.",
    moves: [
      "Cover the choices. Read the sentence before and the sentence with the blank.",
      "Name the relationship: contrast, result, example, addition, or sequence.",
      "Eliminate every word from another category. Two words from the same category are usually both incorrect.",
    ],
    trap: "Choosing by sound. “However” and “therefore” both sound academic, but they signal opposite relationships.",
    example: {
      prompt:
        "The first solar cells turned about 6% of sunlight into power. ______ today’s best panels pass 20%.",
      steps: [
        step(
          "How do the two ideas relate?",
          [
            "The second is caused by the first",
            "The second contrasts with the first",
            "The second is an example",
          ],
          1,
          "One number is early and low; the other is current and high.",
        ),
        step(
          "Which word belongs to that category?",
          ["For instance,", "Therefore,", "By comparison,"],
          2,
          "“By comparison” places the two side by side. The others signal an example or a result.",
        ),
      ],
    },
  },
  // ---------- Standard English Conventions ----------
  {
    skillId: "rw-boundaries",
    lab: "punctuation",
    spot: "The choices use the same words with different punctuation.",
    moves: [
      "Test each side of the mark: can it stand alone as a sentence?",
      "Two complete sentences need a period, a semicolon, or a comma plus “and” or “but.”",
      "A colon or a single dash needs a complete sentence before it. Extra information takes a matching pair of marks.",
    ],
    trap: "The comma splice: two complete sentences joined by only a comma. It may sound acceptable when read aloud, but it is an error.",
    example: {
      prompt: "The comet passed Earth in 1986 ______ it will return in 2061.",
      steps: [
        step(
          "Can “The comet passed Earth in 1986” stand alone?",
          ["Yes", "No"],
          0,
          "It has a subject, a verb, and a complete thought.",
        ),
        step(
          "Can “it will return in 2061” stand alone?",
          ["Yes", "No"],
          0,
          "“It will return” is complete, so there are two sentences here.",
        ),
        step(
          "Which joins them correctly?",
          ["1986, it", "1986; it", "1986 it"],
          1,
          "A semicolon can join two complete sentences. A comma alone creates a splice, and omitting the mark creates a run-on.",
        ),
      ],
    },
  },
  {
    skillId: "rw-form-structure-sense",
    spot: "The choices change a verb, a pronoun, an apostrophe, or the word order.",
    moves: [
      "Examine what changes across the choices. The difference identifies the rule being tested.",
      "For verbs, identify the true subject. Disregard phrases between it and the verb.",
      "For an opening phrase, the next noun must be the one performing the action.",
    ],
    trap: "Matching the verb to the nearest noun. In “the box of old letters is here,” the box is the subject.",
    example: {
      prompt: "The collection of glass insects ______ on display until June.",
      steps: [
        step(
          "What is the subject?",
          ["insects", "collection", "glass"],
          1,
          "“Of glass insects” only describes the collection, so it can be disregarded.",
        ),
        step(
          "Which verb fits?",
          ["are", "is", "were"],
          1,
          "“The collection … is on display.” One collection takes a singular verb.",
        ),
      ],
    },
  },
  // ---------- Algebra ----------
  {
    skillId: "math-linear-equations-one",
    spot: "There is one variable with no exponent, or a question about how many solutions an equation has.",
    moves: [
      "Read what is asked. It may be 3x or x + 2, not x.",
      "Distribute, combine like terms, then move the variable to one side.",
      "For “no solution” or “infinitely many,” simplify both sides and compare them.",
    ],
    trap: "Solving for x and choosing it when the question asked for something else, such as 4x.",
    example: {
      prompt: "If 5(x − 2) = 3x + 8, what is the value of 2x?",
      steps: [
        step(
          "What is the first step?",
          ["Distribute the 5", "Divide both sides by 3", "Set x to 0"],
          0,
          "5(x − 2) becomes 5x − 10, which clears the parentheses.",
        ),
        step(
          "5x − 10 = 3x + 8. What is the next step?",
          ["8x = −2", "2x = 18", "2x = −2"],
          1,
          "Subtract 3x and add 10: 2x = 18.",
        ),
        step(
          "What is the answer?",
          ["9", "18"],
          1,
          "The question asks for 2x, so stop here. Solving for x gives 9, a common incorrect choice.",
        ),
      ],
    },
  },
  {
    skillId: "math-linear-equations-two",
    lab: "line",
    spot: "There is a line, an equation such as 3x + 4y = 24, or words such as parallel and perpendicular.",
    moves: [
      "To see the slope, rewrite as y = mx + b.",
      "Parallel lines share a slope. Perpendicular slopes are opposite reciprocals.",
      "For an intercept, set the other variable to 0.",
    ],
    trap: "Reading the slope straight from Ax + By = C. The slope is −A/B, not A.",
    example: {
      prompt:
        "Line p has equation 2x + 5y = 20. What is the slope of a line perpendicular to p?",
      steps: [
        step(
          "What is the slope of p?",
          ["2", "−2/5", "2/5"],
          1,
          "5y = −2x + 20, so y = −(2/5)x + 4.",
        ),
        step(
          "What is the opposite reciprocal of −2/5?",
          ["2/5", "−5/2", "5/2"],
          2,
          "Invert the fraction and change the sign: 5/2.",
        ),
      ],
    },
  },
  {
    skillId: "math-linear-functions",
    lab: "line",
    spot: "Something changes by the same amount each time, in words, a table, or a graph.",
    moves: [
      "Find the rate: change in output divided by change in input.",
      "Find the initial value: the output when the input is 0.",
      "Combine them as f(x) = rate · x + initial value.",
    ],
    trap: "Using the first row of a table as the initial value when its input is not 0.",
    example: {
      prompt: "f is linear, f(2) = 9, and f(5) = 21. What is f(0)?",
      steps: [
        step(
          "What is the rate?",
          ["12", "4", "3"],
          1,
          "Output rose 12 while input rose 3, and 12 ÷ 3 = 4.",
        ),
        step(
          "Move back from x = 2 to x = 0. By how much does f decrease?",
          ["2", "4", "8"],
          2,
          "Two steps back at 4 per step is 8.",
        ),
        step("Therefore, f(0) is", ["1", "5", "17"], 0, "9 − 8 = 1."),
      ],
    },
  },
  {
    skillId: "math-linear-systems",
    lab: "system",
    spot: "There are two equations with the same two variables, or a word problem with two totals.",
    moves: [
      "Note what is asked. For x + y, consider adding the equations first.",
      "To solve fully, substitute, or scale one equation so a variable cancels.",
      "No solution: same slope, different intercepts. Infinitely many: the same line twice.",
    ],
    trap: "Solving for x when the question asks for y. Label the answer before you choose.",
    example: {
      prompt: "3x + 2y = 7 and 6x + ky = 10 have no solution. What is k?",
      steps: [
        step(
          "What does “no solution” mean for the lines?",
          [
            "They are the same line",
            "They are parallel and never meet",
            "They cross once",
          ],
          1,
          "Parallel lines have equal slopes and different intercepts.",
        ),
        step(
          "The x-coefficient went from 3 to 6. What must happen to 2?",
          ["Stay 2", "Double to 4", "Add 3 to get 5"],
          1,
          "Slopes match only if both coefficients grow by the same factor, 2.",
        ),
        step(
          "Check the constants: is 10 also double 7?",
          ["Yes", "No"],
          1,
          "14 is double 7, so the lines are different, and k = 4 gives no solution.",
        ),
      ],
    },
  },
  {
    skillId: "math-linear-inequalities",
    spot: "Look for “at least,” “no more than,” a shaded region, or a point to test.",
    moves: [
      "Translate words into symbols: “at least” is ≥, and “at most” is ≤.",
      "Solve as you would an equation, but reverse the inequality sign when you multiply or divide by a negative.",
      "For points, substitute the coordinates. Every inequality must be true.",
    ],
    trap: "Rounding in the wrong direction. If at most 7.8 boxes fit, the answer is 7.",
    example: {
      prompt:
        "An elevator holds at most 900 kg. A 60 kg operator loads boxes of 35 kg each. What is the greatest number of boxes?",
      steps: [
        step(
          "Which inequality fits?",
          ["35b + 60 ≤ 900", "35b + 60 ≥ 900", "95b ≤ 900"],
          0,
          "“At most” means ≤, and the operator is counted once.",
        ),
        step(
          "Solve: b ≤ ?",
          ["25.7", "24", "27.4"],
          1,
          "840 ÷ 35 = 24 exactly, so 24 boxes fit.",
        ),
      ],
    },
  },
  // ---------- Advanced Math ----------
  {
    skillId: "math-equivalent-expressions",
    spot: "The question asks which expression is “equivalent” or how something can be rewritten.",
    moves: [
      "Look for a common factor or a difference of squares first.",
      "If the form is not clear, substitute x = 2 and compare values.",
      "A fractional exponent is power over root: x^(3/2) = √(x³).",
    ],
    trap: "(x + 3)² is not x² + 9. The middle term, 6x, is always present.",
    example: {
      prompt: "Which expression is equivalent to 12x² − 27?",
      steps: [
        step(
          "What do 12 and 27 share?",
          ["2", "3", "9"],
          1,
          "3 divides both: 3(4x² − 9).",
        ),
        step(
          "What pattern is 4x² − 9?",
          ["A perfect square", "A difference of squares", "It cannot be factored"],
          1,
          "(2x)² − 3² factors as (2x − 3)(2x + 3).",
        ),
        step(
          "Therefore, the expression is",
          ["3(2x − 3)²", "3(2x − 3)(2x + 3)", "(6x − 9)(2x + 9)"],
          1,
          "Multiply it back to check: 3(4x² − 9) = 12x² − 27.",
        ),
      ],
    },
  },
  {
    skillId: "math-nonlinear-equations",
    lab: "parabola",
    spot: "There is an x², a root, a variable in a denominator, or a line meeting a curve.",
    moves: [
      "Set one side equal to 0, then factor or use the quadratic formula.",
      "For the number of solutions, use b² − 4ac: positive two, zero one, negative none.",
      "After squaring both sides or clearing a denominator, test your answers.",
    ],
    trap: "Dividing both sides by x. This eliminates the solution x = 0.",
    example: {
      prompt: "x² + 6x + c = 0 has exactly one real solution. What is c?",
      steps: [
        step(
          "What must be true of b² − 4ac?",
          ["It is positive", "It is 0", "It is negative"],
          1,
          "Zero means the graph touches the x-axis once.",
        ),
        step(
          "36 − 4c = 0, so c is",
          ["9", "6", "36"],
          0,
          "4c = 36. Check: x² + 6x + 9 = (x + 3)².",
        ),
      ],
    },
  },
  {
    skillId: "math-nonlinear-functions",
    lab: "growth",
    spot: "There is a parabola, a percent change repeated over time, or a function with an exponent.",
    moves: [
      "For a maximum or minimum, find the vertex: x = −b/(2a), then substitute it.",
      "For repeated percent change, multiply: start × (1 ± rate) to the power t.",
      "Match the form to the fact. Vertex form shows the maximum; factored form shows the zeros.",
    ],
    trap: "Giving the x-value of the vertex when the question asks for the minimum value.",
    example: {
      prompt:
        "A town of 8,000 people grows 3% each year. What is its population after t years?",
      steps: [
        step(
          "Is this adding or multiplying?",
          ["Adding 3 each year", "Multiplying by the same factor each year"],
          1,
          "3% of a growing number is a growing amount.",
        ),
        step(
          "What is the factor?",
          ["0.03", "1.03", "1.3"],
          1,
          "Keep 100% and add 3%: 103% is 1.03.",
        ),
        step(
          "Which model is correct?",
          ["8,000(1.03)ᵗ", "8,000 + 1.03t", "1.03(8,000)ᵗ"],
          0,
          "Start with 8,000 and multiply by 1.03 t times.",
        ),
      ],
    },
  },
  // ---------- Problem-Solving and Data Analysis ----------
  {
    skillId: "math-ratios-rates",
    spot: "Look for “per,” a scale, a recipe, or a change of units.",
    moves: [
      "Write the units, not only the numbers.",
      "Multiply by fractions equal to 1 so unwanted units cancel.",
      "For square units, convert twice: 1 square yard is 3 × 3 = 9 square feet.",
    ],
    trap: "Converting an area with the length factor. Square the factor for area and cube it for volume.",
    example: {
      prompt: "A rug covers 4 square yards. How many square feet does it cover?",
      steps: [
        step("How many feet are in 1 yard?", ["3", "9", "12"], 0, "1 yard is 3 feet."),
        step(
          "How many square feet are in 1 square yard?",
          ["3", "6", "9"],
          2,
          "It is a square 3 feet on each side: 3 × 3 = 9.",
        ),
        step("4 square yards is", ["12", "36"], 1, "4 × 9 = 36 square feet."),
      ],
    },
  },
  {
    skillId: "math-percentages",
    lab: "percent",
    spot: "Look for a discount, a tax, a percent increase, or “what percent of.”",
    moves: [
      "Convert each change to a factor: up 15% is × 1.15, and down 15% is × 0.85.",
      "Multiply the factors for successive changes. Never add the percents.",
      "To undo a change, divide by its factor.",
    ],
    trap: "Undoing a 20% discount by adding 20%. The two 20%s are taken from different amounts.",
    example: {
      prompt: "After a 20% discount, a bike costs $240. What was the original price?",
      steps: [
        step(
          "What fraction of the price remains?",
          ["20%", "80%", "120%"],
          1,
          "Taking 20% off leaves 80%.",
        ),
        step(
          "Therefore, 0.8p = 240. What is p?",
          ["$288", "$300", "$192"],
          1,
          "240 ÷ 0.8 = 300. Adding 20% to 240 gives 288, a common incorrect choice.",
        ),
      ],
    },
  },
  {
    skillId: "math-one-variable-data",
    lab: "center",
    spot: "There is one list, dot plot, box plot, or histogram, and a question about center or spread.",
    moves: [
      "Mean: total ÷ count. A known mean gives the total.",
      "Median: put the values in order and count to the middle.",
      "Standard deviation: how far the values lie from the mean. The test asks you to compare it, not to calculate it.",
    ],
    trap: "Finding the median of a frequency table by looking at the middle row. Count the values, not the rows.",
    example: {
      prompt:
        "Five numbers have a mean of 12. Four of them are 8, 10, 13, and 15. What is the fifth?",
      steps: [
        step(
          "What is the total of all five?",
          ["46", "60", "12"],
          1,
          "Mean × count = 12 × 5 = 60.",
        ),
        step(
          "The four known numbers add to 46. The fifth is",
          ["14", "12", "11.5"],
          0,
          "60 − 46 = 14.",
        ),
      ],
    },
  },
  {
    skillId: "math-two-variable-data",
    spot: "There is a scatterplot, a line of best fit, or a choice between linear and exponential.",
    moves: [
      "Read both axis labels and their scales first.",
      "“Predicted” refers to the line. “Actual” refers to the data point.",
      "Equal differences mean linear. Equal ratios mean exponential.",
    ],
    trap: "Reading a data point when the question asks what the line predicts.",
    example: {
      prompt:
        "A line of best fit is y = 2x + 5. One data point is (6, 20). How far above the line is it?",
      steps: [
        step(
          "What does the line predict at x = 6?",
          ["17", "20", "12"],
          0,
          "2(6) + 5 = 17.",
        ),
        step(
          "The actual value is 20, so the difference is",
          ["17", "3", "37"],
          1,
          "Actual minus predicted: 20 − 17 = 3.",
        ),
      ],
    },
  },
  {
    skillId: "math-probability",
    spot: "A two-way table comes with “selected at random” or “given that.”",
    moves: [
      "Find the group you are choosing from. Its total is the denominator.",
      "Within that group, count the outcomes of interest. That is the numerator.",
      "Cover the rest of the table with your hand.",
    ],
    trap: "Dividing by the grand total when the question narrows the group with “of the” or “given.”",
    example: {
      prompt:
        "Of 50 members, 30 are teens. 12 teens and 5 adults play chess. A teen is chosen at random. What is the probability that the teen plays chess?",
      steps: [
        step(
          "Which group are we choosing from?",
          ["All 50 members", "The 30 teens", "The 17 chess players"],
          1,
          "“A teen is chosen,” so only teens count.",
        ),
        step(
          "Therefore, the probability is",
          ["12/50", "12/30", "12/17"],
          1,
          "12 of the 30 teens play chess: 12/30 = 2/5.",
        ),
      ],
    },
  },
  {
    skillId: "math-inference",
    lab: "sample",
    spot: "A random sample is used to estimate something about a larger group.",
    moves: [
      "Use the sample’s share for the whole group: share × population.",
      "Read a margin of error as a range: estimate minus margin to estimate plus margin.",
      "A larger random sample gives a smaller margin of error.",
    ],
    trap: "Saying the true value is certain, or extending the result beyond the group that was sampled.",
    example: {
      prompt:
        "In a random sample of 200 of a town’s 9,000 voters, 45% favor a plan, with a margin of error of 4%.",
      steps: [
        step(
          "What is the plausible range?",
          ["45% exactly", "41% to 49%", "4% to 45%"],
          1,
          "Extend 4 points in each direction from 45.",
        ),
        step(
          "Whom does it describe?",
          [
            "All 9,000 voters in the town",
            "Only the 200 people asked",
            "Voters everywhere",
          ],
          0,
          "The sample was random from that town’s voters, so it represents them and no one else.",
        ),
      ],
    },
  },
  {
    skillId: "math-statistical-claims",
    spot: "A study is described, and the question asks which conclusion it supports.",
    moves: [
      "Random sample? If yes, the result applies to the group sampled.",
      "Random assignment to treatments? If yes, a causal conclusion is justified.",
      "Answer both questions separately, then match the choice.",
    ],
    trap: "Treating a random sample as proof of cause. Only random assignment does that.",
    example: {
      prompt:
        "Researchers randomly chose 300 students at one college and asked about sleep and grades. Students who slept more had higher grades.",
      steps: [
        step(
          "Was there random assignment?",
          [
            "Yes, students were chosen at random",
            "No, nobody was told how much to sleep",
          ],
          1,
          "Choosing people at random is sampling. Assignment means deciding who gets which treatment.",
        ),
        step(
          "What can we conclude?",
          [
            "More sleep causes higher grades",
            "Sleep and grades are associated at this college",
          ],
          1,
          "It is a random sample of the college, so an association applies there, but cause does not.",
        ),
      ],
    },
  },
  // ---------- Geometry and Trigonometry ----------
  {
    skillId: "math-area-volume",
    spot: "The question asks how much a shape covers or holds, or what happens when it is scaled.",
    moves: [
      "Open the reference sheet and copy the formula before you substitute values.",
      "Check radius against diameter, and height against slant.",
      "Scale factor k: lengths × k, areas × k², volumes × k³.",
    ],
    trap: "Substituting the diameter for r. Always halve it first.",
    example: {
      prompt:
        "A cone’s height is doubled and its radius remains the same. What happens to its volume?",
      steps: [
        step(
          "Which formula?",
          ["V = πr²h", "V = (1/3)πr²h", "V = (4/3)πr³"],
          1,
          "A cone holds one-third of the volume of the cylinder that encloses it.",
        ),
        step(
          "Only h doubles. Therefore, V is multiplied by",
          ["2", "4", "8"],
          0,
          "h appears once, with no exponent. Doubling every length would give 8.",
        ),
      ],
    },
  },
  {
    skillId: "math-lines-angles-triangles",
    spot: "The figure has parallel lines, angles in a triangle, or two triangles of the same shape.",
    moves: [
      "Mark every known angle on the figure, then determine the others one at a time.",
      "Triangles add to 180°. Straight lines add to 180°.",
      "For similar triangles, write the matching letters in order, then set up one proportion.",
    ],
    trap: "Relying on the appearance of the figure. It may be labeled “not drawn to scale.”",
    example: {
      prompt:
        "In triangle ABC, AB = AC and angle A measures 40°. What is the measure of angle B?",
      steps: [
        step(
          "Which angles are equal?",
          ["A and B", "B and C", "A and C"],
          1,
          "Equal sides are opposite equal angles: AB is across from C, and AC is across from B.",
        ),
        step(
          "B and C share the remaining degrees equally. Therefore, B is",
          ["40°", "70°", "140°"],
          1,
          "180 − 40 = 140, and half of that is 70.",
        ),
      ],
    },
  },
  {
    skillId: "math-right-triangles-trig",
    lab: "triangle",
    spot: "There is a right angle with a side or an angle missing, or sin, cos, or tan.",
    moves: [
      "Label opposite, adjacent, and hypotenuse from the angle in the question.",
      "Two sides known: Pythagorean theorem. One side and an angle: trigonometry or a special right triangle.",
      "Remember sin x° = cos (90 − x)°.",
    ],
    trap: "Labeling the sides from the wrong angle. Opposite and adjacent are interchanged for the other acute angle.",
    example: {
      prompt: "In a right triangle, sin x° = 0.6. What is cos (90 − x)°?",
      steps: [
        step(
          "How are x° and (90 − x)° related?",
          [
            "They are the two acute angles of a right triangle",
            "They are equal",
            "They add to 180°",
          ],
          0,
          "They add to 90°, like the two acute angles.",
        ),
        step(
          "The side opposite x° is adjacent to the other angle. Therefore, the cosine is",
          ["0.8", "0.6", "0.4"],
          1,
          "Same side, same hypotenuse, same ratio: 0.6.",
        ),
      ],
    },
  },
  {
    skillId: "math-circles",
    lab: "circle",
    spot: "The question contains x² and y² together, or an arc, a sector, or radians.",
    moves: [
      "Write the equation in the form (x − h)² + (y − k)² = r². Complete the square if necessary.",
      "An arc and a sector are fractions of the entire circle: angle ÷ 360.",
      "Degrees to radians: multiply by π/180.",
    ],
    trap: "Reading the radius as the number on the right. That number is r², so take its square root.",
    example: {
      prompt: "x² + y² − 8x = 9 is a circle. What is its radius?",
      steps: [
        step(
          "Which part requires completing the square?",
          ["y²", "x² − 8x"],
          1,
          "y² is already a perfect square.",
        ),
        step(
          "What do you add to both sides?",
          ["8", "16", "64"],
          1,
          "Half of −8 is −4, and (−4)² = 16.",
        ),
        step("(x − 4)² + y² = 25. The radius is", ["25", "5"], 1, "r² = 25, so r = 5."),
      ],
    },
  },
];
