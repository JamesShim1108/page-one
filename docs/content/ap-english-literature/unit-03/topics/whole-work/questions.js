import { bank as build, question } from "../../../kit.js";

export const bank = build("3.5", [
  question(
    "prompt",
    7,
    "easy",
    "What does the phrase “the work as a whole” require in the literary argument essay?",
    [
      [
        "Summarize the plot in order from the beginning to the end",
        "The reader already knows the plot.",
      ],
      ["Say what the detail you chose means for the entire work", null],
      ["Mention every important character at least once", "Two or three are enough."],
      [
        "Compare the work with other novels or plays by the same author",
        "The essay is about one work.",
      ],
    ],
    "A",
    "It asks you to connect one part, such as a secret or a journey, to an interpretation of the complete novel or play.",
    "“Whole” is about meaning. It is not about covering everything.",
  ),
  question(
    "evidence",
    7,
    "easy",
    "Which is the most specific piece of evidence?",
    [
      [
        "The main character suffers a great deal and is often misunderstood.",
        "This is true of hundreds of works.",
      ],
      ["The setting is dark and sad.", "Say which place, and what makes it so."],
      ["The ending surprises the reader.", "Say what happens."],
      ["Nora hides a bag of macaroons before she calls her husband.", null],
    ],
    "C",
    "It names a person, an object, and an action, and it could come only from A Doll’s House.",
    "Determine whether someone who had not read the work could have written the sentence.",
  ),
  question(
    "reasoning",
    7,
    "easy",
    "What indicates that an essay has a line of reasoning?",
    [
      ["Its paragraphs could not trade places without a loss.", null],
      ["Each of its paragraphs has the same length.", "Length is unrelated to it."],
      [
        "It names at least one literary device in every paragraph.",
        "Naming devices is not reasoning.",
      ],
      [
        "Its first sentence repeats the words of the prompt.",
        "That shows only that you read it.",
      ],
    ],
    "C",
    "In an argument, each claim depends on the one before it, so the order matters.",
    "A list can be shuffled. An argument cannot.",
  ),
  question(
    "prompt",
    7,
    "medium",
    "A prompt asks about a character who returns to a place from the past. Which thesis best answers both halves?",
    [
      [
        "In many novels, characters return to places from their past, and they learn something new about themselves.",
        "It does not name a work.",
      ],
      [
        "Pip returns several times to the forge where he grew up and to Miss Havisham’s house.",
        "This answers the first half and has nothing about meaning.",
      ],
      [
        "Each time Pip goes home and avoids the forge, Dickens measures how much his fine new life has cost him.",
        null,
      ],
      [
        "Dickens uses imagery, symbolism, and setting to describe the places to which Pip returns.",
        "This is a list of devices.",
      ],
    ],
    "B",
    "It names the return and says what the returns do for the meaning of the novel.",
    "Check for two parts: the thing, and what it shows.",
  ),
  question(
    "evidence",
    7,
    "medium",
    "Which sentence is commentary?",
    [
      ["Miss Havisham still wears her wedding dress.", "This is a fact from the novel."],
      ["The dress she never takes off has become a kind of prison.", null],
      [
        "Miss Havisham has stopped all of the clocks in the house at one time.",
        "This is evidence that needs an explanation.",
      ],
      ["Pip first meets her when he is a boy.", "This is a detail of the plot."],
    ],
    "A",
    "It says what the dress means. The other sentences give facts from the plot.",
    "Commentary is the part that cannot be found in the book itself.",
  ),
  question(
    "reasoning",
    7,
    "medium",
    "Which sentence would best begin the third paragraph of an essay on Trifles, after a paragraph about the men’s jokes?",
    [
      ["Another example of a trifle is the birdcage.", "“Another example” makes a list."],
      ["The birdcage is found in a cupboard by the two women.", "This is plot."],
      [
        "Susan Glaspell was born in Iowa in 1876 and worked for a newspaper.",
        "This leaves the argument behind.",
      ],
      [
        "Because the men laugh at the kitchen, they leave the birdcage to the women.",
        null,
      ],
    ],
    "A",
    "“Because” ties the new point to the last one, so the argument moves forward.",
    "Identify the sentence that needs the paragraph before it.",
  ),
  question(
    "evidence",
    7,
    "medium",
    "A student writes, “Then Helmer reads the letter. Then he gets angry. Then the second letter comes.” What is the best advice?",
    [
      ["Stop after one event and say what it shows.", null],
      ["Add more events, so that the reader can follow.", "The reader knows them."],
      [
        "Copy a longer quotation from the scene.",
        "Length does not turn plot into argument.",
      ],
      [
        "Put the events in the past tense.",
        "Essays about literature usually use the present tense, and the tense is not the problem.",
      ],
    ],
    "B",
    "Three events in a row with no comment are a summary. One event with an explanation is evidence.",
    "Repeated “then” is a sign that the plot is leading the essay.",
  ),
  question(
    "prompt",
    7,
    "hard",
    "Which thesis about Frankenstein is the most defensible and the most interesting?",
    [
      [
        "Victor Frankenstein is a scientist who makes a creature, and he regrets it for the rest of his life.",
        "Nobody could disagree with this, so there is nothing to prove.",
      ],
      [
        "Frankenstein proves that science always leads to disaster and that people should not study it.",
        "One novel cannot prove “always,” and the claim goes beyond the text.",
      ],
      [
        "Victor’s crime is less that he makes a life than that he looks at it once and runs away.",
        null,
      ],
      [
        "Mary Shelley wrote Frankenstein when she was very young, and this explains the strong feelings in it.",
        "This concerns the author rather than the meaning of the novel.",
      ],
    ],
    "B",
    "It takes a position that some readers would dispute, and many scenes could support it.",
    "A good claim is one that a careful reader could argue with and that you could defend.",
  ),
  question(
    "reasoning",
    7,
    "hard",
    "An essay claims that Nora leaves because she has stopped believing in Helmer. Which evidence supports this claim best?",
    [
      [
        "She sends the children away from her in the second act.",
        "She does this because she fears that she will harm them.",
      ],
      [
        "She expected him to take the blame on himself, and he thought only of his name.",
        null,
      ],
      [
        "She has known Mrs. Linde since the two of them were at school together.",
        "This has no bearing on what she thinks of Helmer.",
      ],
      [
        "She likes pretty clothes and spends a good deal of money at Christmas.",
        "This is true at the beginning, and it does not explain the end.",
      ],
    ],
    "A",
    "The claim is about belief. This evidence shows exactly what she believed and the moment when it failed.",
    "Match the evidence to the key word in the claim, which is “believing.”",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "prepare",
    7,
    "easy",
    "Why should a student prepare three or four long works for the literary argument essay instead of forty?",
    [
      [
        "Essays on other works lose points.",
        "The score depends on the argument and the evidence, not on the title.",
      ],
      ["A few works that the student knows well will fit almost any prompt.", null],
      [
        "Notes on four works may be taken into the exam.",
        "No notes are allowed in the exam.",
      ],
      [
        "The prompt names the four works that students must use.",
        "The prompt may suggest titles, but students may choose another work of literary merit.",
      ],
    ],
    "D",
    "The essay needs specific evidence from memory, and that comes from knowing a work well.",
    "Ask what the essay needs: many titles or close knowledge of one.",
    { bookOnly: true },
  ),
  question(
    "prepare",
    7,
    "medium",
    "A student keeps one page of notes for each long work. Which note will help most in the literary argument essay?",
    [
      ["A scene that you can describe closely, and the conflict that it shows", null],
      [
        "A critic’s opinion, copied word for word",
        "The essay asks for your own interpretation, supported by the text.",
      ],
      [
        "The year of publication and the number of chapters",
        "These facts do not support an argument about meaning.",
      ],
      [
        "The name of every character, in order of appearance",
        "A list of names gives no evidence about what characters want or do.",
      ],
    ],
    "C",
    "The essay needs specific evidence that is tied to an idea. A scene with its conflict gives both.",
    "Choose the note that could become a body paragraph.",
    { bookOnly: true },
  ),
]);
