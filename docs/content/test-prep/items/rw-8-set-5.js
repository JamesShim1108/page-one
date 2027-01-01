// Fifth Reading and Writing set: Craft and Structure, Information and Ideas, and
// Expression of Ideas, in the skills with the fewest questions. Passages are public
// domain (see ../passages.js). Notes and transition texts are original, and their facts
// are well-established general knowledge.
import {
  FUNCTION,
  MAIN_IDEA,
  PRECISE,
  PURPOSE,
  STRUCTURE,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s5");
const { transition, synthesis } = writingItems("tp-rw-s5");

export const items = [
  // ---------- Words in context ----------
  item(
    "001",
    "words-in-context",
    "medium",
    "maeterlinck-novice",
    PRECISE,
    "C",
    [
      [
        "relief",
        "The novice had expected something wonderful, so a dull sight would not relieve anyone.",
      ],
      ["disappointment", null],
      [
        "admiration",
        "The novice was told to expect marvels, but what appears is only “a confused mass.”",
      ],
      [
        "impatience",
        "The text compares what was promised with what is seen, and nobody is kept waiting.",
      ],
    ],
    "The novice was promised “unparalleled activity” but sees insects that “look more dead than alive.” The feeling that follows when a sight falls short of what was promised is disappointment.",
  ),
  item(
    "002",
    "words-in-context",
    "hard",
    "kepler-gratz",
    PRECISE,
    "D",
    [
      ["vicissitudes", null],
      [
        "privileges",
        "Kepler was called back to his post, but he had first been expelled from it.",
      ],
      [
        "rivalries",
        "The text describes a change of rulers and policy and no contest between scholars.",
      ],
      [
        "accomplishments",
        "The events in the text happen to Kepler, and none of them is something he achieved.",
      ],
    ],
    "Kepler is appointed, expelled, and then recalled. “Vicissitudes” are changes of fortune, good and bad, which fits this series of ups and downs.",
  ),

  // ---------- Text structure and purpose ----------
  item(
    "003",
    "text-structure",
    "medium",
    {
      passageId: "tp-p-darwin-valparaiso",
      underline:
        "A ship doubling the point under sail, appeared as a bright white speck.",
    },
    FUNCTION,
    "A",
    [
      [
        "It identifies the ship that Anson commanded.",
        "Anson is mentioned later, as someone who sailed on an earlier voyage.",
      ],
      [
        "It corrects a mistake about the distance to the bay.",
        "The distance is stated earlier and is not questioned.",
      ],
      [
        "It explains why the air near the coast was so clear.",
        "The sentence describes what could be seen and gives no cause.",
      ],
      ["It gives a second example of how far the author could see.", null],
    ],
    "The first sentence says that the air was so clear that masts could be seen from twenty-six miles away. The underlined sentence adds another distant object that was visible: a ship under sail.",
  ),
  item(
    "004",
    "text-structure",
    "hard",
    "maeterlinck-obeys",
    STRUCTURE,
    "B",
    [
      [
        "It raises a question, traces a chain of causes to answer it, and ends with a broad reflection.",
        null,
      ],
      [
        "It raises a question, compares two possible answers to it, and then chooses the one with more support.",
        "The text follows one line of causes and never weighs two answers against each other.",
      ],
      [
        "It describes an experiment with a hive and then draws a conclusion about how queens are fed.",
        "No experiment is described, and the feeding is reported as a general fact.",
      ],
      [
        "It states a common belief about bees and then presents observations that prove it wrong.",
        "The text begins with a question rather than with a belief that it goes on to reject.",
      ],
    ],
    "The question is “whom does the queen-bee obey?” The answer runs from her food to the workers to the flowers, and then outward to “an unknown power” that rules bees and people alike.",
  ),
  item(
    "005",
    "text-structure",
    "medium",
    "james-cramming",
    PURPOSE,
    "D",
    [
      [
        "To describe the methods that students use when they cram",
        "Cramming is defined in one sentence, but the text concerns whether it works.",
      ],
      [
        "To argue that cramming is dishonest and should be punished",
        "The author says that there is “no moral turpitude in cramming.”",
      ],
      ["To explain why repeated study over time works better than cramming", null],
      [
        "To show teachers how to help students cram more efficiently",
        "The author wants teachers to encourage “continuous application” in its place.",
      ],
    ],
    "James says that crammed facts “can form but few associations,” while the same thing met “on different days, in different contexts” becomes fixed in the mind.",
  ),
  item(
    "006",
    "text-structure",
    "hard",
    "ball-gravity",
    STRUCTURE,
    "A",
    [
      [
        "It presents two theories of gravitation and then explains which of them astronomers accept.",
        "Only one law of gravitation is discussed, and nobody is said to dispute it.",
      ],
      [
        "It presents a common impression, supports it with examples, and then shows its limits.",
        null,
      ],
      [
        "It describes the motions of the moon and the earth and then predicts how they will change.",
        "The motions are examples of strong gravitation, and no change is predicted.",
      ],
      [
        "It asks several questions about gravitation and then admits that they cannot be answered.",
        "The questions make a point about the strength of gravitation, and their answers are plain.",
      ],
    ],
    "The text begins with the idea that gravitation is stupendous, gives the moon and the earth as examples, and then says that the force is very small unless one of the bodies is enormous.",
  ),

  // ---------- Central ideas and details ----------
  item(
    "007",
    "central-ideas",
    "medium",
    "james-memory",
    MAIN_IDEA,
    "C",
    [
      [
        "People with strong memories have learned to connect every subject to every other subject.",
        "The author says that each system of facts is separate and does not describe people with strong memories.",
      ],
      [
        "Memory grows weaker as a person tries to learn more systems of facts.",
        "The author says that a second system does not help the first, and he never says that it does harm.",
      ],
      [
        "Learning in one subject strengthens memory in general and so helps with other subjects.",
        "This is the view that the author rejects, because another system has no “cues” to offer.",
      ],
      [
        "Memory for a fact depends on its links to related facts and not on one general ability.",
        null,
      ],
    ],
    "James replaces a single “faculty of memory” with many. A fact is held by the associates “within its own system exclusively,” so knowledge in another system does not help.",
  ),
  item(
    "008",
    "central-ideas",
    "easy",
    "cather-oration",
    "According to the text, why was Mrs. Harling surprised?",
    "B",
    [
      [
        "Jim looked at her during most of the speech.",
        "Jim did look at her, but she does not mention it.",
      ],
      [
        "Jim repeated ideas that he had read in books.",
        "She says the opposite: “You didn’t get that speech out of books.”",
      ],
      ["Jim’s speech was better than she had expected.", null],
      [
        "Jim had decided to give a speech at the last minute.",
        "Nothing in the text says when Jim decided to speak.",
      ],
    ],
    "Mrs. Harling tells Jim, “I didn’t believe you could do as well as that.”",
  ),
  item(
    "009",
    "central-ideas",
    "easy",
    "darwin-potatoes",
    "According to the text, why did the potatoes stay hard?",
    "D",
    [
      ["The water boiled at a lower temperature than it does at lower elevations.", null],
      [
        "The potatoes were taken out of the water after only a few minutes.",
        "They were in boiling water “for some hours,” and then were left on the fire all night.",
      ],
      [
        "The fire went out during the night, so the water cooled.",
        "The pot “was left on the fire all night” and was boiled again in the morning.",
      ],
      [
        "The pot was new and had not been used for cooking before.",
        "This is what the companions believed, and Darwin treats it as a joke.",
      ],
    ],
    "Darwin says that because of “the diminished pressure of the atmosphere,” water boiled at a lower temperature, and “hence the potatoes . . . were nearly as hard as ever.”",
  ),
  item(
    "010",
    "central-ideas",
    "medium",
    "ball-moonmap",
    MAIN_IDEA,
    "A",
    [
      [
        "Maps of Africa and Australia contain many errors that astronomers have noticed.",
        "The text mentions blank spaces on those maps rather than errors.",
      ],
      [
        "The surface of the moon is known more completely than parts of the earth are.",
        null,
      ],
      [
        "The moon has fewer large features than the earth, so it is easier to map.",
        "The text does not compare the number of features or say that the moon was easy to map.",
      ],
      [
        "Geographers should use the methods of astronomers to explore the interior of Africa.",
        "The text compares what the two groups know and gives no advice.",
      ],
    ],
    "The author contrasts maps that have “large blank spaces” with a map of the moon that has none, and says that astronomers know the moon better than geographers know the interior of Africa.",
  ),

  // ---------- Cross-text connections ----------
  item(
    "011",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-darwin-earthquake", "tp-p-james-habits"] },
    "Based on the texts, how would James (Text 2) most likely respond to Darwin’s explanation of the panic described in Text 1?",
    "A",
    [
      [
        "He would doubt it, because he believes that habits are formed only by bad behavior.",
        "James says that people wrongly think only of bad habits, and that “our virtues are habits as much as our vices.”",
      ],
      [
        "He would agree with it, because he believes that fear is a virtue that people should develop.",
        "James lists courage as a habit worth having and says nothing in favor of fear.",
      ],
      [
        "He would agree with it, because he believes that courage, like other virtues, comes from habit.",
        null,
      ],
      [
        "He would doubt it, because he believes that people cannot change the lives they are destined to have.",
        "James says that habits carry people toward their destiny, so habits are what shape it.",
      ],
    ],
    "Darwin credits the panic partly to “a want of habit in governing their fear.” James names a “courage-habit” and says that virtues are habits, so he would find it reasonable that people who had not practiced courage would panic.",
  ),

  // ---------- Rhetorical synthesis ----------
  synthesis(
    "012",
    "easy",
    "introduce Gwendolyn Brooks to an audience unfamiliar with her",
    notes(
      "Gwendolyn Brooks (1917–2000) was an American poet.",
      "She spent most of her life in Chicago.",
      "Many of her poems portray everyday life in the city’s Black neighborhoods.",
      "In 1950, she became the first Black writer to win a Pulitzer Prize.",
      "She won the prize for her book Annie Allen.",
    ),
    "D",
    [
      [
        "Gwendolyn Brooks, an American poet who portrayed life in Chicago’s Black neighborhoods, was the first Black writer to win a Pulitzer Prize.",
        null,
      ],
      [
        "Annie Allen won a Pulitzer Prize in 1950.",
        "This names the book rather than the poet who wrote it.",
      ],
      [
        "Like many other writers, Brooks spent most of her life in one city, and that city appears in many of the poems that she published during her career.",
        "This does not say who Brooks was or why she matters, and it omits her first name.",
      ],
      [
        "Brooks’s 1950 prize was for Annie Allen, which came out before many of her other poems.",
        "This assumes that the audience already knows who Brooks was.",
      ],
    ],
    "An introduction for people who do not know Brooks should say who she was and why she is important. Only this choice does both.",
  ),
  synthesis(
    "013",
    "medium",
    "emphasize a difference in how the two canals work",
    notes(
      "The Suez Canal opened in 1869.",
      "It connects the Mediterranean Sea and the Red Sea.",
      "It has no locks, because the seas at its two ends are at nearly the same level.",
      "The Panama Canal opened in 1914.",
      "It connects the Atlantic and Pacific Oceans.",
      "Its locks lift ships up to a lake and then lower them again.",
    ),
    "D",
    [
      [
        "The Suez Canal opened in 1869, whereas the Panama Canal did not open until 1914.",
        "This is a difference in age rather than in how the canals work.",
      ],
      [
        "Both the Suez Canal and the Panama Canal let ships pass from one large body of water to another.",
        "This is a similarity.",
      ],
      [
        "Ships are lifted and lowered by locks in the Panama Canal, while the Suez Canal needs no locks.",
        null,
      ],
      [
        "The Panama Canal joins two oceans, but the Suez Canal joins the Mediterranean Sea and the Red Sea.",
        "This is a difference in what the canals connect.",
      ],
    ],
    "The goal has two parts: a difference, and one about how the canals work. The locks are the only working part that the notes contrast.",
  ),
  synthesis(
    "014",
    "medium",
    "present the conclusion that John Snow reached",
    notes(
      "In 1854, cholera broke out in the Soho district of London.",
      "Many doctors believed that bad air spread the disease.",
      "The physician John Snow marked the locations of cholera deaths on a map.",
      "Most of the deaths were near a water pump on Broad Street.",
      "Snow concluded that contaminated water was spreading the disease.",
    ),
    "B",
    [
      [
        "In 1854, many doctors in London believed that bad air spread cholera.",
        "This is the view of other doctors, which Snow came to reject.",
      ],
      [
        "John Snow found that most cholera deaths in Soho had occurred near one water pump.",
        "This is the evidence that led to his conclusion.",
      ],
      [
        "To study the 1854 outbreak, John Snow marked cholera deaths on a map of Soho.",
        "This describes his method.",
      ],
      [
        "John Snow determined that the 1854 cholera outbreak in Soho was spread by contaminated water.",
        null,
      ],
    ],
    "A conclusion is what the researcher decided the evidence showed. For Snow, it was that contaminated water spread cholera.",
  ),
  synthesis(
    "015",
    "hard",
    "explain why the panels of the series are divided between two museums",
    notes(
      "Jacob Lawrence was an American painter.",
      "In 1941, he completed The Migration Series, a set of 60 panels.",
      "The panels tell the story of Black Americans who moved from the rural South to the North.",
      "The Museum of Modern Art and the Phillips Collection both wanted to buy the series.",
      "They agreed that one would buy the even-numbered panels and the other the odd-numbered ones.",
    ),
    "C",
    [
      [
        "The 60 panels of Jacob Lawrence’s The Migration Series tell the story of Black Americans who moved from the rural South to the North.",
        "This describes what the series shows and does not mention the museums.",
      ],
      [
        "The panels of The Migration Series are held by two museums because both wanted to buy the series and agreed to split it.",
        null,
      ],
      [
        "The Museum of Modern Art and the Phillips Collection each hold half of the panels of The Migration Series, a set of 60 completed in 1941.",
        "This says that the panels are divided but gives no reason.",
      ],
      [
        "Jacob Lawrence completed The Migration Series in 1941, and its panels are numbered from 1 to 60.",
        "The numbering is how the panels were split rather than why.",
      ],
    ],
    "The goal asks for a reason. Both museums wanted the series, so they agreed to share it.",
  ),
  synthesis(
    "016",
    "hard",
    "make a generalization about plants and support it with a specific example",
    notes(
      "Plants do not have muscles or nerves.",
      "Some plants move quickly when they are touched.",
      "The Venus flytrap snaps its leaves shut when an insect brushes the hairs inside.",
      "The sensitive plant folds its leaflets when it is touched.",
      "Folding may discourage animals from eating the plant.",
    ),
    "B",
    [
      [
        "Some plants move quickly when touched: the Venus flytrap, for instance, snaps shut when an insect brushes its hairs.",
        null,
      ],
      [
        "The Venus flytrap snaps its leaves shut, and the sensitive plant folds its leaflets.",
        "This gives two examples but does not state what they show about plants.",
      ],
      [
        "Plants have no muscles or nerves, yet some plants can move quickly when they are touched.",
        "This states a generalization but gives no example.",
      ],
      [
        "When it is touched, the sensitive plant quickly folds its leaflets, which may keep hungry animals from eating the plant.",
        "This is about one plant and makes no general statement.",
      ],
    ],
    "The goal has two parts. This choice makes a statement about some plants in general and then supports it with the flytrap.",
  ),

  // ---------- Transitions ----------
  transition(
    "017",
    "easy",
    "The bones in a bat’s wing match the bones in a human hand, although the bat’s finger bones are much longer. [_] a whale’s flipper contains finger bones, hidden beneath smooth skin.",
    "A",
    [
      ["As a result,", "The whale’s flipper is not caused by the bat’s wing."],
      ["Instead,", "The whale does not replace the bat’s case or contradict it."],
      ["Similarly,", null],
      ["Nevertheless,", "The second sentence agrees with the pattern in the first."],
    ],
    "Both sentences describe an animal whose limb contains finger bones like those of a hand. “Similarly” adds a matching case.",
  ),
  transition(
    "018",
    "medium",
    "Since 1967, the length of a second has been defined by the vibrations of cesium atoms. [_] it had been based on the motion of the earth, which is not perfectly regular.",
    "C",
    [
      [
        "In particular,",
        "The second sentence describes an older definition rather than a detail of the new one.",
      ],
      ["Consequently,", "The older definition did not result from the newer one."],
      ["Since then,", "The phrase “had been based” refers to a time before 1967."],
      ["Before then,", null],
    ],
    "The verb “had been based” places the second sentence earlier in time than 1967. “Before then” marks that step back.",
  ),
  transition(
    "019",
    "hard",
    "The library’s new scanner can copy an entire rare book in an hour, a job that once took a full day. [_] some volumes are so fragile that a person must still photograph them by hand, one page at a time.",
    "C",
    [
      ["Even so,", null],
      ["That is,", "The second sentence does not restate the first in other words."],
      [
        "Moreover,",
        "The second sentence limits the scanner’s usefulness and does not add to it.",
      ],
      [
        "Accordingly,",
        "The need to work by hand does not follow from the scanner’s speed.",
      ],
    ],
    "The first sentence praises the scanner. The second gives a case that it cannot handle, so the transition must concede the first point and then turn: “even so.”",
  ),
  transition(
    "020",
    "medium",
    "In the 1860s, workers for the Central Pacific Railroad laid track eastward from Sacramento, California. [_] workers for the Union Pacific were building westward from Nebraska. The two lines met in Utah in 1869.",
    "B",
    [
      [
        "In conclusion,",
        "The second sentence reports a new fact and does not sum up the first.",
      ],
      [
        "Afterward,",
        "The lines met in the middle, so the two companies were building in the same years.",
      ],
      [
        "For example,",
        "The Union Pacific’s work is not an example of the Central Pacific’s.",
      ],
      ["At the same time,", null],
    ],
    "The two crews worked toward each other during the same years. “At the same time” shows that the actions overlap.",
  ),
];
