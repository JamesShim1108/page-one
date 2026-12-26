import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const k = stimulus(excerpts.gatsbyKiss);

export const bank = build("6.2", [
  question(
    "name",
    3,
    "easy",
    "What is a flashback?",
    [
      [
        "a hint, given early on, about something that will happen later",
        "This is foreshadowing.",
      ],
      ["a scene that interrupts the story to show an earlier time", null],
      [
        "a bright light that makes a character afraid",
        "The word has nothing to do with light here.",
      ],
      [
        "the last scene of a novel, in which all is explained",
        "A flashback may come anywhere.",
      ],
    ],
    "A",
    "The story stops, goes back, and then goes on. The question is always why it goes back now.",
    "Which direction does “back” point in?",
  ),
  question(
    "name",
    3,
    "easy",
    "A novel begins in the middle of a sword fight and explains only later who is fighting. What is this way of beginning called?",
    [
      ["resolution", "This is the end of a conflict."],
      ["foreshadowing", "This is a hint about the future."],
      ["a flashback", "The flashback would come later, when the fight is explained."],
      ["in medias res", null],
    ],
    "A",
    "The Latin words mean “into the middle of things.” The reader is curious before knowing enough to be.",
    "Which phrase has the word “middle” in it?",
  ),
  question(
    "now",
    3,
    "easy",
    "In what order does the passage move?",
    [
      ["from the present, back to five years ago, and then to the present again", null],
      [
        "from one present scene to another, with no change of time",
        "There is a clear jump.",
      ],
      ["from the autumn of five years ago to the present", "It begins in the present."],
      [
        "from the present to a time that is five years in the future, and then to the present again",
        "Gatsby talks of the future, but no scene is set there.",
      ],
    ],
    "C",
    "“One autumn night, five years before,” opens the older scene. It closes with the kiss, and then we are with Nick, who is listening.",
    "Find the words that tell you when the walk took place.",
    k,
  ),
  question(
    "now",
    3,
    "medium",
    "Gatsby has just cried, “Can’t repeat the past? Why of course you can!” Why is this a good moment for a flashback?",
    [
      [
        "Because the reader has begun to forget who Daisy is",
        "Daisy has been in many scenes.",
      ],
      [
        "Because it gives Gatsby some time to rest his voice before he speaks again",
        "This is not a reason for a reader.",
      ],
      ["Because we need to see the past that he wants so badly to have back", null],
      [
        "Because the author has not described the weather for some time",
        "The weather is not the point.",
      ],
    ],
    "D",
    "If the memory had come in Chapter 1, it would have been a pretty scene. Now we know what he will give for it, and we look at it to see whether anything could be worth so much.",
    "What does the reader want to know at just this moment?",
    k,
  ),
  question(
    "now",
    3,
    "medium",
    "The remembered street is full of moonlight, stars, and music. The present has “fruit rinds and discarded favours and crushed flowers.” What does this contrast do?",
    [
      [
        "It shows that Gatsby has become too poor to clean up after his own party.",
        "He is very rich.",
      ],
      [
        "It shows that Nick cares more about how a garden is kept than about the people in it.",
        "He is listening closely to Gatsby.",
      ],
      [
        "It proves that the scene on the street did not really take place.",
        "Nothing in the passage proves this.",
      ],
      [
        "It sets the dream next to what is left after a party, and lets us compare them.",
        null,
      ],
    ],
    "A",
    "Gatsby walks up and down among the garbage and talks about the stars. He does not seem to notice where he is standing.",
    "What is under his feet while he speaks?",
    k,
  ),
  question(
    "delay",
    3,
    "medium",
    "“So he waited, listening for a moment longer to the tuning-fork that had been struck upon a star. Then he kissed her.” Why does the narration slow down just before the kiss?",
    [
      [
        "Because Gatsby has forgotten what he was about to say to her",
        "He is not trying to speak.",
      ],
      [
        "Because it is the last moment before the dream has to become a real person",
        null,
      ],
      [
        "Because the author wants the reader to notice the sound of a piano in a house nearby",
        "The tuning-fork is a metaphor.",
      ],
      [
        "Because Daisy has told him that he will have to wait until the spring",
        "She says nothing of the kind.",
      ],
    ],
    "A",
    "The long wait, and then four short words. He knows that after this, “his mind would never romp again like the mind of God.” Something is won, and something is over.",
    "What does Gatsby believe that he will lose when he kisses her?",
    k,
  ),
  question(
    "delay",
    3,
    "medium",
    "On page 10, a character locks a drawer and puts the key in a vase. On page 200, someone breaks the vase. What did page 10 do?",
    [
      [
        "It wasted the reader’s time with something of no importance.",
        "It turned out to be important.",
      ],
      [
        "It told the reader exactly how the story would end.",
        "It only made something possible.",
      ],
      ["It prepared the reader for something without explaining it.", null],
      ["It took the reader back to an earlier time in the story.", "It pointed forward."],
    ],
    "A",
    "This is foreshadowing. A reader may hardly notice the key, but when the vase breaks, the event feels both surprising and right.",
    "What did you know on page 10 that you did not know you knew?",
  ),
  question(
    "name",
    3,
    "medium",
    "Why might a writer begin a story near its end and then go back?",
    [
      [
        "to change the reader’s question from “What happened?” to “How did it happen?”",
        null,
      ],
      [
        "to make sure that the reader does not need to finish the book",
        "The reader usually wants to go on.",
      ],
      [
        "to hide the fact that the story does not have an ending",
        "The ending has been given at the start.",
      ],
      [
        "to follow an old rule that all long stories must begin and end in just this way",
        "There is no such rule.",
      ],
    ],
    "B",
    "If we know on the first page that the house has burned down, every candle in the book becomes interesting.",
    "If you knew the ending, what would you still want to find out?",
  ),
  question(
    "delay",
    3,
    "hard",
    "The memory ends, and Nick says that something had almost come back to him, “an elusive rhythm, a fragment of lost words,” but “what I had almost remembered was uncommunicable forever.” How does this ending comment on the flashback?",
    [
      [
        "It shows that Nick was not listening and has missed the most important part.",
        "He has been listening with care.",
      ],
      [
        "Nick reaches for a lost thing of his own and cannot get it back, which is what Gatsby refuses to believe.",
        null,
      ],
      [
        "It shows that Nick has decided to help Gatsby to win Daisy back.",
        "This is not what the lines are about.",
      ],
      [
        "It shows that Nick has a better memory than Gatsby has.",
        "Nick fails to remember.",
      ],
    ],
    "C",
    "Gatsby thinks that the past is “just out of reach of his hand.” Nick, for a moment, tries to reach. The past stays where it is.",
    "What does Nick try to do, and does he succeed?",
    k,
  ),
  question(
    "now",
    7,
    "hard",
    "Which sentence best explains the function of the flashback?",
    [
      [
        "The flashback gives the reader background information about Gatsby and Daisy.",
        "This is true of nearly every flashback.",
      ],
      [
        "The flashback takes place on an autumn night, five years before the rest of the story.",
        "This says when and not why.",
      ],
      [
        "The flashback interrupts the chronology of the plot, which builds tension and suspense.",
        "These words could be used of any novel.",
      ],
      [
        "By letting us see the perfect night only after we have seen the ruined garden, Fitzgerald makes it beautiful and too late at once.",
        null,
      ],
    ],
    "A",
    "It says what comes before the flashback, and what this does to our feelings about it.",
    "Which one depends on the order in which we read the two scenes?",
    k,
  ),
]);
