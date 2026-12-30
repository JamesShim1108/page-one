import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const w = stimulus(excerpts.macbethAside);
const s = stimulus(excerpts.macbethIf);

export const bank = build("6.1", [
  question(
    "foil",
    1,
    "easy",
    "What is a foil?",
    [
      [
        "a character who tries to defeat the hero at every turn",
        "This is an antagonist, who may or may not be a foil.",
      ],
      ["a character whose differences help us to see another character", null],
      [
        "a character who tells the audience what is going to happen next in the play",
        "This is closer to a narrator or a chorus.",
      ],
      [
        "a character who appears in only one scene of a play",
        "The length of a part does not make a foil.",
      ],
    ],
    "A",
    "Jewelers once put a sheet of metal foil behind a gem to make it shine. A foil in a story does the same.",
    "Consider a white cup on a black table.",
  ),
  question(
    "foil",
    1,
    "easy",
    "Banquo and Macbeth have both just heard the witches. What does Banquo warn about?",
    [
      ["that the witches will come back that night with an army", "He mentions no army."],
      [
        "that Macbeth has forgotten the battle that the two of them have just fought",
        "He does not speak of the battle here.",
      ],
      [
        "that the king does not trust either of the two men",
        "The king has just honored Macbeth.",
      ],
      ["that evil may use small truths to lead people into harm", null],
    ],
    "A",
    "“The instruments of darkness tell us truths; / Win us with honest trifles, to betray’s / In deepest consequence.”",
    "What do “honest trifles” do to us, according to Banquo?",
    w,
  ),
  question(
    "private",
    1,
    "easy",
    "How does the audience find out what Macbeth is thinking in this scene?",
    [
      ["He speaks it in an aside that the others do not hear.", null],
      ["He tells Banquo everything that is on his mind.", "He hides it from Banquo."],
      [
        "Banquo guesses it and says it aloud to the other lords.",
        "Banquo sees only that he is “rapt.”",
      ],
      ["He writes it in a letter to his wife.", "The letter comes later in the play."],
    ],
    "D",
    "An aside puts us inside a character’s head while the other people on the stage remain outside.",
    "What does “[Aside.]” tell the actor to do?",
    w,
  ),
  question(
    "foil",
    1,
    "medium",
    "How do the different responses of the two men make Banquo a foil for Macbeth?",
    [
      [
        "Banquo is a better soldier, and so Macbeth seems weak beside him.",
        "The scene does not compare their skill.",
      ],
      [
        "Banquo is afraid of the witches, and so Macbeth seems brave beside him.",
        "It is Macbeth whose heart knocks at his ribs.",
      ],
      [
        "Banquo is wary of the promise, and so we notice how quickly Macbeth is taken by it.",
        null,
      ],
      [
        "Banquo believes nothing that they say, and so Macbeth seems foolish.",
        "Banquo grants that they may tell “truths.”",
      ],
    ],
    "A",
    "They have heard the same words. One man asks what the words are for. The other is already picturing something that makes his hair stand up.",
    "Hold the prophecy still. Which man moves?",
    w,
  ),
  question(
    "private",
    1,
    "medium",
    "“Kind gentlemen, your pains / Are register’d where every day I turn / The leaf to read them.” What is the effect of this speech, coming just after the asides?",
    [
      [
        "It shows that Macbeth keeps a written list of his friends and enemies and reads it every day.",
        "“The leaf” is a figure of speech.",
      ],
      [
        "It shows that he has already forgotten what the witches said to him.",
        "He has been thinking of nothing else.",
      ],
      [
        "It shows that he is too tired to speak politely to the men.",
        "He is extremely polite.",
      ],
      [
        "It shows how smoothly he can speak in public while his mind is somewhere terrible.",
        null,
      ],
    ],
    "A",
    "The private words shake. The public words are perfect. The distance between them is where the tragedy begins.",
    "Compare the sound of the two speeches.",
    w,
  ),
  question(
    "clash",
    1,
    "medium",
    "Which of the following does Macbeth give as a reason not to kill Duncan?",
    [
      [
        "He is sure that his plan will fail and that he will be caught before he can escape.",
        "He worries about consequences, but he does not say this.",
      ],
      ["Duncan is his kinsman, his king, and his guest.", null],
      [
        "He believes that the witches were lying to him.",
        "He does not mention them here.",
      ],
      [
        "He thinks that his wife would never forgive him for it.",
        "She is in favor of the plan.",
      ],
    ],
    "C",
    "“He’s here in double trust”: as a relative and subject, and as a guest whose host “should against his murderer shut the door.”",
    "Consider the lines that begin “First, as I am.”",
    s,
  ),
  question(
    "clash",
    1,
    "medium",
    "Macbeth says that he has “no spur / To prick the sides of my intent, but only / Vaulting ambition.” What does he admit?",
    [
      [
        "that he has fallen from his horse on the way to the castle",
        "The horse is a metaphor.",
      ],
      [
        "that Duncan has done him a wrong that he cannot forgive",
        "He praises Duncan’s virtues.",
      ],
      ["that nothing but his own ambition is pushing him", null],
      [
        "that he would like to be a better rider than he is",
        "This takes the image literally.",
      ],
    ],
    "A",
    "He has listed every reason against the murder. When he looks for one in favor, he finds only this, and he sees that it “o’erleaps itself.”",
    "How many reasons in favor does he find?",
    s,
  ),
  question(
    "clash",
    1,
    "medium",
    "A man gives the best possible reasons not to do something, and then he does it. What does this inconsistency add to the play?",
    [
      [
        "It makes him harder to dismiss than a man who did not know that it was wrong.",
        null,
      ],
      [
        "It shows that Macbeth did not understand his own words.",
        "He understands them perfectly.",
      ],
      [
        "It makes the audience stop caring about what happens to him.",
        "It usually has the opposite effect.",
      ],
      [
        "It shows that Shakespeare forgot what Macbeth had said.",
        "The contradiction is the heart of the character.",
      ],
    ],
    "D",
    "A villain who sees nothing can be hated easily. Macbeth sees everything, and he goes on. That is much more frightening.",
    "Is he worse, or more human, because he knew?",
    s,
  ),
  question(
    "private",
    1,
    "hard",
    "“Present fears / Are less than horrible imaginings.” How does this line complicate the idea that Macbeth is simply an evil man?",
    [
      [
        "It proves that he is a coward who would run away from a battle.",
        "He is famous for his courage in battle.",
      ],
      ["It shows that his own thought horrifies him, although the thought is his.", null],
      [
        "It proves that he had planned the murder long before he met the witches.",
        "The line does not show this.",
      ],
      [
        "It shows that he is enjoying the picture that he has in his mind and wants it to go on.",
        "His hair stands up and his heart pounds.",
      ],
    ],
    "A",
    "The witches never mentioned murder. The “horrid image” came from him, and it frightens him. He is the one who thinks it and also the one who shudders.",
    "Who put the picture of the murder into his mind?",
    w,
  ),
  question(
    "clash",
    7,
    "hard",
    "Which of the following claims makes the best use of Macbeth’s contradictions?",
    [
      [
        "Macbeth is a complex character because he has both good traits and bad traits.",
        "This could be said of anyone.",
      ],
      [
        "Macbeth does not want to kill Duncan at first, but later he changes his mind and does it.",
        "This tells the plot of two scenes.",
      ],
      [
        "Macbeth’s soliloquy is important because it lets the audience know what he thinks.",
        "This is true of every soliloquy.",
      ],
      [
        "Macbeth is ruined not by ignorance but by knowledge: he can describe the crime perfectly, and describing it does not stop him.",
        null,
      ],
    ],
    "C",
    "It explains what the contradiction means. It would also lead somewhere: to the dagger, the blood, and the sleeplessness that follow.",
    "Which claim would help you to understand the rest of the play?",
    s,
  ),
]);
