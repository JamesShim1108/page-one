import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const h = stimulus(excerpts.lincolnHooker);

export const bank = build("6.3", [
  question(
    "name",
    7,
    "easy",
    "What is a writer’s tone?",
    [
      ["The subject that the writer has chosen to discuss", "That is the topic."],
      ["The writer’s attitude toward the subject, shown in the choice of words", null],
      ["The feeling that a reader has at the end", "That is closer to mood."],
      ["The speed at which the writer’s sentences should be read aloud", "That is pace."],
    ],
    "A",
    "Tone is an attitude, and readers find it mainly in the connotations of words.",
    "Finish this sentence: “The writer feels ____ about it.”",
  ),
  question(
    "name",
    7,
    "easy",
    "Which word best describes the tone of the sentence that begins “I believe you to be a brave and skillful soldier”?",
    [
      [
        "mocking, since he does not mean what he says",
        "Nothing in the sentence suggests that he is joking.",
      ],
      [
        "fearful, since the war was going badly",
        "He expresses fear later, and about something else.",
      ],
      [
        "indifferent, since he has many generals to choose from",
        "He says that he likes these qualities.",
      ],
      ["approving, since he names two good qualities and says that he likes them", null],
    ],
    "A",
    "“Brave” and “skillful” are words of praise, and he adds that he likes these things.",
    "Are “brave” and “skillful” compliments?",
    h,
  ),
  question(
    "shift",
    7,
    "easy",
    "Which word marks the point in the letter where praise first begins to turn into criticism?",
    [
      ["“yet”", null],
      ["“valuable”", "This is still part of the praise."],
      ["“victories”", "This comes at the very end."],
      ["“profession”", "This is still part of the praise."],
    ],
    "D",
    "“And yet I think it best for you to know.” One small word tells Hooker that the good news has a second half.",
    "Look early in the letter for a word that means “but.”",
    h,
  ),
  question(
    "shift",
    7,
    "medium",
    "How does the tone change in the sentence that begins “You are ambitious”?",
    [
      [
        "It moves from anger to a joke, since Lincoln wants to calm the general.",
        "There was no anger before it.",
      ],
      [
        "It moves from doubt to complete confidence in all that Hooker has done.",
        "The confidence is shaken here.",
      ],
      [
        "It moves from praise with a limit to open blame for what Hooker did to Burnside.",
        null,
      ],
      [
        "It stays exactly the same, because the whole sentence is about ambition.",
        "The subject stays, and the attitude changes.",
      ],
    ],
    "A",
    "Ambition does good “within reasonable bounds.” After “but,” Lincoln says that Hooker did “a great wrong” to his country.",
    "Compare the words before “but” with the words after it.",
    h,
  ),
  question(
    "name",
    7,
    "medium",
    "“Only those generals who gain successes can set up dictators. What I now ask of you is military success, and I will risk the dictatorship.” Which description of the tone is most accurate?",
    [
      [
        "frightened, because Lincoln thinks that Hooker is about to seize power",
        "He says calmly that he will take the risk.",
      ],
      [
        "formal and empty, because he does not wish to say what he really thinks",
        "He says it very plainly.",
      ],
      [
        "grateful, because Lincoln is glad to have found a general with strong opinions",
        "He does not thank Hooker for this opinion.",
      ],
      ["dry and confident, because he answers a threat with a small joke", null],
    ],
    "A",
    "He has heard that Hooker wanted a dictator. He does not shout. He says, in effect, “Win first.”",
    "Would a frightened person say “I will risk” it so lightly?",
    h,
  ),
  question(
    "name",
    8,
    "medium",
    "A student wants a letter to a principal to sound respectful but firm. Which sentence does this best?",
    [
      [
        "“You have obviously never eaten in the cafeteria, or you would have fixed it by now.”",
        "This is an insult.",
      ],
      [
        "“We know that the budget is tight, and we still need an answer by Friday.”",
        null,
      ],
      [
        "“The cafeteria is a disaster, and heads should roll before the end of the week.”",
        "This is firm and has no respect.",
      ],
      [
        "“We are so sorry to bother you, and please ignore this if you are busy, as you must be.”",
        "This is polite and has no firmness.",
      ],
    ],
    "C",
    "The first half shows understanding, and the second half does not move.",
    "Identify one half that bends and one half that does not.",
  ),
  question(
    "shift",
    7,
    "medium",
    "Read the last two sentences of the body: “And now beware of rashness. Beware of rashness, but with energy and sleepless vigilance go forward and give us victories.” What is the effect of the ending?",
    [
      [
        "It leaves Hooker with a threat, so that he will be too afraid to do anything.",
        "It tells him to go forward.",
      ],
      [
        "It takes back everything that was said before, as if Lincoln were sorry to have written it.",
        "The earlier criticism stands.",
      ],
      ["It turns from the faults of the past to a hope that the two men share.", null],
      [
        "It shows that Lincoln cared more about caution than about winning the war.",
        "“Go forward” is his last command.",
      ],
    ],
    "A",
    "The word “us” matters. After a hard letter, Lincoln puts himself and Hooker on the same side again.",
    "Who is “us”?",
    h,
  ),
  question(
    "name",
    7,
    "medium",
    "Which comment on tone is the most useful in an essay?",
    [
      [
        "“By calling the plan 'tidy,' the author hints that it is too neat to be true.”",
        null,
      ],
      [
        "“The tone of the passage is good, and it helps the author to get the message across.”",
        "“Good” does not name an attitude.",
      ],
      [
        "“The author uses tone to make the passage more interesting and to keep readers engaged.”",
        "Every text has a tone.",
      ],
      [
        "“The tone is happy, sad, angry, and hopeful, and this shows a wide range of emotions.”",
        "A list of feelings with no evidence shows nothing.",
      ],
    ],
    "D",
    "It names a word, says what the word carries, and explains the attitude behind it.",
    "Which one could only be about one passage?",
  ),
  question(
    "shift",
    7,
    "hard",
    "What do the changes in tone suggest about how Lincoln sees Hooker?",
    [
      [
        "That he has not yet decided whether to give Hooker the command",
        "He has already given it.",
      ],
      ["That he can see a man’s faults clearly and still choose to rely on him", null],
      [
        "That he dislikes the man and is looking for a polite way to dismiss him",
        "He promises to help him.",
      ],
      [
        "That he wrote the letter quickly and did not notice that it contradicts itself",
        "The praise and the blame fit together.",
      ],
    ],
    "A",
    "Praise, blame, trust, and warning all point to one mixed judgment. A change in tone often shows a writer refining a view.",
    "Can all of the tones be true of one opinion?",
    h,
  ),
  question(
    "use",
    8,
    "hard",
    "A writer argues for a new park. The draft is cheerful until the last paragraph, which suddenly claims that the council is “a nest of liars.” What is the best advice?",
    [
      [
        "Keep it, because a shift in tone always makes an argument seem more complex.",
        "A shift needs a reason.",
      ],
      [
        "Make the whole essay as angry as its ending, so that the tone does not change.",
        "The rest gives no grounds for anger.",
      ],
      [
        "Take out every word that shows feeling, since a serious essay has no tone.",
        "Every text has a tone.",
      ],
      [
        "Either show earlier in the essay what the council has done, or choose words that the evidence can carry.",
        null,
      ],
    ],
    "C",
    "A shift works when the reader has been led to it. This one comes from nowhere, and it costs the writer trust.",
    "What would a reader need to know before this sentence seemed fair?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "use",
    4,
    "medium",
    "A student writes an essay against a curfew for teenagers. Which sentence has the tone of a fair person who has thought about the issue?",
    [
      [
        "Parents have good reason to worry, but a curfew punishes teenagers who work late.",
        null,
      ],
      [
        "Only a fool would support a curfew for teenagers.",
        "This insults the readers whom the essay has to persuade.",
      ],
      [
        "A curfew would be the worst injustice in the history of our town, and everyone knows it.",
        "This claims more than any evidence could support.",
      ],
      [
        "The curfew is kind of a bad idea, if you think about it.",
        "This sounds uncertain and careless, so it does not help the argument.",
      ],
    ],
    "B",
    "The sentence is just to the other side and still makes a clear claim.",
    "Look for respect for the other side and a claim that evidence can support.",
    { bookOnly: true },
  ),
]);
