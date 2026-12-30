import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const boxes = stimulus(excerpts.addamsBoxes);
const d = stimulus(excerpts.draftRecess);

export const bank = build("5.1", [
  question(
    "jobs",
    5,
    "easy",
    "What is the primary function of the sentence that begins “They were the first objects”?",
    [
      ["To give the city’s official count of the boxes", "No number appears."],
      ["To show how the boxes were part of every stage of growing up", null],
      [
        "To argue that the boxes had been good for the children of the ward",
        "She calls their removal an “early enthusiasm” of the residents.",
      ],
      ["To explain who paid for the boxes", "Money is not mentioned."],
    ],
    "A",
    "The sentence moves from the toddler to the older boys to the lovers. Together they show that nobody in the ward could live away from the garbage.",
    "Follow the people in the sentence and notice how old they are.",
    boxes,
  ),
  question(
    "parts",
    6,
    "easy",
    "In a body paragraph, which type of sentence usually explains how the evidence supports the claim?",
    [
      ["The title", "A title names the essay."],
      ["The first sentence of the next paragraph", "That one introduces a new function."],
      ["The quotation", "This is the evidence itself."],
      ["The commentary", null],
    ],
    "C",
    "Evidence shows something. Commentary says what it shows and why it matters.",
    "Evidence cannot explain itself.",
  ),
  question(
    "link",
    6,
    "easy",
    "Which question should a writer be able to answer about every body paragraph?",
    [
      ["How does this paragraph help to prove my thesis?", null],
      [
        "Is this paragraph exactly as long as the others?",
        "Paragraphs may differ in length.",
      ],
      [
        "Does this paragraph contain at least three quotations?",
        "One good piece of evidence can be enough.",
      ],
      [
        "Would this paragraph make sense as the first one in the essay?",
        "A paragraph often depends on what came before.",
      ],
    ],
    "B",
    "A paragraph that does not help the thesis is in the wrong essay, however interesting it may be.",
    "Think about the entire essay rather than about the paragraph alone.",
  ),
  question(
    "jobs",
    5,
    "medium",
    "Addams says that the boxes became “the seats upon which absorbed lovers held enchanted converse.” How does this detail serve her argument?",
    [
      [
        "It proves that the neighborhood was a pleasant place after all.",
        "The seats are garbage boxes.",
      ],
      [
        "It shows that the young people of the ward were careless and had only themselves to blame.",
        "She does not blame them.",
      ],
      [
        "It places something lovely on something foul, so that the reader feels how wrong the scene is.",
        null,
      ],
      [
        "It gives a reason to keep the boxes where they were.",
        "She wanted them taken away.",
      ],
    ],
    "D",
    "The words “enchanted” and “absorbed” belong to a garden or a park. Set on garbage, they make the reader ask why these lovers have nowhere better to sit.",
    "Notice how far the words are from the thing that they describe.",
    boxes,
  ),
  question(
    "parts",
    5,
    "medium",
    "What does the phrase “their bulk afforded a barricade and their contents provided missiles” add to the paragraph?",
    [
      [
        "A warning that a riot is about to take place",
        "The battles are children’s games.",
      ],
      [
        "A comparison between the ward and the army that she had once served in",
        "She did not serve in an army.",
      ],
      ["An example of how the police used the boxes", "No police appear."],
      ["A touch of humor that also shows children playing with refuse", null],
    ],
    "A",
    "The military words are comic, but the missiles are rotten food. The reader smiles and then thinks again.",
    "Determine what the “missiles” actually are.",
    boxes,
  ),
  question(
    "link",
    5,
    "medium",
    "How does the last sentence of the passage connect with the ones before it?",
    [
      [
        "It changes the subject from children to the price of removal.",
        "Price is not mentioned.",
      ],
      [
        "It explains why the residents cared so much about something that others might find small.",
        null,
      ],
      [
        "It begins a list of the city officials who had refused to help the residents of Hull-House.",
        "No officials are named here.",
      ],
      ["It takes back her complaint about the boxes.", "It explains the complaint."],
    ],
    "C",
    "She lists what the boxes meant to children, and then says that you must keep this in mind “before” you can understand the residents’ enthusiasm.",
    "Consider the word “before” in the last sentence. What has to come first?",
    boxes,
  ),
  question(
    "parts",
    6,
    "medium",
    "Which sentence of the draft is commentary?",
    [
      ["Sentence 1", "This is the claim."],
      ["Sentence 2", "This is evidence."],
      ["Sentence 3", "This is more evidence."],
      ["Sentence 4", null],
    ],
    "B",
    "Sentence 4 says what the two facts mean: rest helps the mind to work.",
    "Find the sentence that a person could disagree with and that explains the others.",
    d,
  ),
  question(
    "link",
    6,
    "medium",
    "The writer wants to add a sentence that ties the paragraph to a thesis about giving students more control over their day. Which would accomplish this best?",
    [
      [
        "A break that students can use as they choose teaches them to manage their own attention.",
        null,
      ],
      ["Many teachers enjoy recess as well.", "This concerns teachers."],
      [
        "Recess has been part of the school day for more than a hundred years.",
        "This is history rather than a link.",
      ],
      [
        "For all of these reasons, recess is very important and should always be given.",
        "This does not mention control.",
      ],
    ],
    "D",
    "It takes the subject of the paragraph, rest, and connects it with the idea in the thesis, control.",
    "Identify the sentence that has a word or an idea from the thesis in it.",
    d,
  ),
  question(
    "jobs",
    5,
    "hard",
    "The paragraph gives no numbers and names no disease. What is the best explanation for this choice?",
    [
      [
        "Addams did not think that the garbage was a danger to health.",
        "She calls it a “menace” in the same chapter.",
      ],
      [
        "She wants readers to know the ward through its children first, so that later facts will matter to them.",
        null,
      ],
      [
        "She expected her readers to look up the numbers for themselves before they went on to the next page.",
        "She does not send them anywhere.",
      ],
      [
        "She was not allowed to print any facts or numbers about the city of Chicago while she was still living there.",
        "She prints many in the book.",
      ],
    ],
    "A",
    "Readers who lived far from the ward could forget a number. A toddler who learns to climb on a garbage box is harder to forget.",
    "Consider who would read this book, and how far they lived from Halsted Street.",
    boxes,
  ),
  question(
    "parts",
    6,
    "hard",
    "A classmate says that sentence 5 weakens the paragraph. What is the best reason?",
    [
      ["It is shorter than the other sentences.", "Length is not the problem."],
      ["It uses a word that is too hard for the reader.", "The words are plain."],
      [
        "It gives evidence from the same school that shows that the claim about rest is false.",
        "It does not touch the claim.",
      ],
      [
        "It starts a new subject, lunch, that does not help the claim about rest and attention.",
        null,
      ],
    ],
    "B",
    "A paragraph should serve one purpose. The price of lunch belongs in another paragraph or should be omitted.",
    "Cover sentence 5 and read the paragraph again. Is anything missing?",
    d,
  ),
]);
