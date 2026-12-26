// Lessons for Expression of Ideas and for Standard English Conventions. The sentences were
// written by Page One for these lessons.
import { check, example, lesson, pair, part, sort, table } from "./kit.js";

export const lessons = [
  lesson("rw-rhetorical-synthesis", {
    minutes: 6,
    lead: "You see a list of notes and a goal. The notes are long, and the goal is short. Read the goal first, and these become some of the fastest points in the section.",
    parts: [
      part(
        "The goal is the question.",
        [
          "Every question of this kind says, “The student wants to…” Everything after those words is a checklist. Break it into parts, and the right answer has every part.",
          example(
            "Make a checklist",
            "“The student wants to compare the lengths of the two bridges.”",
            [
              ["Part 1.", "“compare”: the answer must put two things side by side."],
              ["Part 2.", "“lengths”: it must be about length, not age or cost."],
              ["Part 3.", "“the two bridges”: both have to be there."],
              [
                "Now read the choices.",
                "You can judge each one before you read a single note.",
              ],
            ],
          ),
        ],
        check(
          "Goal: compare the lengths of the two bridges. Which choice does it?",
          [
            [
              "The Alder Bridge, built in 1931, is 900 feet long.",
              "Only one bridge is here.",
            ],
            [
              "The Alder Bridge is older than the Finch Bridge.",
              "This compares ages and not lengths.",
            ],
            [
              "At 1,400 feet, the Finch Bridge is longer than the 900-foot Alder Bridge.",
              null,
            ],
          ],
          "It has both bridges, both lengths, and the word “longer.”",
        ),
      ),
      part(
        "Know what each goal looks like.",
        [
          table(
            "Goal words and what to look for",
            ["The goal says", "Look for"],
            [
              ["emphasize a similarity", "both, like, also, share"],
              ["emphasize a difference", "but, while, unlike, whereas"],
              [
                "introduce to an audience unfamiliar with it",
                "a short explanation of who or what it is",
              ],
              ["present the study and its findings", "what was done and what was found"],
              ["give an example", "one case, with a name or a number"],
              ["make a generalization", "a statement about the whole group"],
            ],
          ),
          sort(
            "Which goal does it meet?",
            "Notes: two composers from Ohio, Ines Vale and Tom Roe (invented for practice).",
            ["Similarity", "Difference", "Introduction"],
            [
              [
                "Both Vale and Roe were born in Ohio.",
                0,
                "“Both” shows what they share.",
              ],
              [
                "Vale wrote operas, while Roe wrote only songs.",
                1,
                "“While” sets them against each other.",
              ],
              [
                "Ines Vale was an Ohio composer known for her operas.",
                2,
                "It tells a new reader who she was.",
              ],
              [
                "Like Vale, Roe taught himself the piano.",
                0,
                "“Like” shows what they share.",
              ],
              [
                "Unlike Roe, Vale worked with an orchestra.",
                1,
                "“Unlike” shows a difference.",
              ],
            ],
          ),
        ],
        check(
          "Goal: introduce Ines Vale to an audience unfamiliar with her. Which is best?",
          [
            [
              "Vale’s third opera was longer than her second.",
              "A new reader does not yet know who she is.",
            ],
            ["Ines Vale, a composer from Ohio, wrote operas about farm life.", null],
            [
              "Unlike Roe, Vale wrote operas.",
              "This needs a reader who already knows both.",
            ],
          ],
          "It says who she was and what she did.",
        ),
      ),
      part(
        "Audience is part of the goal.",
        [
          "If the audience already knows the subject, the answer should not explain it again. If the audience does not, the answer must. It is a small word in the question, and it decides between two good choices.",
          pair(
            "For readers who know the kakapo: “The kakapo, a flightless parrot from New Zealand, has recovered to over 200 birds.”",
            "They already know what a kakapo is, so the description is wasted.",
            "For readers who know the kakapo: “The kakapo has recovered to over 200 birds.”",
            "It goes straight to the news.",
          ),
        ],
        check(
          "Goal: tell an audience familiar with the kakapo about its recovery. What should you reject?",
          [
            ["A choice that explains what a kakapo is", null],
            [
              "A choice that gives the number of birds",
              "That number is the news about the recovery.",
            ],
            [
              "A choice that leaves out the bird’s home country",
              "A familiar audience already knows it.",
            ],
          ],
          "A familiar audience does not need the explanation.",
        ),
      ),
    ],
    recap: [
      "Goal first, choices second, notes last.",
      "Turn the goal into a checklist, and find the choice with every part.",
      "Familiar audience: skip the explanation. Unfamiliar: include it.",
    ],
  }),

  lesson("rw-transitions", {
    minutes: 7,
    lead: "A transition is a sign on the road between two sentences. Work out where the road goes, and only one sign will fit.",
    parts: [
      part(
        "Two sentences, one relationship.",
        [
          "Cover the choices. Read the sentence before the blank and the sentence after it. Say in plain words how the second relates to the first: but, so, also, for example, or then.",
          example(
            "Say it plainly",
            "The factory cut its water use by half. ______ its costs fell by a third.",
            [
              ["Sentence 1.", "It uses less water."],
              ["Sentence 2.", "It spends less."],
              ["In plain words.", "“so”: the first led to the second."],
              [
                "Match.",
                "As a result, consequently, or therefore. Not however, and not for example.",
              ],
            ],
          ),
        ],
        check(
          "“Most ferns grow in shade. ______ a few kinds live in full desert sun.” Which fits?",
          [
            ["Therefore,", "Living in the sun is not a result of growing in shade."],
            ["Similarly,", "Sun and shade are opposites."],
            ["However,", null],
          ],
          "The second sentence goes against the first, so the plain word is “but.”",
        ),
      ),
      part(
        "The families.",
        [
          "If two choices mean the same thing, neither can be right, because there is only one answer. Knowing the families lets you cross out two at once.",
          table(
            "Same family, same job",
            ["Plain word", "Family"],
            [
              ["but", "however, nevertheless, still, by contrast, on the other hand"],
              ["so", "therefore, thus, consequently, as a result, accordingly"],
              ["also", "moreover, furthermore, in addition, similarly, likewise"],
              ["for example", "for instance, specifically, in particular"],
              ["then", "next, subsequently, later, finally, meanwhile"],
              ["in other words", "that is, in short, in sum"],
            ],
          ),
          sort(
            "Which family?",
            "Say the plain word first.",
            ["but", "so", "also", "for example"],
            [
              ["consequently", 1, "It means as a result."],
              ["nevertheless", 0, "It means in spite of that."],
              ["moreover", 2, "It adds another point."],
              ["for instance", 3, "It gives one case."],
              ["thus", 1, "It gives a result."],
              ["likewise", 2, "It adds something that is alike."],
              ["by contrast", 0, "It sets two things against each other."],
            ],
          ),
        ],
        check(
          "The choices are thus, therefore, however, and as a result. What do you know before reading?",
          [
            ["The answer is “however”", null],
            [
              "The answer is “thus”",
              "Three choices mean “so.” They cannot all be right, so none is.",
            ],
            ["Nothing yet", "Look for choices that mean the same thing."],
          ],
          "Three belong to the “so” family. Only “however” is different. Still read the text to make sure.",
        ),
      ),
      part(
        "The close ones.",
        [
          "Hard questions use transitions that are nearly right. A few pairs are worth learning.",
          table(
            "Easy to mix up",
            ["Word", "Use it when"],
            [
              ["specifically", "the second sentence gives the exact detail of the first"],
              ["for example", "the second sentence gives one case of many"],
              ["still, nevertheless", "the second is true in spite of the first"],
              ["by contrast", "two different things are being compared"],
              ["instead", "one thing happened in place of another"],
              ["meanwhile", "both happened at the same time"],
            ],
          ),
          pair(
            "“The team did not fly home. By contrast, it took a train.”",
            "Nothing is being compared. One plan took the place of another.",
            "“The team did not fly home. Instead, it took a train.”",
            "“Instead” is for one thing in place of another.",
          ),
        ],
        check(
          "“The committee studied three designs. ______ it chose the smallest one.” Which fits best?",
          [
            ["For example,", "The choice is not one case of studying."],
            ["Ultimately,", null],
            ["Nevertheless,", "Choosing one is the expected end of studying them."],
          ],
          "The second sentence is where the process ended.",
        ),
      ),
    ],
    recap: [
      "Read both sentences, and say but, so, also, or for example.",
      "Two choices from one family are both wrong.",
      "“Instead” replaces. “By contrast” compares. “Still” means in spite of that.",
    ],
  }),

  lesson("rw-boundaries", {
    minutes: 9,
    lead: "Punctuation questions look like matters of taste. They are not. Each mark has a rule about what may stand on its left and on its right.",
    parts: [
      part(
        "Can it stand alone?",
        [
          "A complete sentence has a subject and a verb, and it does not begin with a word that makes it depend on something else, such as because, although, when, or which. Test each side of the blank.",
          sort(
            "Complete, or not?",
            "Could it stand alone with a period?",
            ["Complete", "Not complete"],
            [
              [
                "The rain stopped",
                0,
                "It has a subject and a verb, and nothing makes it depend on another part.",
              ],
              ["When the rain stopped", 1, "“When” makes you wait for the rest."],
              [
                "Which surprised everyone",
                1,
                "“Which” attaches it to something before it.",
              ],
              [
                "It surprised everyone",
                0,
                "“It” is the subject, and “surprised” is the verb.",
              ],
              [
                "The painter, known for her murals",
                1,
                "There is no main verb. What did the painter do?",
              ],
              [
                "However, the show went on",
                0,
                "“However” does not make it depend on another sentence.",
              ],
            ],
          ),
        ],
        check(
          "Which one is a complete sentence?",
          [
            [
              "Because the bridge was closed",
              "“Because” leaves you waiting for the rest.",
            ],
            ["The bridge closing for repairs", "“Closing” alone is not a main verb."],
            ["The bridge was closed", null],
          ],
          "It has a subject, “the bridge,” and a full verb, “was closed.”",
        ),
      ),
      part(
        "Join two sentences.",
        [
          table(
            "Two complete sentences: what may go between them",
            ["Mark", "Allowed?", "Example"],
            [
              ["Period", "Yes", "It rained. We stayed in."],
              ["Semicolon", "Yes", "It rained; we stayed in."],
              ["Comma + and, but, so, or, yet", "Yes", "It rained, so we stayed in."],
              [
                "Colon",
                "Yes, if the second explains the first",
                "We had one choice: we stayed in.",
              ],
              ["Comma alone", "Never", "✗ It rained, we stayed in."],
              ["Nothing", "Never", "✗ It rained we stayed in."],
            ],
          ),
          [
            "A useful shortcut",
            "A period and a semicolon do the same job on this test. If two choices differ only in that way, neither is the answer.",
          ],
        ],
        check(
          "“The comet was bright ______ people stopped their cars to watch.” Which joins these correctly?",
          [
            ["bright, people", "A comma alone cannot join two complete sentences."],
            ["bright; people", null],
            ["bright people", "This runs them together."],
          ],
          "Both sides can stand alone, so a semicolon works.",
        ),
      ),
      part(
        "Extra information needs a matching pair.",
        [
          "If you can lift a phrase out and the sentence still works, it is extra. Put the same mark on both sides: two commas, two dashes, or two parentheses. Never mix them.",
          pair(
            "“The mayor, a former teacher — visited the school.”",
            "It opens with a comma and closes with a dash.",
            "“The mayor, a former teacher, visited the school.”",
            "Lift it out: “The mayor visited the school.” It still works.",
          ),
          [
            "When not to use commas",
            "If the words tell you which one, they are not extra. In “the poet Rita Dove read,” the name says which poet, so there are no commas. In “My oldest brother, Sam, read,” there is only one oldest brother, so the name is extra.",
          ],
        ],
        check(
          "“The museum’s newest room ______ is open to visitors.” The missing part is “a gallery of maps,” and it is extra. Which is correct?",
          [
            ["room, a gallery of maps, is", null],
            ["room, a gallery of maps is", "The extra part needs a comma on both sides."],
            ["room a gallery of maps, is", "The extra part needs a comma on both sides."],
          ],
          "Lift out the extra part, and “The museum’s newest room is open to visitors” still works.",
        ),
      ),
      part(
        "Colons, and marks that do not belong.",
        [
          "A colon needs a complete sentence before it. After it, anything goes: a list, one word, or another sentence. And no single mark should come between a subject and its verb, or between a verb and its object.",
          pair(
            "“The kit includes: a rope, a map, and a light.”",
            "“The kit includes” is not complete. The colon cuts the verb off from its object.",
            "“The kit includes three things: a rope, a map, and a light.”",
            "Now the part before the colon can stand alone.",
          ),
        ],
        check(
          "Which sentence uses punctuation correctly?",
          [
            [
              "The scientists who found the cave, returned in May.",
              "One comma stands between the subject and its verb.",
            ],
            [
              "The scientists found: a cave, a river, and a lake.",
              "“The scientists found” is not complete.",
            ],
            ["The scientists found one more thing: a cave.", null],
          ],
          "“The scientists found one more thing” can stand alone, so the colon is allowed.",
        ),
      ),
    ],
    recap: [
      "Test each side: can it stand alone?",
      "Two sentences: period, semicolon, or comma with and, but, so.",
      "Extra information gets the same mark on both sides.",
    ],
  }),

  lesson("rw-form-structure-sense", {
    minutes: 11,
    lead: "Verbs, pronouns, apostrophes, and phrases that must sit next to the right word. The choices tell you which rule is being tested, so look at them first.",
    parts: [
      part(
        "Match the verb to its subject.",
        [
          "A singular subject takes a singular verb: the box is, the boxes are. The test puts other nouns in between to distract you. Cross out everything between the subject and the verb, and read what is left.",
          example(
            "Cross it out",
            "The list of the museum’s oldest paintings and drawings (is / are) on the wall.",
            [
              ["Find the verb.", "is or are"],
              ["Ask who or what.", "What is on the wall? The list."],
              [
                "Cross out the middle.",
                "Without “of the museum’s oldest paintings and drawings,” it says “The list … on the wall.”",
              ],
              ["Choose.", "“List” is singular, so the verb is “is.”"],
            ],
          ),
          sort(
            "Singular or plural?",
            "Which verb does the subject need?",
            ["is", "are"],
            [
              [
                "Each of the players ___ ready",
                0,
                "“Each” is singular. “Of the players” is in the middle.",
              ],
              ["The players on the team ___ ready", 1, "The subject is “players.”"],
              ["Neither of the answers ___ right", 0, "“Neither” is singular."],
              [
                "Maya and her sister ___ here",
                1,
                "Two people joined by “and” are plural.",
              ],
              [
                "There ___ three reasons",
                1,
                "The subject comes after the verb: “reasons.”",
              ],
              ["The team ___ on the bus", 0, "One team is singular in American English."],
            ],
          ),
        ],
        check(
          "“The effects of the storm on the coastal town ______ still visible.”",
          [
            ["is", "The subject is “effects,” not “town” or “storm.”"],
            ["are", null],
            ["has been", "This is singular too."],
          ],
          "Cross out the middle: “The effects are still visible.”",
        ),
      ),
      part(
        "Verb tense follows the time.",
        [
          "Look for a clue about time, such as a year, “since,” or “by the time.” Then match the verbs nearby. Do not switch tense without a reason.",
          table(
            "Clues and tenses",
            ["Clue", "Tense", "Example"],
            [
              ["In 1912, last year", "Simple past", "The ship sank in 1912."],
              [
                "Since 1990, for ten years",
                "Present perfect",
                "She has lived here since 1990.",
              ],
              ["By the time it ended", "Past perfect", "By then, we had left."],
              ["Facts, and what books say", "Present", "In the novel, Ana leaves home."],
            ],
          ),
        ],
        check(
          "“Since it opened in 2010, the center ______ more than a million visitors.”",
          [
            ["welcomes", "“Since” reaches from the past until now."],
            ["had welcomed", "This stops at some point in the past."],
            ["has welcomed", null],
          ],
          "“Since 2010” covers past time up to now, so use “has” with the verb.",
        ),
      ),
      part(
        "Every sentence needs a real verb.",
        [
          "A verb with “to” in front, or an -ing verb alone, cannot run a sentence. Look for the main verb. If the sentence has none, the blank must supply it. If it has one, the blank must not add a second.",
          table(
            "Which forms can run a sentence?",
            ["Can run it", "Cannot run it alone"],
            [
              ["the river floods", "the river flooding"],
              ["the river flooded", "the river to flood"],
              ["the river has flooded", "the river having flooded"],
            ],
          ),
          pair(
            "“The museum, opened in 1990, displaying maps from many countries.”",
            "“Opened in 1990” is extra, and “displaying” cannot run the sentence.",
            "“The museum, opened in 1990, displays maps from many countries.”",
            "Lift out the extra part: “The museum displays maps.”",
          ),
        ],
        check(
          "“The engineers who designed the bridge ______ a new kind of steel.”",
          [
            ["to use", "Then the sentence has no main verb."],
            ["using", "An -ing form alone cannot be the main verb."],
            ["used", null],
          ],
          "“Designed” belongs to “who,” so the engineers still need a verb of their own: “The engineers used a new kind of steel.”",
        ),
      ),
      part(
        "The next noun must be the one doing it.",
        [
          "When a sentence opens with a describing phrase, the noun right after the comma is the one being described. Ask who or what is doing it, and make sure that it comes next.",
          pair(
            "“Walking to school, the rain soaked Leo.”",
            "The rain was not walking to school.",
            "“Walking to school, Leo was soaked by the rain.”",
            "Leo was walking, and Leo comes right after the comma.",
          ),
        ],
        check(
          "“Trained as an engineer, ______” Which choice completes the sentence?",
          [
            ["Amara Obi designed sets that could fold in half.", null],
            [
              "the sets that Amara Obi designed could fold in half.",
              "The sets were not trained as an engineer.",
            ],
            [
              "Amara Obi’s sets could fold in half.",
              "The noun here is “sets.” “Amara Obi’s” only says whose they are.",
            ],
          ],
          "Amara Obi was trained as an engineer, so her name comes right after the comma.",
        ),
      ),
      part(
        "Pronouns and apostrophes.",
        [
          "A pronoun must match the noun it stands for. An apostrophe in a noun shows that something belongs to it. But possessive pronouns, such as its, their, and whose, never have one.",
          table(
            "Sound the same, mean different things",
            ["Write", "When you mean"],
            [
              ["its", "belonging to it"],
              ["it’s", "it is, or it has"],
              ["their", "belonging to them"],
              ["they’re", "they are"],
              ["the artist’s work", "one artist"],
              ["the artists’ work", "two or more artists"],
              ["the artists work", "no apostrophe: the artists do some work"],
              [
                "the children’s work",
                "more than one child: a plural without -s takes ’s",
              ],
            ],
          ),
          [
            "Read it out",
            "Say “it is” in place of the word. If the sentence still makes sense, write it’s. If not, write its.",
          ],
        ],
        check(
          "“The two ______ paintings hang side by side.” Each painting is by a different sister.",
          [
            ["sister’s", "This means one sister."],
            ["sisters’", null],
            ["sisters", "Something belongs to them, so an apostrophe is needed."],
          ],
          "There are two sisters, so write the plural first and then add the apostrophe.",
        ),
      ),
    ],
    recap: [
      "Look at what changes in the choices. That is the rule being tested.",
      "Cross out the words between the subject and the verb.",
      "After an opening phrase and a comma, the doer comes next.",
    ],
  }),
];
