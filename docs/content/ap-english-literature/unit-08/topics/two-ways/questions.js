import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const r = stimulus(excerpts.sickRose);
const w = stimulus(excerpts.stoppingWoods);

export const bank = build("8.3", [
  question(
    "open",
    5,
    "easy",
    "What does it mean to say that a word or an image is ambiguous?",
    [
      [
        "that nobody can understand it at all without a note",
        "This would make it obscure.",
      ],
      ["that it can reasonably be read in more than one way", null],
      [
        "that the poet has not finished the poem",
        "An ambiguous poem may be perfectly finished.",
      ],
      ["that it has been used by many different poets", "This would make it common."],
    ],
    "C",
    "Ambiguity is not a fog. It is two or three clear pictures in the same frame.",
    "Consider the word “light.” How many things can it mean?",
  ),
  question(
    "open",
    5,
    "easy",
    "What has the “invisible worm” done?",
    [
      [
        "It has eaten all of the leaves of the plant, one after another.",
        "Leaves are not mentioned.",
      ],
      ["It has been killed by the howling storm.", "The storm brings it."],
      ["It has brought a letter from a secret friend.", "There is no letter."],
      ["It has found the rose’s bed and is destroying her life.", null],
    ],
    "A",
    "The worm “has found out thy bed,” and “his dark secret love / Does thy life destroy.”",
    "Read the second stanza as one sentence.",
    r,
  ),
  question(
    "open",
    5,
    "easy",
    "Which word in the poem would we least expect in a description of a garden pest?",
    [
      ["“love”", null],
      ["“rose”", "Pests often attack roses."],
      ["“storm”", "Storms come to gardens."],
      ["“worm”", "This is simply what we would expect."],
    ],
    "D",
    "A worm eats a rose. Blake says that it loves her. The word sends the entire poem in another direction.",
    "Which word belongs to people?",
    r,
  ),
  question(
    "test",
    5,
    "medium",
    "Which reading of “The Sick Rose” is not well supported by the text?",
    [
      [
        "It is about a love that has to be hidden and does harm.",
        "“Dark secret love” and “destroy” support this.",
      ],
      [
        "It is about something beautiful that is being ruined from within.",
        "“Found out thy bed” and “life destroy” support this.",
      ],
      ["It is about a gardener who has forgotten to water his plants.", null],
      [
        "It is about a flower that has been damaged by an insect.",
        "This is the literal level, and it is really there.",
      ],
    ],
    "A",
    "Ambiguity does not mean that anything goes. A reading must be able to point to words. No gardener and no thirst are in the poem.",
    "Which reading cannot point to a word?",
    r,
  ),
  question(
    "test",
    5,
    "medium",
    "The rose does not seem to know that she is sick, and the speaker tells her. What does this add?",
    [
      [
        "It shows that the speaker is a doctor who has come to help her.",
        "He gives no help.",
      ],
      ["It shows that the rose has asked him for advice.", "She says nothing."],
      [
        "It proves that the speaker is the one who sent the worm.",
        "The poem does not suggest this.",
      ],
      [
        "It makes the harm more frightening, since she cannot see what is happening to her.",
        null,
      ],
    ],
    "C",
    "“O rose, thou art sick!” The worm is “invisible,” and comes at night. She may think that she is loved.",
    "Who knows, and who does not?",
    r,
  ),
  question(
    "attitude",
    5,
    "medium",
    "What does the speaker’s choice of the words “dark,” “secret,” and “crimson joy” suggest about his attitude toward this love?",
    [
      [
        "that he thinks it is simple and innocent",
        "“Dark” and “secret” are not innocent words.",
      ],
      ["that he finds it both dangerous and full of life", null],
      ["that he does not care about it one way or the other", "“O rose” is a cry."],
      ["that he thinks it is funny", "Nothing in the tone is comic."],
    ],
    "A",
    "“Crimson joy” is a warm and living phrase. It stands in the middle of a poem about sickness, and the poet does not take it back.",
    "Is “crimson joy” a phrase of blame?",
    r,
  ),
  question(
    "attitude",
    5,
    "medium",
    "The speaker of Frost’s poem calls the woods “lovely, dark and deep.” What does this suggest about how he sees them?",
    [
      [
        "that he is afraid of them and wants to go home at once",
        "He calls them “lovely” and lingers.",
      ],
      [
        "that he would like to buy them, if he could, from their owner in the village",
        "He does not say so.",
      ],
      ["that what draws him is just what might be dangerous about them", null],
      [
        "that he has never been in this part of the country before",
        "He knows whose woods they are.",
      ],
    ],
    "A",
    "“Dark” and “deep” could be warnings. He says them in the same breath as “lovely,” as if they were reasons.",
    "Would most people call something lovely because it is dark?",
    w,
  ),
  question(
    "open",
    5,
    "medium",
    "Which question about the last stanza does the poem leave open?",
    [
      ["whether “sleep” means only a night’s rest", null],
      ["whether the speaker knows who owns the woods", "He thinks that he knows."],
      ["whether the speaker has a horse with him", "He does."],
      ["whether it is snowing while the speaker watches", "It plainly is."],
    ],
    "D",
    "He has miles to go, and he will be tired. But the second time he says it, the word seems to look farther ahead. The poem allows us to hear both.",
    "Which word could be larger than it looks?",
    w,
  ),
  question(
    "test",
    5,
    "hard",
    "A classmate says, “Since the poem is ambiguous, my reading is as good as any other.” What is the best answer?",
    [
      [
        "Yes, because no one can prove what the poet was thinking.",
        "The evidence is in the poem rather than in the poet’s mind.",
      ],
      [
        "A reading is better when it can explain more of the words and does not have to ignore any.",
        null,
      ],
      [
        "No, because every poem has one meaning, which the teacher knows.",
        "Many poems have more than one.",
      ],
      [
        "Yes, because poetry is about feelings, and feelings cannot be wrong.",
        "A reading is more than a feeling.",
      ],
    ],
    "A",
    "Ambiguity widens the field, and it does not take away the fences. The horse, the bells, the promises, and the darkness all must fit.",
    "How would you choose between two readings?",
    w,
  ),
  question(
    "test",
    7,
    "hard",
    "How should a student address an ambiguous image in a timed essay?",
    [
      [
        "Choose one meaning, and do not mention that there are others.",
        "This discards what is interesting.",
      ],
      [
        "List as many meanings as you can think of, one after another.",
        "A list gives the reader no direction.",
      ],
      [
        "Say that the image is ambiguous, and go on to something else.",
        "This names the feature and stops.",
      ],
      [
        "Show two readings that the words support, and say what the poem gains by keeping both.",
        null,
      ],
    ],
    "C",
    "For example, if the worm is only an insect, the poem is sad. If it is only a lover, the poem is a warning. As both, it says that some types of love are natural and still destroy.",
    "What does the poem have with both that it would lose with one?",
    r,
  ),
]);
