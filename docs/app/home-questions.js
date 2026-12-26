// Questions on the home page, one for each part of the site. Trying one is the quickest
// way to see how practice works here. Every choice has its own reply.
export const HOME_QUESTIONS = [
  {
    from: "SAT Reading and Writing",
    path: "/test-prep/sat",
    more: "More SAT practice",
    text: "Halley’s Comet last passed Earth in ______ will return in 2061.",
    options: ["1986, it", "1986; it", "1986 it"],
    correct: 1,
    notes: [
      "A comma alone cannot join two complete sentences.",
      "Right. Each side can stand alone, so a semicolon can join them.",
      "With no mark between them, two complete sentences run together.",
    ],
  },
  {
    from: "AP Macroeconomics",
    path: "/course/macro",
    more: "Open AP Macroeconomics",
    text: "Many unemployed people give up and stop looking for work. What happens to the unemployment rate?",
    options: ["It rises", "It falls", "It stays the same"],
    correct: 1,
    notes: [
      "They are no longer counted as unemployed, because they are not looking.",
      "Right. The rate counts only people who are looking for a job, so it can fall with no one hired.",
      "The count of unemployed people has gone down, so the rate changes.",
    ],
  },
  {
    from: "AP Physics 1",
    path: "/course/phys1",
    more: "Open AP Physics 1",
    text: "One ball is dropped, and another is thrown sideways from the same height at the same moment. Which one lands first?",
    options: ["The dropped ball", "The thrown ball", "They land together"],
    correct: 2,
    notes: [
      "Its path is shorter, but the thrown ball moves faster along its own path.",
      "Its extra speed is sideways, and that does not change how it falls.",
      "Right. Gravity changes only the vertical motion, and that part is the same for both.",
    ],
  },
  {
    from: "AP Statistics",
    path: "/course/stats",
    more: "Open AP Statistics",
    text: "Ten people earn $50,000 each. An eleventh person, who earns $5 million, joins them. Which changes more?",
    options: ["The mean", "The median", "They change by the same amount"],
    correct: 0,
    notes: [
      "Right. The mean jumps to $500,000. The middle person still earns $50,000.",
      "The sixth person in line still earns $50,000, so the median stays put.",
      "The mean uses every salary. The median uses only the middle one.",
    ],
  },
  {
    from: "AP U.S. Government",
    path: "/course/gov",
    more: "Open AP U.S. Government",
    text: "The president vetoes a bill. How can it still become law?",
    options: [
      "The Supreme Court approves it",
      "A simple majority of each house passes it again",
      "Two-thirds of each house votes for it",
    ],
    correct: 2,
    notes: [
      "The Court reviews laws. It has no part in passing them.",
      "Close. Congress can override a veto, but a simple majority is not enough.",
      "Right. Article I sets two-thirds of each house as the price of an override.",
    ],
  },
  {
    from: "AP Biology",
    path: "/course/bio",
    more: "Open AP Biology",
    text: "A red blood cell is dropped into pure water. What happens?",
    options: ["It swells and may burst", "It shrivels", "Nothing changes"],
    correct: 0,
    notes: [
      "Right. Water moves toward the side with more dissolved particles, which is inside the cell.",
      "This happens in very salty water, where water leaves the cell.",
      "The two sides are not equal: the cell holds salts and proteins, and pure water holds none.",
    ],
  },
  {
    from: "SAT Math",
    path: "/test-prep/sat",
    more: "More SAT practice",
    text: "A jacket is marked up 20% and then marked down 20%. How does its price compare with the original price?",
    options: ["It is the same", "It is 4% lower", "It is 4% higher"],
    correct: 1,
    notes: [
      "The 20% off is taken from the higher price, so it takes away more than was added.",
      "Right. 1.2 × 0.8 = 0.96.",
      "Multiply: 1.2 × 0.8 = 0.96, which is less than 1.",
    ],
  },
];
