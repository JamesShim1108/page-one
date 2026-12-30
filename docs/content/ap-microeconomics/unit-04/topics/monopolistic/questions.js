import { bank as build, question, stimulus, firm } from "../../../kit.js";

const long = stimulus(
  firm(
    "A firm in monopolistic competition",
    "Demand touches ATC at one point, above quantity Q₁, to the left of the lowest point of ATC. MR crosses MC at Q₁.",
    { demand: "tangent", names: { quantity: "Q₁", price: "P₁" } },
  ),
);

export const bank = build("4.4", [
  question(
    "long",
    1,
    "easy",
    "What is the long-run economic profit of a typical firm in monopolistic competition?",
    [
      [
        "Positive, because its product is different",
        "Others can enter with products of their own.",
      ],
      ["Zero, because firms can enter and leave freely", null],
      ["As large as that of a monopoly", "A monopoly is protected by barriers."],
      ["Negative, because it has excess capacity", "Firms with losses would leave."],
    ],
    "D",
    "Entry removes profits, and exit removes losses.",
    "What does profit attract when entry is easy?",
  ),
  question(
    "short",
    1,
    "easy",
    "Which is an example of nonprice competition?",
    [
      ["A café cuts the price of a latte by 50 cents.", "This is a change in price."],
      [
        "A café offers two muffins for the price of one.",
        "This is a price cut in another form.",
      ],
      [
        "A café raises its prices after its rent increases.",
        "This concerns price and cost.",
      ],
      ["A café adds live music on Fridays.", null],
    ],
    "A",
    "It tries to attract customers without changing the price.",
    "Which one leaves the prices alone?",
  ),
  question(
    "long",
    4,
    "medium",
    "Which feature of the graph shows that this firm is in long-run equilibrium?",
    [
      ["Demand only touches ATC at Q₁.", null],
      ["MC crosses ATC at its lowest point.", "This is true on every correct graph."],
      ["Demand slopes down.", "This is true at any time."],
      ["MR is below demand.", "This is true in the short run as well."],
    ],
    "D",
    "Price equals ATC, so economic profit is zero, and no one wants to enter or leave.",
    "What is the distance between P₁ and ATC?",
    long,
  ),
  question(
    "waste",
    3,
    "medium",
    "What does the firm’s excess capacity mean here?",
    [
      ["It makes more than it can sell.", "It sells Q₁ at P₁."],
      [
        "It could make more only by building a new plant.",
        "It could make more with the plant that it has.",
      ],
      ["It makes less than the quantity with the lowest ATC.", null],
      [
        "It earns less than a normal profit.",
        "Its economic profit is zero, which is a normal profit.",
      ],
    ],
    "D",
    "Q₁ is to the left of the lowest point of ATC.",
    "Compare Q₁ with the bottom of the bowl.",
    long,
  ),
  question(
    "long",
    3,
    "medium",
    "Nail salons in a city are making economic losses. What happens to a salon that stays?",
    [
      [
        "Its demand shifts left as other salons close.",
        "Their customers need to go somewhere.",
      ],
      [
        "Its ATC shifts up as other salons close.",
        "Its own costs do not depend on that.",
      ],
      [
        "Nothing changes until the city’s population grows.",
        "Exit changes the number of customers for each salon.",
      ],
      ["Its demand shifts right as other salons close.", null],
    ],
    "B",
    "With fewer rivals, each remaining salon has more customers, until the losses are gone.",
    "Where do the customers of a closed salon go?",
  ),
  question(
    "waste",
    2,
    "medium",
    "How does long-run monopolistic competition differ from long-run perfect competition?",
    [
      ["Its economic profit is higher.", "It is zero in both."],
      ["Its price is above marginal cost.", null],
      ["Its firms choose output where MR equals MC.", "Firms do this in both."],
      [
        "Its firms cannot leave the market.",
        "They can, and this is why there are no lasting losses.",
      ],
    ],
    "A",
    "Its demand curve slopes down, so MR, and with it MC, lies below the price.",
    "Compare P with MC in both.",
  ),
  question(
    "short",
    3,
    "medium",
    "A bakery’s advertising is successful, and consumers now believe that no other bread is comparable. What happens to its demand curve?",
    [
      [
        "It becomes flat, because all buyers now agree.",
        "A flat curve means perfect substitutes.",
      ],
      [
        "It shifts left and becomes more elastic.",
        "More people want its bread, not fewer.",
      ],
      ["It shifts right and becomes less elastic.", null],
      [
        "It does not change, but its MC curve shifts down.",
        "Advertising does not make bread cheaper to bake.",
      ],
    ],
    "B",
    "More people want the bread, and fewer see a substitute for it.",
    "What happens if buyers see no good substitute?",
  ),
  question(
    "waste",
    3,
    "hard",
    "The government orders the firm to produce the quantity with the lowest ATC and to sell all of it. What happens to its economic profit?",
    [
      ["It becomes negative, because demand lies below ATC there.", null],
      [
        "It remains at zero, because it is in long-run equilibrium.",
        "It leaves this equilibrium when its output changes.",
      ],
      ["It rises, because it sells more.", "Consider demand and ATC to the right of Q₁."],
      ["It rises, because the average cost is lower.", "The price must fall as well."],
    ],
    "C",
    "Demand touches ATC only at Q₁. At every other quantity, the price is below the average cost.",
    "How high is demand at the bottom of the bowl?",
    long,
  ),
]);
