import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "How people form concepts, solve problems, and make decisions, and how heuristics and biases affect judgment.",
  minutes: 14,
  learningGoals: [
    "2.2.A Explain how psychological concepts and theories account for thinking, problem-solving, judgment, and decision-making.",
  ],
  bigIdea:
    "The mind saves effort with categories and shortcuts. They are fast and usually good enough, and they fail in predictable ways.",
  context:
    "Topic 2.1 showed that expectations shape what you perceive. The same thing happens when you reason.",
  sections: [
    section(
      "concepts-and-schemas",
      "Categories make thinking possible.",
      [
        "A concept is a mental category for things that go together, such as “bird.” A prototype is the best example of it. For many people a robin is close to the prototype, and a penguin is not, so it takes a little longer to agree that a penguin is a bird.",
        "A schema is a framework of knowledge. New experiences can be handled in two ways. In assimilation, you fit the new information into a schema that you already have. In accommodation, you change the schema or make a new one.",
        "A child who knows dogs sees a cow and says “dog.” That is assimilation. After being corrected, the child forms a new category for cows. That is accommodation.",
        [
          "Keep them apart",
          "Assimilation: the information is made to fit. Accommodation: the schema changes to make room.",
        ],
      ],
      "A prototype is the best example of a concept. Assimilate means fit in, and accommodate means change.",
    ),
    section(
      "solving-problems",
      "Two ways to look for a solution.",
      [
        "An algorithm tries every possible solution, step by step, and is sure to find the answer if there is one. Trying all 1,000 codes on a three-digit lock is an algorithm.",
        "A heuristic is a mental shortcut. It is faster, but it can be wrong. Trying the owner’s birthday first is a heuristic.",
        table(
          "Two heuristics that cause errors",
          ["Heuristic", "You judge by", "Typical error"],
          [
            [
              "Representativeness",
              "How well something matches your prototype or stereotype",
              "Assuming that a quiet person with glasses is a librarian, when far more people work in sales",
            ],
            [
              "Availability",
              "How easily an example comes to mind",
              "Thinking that plane crashes are common after seeing one on the news",
            ],
          ],
        ),
        "Past success can also get in the way. A mental set is the tendency to use an approach that worked before, even when a better one exists. Functional fixedness is seeing an object only in its usual role, such as not thinking of a coin as a screwdriver.",
      ],
      "Algorithms are slow and sure. Heuristics are fast and can mislead.",
    ),
    section(
      "influences-on-judgment",
      "Small things push decisions.",
      [
        "Priming happens when exposure to one thing affects how you respond to the next. After seeing the word “yellow,” people recognize “banana” faster.",
        "Framing is the way a choice is worded. People like ground beef better when it is labeled “75% lean” than when it is labeled “25% fat,” although the two are the same.",
        "The gambler’s fallacy is the belief that past chance events change the odds of the next one. After five heads, a fair coin still has a 1 in 2 chance of tails.",
        "The sunk-cost fallacy is continuing with something because of what you have already spent on it. Sitting through a bad movie because you paid for the ticket is an example. The money is gone either way.",
        sort(
          "Name the error",
          "Match each decision to the idea that explains it.",
          [
            "Availability heuristic",
            "Representativeness heuristic",
            "Gambler’s fallacy",
            "Sunk-cost fallacy",
            "Functional fixedness",
          ],
          [
            [
              "After watching a film about sharks, Lee refuses to swim in the ocean.",
              0,
              "A vivid example comes easily to mind, so the danger seems likely.",
            ],
            [
              "Ana assumes that the tallest person in the room plays basketball.",
              1,
              "She judges by how well he fits a stereotype.",
            ],
            [
              "A player bets on red because black has come up six times.",
              2,
              "The wheel has no memory, so the odds are the same.",
            ],
            [
              "A company keeps funding a failing project because it has already spent millions.",
              3,
              "Money that is gone should not decide what happens next.",
            ],
            [
              "Raj cannot find a hammer and never thinks of using a heavy wrench.",
              4,
              "He sees the wrench only in its usual role.",
            ],
          ],
        ),
      ],
      "Priming and framing push from outside. The two fallacies come from misreading the past.",
    ),
    section(
      "planning-and-creating",
      "Executive functions and creativity.",
      [
        "Executive functions are the mental processes that let you plan, organize, hold back an impulse, and work toward a goal. They depend heavily on the prefrontal cortex. You use them when you break a long project into steps and turn off your phone.",
        "Creativity is producing ideas that are new and useful. It draws on divergent thinking, which generates many possible answers, such as listing uses for a brick. Convergent thinking narrows the possibilities to one best answer, as on a multiple-choice test.",
        "Functional fixedness works against creativity, because it hides new uses for familiar things.",
      ],
      "Divergent thinking opens up possibilities, and convergent thinking closes in on one.",
    ),
  ],
  terms: {
    Concept: "A mental category for things that belong together.",
    Prototype: "The best or most typical example of a concept.",
    Assimilation: "Fitting new information into an existing schema.",
    Accommodation: "Changing a schema, or making a new one, to include new information.",
    Algorithm: "A step-by-step method that is sure to find a solution.",
    "Representativeness heuristic":
      "Judging by how well something matches a prototype or stereotype.",
    "Availability heuristic":
      "Judging how likely something is by how easily examples come to mind.",
    "Mental set": "The tendency to use a strategy that worked before.",
    Priming: "The effect of one stimulus on the response to a later one.",
    Framing: "How the wording of a choice affects the decision.",
    "Gambler’s fallacy":
      "Believing that past chance events change the odds of the next one.",
    "Sunk-cost fallacy": "Continuing because of what has already been spent.",
    "Executive functions":
      "Mental processes for planning, organizing, and controlling behavior.",
    "Divergent thinking": "Generating many possible ideas or answers.",
    "Functional fixedness": "Seeing an object only in its usual use.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Availability or representativeness?",
      body: "Ask what the person is relying on. If it is a memory that comes easily, the answer is availability. If it is a match with a stereotype or typical case, the answer is representativeness.",
      transferQuestion:
        "After a classmate wins a raffle, Noor buys ten tickets because winning seems likely. Which heuristic is at work?",
      feedback:
        "Availability. A recent, vivid example makes winning seem more likely than it is.",
    },
  ],
  sourceIds: ["fiveable-unit-2", "albert-unit-2"],
});
