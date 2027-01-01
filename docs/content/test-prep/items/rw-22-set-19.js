// Nineteenth Reading and Writing set. The reading questions are on
// public-domain passages from Keller, Pinchot, Cather, Grahame, Chesterton,
// Roosevelt, and Muir (see ../passages.js). The questions on data, grammar,
// transitions, and notes have original texts.
import {
  COMPLETES,
  FUNCTION,
  PRECISE,
  PURPOSE,
  STRUCTURE,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s19");
const { build, boundary, form, transition, synthesis } = writingItems("tp-rw-s19");
const table = (title, columns, rows) => ({
  variant: "quantitative",
  table: { title, columns, rows, data: "illustrative" },
});

export const items = [
  // ---------- Words in context ----------
  item(
    "001",
    "words-in-context",
    "easy",
    "pinchot-simple",
    PRECISE,
    "B",
    [
      ["exceedingly simple", null],
      [
        "exceedingly complicated",
        "A complicated set of ideas would not be consistent with a short list or with such quick progress.",
      ],
      ["exceedingly expensive", "The text does not address cost."],
      ["exceedingly ancient", "The movement has grown “in so short a time.”"],
    ],
    "The principles “are not many, and they are” something that is consistent with being few. A short list of simple ideas also helps to explain such quick progress.",
  ),
  item(
    "002",
    "words-in-context",
    "medium",
    "pinchot-oil",
    PRECISE,
    "C",
    [
      [
        "accidentally burned",
        "It was burned “in order to get rid of it,” so no one did it by accident.",
      ],
      ["systematically burned", null],
      [
        "reluctantly burned",
        "Pinchot is describing waste, and nothing shows that anyone was sorry to do it.",
      ],
      ["profitably burned", "Oil that is burned to eliminate it brings in no money."],
    ],
    "The oil was burned on purpose, in “great volumes.” The word must describe something done as a regular practice.",
  ),
  item(
    "003",
    "words-in-context",
    "easy",
    "keller-drawbacks",
    PRECISE,
    "A",
    [
      ["contributions", "Books that came late did not help her to make progress."],
      ["rewards", "The text lists difficulties rather than prizes."],
      ["drawbacks", null],
      [
        "witnesses",
        "The people in the text are helpers, and the blank concerns what slowed her down.",
      ],
    ],
    "“In spite” of her advantages, there was something serious in the way. The next sentence gives examples: too much to spell out, and books that were not ready in time.",
  ),
  item(
    "004",
    "words-in-context",
    "hard",
    "chesterton-toy",
    PRECISE,
    "D",
    [
      [
        "nobler",
        "He is joking that the great men are the easy part, and he does not call the work more worthy.",
      ],
      ["lighter", null],
      [
        "duller",
        "He may find the toy theater more fun, but the text compares how hard the work is.",
      ],
      ["heavier", "It is the toy theater that “seems too heavy.”"],
    ],
    "He has to “break off” from work that is “too heavy.” So he turns to something lighter. The joke is that most people would think it the harder task.",
  ),
  item(
    "005",
    "words-in-context",
    "medium",
    "lark-gesture",
    PRECISE,
    "C",
    [
      [
        "graceful",
        "The text concerns his mood, and “unsatisfied” is not consistent with grace.",
      ],
      ["purposeless", null],
      ["determined", "He wishes “there were something to do,” so he has no aim."],
      ["threatening", "He is restless rather than angry with anyone."],
    ],
    "He is “restless” and wishes “there were something to do.” His gesture, like his walk, has no aim.",
  ),
  item(
    "006",
    "words-in-context",
    "hard",
    "pinchot-plan",
    PRECISE,
    "B",
    [
      ["deliberation", null],
      [
        "enthusiasm",
        "Too much enthusiasm would lead to haste, and the second danger must be a different one.",
      ],
      ["secrecy", "Nothing in the text concerns hiding the plan."],
      [
        "rainfall",
        "“Drowned” is a figure of speech, and the plan is not in danger from water.",
      ],
    ],
    "The plan has two dangers. One is “excessive haste.” The other must be the reverse, talking and thinking for so long that nothing is done.",
  ),
  // ---------- Structure and purpose ----------
  item(
    "007",
    "text-structure",
    "easy",
    "keller-father",
    PURPOSE,
    "B",
    [
      ["To describe what kind of man her father was", null],
      [
        "To explain how to grow watermelons and strawberries",
        "The garden is one of the things that he was proud of, and no one learns how to plant it.",
      ],
      [
        "To complain that her father was often away from home",
        "He was “seldom” away, except in the hunting season.",
      ],
      [
        "To tell the story of a hunting trip with her father",
        "She has only “been told” that he was a great hunter.",
      ],
    ],
    "Each sentence adds something about him: his love of home, his hunting, his guests, his garden, and his kindness to her.",
  ),
  item(
    "008",
    "text-structure",
    "medium",
    "keller-snow",
    STRUCTURE,
    "C",
    [
      [
        "It follows a snowstorm from its first flakes to the changed landscape of the next morning.",
        null,
      ],
      [
        "It describes a storm and then lists the damage that it did to the roads and trees.",
        "The roads are “hidden” rather than damaged.",
      ],
      [
        "It compares a snowstorm in the daytime with another storm that came at night.",
        "It is one storm that lasts through the night.",
      ],
      [
        "It gives the causes of a snowstorm and then explains how people prepared for it.",
        "The people run outside to feel the snow, and nothing is said about its causes.",
      ],
    ],
    "The text moves through time: “the first few tiny flakes,” then “hour by hour,” then “a snowy night,” and “in the morning.”",
  ),
  item(
    "009",
    "text-structure",
    "medium",
    "roosevelt-ending",
    PURPOSE,
    "A",
    [
      [
        "To argue that novels are greater works than poems and plays",
        "He calls epics and dramas “really great” and asks only that novels be “good” and “readable.”",
      ],
      ["To explain which kinds of works may end sadly and which should not", null],
      [
        "To describe the plot of a tragedy that he once enjoyed",
        "He names authors rather than plots.",
      ],
      [
        "To show that the best critics agree with him about endings",
        "The introduction says that critics look down on readers who want a happy ending.",
      ],
    ],
    "He accepts tragedy in epics, in great dramas, and in some poetry, “but not” in good novels. The text draws a line between the two.",
  ),
  item(
    "010",
    "text-structure",
    "hard",
    {
      passageId: "tp-p-pinchot-water",
      underline:
        "A good way to begin to regulate corporations would be to stop them from regulating us.",
    },
    FUNCTION,
    "D",
    [
      [
        "It closes the argument with a pointed remark about who has held the power.",
        null,
      ],
      [
        "It gives an example of a corporation that broke a law.",
        "No company and no law are named.",
      ],
      [
        "It admits that the wishes of the corporations may be fair after all.",
        "The remark is against the corporations.",
      ],
      [
        "It explains in detail how a new set of rules would work.",
        "It calls this only a “way to begin,” and it gives no rules.",
      ],
    ],
    "Pinchot has said that the interests have long driven “public action.” The last sentence sums this up by turning the word “regulate” around.",
  ),
  item(
    "011",
    "text-structure",
    "hard",
    {
      passageId: "tp-p-chesterton-train",
      underline: "That is the real love of humanity.",
    },
    FUNCTION,
    "A",
    [
      [
        "It admits that the girls would have been happier in separate carriages.",
        "They chose to crowd together, and he praises them for it.",
      ],
      ["It turns a small scene into an example of a larger idea.", null],
      [
        "It repeats what the idealists have said about humanity.",
        "The idealists come later, and he says that they lack this type of love.",
      ],
      [
        "It explains why the train had stopped at the station.",
        "The reason for the stop is never given.",
      ],
    ],
    "First, he tells what he saw: twenty girls in one carriage and an empty train. The sentence says what it means, and the rest of the text sets it against the ideas of “rationalistic idealists.”",
  ),

  // ---------- Two texts ----------
  item(
    "012",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-pinchot-many", "tp-p-roosevelt-reserves"] },
    "Based on the texts, both authors would most likely agree with which statement?",
    "C",
    [
      ["The benefits of nature should reach ordinary people and not only a few.", null],
      [
        "Hunting should be forbidden in every part of the country.",
        "Roosevelt calls the chase a “vigorous pastime.”",
      ],
      [
        "Wealthy men take better care of wild animals than the government does.",
        "Roosevelt mentions private preserves only to say that most people cannot have them.",
      ],
      [
        "Natural resources should be left alone and never be used.",
        "Pinchot wants them “developed” as well as preserved.",
      ],
    ],
    "Pinchot wants resources to serve “the many” rather than “the profit of a few.” Roosevelt says that people of “small or moderate means” can enjoy wild nature only if there are laws and public parks.",
  ),
  item(
    "013",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-muir-words", "tp-p-roosevelt-lake"] },
    "Based on the texts, how would Muir (Text 1) most likely respond to Roosevelt’s description of the lake (Text 2)?",
    "B",
    [
      ["By saying that it can only hint at what a visitor would see", null],
      [
        "By saying that it is too short to be of any use to a traveler",
        "He says that no “amount of space” would be enough, so length is not the problem.",
      ],
      [
        "By saying that the lake is less beautiful than a park in California",
        "He makes no such comparison between places.",
      ],
      [
        "By saying that people in towns should read it and stay at home",
        "He wants to “incite good wanderers to come.”",
      ],
    ],
    "Muir calls it “a hopeless task” to get such places into words. He writes only “hints” to make people come and see for themselves.",
  ),
  item(
    "014",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-willows-boat", "tp-p-lark-jewelry"] },
    "Based on the texts, what do the Mole (Text 1) and Thea (Text 2) have in common?",
    "A",
    [
      [
        "Each one has saved for years to buy something of great value.",
        "Neither text mentions saving money.",
      ],
      [
        "Each one is taught by a friend how to use something new.",
        "In Text 1, the Rat “said nothing,” and in Text 2, no one teaches Thea.",
      ],
      [
        "Each one gives something away to please another person.",
        "No one gives anything away in either text.",
      ],
      ["Each one is delighted by something without fully understanding it.", null],
    ],
    "The Mole’s “whole heart went out” to a boat whose uses he does not yet understand. Thea loves her stones and only “imagined” that they were worth a great deal.",
  ),
  item(
    "015",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-muir-fool", "tp-p-pinchot-timber"] },
    "Based on the texts, on which point would Muir (Text 1) and Pinchot (Text 2) most likely agree?",
    "D",
    [
      ["The forests that remain need more protection than they have.", null],
      [
        "Planting new trees would soon make up for those that are cut.",
        "Muir says that planting would do little to bring back the old forests.",
      ],
      [
        "The country will not need as much timber in the future.",
        "Pinchot expects a demand that the protected forests cannot meet.",
      ],
      [
        "Most of the trees are cut down by people who hate nature.",
        "Muir names “fun or a dollar” as the reasons and does not address hate.",
      ],
    ],
    "Muir warns that trees cannot defend themselves and that old forests cannot be replaced. Pinchot calls for “measures of greater vigor.” Both think that too little is being done.",
  ),
  // ---------- Inferences ----------
  item(
    "016",
    "inferences",
    "easy",
    "muir-bear",
    COMPLETES,
    "C",
    [
      [
        "hunters rather than travelers",
        "Neither one belongs in a place as “fair as Eden.”",
      ],
      ["angels rather than bears", null],
      [
        "storms rather than sunshine",
        "The blank follows a list of pleasant things, and storms would not fit with it.",
      ],
      [
        "lions rather than deer",
        "This is a change of animals and is unrelated to how lovely the place is.",
      ],
    ],
    "Muir compares the bear’s home to Eden, which is a paradise. Therefore, a visitor might expect to meet angels there, and the bear comes as a surprise.",
  ),
  item(
    "017",
    "inferences",
    "easy",
    "keller-silence",
    COMPLETES,
    "C",
    [
      [
        "learned to tell the time without a clock",
        "She had wondered “why day was so long coming.”",
      ],
      [
        "asked my mother to light a lamp",
        "A lamp would not have helped, and she no longer spoke of day.",
      ],
      [
        "began to be afraid that I would fall asleep",
        "“Got used to” suggests that her fear became less.",
      ],
      ["forgot that it had ever been day", null],
    ],
    "At first, she thought that it was night. As she “got used to” the dark, she stopped expecting the day, because she no longer remembered it.",
  ),
  item(
    "018",
    "inferences",
    "medium",
    "keller-newspapers",
    COMPLETES,
    "A",
    [
      [
        "he would be angry with me for taking them",
        "She put them on to learn something rather than to annoy him.",
      ],
      ["they might help solve the mystery", null],
      [
        "they had once belonged to my grandfather",
        "No one else is mentioned, and this would not explain why she wore them.",
      ],
      [
        "the sheet of paper would keep out the light",
        "She is talking about the spectacles, and she wants to know what he is doing.",
      ],
    ],
    "She was “puzzled” and copied what her father did in order to understand it. In the next sentence, she calls the answer “the secret.”",
  ),
  item(
    "019",
    "inferences",
    "hard",
    "chesterton-jury",
    COMPLETES,
    "C",
    [
      [
        "the calm and careful habits of the oldest judges",
        "Habit is the problem, since they see only “the usual man in the usual place.”",
      ],
      ["fresh blood and fresh thoughts from the streets", null],
      [
        "laws that are written in simpler language",
        "The text concerns how people see a trial rather than the words of the law.",
      ],
      [
        "a rule that every trial must end in a single day",
        "Nothing in the text concerns the length of a trial.",
      ],
    ],
    "People who see trials every day no longer actually see them. “Therefore” calls for a cure: new people, to whom it is not “the usual man in the usual place.” This is an argument for juries.",
  ),
  item(
    "020",
    "inferences",
    "medium",
    "willows-winter",
    COMPLETES,
    "B",
    [
      ["there was a good deal of story-telling", null],
      [
        "there was never enough food for the winter",
        "Food is not mentioned, and it would not follow from a chat.",
      ],
      [
        "there was no time to write any poetry",
        "The text says that he “sometimes scribbled poetry.”",
      ],
      [
        "there was a rule against visitors after dark",
        "Animals were “always” dropping in.",
      ],
    ],
    "“Consequently” calls for an effect of animals “dropping in for a chat.” They talk, and they compare notes “on the past summer.”",
  ),
  // ---------- Data ----------
  build(
    "021",
    "rw-command-of-evidence",
    "easy",
    "Which choice most effectively uses data from the table to complete the statement?",
    "A class dropped four kinds of ball from a height of 100 centimeters and measured how high each one bounced on a wooden floor. The results show that the largest ball is not always the one that bounces the highest. For example, [_]",
    "B",
    [
      [
        "the baseball bounced to 71 centimeters, higher than any of the others.",
        "It was the golf ball that reached 71 centimeters, and the baseball reached only 28.",
      ],
      [
        "the basketball bounced to 62 centimeters, higher than the tennis ball and the baseball.",
        "This is true, but it shows the largest ball doing well.",
      ],
      [
        "the golf ball is 4 centimeters across, the smallest of the four.",
        "This gives a size and no bounce.",
      ],
      [
        "the golf ball bounced to 71 centimeters, higher than the much larger basketball.",
        null,
      ],
    ],
    "The statement needs a smaller ball that bounced higher than the largest one. The golf ball did, by 9 centimeters.",
    {
      completes: true,
      ...table(
        "Four balls dropped from 100 centimeters",
        ["Ball", "Width (cm)", "Bounce (cm)"],
        [
          ["Golf ball", "4", "71"],
          ["Tennis ball", "7", "55"],
          ["Baseball", "7", "28"],
          ["Basketball", "24", "62"],
        ],
      ),
    },
  ),
  build(
    "022",
    "rw-command-of-evidence",
    "medium",
    "Which choice most effectively uses data from the table to support the farmer’s conclusion?",
    "A farmer grew beans in four plots to see whether compost or extra water would do more for the harvest. The plots were the same size and got the same sunlight. She concluded that compost helped a great deal by itself and that extra water helped only when there was also compost.",
    "C",
    [
      [
        "The plot with both compost and extra water gave 31 kilograms, more than any other.",
        "This does not show what compost or water does alone.",
      ],
      [
        "Extra water alone changed little (14 to 15 kilograms), while compost alone gave 24, and adding water to compost gave 31.",
        null,
      ],
      [
        "Compost alone raised the harvest from 14 to 24 kilograms, and extra water alone left it at about 14.",
        "This is right as far as it goes, but it omits what water did together with compost.",
      ],
      [
        "The plot with neither one gave 14 kilograms, the smallest harvest of the four.",
        "This is only the starting point for the comparison.",
      ],
    ],
    "Her conclusion has three parts: compost alone, water alone, and water with compost. Only this choice gives a figure for each one.",
    table(
      "Beans harvested from four plots",
      ["Plot", "Harvest (kg)"],
      [
        ["Neither", "14"],
        ["Extra water only", "15"],
        ["Compost only", "24"],
        ["Compost and extra water", "31"],
      ],
    ),
  ),
  build(
    "023",
    "rw-command-of-evidence",
    "hard",
    "Which choice most effectively uses data from the table to support the librarian’s claim?",
    "A library stopped charging fines for late books in 2022. Some people had feared that readers would keep books for longer. The librarian claims that ending the fines brought readers back without making late books more common.",
    "B",
    [
      [
        "The number of active readers rose from 8,100 in 2021 to 10,400 in 2023, and the share of books returned late stayed at 9%.",
        null,
      ],
      [
        "The number of active readers rose from 8,100 in 2021 to 10,400 in 2023.",
        "This supports only the first half of the claim.",
      ],
      [
        "The share of books returned late was 9% in 2021 and 10% in 2022.",
        "This omits the readers and stops before the last year.",
      ],
      [
        "The number of books lent rose from 61,000 in 2021 to 79,000 in 2023.",
        "This shows more use of the library, but the claim concerns readers and late books.",
      ],
    ],
    "The claim has two halves: readers came back, and late books did not become more common. The answer has a figure for each half.",
    table(
      "One library before and after fines ended",
      ["Year", "Active readers", "Books lent", "Returned late"],
      [
        ["2021", "8,100", "61,000", "9%"],
        ["2022", "9,200", "70,000", "10%"],
        ["2023", "10,400", "79,000", "9%"],
      ],
    ),
  ),

  // ---------- Boundaries ----------
  boundary(
    "024",
    "easy",
    "The kiwi has wings that are only about an [_] cannot fly. It finds worms at night with nostrils at the tip of its beak.",
    "B",
    [
      [
        "inch long; and",
        "What follows “and” is not a complete sentence, so a semicolon does not fit.",
      ],
      ["inch long, and,", "There is no reason for a comma after “and.”"],
      ["inch long and", null],
      ["inch long. And", "This leaves “And cannot fly” without a subject."],
    ],
    "One subject, “the kiwi,” has two verbs, “has” and “cannot fly.” No punctuation is needed between them.",
  ),
  boundary(
    "025",
    "medium",
    "The first photograph of a black hole was released in [_] had taken data from eight telescopes, spread from Hawaii to the South Pole, to make it.",
    "A",
    [
      [
        "2019, it",
        "“It had taken data” begins a second complete sentence, and a comma is too weak to join it to the first.",
      ],
      ["2019 it", "With no mark, the two sentences run together."],
      ["2019; it", null],
      [
        "2019, having",
        "This would read “having had taken,” which is not a correct verb.",
      ],
    ],
    "Both parts are complete sentences, and they are closely related. A semicolon can join them.",
  ),
  boundary(
    "026",
    "medium",
    "The astronomer Vera Rubin measured how fast stars move around the centers of their galaxies. What she found surprised [_] stars at the edge were moving as fast as those near the middle.",
    "D",
    [
      [
        "her the",
        "Without a mark, “surprised her the stars” runs two sentences together.",
      ],
      ["her: the", null],
      [
        "her; because the",
        "What follows would no longer be a complete sentence, so a semicolon does not fit.",
      ],
      [
        "her, the",
        "Both parts have a subject and a verb, so a comma is not enough between them.",
      ],
    ],
    "The first part is a complete sentence that promises to say what she found. A colon introduces it.",
  ),
  boundary(
    "027",
    "hard",
    "The library at Timbuktu held thousands of handwritten books, on subjects from the stars to the [_] when the city was threatened in 2012, people hid the books in metal boxes and carried them away at night.",
    "B",
    [
      [
        "law,",
        "“When the city was threatened, people hid the books” is a new sentence, and a comma alone cannot join it.",
      ],
      ["law and,", "The comma belongs before “and,” where the first sentence ends."],
      [
        "law; and,",
        "The comma after “and” cuts it off from the sentence that it introduces.",
      ],
      ["law, and", null],
    ],
    "“The library held thousands of books” and “people hid the books” are both complete sentences. A comma with “and” joins them.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "028",
    "medium",
    "The collection of letters between the two scientists, which was found in a trunk and later given to several museums, [_] how much each of them learned from the other.",
    "B",
    [
      ["shows", null],
      ["show", "This is plural, and the subject is “collection.”"],
      ["have shown", "This is plural as well, and “letters” is not the subject."],
      ["showing", "This leaves the sentence without a main verb."],
    ],
    "The subject is “collection,” which is singular. “Letters,” “scientists,” and “museums” stand between it and its verb.",
  ),
  form(
    "029",
    "hard",
    "Hoping to learn how honeybees choose a new home, [_] The bees that find a good hollow come back and dance, and the best places get the longest dances.",
    "C",
    [
      [
        "a small island without trees was chosen by the biologist.",
        "This says that the island was hoping to learn.",
      ],
      ["a biologist took several hives to a small island without trees.", null],
      [
        "several hives were taken to a small island without trees.",
        "This says that the hives were hoping to learn.",
      ],
      [
        "it was on a small island without trees that a biologist put several hives.",
        "The opening phrase must describe the word that follows it, and “it” was not hoping.",
      ],
    ],
    "The opening phrase describes a person who hopes to learn something. So the first words after the comma must name that person.",
  ),
  form(
    "030",
    "medium",
    "By the time the rescue ship reached the island in 1916, Ernest Shackleton’s men [_] there for more than four months, sheltered under two upturned boats.",
    "C",
    [
      ["are waiting", "The text is about 1916, so the present does not fit."],
      ["will have been waiting", "This looks ahead to the future."],
      [
        "have been waiting",
        "This connects the past with the present, but the wait ended in 1916.",
      ],
      ["had been waiting", null],
    ],
    "The wait began before the ship came and was over when it came. “Had been waiting” shows something that was going on before another past event.",
  ),

  // ---------- Transitions ----------
  transition(
    "031",
    "easy",
    "Octopuses have very little to protect their soft bodies. [_] they are masters of hiding. An octopus can change its color and the texture of its skin in less than a second.",
    "C",
    [
      ["Instead of a shell,", null],
      ["For example,", "Hiding is not an example of having little protection."],
      [
        "In other words,",
        "This would introduce the same idea again, and hiding is a new one.",
      ],
      ["In the same way,", "The sentence does not compare two similar things."],
    ],
    "The first sentence says what octopuses lack. The next one says what they have in its place.",
  ),
  transition(
    "032",
    "medium",
    "Early cameras needed people to sit still for several minutes, and few could hold a smile for so long. [_] most faces in photographs from the 1840s look serious.",
    "B",
    [
      [
        "Nevertheless,",
        "The serious faces fit with what comes before and do not go against it.",
      ],
      ["Similarly,", "This is an effect rather than a second case of the same kind."],
      ["As a result,", null],
      ["Meanwhile,", "The sentence is not about something else that was happening."],
    ],
    "People could not smile for minutes at a time, and so the photographs show serious faces. The second sentence is an effect of the first.",
  ),
  transition(
    "033",
    "hard",
    "Engineers have long known that a dam traps the mud that a river carries. The deltas downstream, which need this mud, shrink as a result. Taking down a dam might seem to solve the problem. [_] the mud that has built up behind it may hold poisons from old factories, and letting it all go at once can do harm of another kind.",
    "A",
    [
      ["Therefore,", "The danger does not follow from the hope that removal will help."],
      ["Likewise,", "The text turns to a problem and does not give a similar point."],
      [
        "Specifically,",
        "The sentence does not give details of how removal solves the problem.",
      ],
      ["However,", null],
    ],
    "“Might seem to solve the problem” prepares for a turn. What follows is a reason that removal may not be so simple.",
  ),

  // ---------- Notes ----------
  synthesis(
    "034",
    "easy",
    "introduce Junko Tabei to an audience that has not heard of her",
    notes(
      "Junko Tabei was a Japanese mountain climber.",
      "In 1975, she became the first woman to reach the top of Mount Everest.",
      "She had been buried by an avalanche 12 days before.",
      "She later climbed the highest mountain on every continent.",
      "In 1969, she had started a climbing club for women.",
    ),
    "A",
    [
      [
        "Twelve days before reaching the top of Mount Everest, Tabei had been buried by an avalanche.",
        "This is striking, but it does not say who she was or what was new about her climb.",
      ],
      [
        "Junko Tabei, a Japanese mountain climber, was the first woman to reach the top of Mount Everest.",
        null,
      ],
      [
        "The climbing club that Tabei started was only for women.",
        "This gives one fact and omits who she was.",
      ],
      [
        "Mount Everest, the highest mountain in Asia, was climbed by Tabei in 1975.",
        "This introduces the mountain rather than the climber.",
      ],
    ],
    "For people who do not know her, say who she was and why she matters. This choice does both.",
  ),
  synthesis(
    "035",
    "medium",
    "emphasize a difference between the two bridges",
    notes(
      "The Brooklyn Bridge in New York opened in 1883.",
      "It is held up by thick steel cables that hang between two stone towers.",
      "The Forth Bridge in Scotland opened in 1890.",
      "It is held up by three steel frames that reach out from their supports on both sides.",
      "Both bridges were among the longest in the world when they opened.",
    ),
    "B",
    [
      [
        "The Brooklyn Bridge hangs from steel cables, while the Forth Bridge rests on steel frames that reach out from their supports.",
        null,
      ],
      [
        "Both the Brooklyn Bridge and the Forth Bridge were among the longest in the world when they opened.",
        "This is something that the bridges share.",
      ],
      [
        "The Forth Bridge, which opened in 1890, has three steel frames that reach out from their supports.",
        "This describes only one bridge.",
      ],
      [
        "Steel was used in the Brooklyn Bridge in New York and in the Forth Bridge in Scotland.",
        "This is something that they share as well.",
      ],
    ],
    "“While” sets one way of holding up a bridge against the other.",
  ),
  synthesis(
    "036",
    "hard",
    "present the study’s result and its main limitation",
    notes(
      "Researchers asked whether plants near a window make office workers feel calmer.",
      "They put plants beside the desks of 40 workers in one office for three months.",
      "Afterward, 29 of the 40 said that they felt calmer than before.",
      "There was no group of workers without plants.",
      "Offices often have few windows.",
    ),
    "A",
    [
      [
        "After three months with plants beside their desks, 29 of 40 office workers said that they felt calmer.",
        "This gives the result and omits the limitation.",
      ],
      [
        "The study took place in one office for three months, and it had no group of workers without plants.",
        "This gives limits of the study and omits the result.",
      ],
      [
        "Of 40 workers who were given plants, 29 said that they felt calmer, but no group without plants was studied for comparison.",
        null,
      ],
      [
        "Researchers gave plants to 40 office workers, although offices often have few windows.",
        "This has no result, and the number of windows is not a limitation of the study.",
      ],
    ],
    "The goal has two parts. The answer gives the result, 29 of 40, and the missing group that makes it hard to know what caused the change.",
  ),
];
