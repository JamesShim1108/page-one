import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const cherry = stimulus(excerpts.housmanCherry);
const twenty = stimulus(excerpts.housmanTwenty);
const fig = stimulus(excerpts.millayFirst);

export const bank = build("2.1", [
  question(
    "who",
    1,
    "easy",
    "In an essay about a poem, why should a writer refer to “the speaker” rather than “the poet”?",
    [
      [
        "The poet’s name should never be used in an essay.",
        "You may name the poet when you discuss choices, such as “Housman repeats.”",
      ],
      ["The speaker is a voice that the poet made.", null],
      [
        "The poem may have been written by several people.",
        "Most poems have one author.",
      ],
      ["The word “poet” is out of date.", "It is still in use."],
    ],
    "A",
    "Like a narrator in a story, the speaker may have a different age, life, and opinion from the author’s.",
    "Compare it with what you know about narrators.",
  ),
  question(
    "who",
    1,
    "easy",
    "How old is the speaker?",
    [
      ["20", null],
      ["50", "This is the number of springs that he expects to have left."],
      ["70", "This is how long he expects to live."],
      ["It cannot be worked out.", "The second stanza gives you the numbers."],
    ],
    "B",
    "Of “threescore years and ten,” or 70, “twenty will not come again.” So 20 have gone by.",
    "Do the arithmetic in the second stanza.",
    cherry,
  ),
  question(
    "perspective",
    1,
    "easy",
    "What type of words does the wise man use for love?",
    [
      ["Words about war", "He does not mention fighting."],
      ["Words about weather", "He does not mention it."],
      ["Words about money", null],
      ["Words about music", "He does not mention it."],
    ],
    "A",
    "He speaks of “crowns,” “pounds,” “guineas,” “paid,” and “sold.”",
    "Consider the nouns and verbs inside the quotation marks.",
    twenty,
  ),
  question(
    "perspective",
    1,
    "medium",
    "What does the speaker’s arithmetic in the second stanza show about him?",
    [
      [
        "He enjoys solving problems more than he enjoys nature.",
        "The numbers lead him back to the trees.",
      ],
      ["He is an old man who regrets his wasted life.", "He is 20."],
      ["He believes that he will live forever.", "He expects to live to 70."],
      ["He feels that even a long life leaves too little time.", null],
    ],
    "B",
    "He has 50 springs left and says that they “are little room” to look at things in bloom.",
    "What does he decide to do because of the numbers?",
    cherry,
  ),
  question(
    "a-young-man",
    1,
    "medium",
    "Why is the last line, “And oh, ’tis true, ’tis true,” partly funny?",
    [
      ["The wise man turns out to be wrong.", "The speaker says that he was right."],
      ["The speaker, only a year older, talks as if he were very wise.", null],
      ["The speaker has forgotten what he was told.", "He remembers every word."],
      [
        "The speaker is pretending to be sad so that he can trick the wise man.",
        "Nothing shows that he is pretending.",
      ],
    ],
    "D",
    "His sorrow is real, but 22 is young to sound so worn out by life.",
    "How much time has passed?",
    twenty,
  ),
  question(
    "perspective",
    1,
    "medium",
    "Which best describes the speaker’s attitude toward the way that she lives?",
    [
      [
        "She is ashamed of it and hopes to change.",
        "She praises the light that it gives.",
      ],
      [
        "She does not understand that it cannot last.",
        "She says that it “will not last the night.”",
      ],
      ["She knows the cost and finds it worth paying.", null],
      ["She blames her friends for it.", "She speaks to them warmly."],
    ],
    "B",
    "She admits that the candle will burn out and then ends on “a lovely light.”",
    "Consider the word that turns the poem in line 3.",
    fig,
  ),
  question(
    "who",
    1,
    "medium",
    "Whom does the speaker address in line 3?",
    [
      ["All those with a view of her", null],
      ["The candle that she is holding", "She talks about the candle rather than to it."],
      ["A younger version of herself", "No younger self appears."],
      ["Only those who dislike her", "She names her friends as well."],
    ],
    "D",
    "“Ah, my foes, and oh, my friends” takes in everybody who might have an opinion about her life.",
    "Find the words between the commas.",
    fig,
  ),
  question(
    "a-young-man",
    1,
    "hard",
    "The young man never says what happened to him. What is the effect of leaving it out?",
    [
      [
        "It makes us doubt that he ever met the wise man.",
        "The poem gives no reason to doubt this.",
      ],
      [
        "It shows that he has already forgotten the person whom he loved.",
        "His sigh shows the opposite.",
      ],
      [
        "It proves that nothing important took place during the year.",
        "Something made him agree with the wise man.",
      ],
      ["It lets the sigh in the last line tell us that he was hurt.", null],
    ],
    "C",
    "We must work out the story from the change in his voice, and so we feel that it is too fresh for him to tell.",
    "What do we understand, although it is not said?",
    twenty,
  ),
  question(
    "perspective",
    1,
    "hard",
    "At the end of the poem, the speaker goes out “to see the cherry hung with snow.” Why is “snow” a good word for this speaker to choose?",
    [
      [
        "It shows that he has made a mistake about the season.",
        "He knows that it is spring.",
      ],
      ["It joins white blossoms with a hint of winter.", null],
      [
        "It shows that he likes winter more than spring.",
        "He wants to see “things in bloom.”",
      ],
      ["It proves that the tree has died in the cold.", "The tree is in bloom."],
    ],
    "A",
    "The blossoms are as white as snow. The word also brings in cold and endings, which he has just been thinking about.",
    "What does snow make you think of, besides its color?",
    cherry,
  ),
]);
