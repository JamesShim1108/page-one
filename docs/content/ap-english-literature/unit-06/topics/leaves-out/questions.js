import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const n = stimulus(excerpts.gatsbyNick);
const c = stimulus(excerpts.gatsbyCareless);

export const bank = build("6.3", [
  question(
    "bias",
    4,
    "easy",
    "What does Nick say about himself in the opening of the novel?",
    [
      ["that he is quick to criticize other people", "He says the opposite."],
      ["that he is inclined to hold back his judgments", null],
      [
        "that he has never understood what his father meant",
        "He says that he understood it well.",
      ],
      [
        "that he does not listen to other people’s secrets",
        "He says that he has heard a great many.",
      ],
    ],
    "A",
    "“In consequence, I’m inclined to reserve all judgements.” He offers this as a reason to trust him.",
    "What habit did his father’s advice give him?",
    n,
  ),
  question(
    "bias",
    4,
    "easy",
    "What makes a narrator unreliable?",
    [
      [
        "The narrator is not the main character of the story.",
        "Many reliable narrators are not.",
      ],
      [
        "The narrator uses the word “I” to tell the story.",
        "This is only first-person narration.",
      ],
      [
        "The narrator tells the story a long time after the events happened.",
        "Distance alone does not make an account false.",
      ],
      ["The reader has some reason to doubt the narrator’s account.", null],
    ],
    "A",
    "The reason may be a lie, a bias, a limit on what the narrator knows, or a strong feeling about someone.",
    "When would you say, “Hold on, is that really how it was?”",
  ),
  question(
    "bias",
    4,
    "easy",
    "What does Nick say that Tom and Daisy did after they had “smashed up things and creatures”?",
    [
      ["They went back into their money.", null],
      ["They wrote letters to say that they were sorry.", "No apology is mentioned."],
      [
        "They asked Nick to help them clean up the mess.",
        "They “let other people” do this without asking.",
      ],
      ["They lost all of the money that they had.", "Their money is what protects them."],
    ],
    "B",
    "“They . . . retreated back into their money or their vast carelessness . . . and let other people clean up the mess they had made.”",
    "Where do they retreat to?",
    c,
  ),
  question(
    "clash",
    4,
    "medium",
    "Nick says that he reserves judgment. Then he says that the secrets of young men are “usually plagiaristic and marred by obvious suppressions.” What do we notice?",
    [
      [
        "that he has never in fact listened to the secrets of anyone he met in college",
        "He has heard many of them.",
      ],
      ["that he is quoting another writer and does not say so", "The words are his own."],
      [
        "that he has just passed a judgment while praising himself for not doing so",
        null,
      ],
      [
        "that he has forgotten what the word “judgement” means",
        "He uses the word carefully.",
      ],
    ],
    "A",
    "To call a secret “plagiaristic” is to call it a copy. It is a clever and rather unkind remark, and he does not seem to hear it.",
    "Is this the sentence of a man who holds back his opinions?",
    n,
  ),
  question(
    "clash",
    4,
    "medium",
    "“And, after boasting this way of my tolerance, I come to the admission that it has a limit.” How might this sentence affect our trust in Nick?",
    [
      [
        "It can only lower our trust, since he has admitted that he lied to us.",
        "He has not said that he lied.",
      ],
      [
        "It has no effect, since we have already decided to believe everything that he says.",
        "A careful reader decides as the story goes on.",
      ],
      [
        "It can only raise our trust, since a person who admits one thing must be telling the truth about everything.",
        "One honest remark does not prove the next.",
      ],
      [
        "It may raise our trust, since he sees through himself, and it warns us that he has strong feelings.",
        null,
      ],
    ],
    "A",
    "He catches himself “boasting.” This is attractive. It also tells us that judgment is coming.",
    "Can one sentence make you trust him and make you watch him?",
    n,
  ),
  question(
    "select",
    4,
    "medium",
    "“They were careless people, Tom and Daisy.” How does the arrangement of this sentence shape its tone?",
    [
      [
        "It puts their names first, so that we know at once whom he means.",
        "The names come second.",
      ],
      [
        "It gives the verdict first and the names afterward, like a judge reading out a sentence.",
        null,
      ],
      [
        "It makes the sentence long and hard to follow, as his feelings are.",
        "It is short and plain.",
      ],
      [
        "It turns the statement into a question, so that we have to decide for ourselves.",
        "It is not a question.",
      ],
    ],
    "A",
    "He could have written “Tom and Daisy were careless people.” By putting the names last, he lets the charge stand alone for a moment.",
    "Read it both ways. Which sounds more final?",
    c,
  ),
  question(
    "select",
    4,
    "medium",
    "Nick shakes hands with Tom because “I felt suddenly as though I were talking to a child.” What does the comparison show about Nick’s feelings?",
    [
      [
        "that he has come to like Tom and hopes that they will be friends",
        "He says that he “couldn’t forgive him or like him.”",
      ],
      [
        "that he thinks that Tom is too young to have married Daisy",
        "Tom’s age is not the point.",
      ],
      [
        "that he has given up on being angry, because he no longer expects anything from Tom",
        null,
      ],
      [
        "that he would like to protect Tom from the people in the city who might want to hurt him",
        "It is other people who need protection from Tom.",
      ],
    ],
    "A",
    "We do not argue with a child. The handshake looks like peace, and it is closer to contempt.",
    "What do you stop doing when you decide that someone is a child?",
    c,
  ),
  question(
    "select",
    4,
    "medium",
    "A narrator describes her brother’s wedding and mentions four times that nobody asked her to speak. What should a reader conclude?",
    [
      [
        "that being left out matters to her, and that it may color everything else that she says",
        null,
      ],
      [
        "that the brother has treated her badly for the whole of her life",
        "This goes much further than the evidence.",
      ],
      [
        "that the narrator has a very poor memory for things that she has said",
        "She repeats it because it matters to her.",
      ],
      [
        "that the wedding was a failure and that the guests were unhappy",
        "We know only what she tells us.",
      ],
    ],
    "D",
    "What a narrator repeats, and what she leaves out, tells us where she is standing.",
    "Why would someone mention a thing four times?",
  ),
  question(
    "clash",
    4,
    "hard",
    "Nick writes that he “wanted no more riotous excursions with privileged glimpses into the human heart.” He is about to give us a whole novel of them. What does this contradiction suggest?",
    [
      [
        "that the novel was written by someone other than Nick",
        "Nick is the one who says “I” from start to finish.",
      ],
      ["that he has been hurt by what he saw and still cannot leave it alone", null],
      [
        "that the reader should skip the chapters that are mostly about parties",
        "These are among the most important.",
      ],
      [
        "that he has not decided whether to tell us the story",
        "He has already begun it.",
      ],
    ],
    "A",
    "He says that he is finished with it, and then he goes back and lives through it again on paper. The telling is evidence of what he feels.",
    "Who writes a book about something that he wants no more of?",
    n,
  ),
  question(
    "select",
    7,
    "hard",
    "Which question would lead to the most interesting essay on Nick as a narrator?",
    [
      [
        "In which year and in which month does Nick begin to tell the story?",
        "This has a short answer.",
      ],
      [
        "Is Nick a first-person narrator or a third-person narrator?",
        "This has a one-word answer.",
      ],
      [
        "How many times does Nick use the word “I” in the first chapter?",
        "A number is not yet an idea.",
      ],
      [
        "Why does Nick, who condemns Tom and Daisy for walking away from the mess, spend his own time explaining it?",
        null,
      ],
    ],
    "B",
    "It sets the narrator beside the people he judges, and asks what his telling is for.",
    "Which question cannot be answered in one line?",
    c,
  ),
]);
