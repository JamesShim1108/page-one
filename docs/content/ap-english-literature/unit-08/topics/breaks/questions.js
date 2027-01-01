import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const w = stimulus(excerpts.stoppingWoods);
const a = stimulus(excerpts.mckayAmerica);

export const bank = build("8.1", [
  question(
    "run",
    3,
    "easy",
    "What happens when a line of poetry runs on into the next without a pause?",
    [
      [
        "The poet has made a mistake in the punctuation.",
        "The choice is made on purpose.",
      ],
      ["The sentence carries the reader past the end of the line.", null],
      [
        "The poem becomes prose and is no longer a poem.",
        "The line break is still there.",
      ],
      [
        "The reader has to stop and take a breath after every line.",
        "This is what happens when there is a pause.",
      ],
    ],
    "A",
    "This is called enjambment. The line ends, and the sentence does not, so the reader leans forward.",
    "Which is longer, the line or the sentence?",
  ),
  question(
    "pattern",
    3,
    "easy",
    "In each of the first three stanzas, which line does not rhyme with the other three?",
    [
      ["the first line", "In the first stanza, “know” rhymes with “though” and “snow.”"],
      ["the second line", "In the first stanza, “though” rhymes with “know” and “snow.”"],
      ["the fourth line", "In the first stanza, “snow” rhymes with “know” and “though.”"],
      ["the third line", null],
    ],
    "C",
    "“Here” does not rhyme with “know,” “though,” or “snow.” But it does rhyme with something in the next stanza. Each stanza hands a sound to the one after it.",
    "Say the last words of the first stanza aloud.",
    w,
  ),
  question(
    "pattern",
    3,
    "easy",
    "What is unusual about the last two lines of the poem?",
    [
      ["They are exactly the same.", null],
      ["They are spoken by the owner of the woods.", "The speaker is the same."],
      ["They are much longer than all of the other lines.", "They are the same length."],
      ["They are the only lines that end with a period.", "Several others do."],
    ],
    "C",
    "“And miles to go before I sleep” is said twice. Nothing else in the poem is repeated in this way.",
    "Compare them word for word.",
    w,
  ),
  question(
    "pattern",
    3,
    "medium",
    "In the last stanza, all four lines rhyme. How does this change the pattern, and what does it do?",
    [
      [
        "It adds a new speaker, who answers the first one and sends him home.",
        "There is only one speaker.",
      ],
      [
        "It shows that the poet had grown tired of the pattern.",
        "The change comes just where it matters.",
      ],
      ["It leaves no new sound to hand on, so that the poem comes to rest.", null],
      ["It makes the poem sound like a joke at the end.", "The tone is quiet."],
    ],
    "D",
    "Until now, every third line has pointed ahead. In the last stanza, there is no next stanza, and the rhyme closes over itself.",
    "Where would a next stanza get its rhyme?",
    w,
  ),
  question(
    "run",
    3,
    "medium",
    "“The only other sound’s the sweep / Of easy wind and downy flake.” What is the effect of the run-on line here?",
    [
      [
        "It makes us stop for a long time after the word “sweep.”",
        "It does the opposite.",
      ],
      [
        "It shows that the horse is starting to pull the sleigh.",
        "The horse is standing still.",
      ],
      [
        "It breaks the sentence into two ideas that do not agree with each other.",
        "It is one idea.",
      ],
      ["It lets the sound of the wind slide over the edge of the line.", null],
    ],
    "A",
    "The word “sweep” sweeps. There is nothing to stop it until “flake.”",
    "Read it aloud without pausing. What does your voice do?",
    w,
  ),
  question(
    "mark",
    3,
    "medium",
    "Look at the punctuation of McKay’s “America.” The first four lines are one sentence, and it does not reach its main point until “I love this cultured hell.” What is the effect?",
    [
      [
        "The reader is told at once how the speaker feels about America.",
        "We must wait for it.",
      ],
      ["The hurt has to be read through before the love can be said.", null],
      [
        "The reader forgets what the sentence is about before it is finished.",
        "The delay makes us more attentive.",
      ],
      [
        "The love is hidden, so that most readers will not notice it.",
        "It arrives with an exclamation point.",
      ],
    ],
    "A",
    "“Although” opens the poem and holds the door for three lines: bread of bitterness, a tiger’s tooth, stolen breath. Then comes the surprise.",
    "What do you have to pass through before you reach the word “love”?",
    a,
  ),
  question(
    "mark",
    3,
    "medium",
    "A poem in short, complete sentences suddenly contains one that extends for nine lines. Which question should a reader ask?",
    [
      ["whether the poet knew the rules of punctuation", "Begin by trusting the poet."],
      ["how many syllables there are in the nine lines", "A count is not a meaning."],
      ["what the speaker cannot stop saying, or does not want to", null],
      [
        "whether the poem would be better if the sentence were cut",
        "Your task is to explain it.",
      ],
    ],
    "A",
    "A long sentence among short ones is a place where something has taken over.",
    "When do people talk without stopping?",
  ),
  question(
    "mark",
    3,
    "medium",
    "“The woods are lovely, dark and deep, / But I have promises to keep.” What does the word “But” do at this point?",
    [
      [
        "It turns the speaker away from what he wants and back toward what he owes.",
        null,
      ],
      ["It tells us that the owner of the woods has arrived.", "He never appears."],
      [
        "It introduces a second reason to stay and watch the snow.",
        "It turns the other way.",
      ],
      [
        "It corrects a mistake about how dark the woods are.",
        "The woods are still dark.",
      ],
    ],
    "D",
    "The first line of the stanza is a wish. “But” is a hand on the reins.",
    "What does he want to do? What does he have to do?",
    w,
  ),
  question(
    "pattern",
    3,
    "hard",
    "Why might the last line be more than a repetition of the one before it?",
    [
      [
        "Because the poet needed one more line to finish the stanza",
        "This explains the need rather than the choice.",
      ],
      [
        "Because the first time is a fact about the road, and the second begins to sound like a thought about a life",
        null,
      ],
      [
        "Because the second time, he is counting the miles more exactly",
        "The words are the same.",
      ],
      [
        "Because the speaker has to say it louder, so that his horse can hear",
        "He is speaking to himself.",
      ],
    ],
    "C",
    "“Miles” and “sleep” grow when you say them again. Nothing has changed except that we have had time to hear them.",
    "What else might “sleep” mean, the second time?",
    w,
  ),
  question(
    "run",
    7,
    "hard",
    "Which sentence makes the best use of the poem’s form as evidence?",
    [
      [
        "Frost uses an interlocking rhyme scheme, in which one line of each stanza sets up the next.",
        "This is a good description that has not become an idea.",
      ],
      [
        "The poem has four stanzas, and each stanza has four lines, which gives it a regular form.",
        "This is a count.",
      ],
      [
        "The regular rhythm of the poem is like the sound of a horse, which makes it enjoyable to read.",
        "Enjoyment is not an interpretation.",
      ],
      [
        "Each stanza leaves one sound unfinished, and so the poem keeps moving on just when the speaker would like to stay.",
        null,
      ],
    ],
    "A",
    "It takes a fact about rhyme and connects it with the speaker’s trouble: he wants to stop, and something keeps pulling him on.",
    "Which one joins the shape of the poem to what the speaker feels?",
    w,
  ),
]);
