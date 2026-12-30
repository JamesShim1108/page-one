import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const dubois = stimulus(excerpts.duboisQuestion);
const motto = stimulus(excerpts.thoreauMotto);
const dawn = stimulus(excerpts.thoreauDawn);
const draft = stimulus(excerpts.draftStart);

export const bank = build("4.1", [
  question(
    "openings",
    1,
    "easy",
    "What are the two main jobs of an introduction?",
    [
      [
        "To define every important term and to list every source",
        "Few readers would go on after that.",
      ],
      ["To gain attention and to point toward the argument", null],
      [
        "To apologize for the subject and to thank the reader for his time",
        "Neither one helps an argument.",
      ],
      [
        "To summarize the evidence and to answer objections",
        "These belong in the body of the text.",
      ],
    ],
    "D",
    "A reader must want to go on and must know where the text is going.",
    "Determine what a reader needs first, before any of the proof.",
  ),
  question(
    "openings",
    1,
    "easy",
    "How does Du Bois begin?",
    [
      ["With a number that surprises the reader", "There are no figures in the passage."],
      ["With a law that he wants to change", "No law is mentioned."],
      ["With the way that people behave when they meet him", null],
      [
        "With the story of a battle that he fought in",
        "Someone else mentions the battle.",
      ],
    ],
    "D",
    "He describes how they “approach,” “eye me curiously,” and say something other than what they mean.",
    "Consider who does most of the talking in the passage.",
    dubois,
  ),
  question(
    "endings",
    2,
    "easy",
    "Which last sentence adds the most to an essay in favor of a night bus?",
    [
      [
        "In conclusion, this essay has been about the night bus.",
        "This tells the reader nothing.",
      ],
      [
        "As I said in my first paragraph, the city needs a night bus.",
        "This only repeats.",
      ],
      [
        "There are many different opinions about the night bus.",
        "This backs away from the argument.",
      ],
      ["A city that never sleeps should be able to get its workers home.", null],
    ],
    "B",
    "It makes the subject larger. The bus becomes a question of what a city owes the people who keep it running.",
    "Identify the sentence that could not have been written before the argument was made.",
  ),
  question(
    "openings",
    1,
    "medium",
    "Why does Du Bois wait to give the question that nobody asks?",
    [
      ["He wants readers to feel how it is avoided.", null],
      ["He has forgotten what the question was.", "He states it twice."],
      ["He thinks that the question is foolish.", "He calls it “the real question.”"],
      [
        "He does not want readers to know his subject.",
        "The first sentence names the question as his subject.",
      ],
    ],
    "D",
    "We watch people “flutter round it” and speak of other things. The delay copies their behavior.",
    "Determine what the reader goes through while waiting.",
    dubois,
  ),
  question(
    "openings",
    1,
    "medium",
    "Many of Du Bois’s readers were white. What does the passage most likely do to such a reader?",
    [
      [
        "It praises them for asking honest questions.",
        "The people in it do not ask honestly.",
      ],
      ["It lets them recognize their own polite remarks.", null],
      [
        "It tells them that the subject is not their concern.",
        "It draws them close to it.",
      ],
      ["It proves that they have read his other books.", "Nothing depends on that."],
    ],
    "A",
    "A reader who has said “I know an excellent colored man in my town” now hears how it sounds from the other side.",
    "Put yourself in the place of one of the visitors.",
    dubois,
  ),
  question(
    "straight-in",
    1,
    "medium",
    "Why is it useful for Thoreau to begin by agreeing with a well-known motto?",
    [
      [
        "It shows that he has no ideas of his own.",
        "He goes on to take the idea much further.",
      ],
      [
        "It ends the argument before anyone has had time to object.",
        "The argument has only begun.",
      ],
      [
        "It hides from the reader that he is angry with the government.",
        "His second paragraph is open about it.",
      ],
      ["It gives him common ground with readers who may resist him.", null],
    ],
    "C",
    "People who already accept the saying will follow him for a few steps before they notice where he is going.",
    "Think about the audience and not only about the writer.",
    motto,
  ),
  question(
    "endings",
    1,
    "medium",
    "What does Thoreau’s ending do with the idea of the dawn?",
    [
      [
        "It explains why the sun rises when it does.",
        "He is not writing about astronomy.",
      ],
      [
        "It warns the reader to get up earlier in the morning.",
        "The dawn has come to mean more than an hour.",
      ],
      ["It turns a time of day into a way of being awake.", null],
      ["It admits that the book has not been a success.", "The tone is hopeful."],
    ],
    "B",
    "“Only that day dawns to which we are awake.” The morning now depends on us rather than on the clock.",
    "Determine whether “dawn” still means what it means on a calendar.",
    dawn,
  ),
  question(
    "openings",
    2,
    "medium",
    "Which sentence would best replace sentences 1 and 2 of the draft?",
    [
      [
        "Webster’s dictionary defines “pool” as a small body of water.",
        "Readers know what a pool is.",
      ],
      [
        "Last July, on the hottest day in ten years, 340 people stood in line for the Mill Street pool.",
        null,
      ],
      [
        "Swimming has been popular in many countries for thousands of years, and it is still popular today.",
        "This has the same problem as the draft: it could begin any essay about swimming.",
      ],
      [
        "I am going to write about a pool, and I hope that you will find my essay interesting.",
        "It announces the essay and does not begin it.",
      ],
    ],
    "C",
    "It shows this pool, in this city, on a day when people needed it. It leads straight to sentence 3.",
    "The best opening could belong to this essay only.",
    draft,
  ),
  question(
    "endings",
    2,
    "hard",
    "Which change would most improve the last paragraph of the draft?",
    [
      [
        "Add two more sentences that list the evidence in greater detail",
        "The reader has just read the evidence.",
      ],
      [
        "Begin with “To sum up” in place of “In conclusion”",
        "The words are different, and the paragraph still only repeats.",
      ],
      [
        "Say that some people may disagree and that this is fine",
        "This gives up the position at the last moment.",
      ],
      [
        "End with what children will lose if the only pool for twenty miles is closed",
        null,
      ],
    ],
    "A",
    "It uses a fact from the essay to answer “so what?” and leaves the reader with a picture of the cost.",
    "The draft indicates what was said. Determine which choice indicates why it matters.",
    draft,
  ),
  question(
    "straight-in",
    1,
    "hard",
    "Thoreau first sets the government beside a “standing army.” How does this comparison serve his purpose?",
    [
      ["It moves a doubt that readers already have about one thing onto another.", null],
      [
        "It shows that the government is as brave as its soldiers.",
        "He uses the army as an example of something that can be misused.",
      ],
      [
        "It proves that an army is the best tool that a people can have.",
        "He says that the objections to it “deserve to prevail.”",
      ],
      [
        "It reminds readers that they have a duty to serve in the war.",
        "He calls the war the work of “a few individuals.”",
      ],
    ],
    "C",
    "He says that the objections to a standing army “may also at last be brought against a standing government.” The repeated word “standing” makes the step feel short.",
    "Identify the word “also,” and ask what is being carried from one side to the other.",
    motto,
  ),
]);
