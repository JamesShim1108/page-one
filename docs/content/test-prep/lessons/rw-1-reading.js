// Lessons for Information and Ideas and for Craft and Structure. The short readings were
// written by Page One for these lessons.
import {
  check,
  example,
  lesson,
  order,
  pair,
  part,
  reading,
  sort,
  table,
} from "./kit.js";

export const lessons = [
  lesson("rw-central-ideas", {
    minutes: 7,
    lead: "Each reading question has one short text, usually under 150 words. The skill is to see what the whole text is for, and to find a detail without rereading everything.",
    parts: [
      part(
        "Every sentence has a job.",
        [
          "A main idea is the point that the other sentences help with. To find it, ask of each sentence: is this the point, or is it here to support, explain, or set up the point?",
          reading(
            "Octopuses have no bones, so they rarely leave fossils. For years, that left scientists guessing about their past. Then a few rare finds, pressed flat in fine limestone, showed bodies in surprising detail. Those fossils now anchor much of what is known about how octopuses changed over time.",
          ),
          sort(
            "What is each sentence doing?",
            "Use the reading above.",
            ["Sets up a problem", "Gives the main point"],
            [
              [
                "Octopuses have no bones, so they rarely leave fossils.",
                0,
                "It explains why the evidence is so thin.",
              ],
              [
                "For years, that left scientists guessing.",
                0,
                "It says what the problem led to.",
              ],
              [
                "Those fossils now anchor much of what is known.",
                1,
                "Everything before it leads here.",
              ],
              [
                "A few rare finds showed bodies in detail.",
                1,
                "This is the turn that solves the problem, so it is half of the point.",
              ],
            ],
          ),
        ],
        check(
          "Which choice best states the main idea of the text about octopuses?",
          [
            [
              "Octopuses are difficult to study because they have no bones",
              "This covers the first two sentences and leaves out the finds.",
            ],
            [
              "A small number of detailed fossils taught scientists much about the octopus’s past",
              null,
            ],
            [
              "Fine limestone preserves animals better than any other rock",
              "The text never compares limestone with other rock.",
            ],
          ],
          "It covers both the problem (rare fossils) and what solved it.",
        ),
      ),
      part(
        "Three wrong answers you will see every time.",
        [
          "Wrong answers are built in a few common ways. Name the kind, and it stops being tempting.",
          table(
            "How a main-idea choice goes wrong",
            ["Kind", "What it does", "How to catch it"],
            [
              [
                "Too narrow",
                "States one detail that is true",
                "Ask what the other sentences are for",
              ],
              [
                "Too broad",
                "Says more than the text did",
                "Look for “all,” “most,” “best,” “only”",
              ],
              [
                "Off to the side",
                "Uses words from the text for a new idea",
                "Find the sentence that says it. There is none",
              ],
            ],
          ),
        ],
        check(
          "A text describes how one library lends tools, and says that borrowing has doubled. Which choice is too broad?",
          [
            ["Libraries everywhere should lend tools", null],
            [
              "One library’s tool lending has become more popular",
              "This says exactly as much as the text does.",
            ],
            [
              "A library lends tools as well as books",
              "This is narrow, but it does not claim more than the text.",
            ],
          ],
          "The text is about one library and never says what others should do.",
        ),
      ),
      part(
        "Detail questions: go back and point.",
        [
          "When a question says “according to the text,” the answer is stated. Do not work from memory. Find the sentence, put your finger on it, and choose the option that says the same thing in other words.",
          example(
            "Point to it",
            "The bakery opened at four each morning, though its first customers rarely came before six. The owner used the quiet hours to test new recipes.\nAccording to the text, why did the owner value the early hours?",
            [
              [
                "Name what you need.",
                "A reason. Look for what the owner did with that time.",
              ],
              ["Point.", "“used the quiet hours to test new recipes”"],
              [
                "Say it in other words.",
                "She could try new things before customers came.",
              ],
              [
                "Reject the near miss.",
                "“She served her first customers then” is wrong, because they came at six.",
              ],
            ],
          ),
        ],
        check(
          "In the bakery text, when did customers usually begin to arrive?",
          [
            ["At about four", "That is when the bakery opened."],
            ["The text does not say", "The first sentence says it. Look for “rarely.”"],
            ["At about six or later", null],
          ],
          "They “rarely came before six.”",
        ),
      ),
    ],
    recap: [
      "Say the point in eight words before you read the choices.",
      "Too narrow, too broad, off to the side: name the wrong ones.",
      "For a detail, put your finger on the sentence.",
    ],
  }),

  lesson("rw-command-of-evidence", {
    minutes: 8,
    lead: "You get a claim and four findings, quotations, or readings of a graph. All four may be true. Only one does the job.",
    parts: [
      part(
        "Take the claim apart.",
        [
          "A claim links two things. Before you look at the choices, name both. Evidence has to touch both of them, and in the right direction.",
          example(
            "Two parts",
            "Claim: Bees visit a garden more often when its flowers bloom at different times.",
            [
              ["Name the first part.", "Flowers that bloom at different times"],
              ["Name the second part.", "More visits from bees"],
              [
                "Picture good evidence.",
                "A comparison: one garden with mixed bloom times, one without, and a count of bees in each.",
              ],
              [
                "Now read the choices.",
                "Look for that comparison. Skip anything about honey, color, or garden size.",
              ],
            ],
          ),
        ],
        check(
          "Which finding would best support the claim about bees?",
          [
            [
              "Gardens with staggered blooms had twice as many bee visits as gardens that bloomed all at once",
              null,
            ],
            [
              "Bees can see colors that people cannot",
              "This is about bees, but it says nothing about bloom times.",
            ],
            [
              "Gardens with staggered blooms needed less water",
              "This has the first part, but not the visits.",
            ],
          ],
          "It compares the two kinds of garden and counts the visits, so it touches both parts.",
        ),
      ),
      part(
        "Support, weaken, or neither.",
        [
          "Some questions ask for evidence that would weaken the claim. The same rule holds: it has to touch both parts, and this time it points the other way.",
          sort(
            "What does it do to the claim?",
            "Claim: Reading on paper leads to better recall than reading on a screen.",
            ["Supports", "Weakens", "Neither"],
            [
              [
                "Paper readers remembered more facts than screen readers did",
                0,
                "It links paper to better recall.",
              ],
              [
                "Both groups recalled the same number of facts",
                1,
                "If the claim were true, paper readers would recall more.",
              ],
              [
                "Most students say that they prefer paper",
                2,
                "A preference is not recall.",
              ],
              ["Screen readers finished sooner", 2, "Speed is not recall."],
              [
                "Screen readers scored higher on a memory quiz",
                1,
                "This is the opposite of the claim.",
              ],
              [
                "When paper readers switched to screens, they recalled less",
                0,
                "The same people did worse on screens.",
              ],
            ],
          ),
        ],
        check(
          "Claim: The new crosswalk made the street safer. Which finding would weaken it?",
          [
            [
              "Drivers say that the crosswalk is easy to see",
              "This hints at safety. It does not weaken the claim.",
            ],
            [
              "The crosswalk cost less than expected",
              "Cost has nothing to do with safety.",
            ],
            [
              "There were as many accidents in the year after it was built as in the year before",
              null,
            ],
          ],
          "A safer street should have fewer accidents, and this one did not.",
        ),
      ),
      part(
        "Quotations from literature.",
        [
          "With a story or a poem, the claim is about a character or a feeling. Choose the lines that show it, even if they do not use the same word. Do not choose lines only because they share a word with the claim.",
          pair(
            "Claim: Ada hides her worry.\n“Ada worried about the harvest every year.”",
            "It has the word worry, but nothing is hidden.",
            "Claim: Ada hides her worry.\n“Ada laughed, and folded the letter small before anyone could ask.”",
            "The laugh and the folded letter show that she is hiding something.",
          ),
        ],
        check(
          "Claim: The narrator finds the city lonely. Which line best shows this?",
          [
            [
              "“The city had more than two million people.”",
              "This gives a size and not a feeling.",
            ],
            ["“I passed a thousand faces, and not one turned toward mine.”", null],
            [
              "“I had come to the city alone, on purpose, and I was glad.”",
              "It says “alone,” but the narrator is glad.",
            ],
          ],
          "It shows the narrator unseen in a crowd, which is loneliness without the word.",
        ),
      ),
      part(
        "Tables and graphs.",
        [
          "The graph may hold thirty numbers, and you need two or three. Let the sentence tell you which ones. Then check the choice for accuracy, and check that it finishes the sentence’s point.",
          table(
            "Books borrowed at a school library (made up for practice)",
            ["Year", "Printed books", "Audiobooks"],
            [
              ["2022", "900", "100"],
              ["2023", "880", "240"],
              ["2024", "870", "410"],
            ],
          ),
          "Suppose the text says: “Audiobooks did not replace printed books. They added to them.” You need two facts: printed books hardly changed, and audiobooks grew.",
        ],
        check(
          "Which choice best completes the example? “From 2022 to 2024, …”",
          [
            [
              "audiobooks grew from 100 to 410",
              "This is true, but it leaves out printed books, so it does not show that they were not replaced.",
            ],
            [
              "printed books fell from 900 to 870",
              "This is true, but alone it sounds like the opposite of the point.",
            ],
            ["audiobooks rose by 310 while printed books fell by only 30", null],
          ],
          "It has both facts, so it shows growth with almost no loss.",
        ),
      ),
    ],
    recap: [
      "Name both parts of the claim first.",
      "True is not enough. The evidence must touch both parts.",
      "On a graph, let the sentence tell you which numbers matter.",
    ],
  }),

  lesson("rw-inferences", {
    minutes: 6,
    lead: "The text ends with a blank, and you supply the last step. It feels like guessing. It is closer to arithmetic: the facts are given, and one conclusion follows.",
    parts: [
      part(
        "Add up the facts.",
        [
          "List what you know in the order it is given. Then ask what must be true if every line is true. The best answer needs no new fact.",
          example(
            "Add them up",
            "A museum’s old map shows a river west of the town. Letters from 1820 say that the river ran along the town’s eastern edge. The map has no date, but its paper was made after 1850.",
            [
              ["Fact 1.", "In 1820, the river was east of the town."],
              ["Fact 2.", "On the map, the river is west of the town."],
              ["Fact 3.", "The map was made after 1850."],
              [
                "So…",
                "between 1820 and the time of the map, the river may have changed its course. That uses all three facts and adds nothing.",
              ],
            ],
          ),
        ],
        check(
          "Why is “the letters were written by someone who had never seen the river” a poor conclusion here?",
          [
            ["It contradicts the map", "It fits the map. The trouble is somewhere else."],
            ["Nothing in the text is about who wrote the letters", null],
            ["It is too careful", "It is not careful at all. It makes up a reason."],
          ],
          "It needs a new fact. The dates already explain the difference with no guess about the writer.",
        ),
      ),
      part(
        "Choose the smallest step.",
        [
          "If two choices seem possible, take the one that claims less. Words such as may, some, and likely are easy to defend. Words such as all, never, and only are hard to defend.",
          sort(
            "Small step, or leap?",
            "Fact: In one study, birds near a noisy road sang at a higher pitch than birds in a quiet forest.",
            ["A small step", "A leap"],
            [
              ["Noise may affect how some birds sing", 0, "It says “may” and “some.”"],
              [
                "All birds change their songs in cities",
                1,
                "One study of some birds cannot show “all.”",
              ],
              [
                "The birds by the road could be adjusting to be heard",
                0,
                "“Could be” leaves room for other reasons.",
              ],
              [
                "Forest birds are unable to sing high notes",
                1,
                "They sang lower. That does not mean that they cannot sing higher.",
              ],
              [
                "Road noise is the only thing that shapes birdsong",
                1,
                "“Only” rules out everything else.",
              ],
            ],
          ),
        ],
        check(
          "Fact: A plant that grew poorly in shade recovered within a week after it was moved to a window. What follows?",
          [
            ["The plant may have needed more light", null],
            [
              "Every plant needs direct sun",
              "One plant cannot tell you about every plant.",
            ],
            ["The soil in the first spot was poor", "Nothing was said about soil."],
          ],
          "Light is the one thing the text says changed, and “may” keeps the claim small.",
        ),
      ),
      part(
        "Follow the direction.",
        [
          "Many of these texts run on a turn: something was expected, and something else happened. The blank explains the gap. Watch for however, but, and yet. They tell you which way the answer goes.",
          order(
            "Build the reasoning",
            "Put these sentences in an order that leads to a conclusion.",
            [
              "Coins usually stay close to the place where they were made.",
              "But coins from one coastal town have turned up in villages far inland.",
              "The villages had salt from the same coast.",
              "So the town and the villages probably traded with each other.",
            ],
            "First comes what is normal, then what is surprising, then a second clue, and last the smallest explanation that fits.",
          ),
        ],
        check(
          "“Owls hunt mostly at night. Yet the owls on this island hunt at noon. The island’s mice are active only in daylight. This suggests that the owls ______”",
          [
            [
              "have lost the ability to see at night",
              "Nothing was said about their eyesight.",
            ],
            ["came to the island recently", "Nothing was said about when they came."],
            ["may have changed their hours to match their food", null],
          ],
          "The mice are the clue. They are out in the day, and so are the owls.",
        ),
      ),
    ],
    recap: [
      "List the facts. Use them all, and add none.",
      "Between two choices, take the smaller claim.",
      "But, yet, and however tell you which way the answer goes.",
    ],
  }),

  lesson("rw-words-in-context", {
    minutes: 7,
    lead: "These come first in every module. The sentence always has a clue that proves the answer, so you are reading more than you are remembering definitions.",
    parts: [
      part(
        "Make your own word first.",
        [
          "Cover the choices. Read the text and put a plain word of your own in the blank. Then look for the choice that is closest. This keeps four fancy words from pulling you around.",
          example(
            "Your word, then theirs",
            "The two reports were nearly ______: they used the same data, the same charts, and even the same title.",
            [
              ["Find the clue.", "After the colon, “the same” appears three times."],
              ["Say your own word.", "“the same”"],
              ["Compare the choices.", "identical, persuasive, lengthy, accurate"],
              [
                "Match.",
                "“Identical” means the same. The others could describe a report, but nothing here points to them.",
              ],
            ],
          ),
        ],
        check(
          "“The trail was so ______ that even experienced hikers needed a map to follow it.” Which word fits best?",
          [
            ["scenic", "A beautiful trail does not need a map."],
            ["faint", null],
            ["popular", "A popular trail would be easy to follow."],
          ],
          "The clue is that people could not follow it, so the trail was hard to see.",
        ),
      ),
      part(
        "Four kinds of clue.",
        [
          sort(
            "Which kind of clue is it?",
            "Look at how the sentence points to the missing word.",
            ["Restates it", "Contrasts with it", "Gives a cause or result"],
            [
              [
                "Her answer was ______: just three words.",
                0,
                "The colon explains the word. It means short.",
              ],
              [
                "Although usually talkative, he was ______ all evening.",
                1,
                "“Although” turns it around. It means quiet.",
              ],
              [
                "The bridge was so ______ that it was closed at once.",
                2,
                "The result tells you that it was unsafe.",
              ],
              [
                "Unlike his ______ brother, Omar planned every detail.",
                1,
                "“Unlike” makes it the opposite of careful.",
              ],
              [
                "The soup was ______, with almost no flavor at all.",
                0,
                "The end of the sentence says what it means.",
              ],
              [
                "Because the evidence was ______, the judge ended the case.",
                2,
                "The result tells you that it was weak.",
              ],
            ],
          ),
          "Colons and dashes usually restate. Although, unlike, but, and rather than contrast. So, because, and therefore show cause and result.",
        ],
        check(
          "“Rather than ______ the new rule, the coach explained why it would help the team.” Which word fits best?",
          [
            [
              "defending",
              "Explaining why it helps is defending it. You need a contrast.",
            ],
            ["announcing", "This does not contrast with explaining."],
            ["criticizing", null],
          ],
          "“Rather than” calls for the opposite of explaining why the rule helps.",
        ),
      ),
      part(
        "Common words with a second meaning.",
        [
          "The test likes ordinary words used in a less ordinary way. Never answer from the meaning you know best. Put each choice back into the sentence.",
          table(
            "Words that change jobs",
            ["Word", "You may think of", "In a formal text"],
            [
              ["qualify", "meet the standard", "limit or soften a claim"],
              ["reservation", "a booked table", "a doubt"],
              ["measured", "sized with a tool", "calm and careful"],
              ["novel", "a long book", "new"],
              ["yield", "let someone pass", "produce"],
              ["check", "look at", "hold back or limit"],
            ],
          ),
        ],
        check(
          "“She supported the plan with one reservation: its cost.” What does “reservation” mean here?",
          [
            ["A doubt", null],
            ["A booking", "That is the everyday meaning. A cost is not a booking."],
            ["A reward", "The cost is a worry and not a benefit."],
          ],
          "The colon says what it was: the cost worried her.",
        ),
      ),
    ],
    recap: [
      "Cover the choices and say your own word.",
      "Find the clue: restates, contrasts, or shows cause.",
      "Do not trust the meaning that comes to mind first.",
    ],
  }),

  lesson("rw-text-structure", {
    minutes: 7,
    lead: "These questions ask what a text is doing, not what it is saying. You will label the job of each sentence and choose the answer with the right verb.",
    parts: [
      part(
        "Saying and doing.",
        [
          "“Bats sleep in the day” is what a sentence says. “It gives background” is what it does. Purpose and structure questions are always about the second one.",
          table(
            "Common jobs",
            ["Job", "What it looks like"],
            [
              ["Introduces a topic", "General facts before the main point"],
              ["Makes a claim", "Something that a person could disagree with"],
              ["Gives an example", "One case, often after “for instance”"],
              ["Raises an objection", "“Some argue,” “but critics”"],
              ["Explains a cause", "Why or how something happened"],
              ["Draws a conclusion", "What the earlier sentences add up to"],
            ],
          ),
        ],
        check(
          "“Many people think that deserts are always hot. The Gobi, however, has freezing winters.” What does the second sentence do?",
          [
            ["It describes the Gobi’s plants", "It says nothing about plants."],
            ["It corrects a common belief", null],
            ["It explains why deserts are hot", "It shows that a desert can be cold."],
          ],
          "“However” turns against what many people think, and the Gobi is the counterexample.",
        ),
      ),
      part(
        "Map a whole text.",
        [
          reading(
            "For a century, a certain blue pigment was thought to be lost. Painters had described it, but no recipe survived. In a recent project, chemists heated copper and sand in different amounts until one mixture matched the old descriptions. The result does not prove that ancient workers used this method, but it shows that they could have.",
          ),
          order(
            "Put the jobs in order",
            "Which job comes first in the text above?",
            [
              "Presents a mystery",
              "Says why it was hard to solve",
              "Describes an experiment",
              "Says what the experiment does and does not show",
            ],
            "An overall-structure answer lists these jobs in the same order. If a choice has them in another order, it is wrong.",
          ),
        ],
        check(
          "Which choice best describes the overall structure of that text?",
          [
            ["It describes a problem and then an effort to solve it", null],
            [
              "It compares two ancient recipes",
              "No recipe survived, so there is nothing to compare.",
            ],
            [
              "It makes a claim and then rejects it",
              "The last sentence limits the result. It does not reject it.",
            ],
          ],
          "The lost pigment is the problem, and the chemists’ project is the effort.",
        ),
      ),
      part(
        "Check the verb first.",
        [
          "Choices for these questions begin with a verb: to argue, to describe, to criticize, to compare. The verb alone removes about half of them.",
          sort(
            "Does the text do this?",
            "Think about the text on the blue pigment.",
            ["Yes", "No"],
            [
              ["Describe", 0, "It tells what chemists did."],
              ["Criticize", 1, "It finds no fault with anyone."],
              ["Explain", 0, "It says what the result shows and does not show."],
              ["Celebrate", 1, "The tone is careful, not excited."],
              ["Argue against a theory", 1, "No theory is attacked."],
            ],
          ),
          [
            "Underlined sentences",
            "If the question asks about one underlined sentence, read the one before it and the one after it. The job is about how it connects them.",
          ],
        ],
        check(
          "A text explains how a tax works, with no opinion. Which purpose can you reject by the verb alone?",
          [
            [
              "To describe how a tax is collected",
              "Describing fits a text with no opinion.",
            ],
            [
              "To explain the steps in a process",
              "Explaining fits a text with no opinion.",
            ],
            ["To argue that a tax is unfair", null],
          ],
          "A text with no opinion does not argue.",
        ),
      ),
    ],
    recap: [
      "Ask what the sentence does, not what it says.",
      "Label the jobs in order, and then match the order.",
      "Check the verb in each choice first.",
    ],
  }),

  lesson("rw-cross-text", {
    minutes: 7,
    lead: "Two short texts on one topic, and one question about how they relate. There are only a few on a test, and a simple note after each text makes them some of the more predictable ones.",
    parts: [
      part(
        "One note for each text.",
        [
          "Stop after Text 1 and write its claim in about five words. Then read Text 2 with one question in mind: what would this author say about that claim?",
          reading(
            "Text 1: Homework builds discipline. Students who do some every night learn to plan their time, and that habit lasts.",
          ),
          reading(
            "Text 2: Homework can teach planning, but only when there is a reasonable amount of it. Past two hours a night, students stop planning and start copying.",
          ),
          example("Take the notes", "Use the two texts above.", [
            ["Text 1, in five words.", "Homework teaches lasting planning habits"],
            ["Text 2, about that claim.", "True, but only up to a point"],
            [
              "Name the relationship.",
              "Text 2 agrees and adds a limit. It is not a full disagreement.",
            ],
          ]),
        ],
        check(
          "How would the author of Text 2 most likely respond to the claim in Text 1?",
          [
            [
              "By saying that homework has no value",
              "Text 2 says that it can teach planning.",
            ],
            ["By agreeing, but adding that too much homework undoes the benefit", null],
            ["By saying that discipline cannot be taught", "Text 2 never says this."],
          ],
          "The word “but” brings in the limit: only a reasonable amount.",
        ),
      ),
      part(
        "Four ways two texts relate.",
        [
          sort(
            "Name the relationship",
            "Text 1 says that city parks lower stress. What does each Text 2 do?",
            ["Agrees", "Disagrees", "Adds a condition"],
            [
              [
                "People in the study slept better after walks in the park.",
                0,
                "It is more evidence on the same side.",
              ],
              [
                "Parks help only when people feel safe in them.",
                2,
                "It is true under one condition.",
              ],
              [
                "Stress fell just as much for people who stayed home.",
                1,
                "If so, the park did nothing.",
              ],
              [
                "The effect is real, but it fades within an hour.",
                2,
                "It agrees and then limits how long.",
              ],
              [
                "The study’s park visitors were already less stressed.",
                1,
                "It gives another reason for the result.",
              ],
            ],
          ),
          "Complete agreement is rare on the test, and so is complete disagreement. Expect “yes, but.”",
        ],
        check(
          "Text 1: “The new drug works.” Text 2: “The drug was tested on only 12 people.” How are they related?",
          [
            ["Text 2 questions how strong the evidence for Text 1 is", null],
            [
              "Text 2 proves that Text 1 is false",
              "A small test is weak evidence. It does not show that the drug fails.",
            ],
            [
              "Text 2 gives an example of Text 1",
              "It points to a weakness, not an example.",
            ],
          ],
          "Twelve people is a small number, so the claim may be too confident.",
        ),
      ),
      part(
        "Keep the authors apart.",
        [
          "The most tempting wrong choice has a real idea from one text and gives it to the other author. When you have picked an answer, point to the line in the correct text.",
          pair(
            "“The author of Text 2 would say that homework builds a habit that lasts.”",
            "That is Text 1’s idea. Text 2 never says that the habit lasts.",
            "“The author of Text 2 would say that the benefit depends on the amount.”",
            "Point to it: “only when there is a reasonable amount of it.”",
          ),
        ],
        check(
          "Both homework texts would agree with which statement?",
          [
            ["More homework is always better", "Text 2 sets a limit at two hours."],
            ["Homework often leads to copying", "Only Text 2 mentions copying."],
            ["Homework can help students learn to plan", null],
          ],
          "Text 1 says that students “learn to plan,” and Text 2 says that homework “can teach planning.”",
        ),
      ),
    ],
    recap: [
      "Write a five-word note after Text 1.",
      "Expect “yes, but” more than a full disagreement.",
      "Point to the line, and make sure that it is in the right text.",
    ],
  }),
];
