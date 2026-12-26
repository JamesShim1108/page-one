// Reading passages for PSAT/SAT practice. Public domain only.
//
// Each record:
//   id: "tp-p-<short-name>"
//   text: the excerpt exactly as printed in the cited edition. Mark omissions
//         with ". . ." and list every bracketed editorial change in `edits`.
//         Blank lines separate paragraphs.
//   source: { author, title, year, publication, url, basis, gutenberg }
//     year: first publication year (an integer)
//     basis: "us-pre-1931" (published 1930 or earlier) or
//            "us-government-work" (a work of the U.S. federal government)
//     gutenberg: the Project Gutenberg ebook number used to check the text
//   edits: optional list of { original, replacement } bracketed changes
//
// Check every passage against the full texts before committing a change:
//   node scripts/verify-test-prep-passages.mjs path/to/texts
//
// Items reference a passage with `passageId`, `passageIds` (two texts), or
// `quotesFrom` (quotation choices). Each passage is used by one item only.
// A passage whose wording is hidden by an item's blank is used by that item
// only, so another item never reveals the answer.

const source = (author, title, year, publication, gutenberg) => ({
  author,
  title,
  year,
  publication,
  url: `https://www.gutenberg.org/ebooks/${gutenberg}`,
  basis: "us-pre-1931",
  gutenberg,
});

const muir = source(
  "John Muir",
  "My First Summer in the Sierra",
  1911,
  "Houghton Mifflin",
  32540,
);
const zitkala = source(
  "Zitkala-Ša",
  "American Indian Stories",
  1921,
  "Hayworth Publishing House",
  10376,
);
const washington = source(
  "Booker T. Washington",
  "Up from Slavery: An Autobiography",
  1901,
  "Doubleday, Page & Co.",
  2376,
);
const darwin = source(
  "Charles Darwin",
  "The Formation of Vegetable Mould, through the Action of Worms",
  1881,
  "John Murray",
  2355,
);
const thoreau = source("Henry David Thoreau", "Walden", 1854, "Ticknor and Fields", 205);
const gilman = source("Charlotte Perkins Gilman", "Herland", 1915, "The Forerunner", 32);
const douglass = source(
  "Frederick Douglass",
  "Narrative of the Life of Frederick Douglass, an American Slave",
  1845,
  "Anti-Slavery Office",
  23,
);
const austen = source("Jane Austen", "Pride and Prejudice", 1813, "T. Egerton", 1342);
const white = source(
  "Gilbert White",
  "The Natural History and Antiquities of Selborne",
  1789,
  "B. White and Son",
  1408,
);
const dubois = source(
  "W. E. B. Du Bois",
  "The Souls of Black Folk",
  1903,
  "A. C. McClurg & Co.",
  408,
);

const london = source("Jack London", "The Call of the Wild", 1903, "Macmillan", 215);
const austenEmma = source("Jane Austen", "Emma", 1815, "John Murray", 158);
const jewett = source(
  "Sarah Orne Jewett",
  "The Country of the Pointed Firs",
  1896,
  "Houghton, Mifflin and Company",
  367,
);
const yellowWallpaper = source(
  "Charlotte Perkins Gilman",
  "The Yellow Wallpaper",
  1892,
  "The New England Magazine",
  1952,
);
const twain = source(
  "Mark Twain",
  "Life on the Mississippi",
  1883,
  "James R. Osgood and Company",
  245,
);
const faraday = source(
  "Michael Faraday",
  "The Chemical History of a Candle",
  1861,
  "Griffin, Bohn, and Company",
  14474,
);
const wharton = source(
  "Edith Wharton",
  "The Age of Innocence",
  1920,
  "D. Appleton and Company",
  541,
);
const burnett = source(
  "Frances Hodgson Burnett",
  "The Secret Garden",
  1911,
  "Frederick A. Stokes",
  113,
);
const alcott = source("Louisa May Alcott", "Little Women", 1868, "Roberts Brothers", 514);
const wilde = source(
  "Oscar Wilde",
  "The Picture of Dorian Gray",
  1891,
  "Ward, Lock and Company",
  174,
);
const dickens = source(
  "Charles Dickens",
  "Great Expectations",
  1861,
  "Chapman and Hall",
  1400,
);
const montgomery = source(
  "L. M. Montgomery",
  "Anne of Green Gables",
  1908,
  "L. C. Page & Company",
  45,
);

// Each passage belongs to exactly one question, as on the real test, and opens
// with a line naming the author, the work, and the year.
// Sources for the third Reading and Writing set.
const ballAstronomers = source(
  "Robert S. Ball",
  "Great Astronomers",
  1895,
  "Isbister",
  2298,
);
const ballHeavens = source(
  "Robert S. Ball",
  "The Story of the Heavens",
  1885,
  "Cassell",
  27378,
);
const james = source(
  "William James",
  "Talks to Teachers on Psychology",
  1899,
  "Henry Holt",
  16287,
);
const chopin = source("Kate Chopin", "The Awakening", 1899, "Herbert S. Stone", 160);
const cather = source("Willa Cather", "My Ántonia", 1918, "Houghton Mifflin", 242);
const melville = source(
  "Herman Melville",
  "Moby-Dick",
  1851,
  "Harper and Brothers",
  2701,
);
const darwinExpression = source(
  "Charles Darwin",
  "The Expression of the Emotions in Man and Animals",
  1872,
  "John Murray",
  1227,
);
const darwinBeagle = source(
  "Charles Darwin",
  "The Voyage of the Beagle",
  1845,
  "John Murray",
  944,
);
const fabreSpider = source(
  "J. Henri Fabre, translated by Alexander Teixeira de Mattos",
  "The Life of the Spider",
  1912,
  "Dodd, Mead",
  1887,
);
const fabreMason = source(
  "J. Henri Fabre, translated by Alexander Teixeira de Mattos",
  "The Mason-Bees",
  1914,
  "Dodd, Mead",
  2884,
);
const fabreBees = source(
  "J. Henri Fabre, translated by Alexander Teixeira de Mattos",
  "Bramble-Bees and Others",
  1915,
  "Dodd, Mead",
  3421,
);
const maeterlinck = source(
  "Maurice Maeterlinck, translated by Alfred Sutro",
  "The Life of the Bee",
  1901,
  "Dodd, Mead",
  4511,
);
const whitman = source("Walt Whitman", "Leaves of Grass", 1892, "David McKay", 1322);
const bacon = source(
  "Francis Bacon",
  "The Essays or Counsels, Civil and Moral",
  1625,
  "John Haviland",
  575,
);
const emerson = source(
  "Ralph Waldo Emerson",
  "Essays: First Series",
  1841,
  "James Munroe and Company",
  2944,
);
const franklin = source(
  "Benjamin Franklin",
  "Autobiography of Benjamin Franklin",
  1791,
  "Henry Holt and Company, 1916",
  20203,
);
const jerome = source(
  "Jerome K. Jerome",
  "The Idle Thoughts of an Idle Fellow",
  1886,
  "Field & Tuer",
  849,
);
const chesterton = source(
  "G. K. Chesterton",
  "All Things Considered",
  1908,
  "Methuen",
  11505,
);
const forster = source("E. M. Forster", "Howards End", 1910, "Edward Arnold", 2891);
const catherPioneers = source(
  "Willa Cather",
  "O Pioneers!",
  1913,
  "Houghton Mifflin",
  24,
);
// Booklets and bulletins that U.S. government agencies published. They read like the
// research summaries on the real test. Pointers such as "(fig. 3)" are left out.
const government = (author, title, year, publication, gutenberg) => ({
  author,
  title,
  year,
  publication,
  url: `https://www.gutenberg.org/ebooks/${gutenberg}`,
  basis: "us-government-work",
  gutenberg,
});
const tilling = government(
  "Robert I. Tilling",
  "Volcanoes",
  1996,
  "U.S. Geological Survey",
  46894,
);
const shedlock = government(
  "Kaye M. Shedlock and Louis C. Pakiser",
  "Earthquakes",
  1996,
  "U.S. Geological Survey",
  47340,
);
const keefer = government(
  "William R. Keefer",
  "The Geologic Story of Yellowstone National Park",
  1972,
  "U.S. Geological Survey",
  60574,
);
const crandell = government(
  "Dwight R. Crandell",
  "The Geologic Story of Mount Rainier",
  1969,
  "U.S. Geological Survey",
  60234,
);
const lohman = government(
  "S. W. Lohman",
  "The Geologic Story of Arches National Park",
  1975,
  "U.S. Geological Survey",
  51116,
);
const cotter = government(
  "John L. Cotter and J. Paul Hudson",
  "New Discoveries at Jamestown",
  1957,
  "National Park Service",
  16277,
);
const brantley = government(
  "Steven R. Brantley",
  "Volcanoes of the United States",
  1996,
  "U.S. Geological Survey",
  57530,
);
const canyonlands = government(
  "S. W. Lohman",
  "The Geologic Story of Canyonlands National Park",
  1974,
  "U.S. Geological Survey",
  51048,
);
const navajo = government(
  "National Park Service",
  "Navajo National Monument, Arizona",
  1951,
  "U.S. Government Printing Office",
  59749,
);
const coloradoNM = government(
  "S. W. Lohman",
  "The Geologic Story of Colorado National Monument",
  1981,
  "U.S. Geological Survey",
  52325,
);
const faul = government(
  "Henry Faul",
  "Nuclear Clocks",
  1966,
  "U.S. Atomic Energy Commission",
  49070,
);
const corliss = government(
  "William R. Corliss",
  "Direct Conversion of Energy",
  1964,
  "U.S. Atomic Energy Commission",
  66033,
);
const trimble = government(
  "Donald E. Trimble",
  "The Geologic Story of the Great Plains",
  1980,
  "U.S. Geological Survey",
  63396,
);
const hull = government(
  "E. W. Seabrook Hull",
  "The Atom and the Ocean",
  1968,
  "U.S. Atomic Energy Commission",
  66268,
);
const keisch = government(
  "Bernard Keisch",
  "The Atomic Fingerprint: Neutron Activation Analysis",
  1972,
  "U.S. Atomic Energy Commission",
  48406,
);
const montezuma = government(
  "National Park Service",
  "Montezuma Castle National Monument",
  1959,
  "U.S. Government Printing Office",
  59690,
);
const navyYard = government(
  "National Park Service",
  "Charlestown Navy Yard",
  1995,
  "National Park Service",
  55010,
);
const farmComputers = government(
  "Deborah Takiff Smith",
  "Computers on the Farm",
  1984,
  "U.S. Department of Agriculture",
  59316,
);
const porter = government(
  "Charles W. Porter III",
  "Fort Raleigh National Historic Site, North Carolina",
  1965,
  "National Park Service",
  58610,
);
const mattes = government(
  "Merrill J. Mattes",
  "Scotts Bluff National Monument, Nebraska",
  1961,
  "National Park Service",
  58922,
);
const mansfield = source(
  "Katherine Mansfield",
  "The Garden Party, and Other Stories",
  1922,
  "Constable",
  1429,
);
const eliot = source(
  "George Eliot",
  "Middlemarch",
  1871,
  "William Blackwood and Sons",
  145,
);
const lewis = source(
  "Sinclair Lewis",
  "Main Street",
  1920,
  "Harcourt, Brace and Howe",
  543,
);
const joyce = source("James Joyce", "Dubliners", 1914, "Grant Richards", 2814);
const forsterRoom = source(
  "E. M. Forster",
  "A Room with a View",
  1908,
  "Edward Arnold",
  2641,
);
const twainInnocents = source(
  "Mark Twain",
  "The Innocents Abroad",
  1869,
  "American Publishing Company",
  3176,
);
const dickinson = source("Emily Dickinson", "Poems", 1890, "Roberts Brothers", 2678);

const vorhies = government(
  "Charles T. Vorhies and Walter P. Taylor",
  "Life History of the Kangaroo Rat",
  1922,
  "U.S. Department of Agriculture",
  17966,
);
const mech = government(
  "L. David Mech and others",
  "Ecological Studies of the Timber Wolf in Northeastern Minnesota",
  1971,
  "U.S. Forest Service",
  37595,
);
const voyager = government(
  "National Aeronautics and Space Administration",
  "Voyager Encounters Jupiter",
  1979,
  "National Aeronautics and Space Administration",
  55975,
);
const kisieleski = government(
  "Walter E. Kisieleski and Renato Baserga",
  "Radioisotopes and Life Processes",
  1967,
  "U.S. Atomic Energy Commission",
  49334,
);
const george = government(
  "Jean Craighead George",
  "Everglades Wildguide",
  1972,
  "National Park Service",
  54970,
);
const allen = government(
  "Grenville F. Allen",
  "The Forests of Mount Rainier National Park",
  1916,
  "U.S. Department of the Interior",
  31994,
);

const muirMountains = source(
  "John Muir",
  "The Mountains of California",
  1894,
  "The Century Co.",
  10012,
);
const addams = source(
  "Jane Addams",
  "Twenty Years at Hull-House",
  1910,
  "Macmillan",
  1325,
);
const huxley = source(
  "Thomas H. Huxley",
  "Science & Education",
  1893,
  "D. Appleton and Company",
  7150,
);
const dewey = source(
  "John Dewey",
  "The School and Society",
  1899,
  "University of Chicago Press",
  53910,
);
const lincolnPapers = source(
  "Abraham Lincoln",
  "Letter to Joseph Hooker",
  1863,
  "The Papers and Writings of Abraham Lincoln, Volume 6",
  2658,
);

const pinchot = source(
  "Gifford Pinchot",
  "The Fight for Conservation",
  1910,
  "Doubleday, Page & Co.",
  11238,
);
const keller = source(
  "Helen Keller",
  "The Story of My Life",
  1903,
  "Doubleday, Page & Co.",
  2397,
);
const chestertonTrifles = source(
  "G. K. Chesterton",
  "Tremendous Trifles",
  1909,
  "Methuen",
  8092,
);
const catherLark = source(
  "Willa Cather",
  "The Song of the Lark",
  1915,
  "Houghton Mifflin",
  44,
);
const roosevelt = source(
  "Theodore Roosevelt",
  "A Book-Lover’s Holidays in the Open",
  1916,
  "Charles Scribner’s Sons",
  34135,
);
const muirParks = source(
  "John Muir",
  "Our National Parks",
  1901,
  "Houghton Mifflin",
  60929,
);
const grahame = source(
  "Kenneth Grahame",
  "The Wind in the Willows",
  1908,
  "Methuen",
  289,
);

const darwinOrigin = source(
  "Charles Darwin",
  "On the Origin of Species",
  1859,
  "John Murray",
  1228,
);
const whartonMirth = source(
  "Edith Wharton",
  "The House of Mirth",
  1905,
  "Charles Scribner’s Sons",
  284,
);
const muirYosemite = source("John Muir", "The Yosemite", 1912, "The Century Co.", 7091);
const douglassBondage = source(
  "Frederick Douglass",
  "My Bondage and My Freedom",
  1855,
  "Miller, Orton & Mulligan",
  202,
);

const johnson = source(
  "James Weldon Johnson",
  "The Autobiography of an Ex-Colored Man",
  1912,
  "Sherman, French & Company",
  11012,
);
const wells = source("H. G. Wells", "The Time Machine", 1895, "William Heinemann", 35);
const bates = source(
  "Henry Walter Bates",
  "The Naturalist on the River Amazons",
  1863,
  "John Murray",
  2440,
);
const eliotSilas = source(
  "George Eliot",
  "Silas Marner",
  1861,
  "William Blackwood and Sons",
  550,
);

const darwinWorms = source(
  "Charles Darwin",
  "The Formation of Vegetable Mould Through the Action of Worms",
  1881,
  "John Murray",
  2355,
);
const quakes = government(
  "Kaye M. Shedlock and Louis C. Pakiser",
  "Earthquakes",
  1996,
  "U.S. Geological Survey",
  47340,
);
const drugRoots = source(
  "Alice Henkel",
  "American Root Drugs",
  1907,
  "U.S. Department of Agriculture",
  78958,
);

export const passages = [
  {
    id: "tp-p-muir-hitched",
    intro:
      "The following text is from John Muir's 1911 book My First Summer in the Sierra, a journal of the summer of 1869, which he spent in the Sierra Nevada mountains of California.",
    text: "No Sierra landscape that I have seen holds anything truly dead or dull, or any trace of what in manufactories is called rubbish or waste; everything is perfectly clean and pure and full of divine lessons. This quick, inevitable interest attaching to everything seems marvelous until the hand of God becomes visible; then it seems reasonable that what interests Him may well interest us. When we try to pick out anything by itself, we find it hitched to everything else in the universe. One fancies a heart like our own must be beating in every crystal and cell, and we feel like stopping to speak to the plants and animals as friendly fellow mountaineers.",
    source: muir,
  },
  {
    id: "tp-p-zitkala-oversight",
    intro:
      "The following text is from Zitkala-Ša's 1921 book American Indian Stories. She recalls learning beadwork from her mother as a child.",
    text: "After some experience I usually drew easy and simple crosses and squares. These were some of the set forms. My original designs were not always symmetrical nor sufficiently characteristic, two faults with which my mother had little patience. The quietness of her oversight made me feel strongly responsible and dependent upon my own judgment. She treated me as a dignified little individual as long as I was on my good behavior; and how humiliated I was when some boldness of mine drew forth a rebuke from her!",
    source: zitkala,
  },
  {
    id: "tp-p-washington-sweeping",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. As a teenager, he has arrived at a school whose head teacher has not yet decided whether to admit him.",
    text: "After some hours had passed, the head teacher said to me: “The adjoining recitation-room needs sweeping. Take the broom and sweep it.”\n\nIt occurred to me at once that here was my chance. Never did I receive an order with more delight. . . . I had the feeling that in a large measure my future depended upon the impression I made upon the teacher in the cleaning of that room.",
    source: washington,
  },
  {
    id: "tp-p-darwin-turf",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms.",
    text: "When we behold a wide, turf-covered expanse, we should remember that its smoothness, on which so much of its beauty depends, is mainly due to all the inequalities having been slowly levelled by worms. It is a marvellous reflection that the whole of the superficial mould over any such expanse has passed, and will again pass, every few years through the bodies of worms.",
    source: darwin,
  },
  {
    id: "tp-p-thoreau-woods",
    intro: "The following text is from Henry David Thoreau's 1854 book Walden.",
    text: "I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived. I did not wish to live what was not life, living is so dear; nor did I wish to practise resignation, unless it was quite necessary. I wanted to live deep and suck out all the marrow of life, to live so sturdily and Spartan-like as to put to rout all that was not life, to cut a broad swath and shave close, to drive life into a corner, and reduce it to its lowest terms, and, if it proved to be mean, why then to get the whole and genuine meanness of it, and publish its meanness to the world; or if it were sublime, to know it by experience, and be able to give a true account of it in my next excursion.",
    source: thoreau,
  },
  {
    id: "tp-p-muir-lily",
    intro:
      "The following text is from John Muir's 1911 book My First Summer in the Sierra.",
    text: "Found the white fragrant Washington lily, the finest of all the Sierra lilies. Its bulbs are buried in shaggy chaparral tangles, I suppose for safety from pawing bears; and its magnificent panicles sway and rock over the top of the rough snow-pressed bushes, while big, bold, blunt-nosed bees drone and mumble in its polleny bells. A lovely flower, worth going hungry and footsore endless miles to see. The whole world seems richer now that I have found this plant in so noble a landscape.",
    source: muir,
  },
  {
    id: "tp-p-herland-friends",
    intro: "The following text is from Charlotte Perkins Gilman's 1915 novel Herland.",
    text: "As for me, sociology's my major. You have to back that up with a lot of other sciences, of course. I'm interested in them all.\n\nTerry was strong on facts—geography and meteorology and those; Jeff could beat him any time on biology, and I didn't care what it was they talked about, so long as it connected with human life, somehow. There are few things that don't.",
    source: gilman,
  },
  {
    id: "tp-p-thoreau-house",
    intro:
      "The following text is from Henry David Thoreau's 1854 book Walden. Thoreau built the house himself near Walden Pond in Massachusetts.",
    text: "I have thus a tight shingled and plastered house, ten feet wide by fifteen long, and eight-feet posts, with a garret and a closet, a large window on each side, two trap doors, one door at the end, and a brick fireplace opposite.",
    source: thoreau,
  },
  {
    id: "tp-p-darwin-tons",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms.",
    text: "In many parts of England a weight of more than ten tons (10,516 kilogrammes) of dry earth annually passes through their bodies and is brought to the surface on each acre of land; so that the whole superficial bed of vegetable mould passes through their bodies in the course of every few years.",
    source: darwin,
  },
  {
    id: "tp-p-thoreau-beans",
    intro:
      "The following text is from Henry David Thoreau's 1854 book Walden. Thoreau farmed a field near his cabin for one season.",
    text: "I harvested twelve bushels of beans.\n\nBut to be more particular, for it is complained that Mr. Coleman has reported chiefly the expensive experiments of gentlemen farmers, my outgoes were . . .",
    source: thoreau,
  },
  {
    id: "tp-p-douglass-argument",
    intro:
      "The following text is from Frederick Douglass's 1845 autobiography Narrative of the Life of Frederick Douglass, an American Slave. Douglass has just overheard his enslaver warn that teaching him to read would make him impossible to control.",
    text: "The very decided manner with which he spoke, and strove to impress his wife with the evil consequences of giving me instruction, served to convince me that he was deeply sensible of the truths he was uttering. . . . What he most dreaded, that I most desired. What he most loved, that I most hated. That which to him was a great evil, to be carefully shunned, was to me a great good, to be diligently sought; and the argument which he so warmly urged, against my learning to read, only served to inspire me with a desire and determination to learn.",
    source: douglass,
  },
  {
    id: "tp-p-zitkala-trials",
    intro:
      "The following text is from Zitkala-Ša's 1921 book American Indian Stories. She recalls learning beadwork from her mother as a child.",
    text: "It took many trials before I learned how to knot my sinew thread on the point of my finger, as I saw her do. Then the next difficulty was in keeping my thread stiffly twisted, so that I could easily string my beads upon it. My mother required of me original designs for my lessons in beading. At first I frequently ensnared many a sunny hour into working a long design. Soon I learned from self-inflicted punishment to refrain from drawing complex patterns, for I had to finish whatever I began.",
    source: zitkala,
  },
  {
    id: "tp-p-herland-inference",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1915 novel Herland. The narrator describes the people of a country that had long been cut off from the rest of the world.",
    text: "[They] had inferred (marvelously keen on inference and deduction their minds were!) the existence and development of civilization in other places, much as we infer it on other planets.\n\nWhen our biplane came whirring over their heads in that first scouting flight of ours, they had instantly accepted it as proof of the high development of Some Where Else, and had prepared to receive us as cautiously and eagerly as we might prepare to welcome visitors who came “by meteor” from Mars.",
    source: gilman,
    edits: [{ original: "Nevertheless, they", replacement: "They" }],
  },
  {
    id: "tp-p-darwin-mississippi",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms. Darwin uses a river to show how quickly running water can wear land away.",
    text: "For the sake of those who have never attended to this subject, a single instance may be here given, namely, that of the Mississippi, which is chosen because the amount of sediment brought down by this great river has been investigated with especial care by order of the United States Government. The result is, as Mr. Croll shows, that the mean level of its enormous area of drainage must be lowered 1/4566 of a foot annually, or 1 foot in 4566 years. Consequently, taking the best estimate of the mean height of the North American continent, viz. 748 feet, and looking to the future, the whole of the great Mississippi basin will be washed away, and “brought down to the sea-level in less than 4,500,000 years, if no elevation of the land takes place.”",
    source: darwin,
  },
  {
    id: "tp-p-douglass-fixed",
    intro:
      "The following text is from Frederick Douglass's 1845 autobiography. His enslaver has just forbidden anyone to teach him to read.",
    text: "Whilst I was saddened by the thought of losing the aid of my kind mistress, I was gladdened by the invaluable instruction which, by the merest accident, I had gained from my master. Though conscious of the difficulty of learning without a teacher, I set out with high hope, and a fixed purpose, at whatever cost of trouble, to learn how to read.",
    source: douglass,
  },
  {
    id: "tp-p-herland-cats",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1915 novel Herland. The narrator describes the cats raised by the women of an isolated country.",
    text: "What do you suppose these Lady Burbanks had done with their cats? By the most prolonged and careful selection and exclusion they had developed a race of cats that did not sing! That's a fact. The most those poor dumb brutes could do was to make a kind of squeak when they were hungry or wanted the door open, and, of course, to purr, and make the various mother-noises to their kittens.\n\nMoreover, they had ceased to kill birds. They were rigorously bred to destroy mice and moles and all such enemies of the food supply; but the birds were numerous and safe.",
    source: gilman,
  },
  {
    id: "tp-p-douglass-shipyard",
    intro:
      "The following text is from Frederick Douglass's 1845 autobiography. As a boy, Douglass lived near a shipyard in Baltimore.",
    text: "The idea as to how I might learn to write was suggested to me by being in Durgin and Bailey's ship-yard, and frequently seeing the ship carpenters, after hewing, and getting a piece of timber ready for use, write on the timber the name of that part of the ship for which it was intended. When a piece of timber was intended for the larboard side, it would be marked thus—“L.” When a piece was for the starboard side, it would be marked thus—“S.” . . . I soon learned the names of these letters, and for what they were intended when placed upon a piece of timber in the ship-yard. I immediately commenced copying them, and in a short time was able to make the four letters named.",
    source: douglass,
  },
  {
    id: "tp-p-muir-tenaya",
    intro:
      "The following text is from John Muir's 1911 book My First Summer in the Sierra. Muir describes a lake in the Sierra Nevada mountains.",
    text: "Scarce a handful of loose soil is to be seen on the north shore. All is bare, shining granite, suggesting the Indian name of the lake, Pywiack, meaning shining rock. The basin seems to have been slowly excavated by the ancient glaciers, a marvelous work requiring countless thousands of years.",
    source: muir,
  },
  {
    id: "tp-p-austen-truth",
    intro:
      "The following text is from the opening of Jane Austen's 1813 novel Pride and Prejudice.",
    text: "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.\n\nHowever little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
    source: austen,
  },
  {
    id: "tp-p-white-worms",
    intro:
      "Text 1 is from a 1777 letter by the English naturalist Gilbert White, published in his 1789 book The Natural History and Antiquities of Selborne.",
    text: "Earth-worms, though in appearance a small and despicable link in the chain of nature, yet, if lost, would make a lamentable chasm. For, to say nothing of half the birds, and some quadrupeds, which are almost entirely supported by them, worms seem to be the great promoters of vegetation, which would proceed but lamely without them, by boring, perforating, and loosening the soil, and rendering it pervious to rains and the fibres of plants . . .",
    source: white,
  },
  {
    id: "tp-p-darwin-plough",
    intro:
      "Text 2 is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms.",
    text: "The plough is one of the most ancient and most valuable of man’s inventions; but long before he existed the land was in fact regularly ploughed, and still continues to be thus ploughed by earth-worms. It may be doubted whether there are many other animals which have played so important a part in the history of the world, as have these lowly organized creatures.",
    source: darwin,
  },
  {
    id: "tp-p-washington-atlanta",
    intro:
      "Text 1 is from a speech Booker T. Washington gave in Atlanta in 1895, printed in his 1901 autobiography Up from Slavery.",
    text: "Our greatest danger is that in the great leap from slavery to freedom we may overlook the fact that the masses of us are to live by the productions of our hands, and fail to keep in mind that we shall prosper in proportion as we learn to dignify and glorify common labour and put brains and skill into the common occupations of life . . . . No race can prosper till it learns that there is as much dignity in tilling a field as in writing a poem. It is at the bottom of life we must begin, and not at the top.",
    source: washington,
  },
  {
    id: "tp-p-dubois-washington",
    intro: "Text 2 is from W. E. B. Du Bois's 1903 book The Souls of Black Folk.",
    text: "Mr. Washington represents in Negro thought the old attitude of adjustment and submission; but adjustment at such a peculiar time as to make his programme unique. This is an age of unusual economic development, and Mr. Washington's programme naturally takes an economic cast, becoming a gospel of Work and Money to such an extent as apparently almost completely to overshadow the higher aims of life.",
    source: dubois,
  },
  {
    id: "tp-p-darwin-peewit",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms. Darwin is discussing what makes earthworms leave their burrows.",
    text: "The Peewit . . . seems to know instinctively that worms will emerge if the ground is made to tremble; for Bishop Stanley states (as I hear from Mr. Moorhouse) that a young peewit kept in confinement used to stand on one leg and beat the turf with the other leg until the worms crawled out of their burrows, when they were instantly devoured. Nevertheless, worms do not invariably leave their burrows when the ground is made to tremble, as I know by having beaten it with a spade, but perhaps it was beaten too violently.",
    source: darwin,
  },
  {
    id: "tp-p-darwin-ants",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms. Darwin has described how worms pull leaves into their burrows, trying different ways until one works.",
    text: "But it is surprising that an animal so low in the scale as a worm should have the capacity for acting in this manner, as many higher animals have no such capacity. For instance, ants may be seen vainly trying to drag an object transversely to their course, which could be easily drawn longitudinally . . .",
    source: darwin,
  },
  {
    id: "tp-p-herland-unit",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1915 novel Herland. The narrator describes how the people of an isolated country think about their land.",
    text: "To them the country was a unit—it was theirs. They themselves were a unit, a conscious group; they thought in terms of the community. As such, their time-sense was not limited to the hopes and ambitions of an individual life. Therefore, they habitually considered and carried out plans for improvement which might cover centuries.",
    source: gilman,
  },
  {
    id: "tp-p-washington-hat",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. He recalls his first days at school.",
    text: "When, however, I found myself at the school for the first time, I also found myself confronted with two other difficulties. In the first place, I found that all the other children wore hats or caps on their heads, and I had neither hat nor cap. In fact, I do not remember that up to the time of going to school I had ever worn any kind of covering upon my head, nor do I recall that either I or anybody else had even thought anything about the need of covering for my head.",
    source: washington,
  },
  {
    id: "tp-p-herland-terry",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1915 novel Herland. The narrator describes his friend Terry.",
    text: "Terry was rich enough to do as he pleased. His great aim was exploration. He used to make all kinds of a row because there was nothing left to explore now, only patchwork and filling in, he said.",
    source: gilman,
  },
  {
    id: "tp-p-washington-swept",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. He describes cleaning a classroom to show a teacher that he deserved to be admitted to her school.",
    text: "I swept the recitation-room three times. Then I got a dusting-cloth and dusted it four times. All the woodwork around the walls, every bench, table, and desk, I went over four times with my dusting-cloth.",
    source: washington,
  },
  {
    id: "tp-p-washington-examination",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. He has just learned that he will be admitted to school.",
    text: "I was one of the happiest souls on Earth. The sweeping of that room was my college examination, and never did any youth pass an examination for entrance into Harvard or Yale that gave him more genuine satisfaction.",
    source: washington,
  },
  {
    id: "tp-p-douglass-copybook",
    intro:
      "The following text is from Frederick Douglass's 1845 autobiography. He describes how he taught himself to write.",
    text: "In this way I got a good many lessons in writing, which it is quite possible I should never have gotten in any other way. During this time, my copy-book was the board fence, brick wall, and pavement; my pen and ink was a lump of chalk. With these, I learned mainly how to write.",
    source: douglass,
  },
  {
    id: "tp-p-zitkala-wigwam",
    intro:
      "The following text is from Zitkala-Ša's 1921 book American Indian Stories. She describes mornings in her family's home.",
    text: "Soon after breakfast mother sometimes began her beadwork. On a bright, clear day, she pulled out the wooden pegs that pinned the skirt of our wigwam to the ground, and rolled the canvas part way up on its frame of slender poles. Then the cool morning breezes swept freely through our dwelling, now and then wafting the perfume of sweet grasses from newly burnt prairie.",
    source: zitkala,
  },
  {
    id: "tp-p-herland-science",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1915 novel Herland. The narrator describes what he and his two friends shared.",
    text: "We had known each other years and years, and in spite of our differences we had a good deal in common. All of us were interested in science.",
    source: gilman,
  },
  {
    id: "tp-p-darwin-muscular",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms.",
    text: "[Worms] have played a more important part in the history of the world than most persons would at first suppose. In almost all humid countries they are extraordinarily numerous, and for their size possess great muscular power.",
    source: darwin,
    edits: [{ original: "WORMS", replacement: "Worms" }],
  },
  {
    id: "tp-p-thoreau-compose",
    intro:
      "The following text is from Henry David Thoreau's 1854 book Walden. Thoreau introduces a list of what it cost to build his house.",
    text: "The exact cost of my house, paying the usual price for such materials as I used, but not counting the work, all of which was done by myself, was as follows; and I give the details because very few are able to tell exactly what their houses cost, and fewer still, if any, the separate cost of the various materials which compose them . . .",
    source: thoreau,
  },
  {
    id: "tp-p-douglass-thomas",
    intro:
      "The following text is from Frederick Douglass's 1845 autobiography. He describes practicing his writing in secret.",
    text: "My mistress used to go to class meeting at the Wilk Street meetinghouse every Monday afternoon, and leave me to take care of the house. When left thus, I used to spend the time in writing in the spaces left in Master Thomas's copy-book, copying what he had written. I continued to do this until I could write a hand very similar to that of Master Thomas.",
    source: douglass,
  },
  {
    id: "tp-p-london-gold",
    intro:
      "The following text is from Jack London's 1903 novel The Call of the Wild. Buck is a large dog living on a ranch in California.",
    text: "Buck did not read the newspapers, or he would have known that trouble was brewing, not alone for himself, but for every tide-water dog, strong of muscle and with warm, long hair, from Puget Sound to San Diego. Because men, groping in the Arctic darkness, had found a yellow metal, and because steamship and transportation companies were booming the find, thousands of men were rushing into the Northland. These men wanted dogs, and the dogs they wanted were heavy dogs, with strong muscles by which to toil, and furry coats to protect them from the frost.",
    source: london,
  },
  {
    id: "tp-p-austen-emma-evils",
    intro: "The following text is from Jane Austen's 1815 novel Emma.",
    text: "The real evils, indeed, of Emma's situation were the power of having rather too much her own way, and a disposition to think a little too well of herself; these were the disadvantages which threatened alloy to her many enjoyments. The danger, however, was at present so unperceived, that they did not by any means rank as misfortunes with her.",
    source: austenEmma,
  },
  {
    id: "tp-p-jewett-littlepage",
    intro:
      "The following text is from Sarah Orne Jewett's 1896 novel The Country of the Pointed Firs. The narrator is staying with Mrs. Todd, an herbalist in a small coastal village.",
    text: "This was Captain Littlepage, whom I had seen only once or twice before, sitting pale and old behind a closed window; never out of doors until now. Mrs. Todd always shook her head gravely when I asked a question, and said that he wasn't what he had been once, and seemed to class him with her other secrets. He might have belonged with a simple which grew in a certain slug-haunted corner of the garden, whose use she could never be betrayed into telling me, though I saw her cutting the tops by moonlight once, as if it were a charm, and not a medicine, like the great fading bloodroot leaves.",
    source: jewett,
  },
  {
    id: "tp-p-gilman-yw-fancy",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1892 short story “The Yellow Wallpaper.”",
    text: "Out of another I get a lovely view of the bay and a little private wharf belonging to the estate. There is a beautiful shaded lane that runs down there from the house. I always fancy I see people walking in these numerous paths and arbors, but John has cautioned me not to give way to fancy in the least. He says that with my imaginative power and habit of story-making a nervous weakness like mine is sure to lead to all manner of excited fancies, and that I ought to use my will and good sense to check the tendency. So I try.",
    source: yellowWallpaper,
  },
  {
    id: "tp-p-austen-emma-father",
    intro: "The following text is from Jane Austen's 1815 novel Emma.",
    text: "How was she to bear the change?—It was true that her friend was going only half a mile from them; but Emma was aware that great must be the difference between a Mrs. Weston, only half a mile from them, and a Miss Taylor in the house; and with all her advantages, natural and domestic, she was now in great danger of suffering from intellectual solitude. She dearly loved her father, but he was no companion for her. He could not meet her in conversation, rational or playful.",
    source: austenEmma,
  },
  {
    id: "tp-p-london-selected",
    intro:
      "The following text is from Jack London's 1903 novel The Call of the Wild. Buck, a dog, has been taken from his home and sold to a man in a red sweater.",
    text: "Now and again men came, strangers, who talked excitedly, wheedlingly, and in all kinds of fashions to the man in the red sweater. And at such times that money passed between them the strangers took one or more of the dogs away with them. Buck wondered where they went, for they never came back; but the fear of the future was strong upon him, and he was glad each time when he was not selected.",
    source: london,
  },
  {
    id: "tp-p-jewett-tansy",
    intro:
      "The following text is from Sarah Orne Jewett's 1896 novel The Country of the Pointed Firs. Mrs. Todd gathers herbs, such as tansy, to make medicines.",
    text: "One day she appeared at the schoolhouse itself, partly out of amused curiosity about my industries; but she explained that there was no tansy in the neighborhood with such snap to it as some that grew about the schoolhouse lot. Being scuffed down all the spring made it grow so much the better, like some folks that had it hard in their youth, and were bound to make the most of themselves before they died.",
    source: jewett,
  },
  {
    id: "tp-p-twain-points",
    intro:
      "The following text is from Mark Twain's 1883 memoir Life on the Mississippi. As a young man, Twain is learning from Mr. Bixby how to pilot a steamboat.",
    text: "Now and then Mr. Bixby called my attention to certain things. Said he, 'This is Six-Mile Point.' I assented. It was pleasant enough information, but I could not see the bearing of it. I was not conscious that it was a matter of any interest to me. Another time he said, 'This is Nine-Mile Point.' Later he said, 'This is Twelve-Mile Point.' They were all about level with the water's edge; they all looked about alike to me; they were monotonously unpicturesque. I hoped Mr. Bixby would change the subject.",
    source: twain,
  },
  {
    id: "tp-p-gilman-yw-pronounced",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1892 short story “The Yellow Wallpaper.” The narrator describes the pattern of the wallpaper in her room.",
    text: "One of those sprawling flamboyant patterns committing every artistic sin. It is dull enough to confuse the eye in following, pronounced enough to constantly irritate, and provoke study . . .",
    source: yellowWallpaper,
  },
  {
    id: "tp-p-thoreau-deliberately",
    intro:
      "The following text is from Henry David Thoreau's 1854 book Walden, in which he describes two years he spent living in a small cabin near Walden Pond in Massachusetts.",
    text: "I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived. I did not wish to live what was not life, living is so dear; nor did I wish to practise resignation, unless it was quite necessary.",
    source: thoreau,
  },
  {
    id: "tp-p-london-unwonted",
    intro:
      "The following text is from Jack London's 1903 novel The Call of the Wild. Perrault, a courier for the Canadian government, has just bought Buck, a dog, during the Klondike gold rush.",
    text: 'Perrault grinned. Considering that the price of dogs had been boomed skyward by the unwonted demand, it was not an unfair sum for so fine an animal. The Canadian Government would be no loser, nor would its despatches travel the slower. Perrault knew dogs, and when he looked at Buck he knew that he was one in a thousand—"One in ten t\'ousand," he commented mentally.',
    source: london,
  },
  {
    id: "tp-p-austen-emma-unite",
    intro: "The following text is from Jane Austen's 1815 novel Emma.",
    text: "Emma Woodhouse, handsome, clever, and rich, with a comfortable home and happy disposition, seemed to unite some of the best blessings of existence; and had lived nearly twenty-one years in the world with very little to distress or vex her.",
    source: austenEmma,
  },
  {
    id: "tp-p-wilde-preface",
    intro:
      "The following text is from the preface to Oscar Wilde's 1891 novel The Picture of Dorian Gray.",
    text: "The artist is the creator of beautiful things. To reveal art and conceal the artist is art's aim. The critic is he who can translate into another manner or a new material his impression of beautiful things.",
    source: wilde,
  },
  {
    id: "tp-p-faraday-flame",
    intro:
      "The following text is from Michael Faraday's 1861 book The Chemical History of a Candle, based on lectures he gave to young people.",
    text: "Now, as to the shape or form of the flame. It concerns us much to know about the condition which the matter of the candle finally assumes at the top of the wick—where you have such beauty and brightness as nothing but combustion or flame can produce.",
    source: faraday,
  },
  {
    id: "tp-p-wharton-academy",
    intro:
      "The following text is from Edith Wharton's 1920 novel The Age of Innocence, set in New York City in the 1870s. The Academy was the city's opera house.",
    text: 'Though there was already talk of the erection, in remote metropolitan distances "above the Forties," of a new Opera House which should compete in costliness and splendour with those of the great European capitals, the world of fashion was still content to reassemble every winter in the shabby red and gold boxes of the sociable old Academy. Conservatives cherished it for being small and inconvenient, and thus keeping out the "new people" whom New York was beginning to dread and yet be drawn to; and the sentimental clung to it for its historic associations, and the musical for its excellent acoustics, always so problematic a quality in halls built for the hearing of music.',
    source: wharton,
  },
  {
    id: "tp-p-burnett-snake",
    intro:
      "The following text is from Frances Hodgson Burnett's 1911 novel The Secret Garden. Mary, a young girl, has been left alone in her family's house in India.",
    text: "But no one came, and as she lay waiting the house seemed to grow more and more silent. She heard something rustling on the matting and when she looked down she saw a little snake gliding along and watching her with eyes like jewels. She was not frightened, because he was a harmless little thing who would not hurt her and he seemed in a hurry to get out of the room. He slipped under the door as she watched him.",
    source: burnett,
  },
  {
    id: "tp-p-alcott-altered",
    intro:
      "The following text is from Louisa May Alcott's 1868 novel Little Women. The four March sisters are talking about Christmas while their father is away serving in the Civil War.",
    text: "Nobody spoke for a minute; then Meg said in an altered tone, \"You know the reason Mother proposed not having any presents this Christmas was because it is going to be a hard winter for everyone; and she thinks we ought not to spend money for pleasure, when our men are suffering so in the army. We can't do much, but we can make our little sacrifices, and ought to do it gladly. But I am afraid I don't,\" and Meg shook her head, as she thought regretfully of all the pretty things she wanted.",
    source: alcott,
  },
  {
    id: "tp-p-wharton-conventions",
    intro:
      "The following text is from Edith Wharton's 1920 novel The Age of Innocence. Newland Archer is attending an opera in New York City.",
    text: 'She sang, of course, "M\'ama!" and not "he loves me," since an unalterable and unquestioned law of the musical world required that the German text of French operas sung by Swedish artists should be translated into Italian for the clearer understanding of English-speaking audiences. This seemed as natural to Newland Archer as all the other conventions on which his life was moulded: such as the duty of using two silver-backed brushes with his monogram in blue enamel to part his hair, and of never appearing in society without a flower (preferably a gardenia) in his buttonhole.',
    source: wharton,
  },
  {
    id: "tp-p-austen-emma-married",
    intro:
      "The following text is from Jane Austen's 1815 novel Emma. Miss Taylor had lived with Emma's family for sixteen years as Emma's governess and friend.",
    text: "Sorrow came—a gentle sorrow—but not at all in the shape of any disagreeable consciousness.—Miss Taylor married. It was Miss Taylor's loss which first brought grief. It was on the wedding-day of this beloved friend that Emma first sat in mournful thought of any continuance. The wedding over, and the bride-people gone, her father and herself were left to dine together, with no prospect of a third to cheer a long evening. Her father composed himself to sleep after dinner, as usual, and she had then only to sit and think of what she had lost.",
    source: austenEmma,
  },
  {
    id: "tp-p-twain-education",
    intro:
      "The following text is from Mark Twain's 1883 memoir Life on the Mississippi. Twain is training to pilot steamboats under Mr. Bixby.",
    text: "When I had learned the name and position of every visible feature of the river; when I had so mastered its shape that I could shut my eyes and trace it from St. Louis to New Orleans; when I had learned to read the face of the water as one would cull the news from the morning paper; and finally, when I had trained my dull memory to treasure up an endless array of soundings and crossing-marks, and keep fast hold of them, I judged that my education was complete: so I got to tilting my cap to the side of my head, and wearing a tooth-pick in my mouth at the wheel. Mr. Bixby had his eye on these airs.",
    source: twain,
  },
  {
    id: "tp-p-jewett-procession",
    intro:
      "The following text is from Sarah Orne Jewett's 1896 novel The Country of the Pointed Firs. The narrator is watching a funeral procession walk along the coast.",
    text: "The bay-sheltered islands and the great sea beyond stretched away to the far horizon southward and eastward; the little procession in the foreground looked futile and helpless on the edge of the rocky shore. It was a glorious day early in July, with a clear, high sky; there were no clouds, there was no noise of the sea. The song sparrows sang and sang, as if with joyous knowledge of immortality, and contempt for those who could so pettily concern themselves with death. I stood watching until the funeral procession had crept round a shoulder of the slope below and disappeared from the great landscape as if it had gone into a cave.",
    source: jewett,
  },
  {
    id: "tp-p-dickens-convict",
    intro:
      "The following text is from Charles Dickens's 1861 novel Great Expectations. Pip, a young boy, is alone in a churchyard when a stranger appears.",
    text: "A fearful man, all in coarse gray, with a great iron on his leg. A man with no hat, and with broken shoes, and with an old rag tied round his head. A man who had been soaked in water, and smothered in mud, and lamed by stones, and cut by flints, and stung by nettles, and torn by briars; who limped, and shivered, and glared, and growled; and whose teeth chattered in his head as he seized me by the chin.",
    source: dickens,
  },
  {
    id: "tp-p-twain-romance",
    intro:
      "Text 1 is from Mark Twain's 1883 memoir Life on the Mississippi, which describes his years learning to pilot steamboats.",
    text: "No, the romance and the beauty were all gone from the river. All the value any feature of it had for me now was the amount of usefulness it could furnish toward compassing the safe piloting of a steamboat. Since those days, I have pitied doctors from my heart. What does the lovely flush in a beauty's cheek mean to a doctor but a 'break' that ripples above some deadly disease. Are not all her visible charms sown thick with what are to him the signs and symbols of hidden decay? Does he ever see her beauty at all, or doesn't he simply view her professionally, and comment upon her unwholesome condition all to himself? And doesn't he sometimes wonder whether he has gained most or lost most by learning his trade?",
    source: twain,
  },
  {
    id: "tp-p-faraday-beautiful",
    intro:
      "Text 2 is from Michael Faraday's 1861 book The Chemical History of a Candle, based on lectures that explained the chemistry of a burning candle.",
    text: "Is it not beautiful to think that such a process is going on, and that such a dirty thing as charcoal can become so incandescent? You see it comes to this—that all bright flames contain these solid particles; all things that burn and produce solid particles, either during the time they are burning, as in the candle, or immediately after being burnt, as in the case of the gunpowder and iron-filings,—all these things give us this glorious and beautiful light.",
    source: faraday,
  },
  {
    id: "tp-p-washington-bucket",
    intro:
      "Text 1 is from a speech Booker T. Washington gave in Atlanta in 1895, printed in his 1901 autobiography Up from Slavery. He has just told a story about sailors who learned that the river water around their ship was fresh.",
    text: 'To those of my race who depend on bettering their condition in a foreign land or who underestimate the importance of cultivating friendly relations with the Southern white man, who is their next-door neighbour, I would say: "Cast down your bucket where you are"—cast it down in making friends in every manly way of the people of all races by whom we are surrounded. Cast it down in agriculture, mechanics, in commerce, in domestic service, and in the professions.',
    source: washington,
  },
  {
    id: "tp-p-dubois-three-things",
    intro: "Text 2 is from W. E. B. Du Bois's 1903 book The Souls of Black Folk.",
    text: "In answer to this, it has been claimed that the Negro can survive only through submission. Mr. Washington distinctly asks that black people give up, at least for the present, three things,— First, political power, Second, insistence on civil rights, Third, higher education of Negro youth,—and concentrate all their energies on industrial education, and accumulation of wealth, and the conciliation of the South.",
    source: dubois,
  },
  {
    id: "tp-p-douglass-pathway",
    intro:
      "Text 1 is from Frederick Douglass's 1845 autobiography. Douglass has just overheard his enslaver forbid anyone to teach him to read.",
    text: "These words sank deep into my heart, stirred up sentiments within that lay slumbering, and called into existence an entirely new train of thought. It was a new and special revelation, explaining dark and mysterious things, with which my youthful understanding had struggled, but struggled in vain. I now understood what had been to me a most perplexing difficulty—to wit, the white man's power to enslave the black man. It was a grand achievement, and I prized it highly. From that moment, I understood the pathway from slavery to freedom. It was just what I wanted, and I got it at a time when I the least expected it.",
    source: douglass,
  },
  {
    id: "tp-p-washington-longing",
    intro: "Text 2 is from Booker T. Washington's 1901 autobiography Up from Slavery.",
    text: "From the time that I can remember having any thoughts about anything, I recall that I had an intense longing to learn to read. I determined, when quite a small child, that, if I accomplished nothing else in life, I would in some way get enough education to enable me to read common books and newspapers. . . . I had learned from somebody that the way to begin to read was to learn the alphabet, so I tried in all the ways I could think of to learn it,—all of course without a teacher, for I could find no one to teach me.",
    source: washington,
  },
  {
    id: "tp-p-washington-speaking",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. Miss Lord was one of his teachers.",
    text: "Whatever ability I may have as a public speaker I owe in a measure to Miss Lord. When she found out that I had some inclination in this direction, she gave me private lessons in the matter of breathing, emphasis, and articulation. Simply to be able to talk in public for the sake of talking has never had the least attraction to me. In fact, I consider that there is nothing so empty and unsatisfactory as mere abstract public speaking; but from my early childhood I have had a desire to do something to make the world better, and then to be able to speak to the world about that thing.",
    source: washington,
  },
  {
    id: "tp-p-herland-physiology",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1915 novel Herland. Three American men describe what they learned about the people of an isolated country.",
    text: "Physiology they were quite familiar with. Indeed, when it came to the simpler and more concrete sciences, wherein the subject matter was at hand and they had but to exercise their minds upon it, the results were surprising. They had worked out a chemistry, a botany, a physics, with all the blends where a science touches an art, or merges into an industry, to such fullness of knowledge as made us feel like schoolchildren.",
    source: gilman,
  },
  {
    id: "tp-p-dubois-john",
    intro:
      "The following text is from W. E. B. Du Bois's 1903 book The Souls of Black Folk. John has returned to his hometown in Georgia to open a school.",
    text: "For John, it had been a long, hard pull to get things started in the rickety old shanty that sheltered his school. The Negroes were rent into factions for and against him, the parents were careless, the children irregular and dirty, and books, pencils, and slates largely missing. Nevertheless, he struggled hopefully on, and seemed to see at last some glimmering of dawn. The attendance was larger and the children were a shade cleaner this week. Even the booby class in reading showed a little comforting progress. So John settled himself with renewed patience this afternoon.",
    source: dubois,
  },
  {
    id: "tp-p-thoreau-factory",
    intro: "The following text is from Henry David Thoreau's 1854 book Walden.",
    text: "I cannot believe that our factory system is the best mode by which men may get clothing. The condition of the operatives is becoming every day more like that of the English; and it cannot be wondered at, since, as far as I have heard or observed, the principal object is, not that mankind may be well and honestly clad, but, unquestionably, that corporations may be enriched. In the long run men hit only what they aim at. Therefore, though they should fail immediately, they had better aim at something high.",
    source: thoreau,
  },
  {
    id: "tp-p-montgomery-history",
    intro:
      "The following text is from L. M. Montgomery's 1908 novel Anne of Green Gables. Anne is writing to her friend Diana while taking a series of exams.",
    text: '"At noon we went home for dinner and then back again for history in the afternoon. The history was a pretty hard paper and I got dreadfully mixed up in the dates. Still, I think I did fairly well today. But oh, Diana, tomorrow the geometry exam comes off and when I think of it it takes every bit of determination I possess to keep from opening my Euclid. If I thought the multiplication table would help me any I would recite it from now till tomorrow morning.',
    source: montgomery,
  },
  {
    id: "tp-p-gilman-yw-paper",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1892 short story “The Yellow Wallpaper.” The narrator describes the room where she is staying.",
    text: "The paint and paper look as if a boys' school had used it. It is stripped off—the paper—in great patches all around the head of my bed, about as far as I can reach, and in a great place on the other side of the room low down. I never saw a worse paper in my life.",
    source: yellowWallpaper,
  },
  {
    id: "tp-p-gilman-yw-smell",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1892 short story “The Yellow Wallpaper.”",
    text: "But there is something else about that paper—the smell! I noticed it the moment we came into the room, but with so much air and sun it was not bad. Now we have had a week of fog and rain, and whether the windows are open or not, the smell is here.",
    source: yellowWallpaper,
  },
  {
    id: "tp-p-austen-emma-governess",
    intro: "The following text is from Jane Austen's 1815 novel Emma.",
    text: "Sixteen years had Miss Taylor been in Mr. Woodhouse's family, less as a governess than a friend, very fond of both daughters, but particularly of Emma. Between them it was more the intimacy of sisters. Even before Miss Taylor had ceased to hold the nominal office of governess, the mildness of her temper had hardly allowed her to impose any restraint; and the shadow of authority being now long passed away, they had been living together as friend and friend very mutually attached, and Emma doing just what she liked; highly esteeming Miss Taylor's judgment, but directed chiefly by her own.",
    source: austenEmma,
  },
  {
    id: "tp-p-london-rope",
    intro:
      "The following text is from Jack London's 1903 novel The Call of the Wild. Buck, a dog, has been stolen and shipped north in a crate.",
    text: "He was glad for one thing: the rope was off his neck. That had given them an unfair advantage; but now that it was off, he would show them. They would never get another rope around his neck. Upon that he was resolved.",
    source: london,
  },
  {
    id: "tp-p-burnett-footsteps",
    intro:
      "The following text is from Frances Hodgson Burnett's 1911 novel The Secret Garden. Mary, a young girl, is alone in her family's house in India during an outbreak of disease.",
    text: "Almost the next minute she heard footsteps in the compound, and then on the veranda. They were men's footsteps, and the men entered the bungalow and talked in low voices.",
    source: burnett,
  },
  {
    id: "tp-p-london-meal",
    intro:
      "The following text is from Jack London's 1903 novel The Call of the Wild. Buck, a dog, has just been beaten by the man in the red sweater who bought him.",
    text: "As he spoke he fearlessly patted the head he had so mercilessly pounded, and though Buck's hair involuntarily bristled at touch of the hand, he endured it without protest. When the man brought him water he drank eagerly, and later bolted a generous meal of raw meat, chunk by chunk, from the man's hand.",
    source: london,
  },
  {
    id: "tp-p-gilman-yw-room",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1892 short story “The Yellow Wallpaper.”",
    text: "It is a big, airy room, the whole floor nearly, with windows that look all ways, and air and sunshine galore. It was nursery first and then playground and gymnasium, I should judge; for the windows are barred for little children, and there are rings and things in the walls.",
    source: yellowWallpaper,
  },
  {
    id: "tp-p-gilman-yw-eyes",
    intro:
      "The following text is from Charlotte Perkins Gilman's 1892 short story “The Yellow Wallpaper.” The narrator describes the pattern of the wallpaper in her room.",
    text: "I get positively angry with the impertinence of it and the everlastingness. Up and down and sideways they crawl, and those absurd, unblinking eyes are everywhere. There is one place where two breadths didn't match, and the eyes go all up and down the line, one a little higher than the other.",
    source: yellowWallpaper,
  },
  {
    id: "tp-p-burnett-garden",
    intro:
      "The following text is from Frances Hodgson Burnett's 1911 novel The Secret Garden. Mary has begun clearing weeds from a neglected garden.",
    text: "Mistress Mary worked in her garden until it was time to go to her midday dinner. In fact, she was rather late in remembering, and when she put on her coat and hat, and picked up her skipping-rope, she could not believe that she had been working two or three hours. She had been actually happy all the time; and dozens and dozens of the tiny, pale green points were to be seen in cleared places, looking twice as cheerful as they had looked before when the grass and weeds had been smothering them.",
    source: burnett,
  },
  {
    id: "tp-p-dickens-pip",
    intro:
      "The following text is from the opening of Charles Dickens's 1861 novel Great Expectations.",
    text: "My father's family name being Pirrip, and my Christian name Philip, my infant tongue could make of both names nothing longer or more explicit than Pip. So, I called myself Pip, and came to be called Pip.",
    source: dickens,
  },
  {
    id: "tp-p-london-crate",
    intro:
      "The following text is from Jack London's 1903 novel The Call of the Wild. Buck, a dog, is locked in a wooden crate, and a man is breaking it open with a hatchet.",
    text: "Buck rushed at the splintering wood, sinking his teeth into it, surging and wrestling with it. Wherever the hatchet fell on the outside, he was there on the inside, snarling and growling, as furiously anxious to get out as the man in the red sweater was calmly intent on getting him out.",
    source: london,
  },
  {
    id: "tp-p-darwin-body",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms. Darwin kept earthworms in pots covered with glass plates.",
    text: "The whole body of a worm is sensitive to contact. A slight puff of air from the mouth causes an instant retreat. The glass plates placed over the pots did not fit closely, and blowing through the very narrow chinks thus left, often sufficed to cause a rapid retreat.",
    source: darwin,
  },
  {
    id: "tp-p-darwin-castings",
    intro:
      "The following text is from Charles Darwin's 1881 book The Formation of Vegetable Mould, through the Action of Worms.",
    text: "In this table we see that castings which had been ejected at the mouth of the same burrow, and which in most cases appeared fresh and always retained their vermiform configuration, generally exceeded an ounce in weight after being dried, and sometimes nearly equalled a quarter of a pound.",
    source: darwin,
  },
  {
    id: "tp-p-galileo-moons",
    intro:
      "The following text is from Robert Ball's 1895 book Great Astronomers. Ball is describing what Galileo saw when he first turned a telescope on the sky.",
    text: "But the greatest discovery made by the telescope in these early days, perhaps, indeed, the greatest discovery that the telescope has ever accomplished, was the detection of the system of four satellites revolving around the great planet Jupiter. This phenomenon was so wholly unexpected by Galileo that, at first, he could hardly believe his eyes. However, the reality of the existence of a system of four moons attending the great planet was soon established beyond all question.",
    source: ballAstronomers,
  },
  {
    id: "tp-p-james-nonplussed",
    intro:
      "The following text is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "An 'uneducated' person is one who is nonplussed by all but the most habitual situations. On the contrary, one who is educated is able practically to extricate himself, by means of the examples with which his memory is stored and of the abstract conceptions which he has acquired, from circumstances in which he never was placed before.",
    source: james,
  },
  {
    id: "tp-p-ptolemy",
    intro: "The following text is from Robert Ball's 1895 book Great Astronomers.",
    text: "Ptolemy is, without doubt, the greatest figure in ancient astronomy. He gathered up the wisdom of the philosophers who had preceded him. He incorporated this with the results of his own observations, and illumined it with his theories. His speculations, even when they were, as we now know, quite erroneous, had such an astonishing verisimilitude to the actual facts of nature that they commanded universal assent. Even in these modern days we not unfrequently find lovers of paradox who maintain that Ptolemy's doctrines not only seem true, but actually are true.",
    source: ballAstronomers,
  },
  {
    id: "tp-p-chopin-boys",
    intro: "The following text is from Kate Chopin's 1899 novel The Awakening.",
    text: "If one of the little Pontellier boys took a tumble whilst at play, he was not apt to rush crying to his mother's arms for comfort; he would more likely pick himself up, wipe the water out of his eyes and the sand out of his mouth, and go on playing. Tots as they were, they pulled together and stood their ground in childish battles with doubled fists and uplifted voices, which usually prevailed against the other mother-tots.",
    source: chopin,
  },
  {
    id: "tp-p-cather-hedge",
    intro:
      "The following text is from Willa Cather's 1918 novel My Ántonia. The narrator, a boy, is seeing his grandparents' Nebraska farm for the first time.",
    text: "North of the house, inside the ploughed fire-breaks, grew a thick-set strip of box-elder trees, low and bushy, their leaves already turning yellow. This hedge was nearly a quarter of a mile long, but I had to look very hard to see it at all. The little trees were insignificant against the grass. It seemed as if the grass were about to run over them, and over the plum-patch behind the sod chicken-house.",
    source: cather,
  },
  {
    id: "tp-p-ball-rectangle",
    intro: "The following text is from Robert Ball's 1885 book The Story of the Heavens.",
    text: "The next fine night try to count how many stars are visible within that rectangle. On a very fine night, without a moon, perhaps a dozen might be perceived, or even more, according to the keenness of the eyesight. But when the opera-glass is directed to the same part of the constellation an astonishing sight is witnessed. A hundred stars can now be seen with the greatest ease.",
    source: ballHeavens,
  },
  {
    id: "tp-p-galileo-sceptics",
    intro:
      "The following text is from Robert Ball's 1895 book Great Astronomers. Galileo has just announced that he has seen four moons circling Jupiter.",
    text: "Of course there were, as usual, a few incredulous people who refused to believe the assertion that four more moving bodies had to be added to the planetary system. They scoffed at the notion; they said the satellites may have been in the telescope, but that they were not in the sky. One sceptical philosopher is reported to have affirmed, that even if he saw the moons of Jupiter himself he would not believe in them, as their existence was contrary to the principles of common-sense!",
    source: ballAstronomers,
  },
  {
    id: "tp-p-cather-afternoons",
    intro:
      "The following text is from Willa Cather's 1918 novel My Ántonia. The narrator is remembering his childhood in Nebraska.",
    text: "All those fall afternoons were the same, but I never got used to them. As far as we could see, the miles of copper-red grass were drenched in sunlight that was stronger and fiercer than at any other time of the day. The blond cornfields were red gold, the haystacks turned rosy and threw long shadows. The whole prairie was like the bush that burned with fire and was not consumed. That hour always had the exultation of victory, of triumphant ending, like a hero's death—heroes who died young and gloriously. It was a sudden transfiguration, a lifting-up of day.",
    source: cather,
  },
  {
    id: "tp-p-melville-city",
    intro:
      "The following text is from Herman Melville's 1851 novel Moby-Dick. The narrator is describing Manhattan.",
    text: "Circumambulate the city of a dreamy Sabbath afternoon. Go from Corlears Hook to Coenties Slip, and from thence, by Whitehall, northward. What do you see?—Posted like silent sentinels all around the town, stand thousands upon thousands of mortal men fixed in ocean reveries. Some leaning against the spiles; some seated upon the pier-heads; some looking over the bulwarks of ships from China; some high aloft in the rigging, as if striving to get a still better seaward peep. But these are all landsmen; of week days pent up in lath and plaster—tied to counters, nailed to benches, clinched to desks. How then is this? Are the green fields gone? What do they here?",
    source: melville,
  },
  {
    id: "tp-p-kepler-tycho",
    intro:
      "The following text is from Robert Ball's 1895 book Great Astronomers. The astronomer Johannes Kepler had been working as an assistant to Tycho Brahe.",
    text: "On Tycho's death, which occurred soon after, an opening presented itself which gave Kepler the opportunity his genius demanded. He was appointed to succeed Tycho in the position of imperial mathematician. But a far more important point, both for Kepler and for science, was that to him was confided the use of Tycho's observations. It was, indeed, by the discussion of Tycho's results that Kepler was enabled to make the discoveries which form such an important part of astronomical history.",
    source: ballAstronomers,
  },
  {
    id: "tp-p-darwin-kitten",
    intro:
      "The following text is from Charles Darwin's 1872 book The Expression of the Emotions in Man and Animals.",
    text: "It is well known that cats dislike wetting their feet, owing, it is probable, to their having aboriginally inhabited the dry country of Egypt; and when they wet their feet they shake them violently. My daughter poured some water into a glass close to the head of a kitten; and it immediately shook its feet in the usual manner; so that here we have an habitual movement falsely excited by an associated sound instead of by the sense of touch.",
    source: darwinExpression,
  },
  {
    id: "tp-p-cather-eyes",
    intro:
      "The following text is from Willa Cather's 1918 novel My Ántonia. The narrator and his new neighbors, Ántonia and Yulka, do not yet share a language.",
    text: "We sat down and made a nest in the long red grass. Yulka curled up like a baby rabbit and played with a grasshopper. Antonia pointed up to the sky and questioned me with her glance. I gave her the word, but she was not satisfied and pointed to my eyes. I told her, and she repeated the word, making it sound like 'ice.' She pointed up to the sky, then to my eyes, then back to the sky, with movements so quick and impulsive that she distracted me, and I had no idea what she wanted. She got up on her knees and wrung her hands. She pointed to her own eyes and shook her head, then to mine and to the sky, nodding violently.",
    source: cather,
  },
  {
    id: "tp-p-fabre-locust",
    intro:
      "The following text is from J. Henri Fabre's The Life of the Spider, translated by Alexander Teixeira de Mattos in 1912.",
    text: "The Locust in particular, the fiery Locust, who releases the spring of his long shanks at random, often falls into the trap. One imagines that his strength ought to frighten the Spider; the kick of his spurred levers should enable him to make a hole, then and there, in the web and to get away. But not at all. If he does not free himself at the first effort, the Locust is lost.",
    source: fabreSpider,
  },
  {
    id: "tp-p-cather-road",
    intro: "The following text is from Willa Cather's 1918 novel My Ántonia.",
    text: "I could hardly wait to see what lay beyond that cornfield; but there was only red grass like ours, and nothing else, though from the high wagon-seat one could look off a long way. The road ran about like a wild thing, avoiding the deep draws, crossing them where they were wide and shallow. And all along it, wherever it looped or ran, the sunflowers grew; some of them were as big as little trees, with great rough leaves and many branches which bore dozens of blossoms. They made a gold ribbon across the prairie.",
    source: cather,
  },
  {
    id: "tp-p-fabre-zigzag",
    intro:
      "The following text is from J. Henri Fabre's The Life of the Spider, translated by Alexander Teixeira de Mattos in 1912. Some spiders finish a web by adding a thick zigzag of silk near its center.",
    text: "That the Spider feels satisfied when, after passing and repassing from spoke to spoke, she finishes her spiral, is beyond a doubt: the work achieved ensures her food for a few days to come. But, in this particular case, the vanity of the spinstress has naught to say to the matter: the strong silk zigzag is added to impart greater firmness to the web.",
    source: fabreSpider,
  },
  {
    id: "tp-p-maeterlinck-winters",
    intro:
      "The following text is from Maurice Maeterlinck's 1901 book The Life of the Bee, translated by Alfred Sutro. Maeterlinck is discussing hives that send out several new swarms in a single season.",
    text: "Such extraordinary multiplication is above all noticeable after disastrous winters; and one might almost believe that the bees, forever in touch with the secret desires of nature, are conscious of the dangers that menace their race. But at ordinary times this fever will rarely occur in a strong and well-governed hive. There are many that swarm only once; and some, indeed, not at all.",
    source: maeterlinck,
  },
  {
    id: "tp-p-copernicus-ship",
    intro: "The following text is from Robert Ball's 1895 book Great Astronomers.",
    text: "Copernicus shows clearly how the observed phenomena could be accounted for just as completely by a rotation of the earth as by a rotation of the heavens. He alludes to the fact that, to those on board a vessel which is moving through smooth water, the vessel itself appears to be at rest, while the objects on shore seem to be moving past. If, therefore, the earth were rotating uniformly, we dwellers upon the earth, oblivious of our own movement, would wrongly attribute to the stars the displacement which was actually the consequence of our own motion.",
    source: ballAstronomers,
  },
  {
    id: "tp-p-ball-swallow",
    intro: "The following text is from Robert Ball's 1885 book The Story of the Heavens.",
    text: "In all directions the sun pours forth, with the most prodigal liberality, its torrents of light and of heat. The earth can only grasp the merest fraction, less than the 2,000,000,000th part of the whole. Our fellow planets and the moon also intercept a trifle; but how small is the portion of the mighty flood which they can utilise! The sip that a flying swallow takes from a river is as far from exhausting the water in the river as are the planets from using all the heat which streams from the sun.",
    source: ballHeavens,
  },
  {
    id: "tp-p-maeterlinck-mistakes",
    intro:
      "Text 1 is from Maurice Maeterlinck's 1901 book The Life of the Bee, translated by Alfred Sutro. Reaumur was an earlier naturalist.",
    text: 'The bees, however, are not infallible, nor does their certainty appear mechanical. They will commit grave errors at times, when circumstances present unusual difficulty. They will often leave too much space, or too little, between the combs. This they will remedy as best they can, either by giving an oblique twist to the comb that too nearly approaches the other, or by introducing an irregular comb into the gap. "The bees sometimes make mistakes," Reaumur remarks on this subject, "and herein we may find yet another fact which appears to prove that they reason."',
    source: maeterlinck,
  },
  {
    id: "tp-p-fabre-barricades",
    intro:
      "Text 2 is from J. Henri Fabre's Bramble-Bees and Others, translated by Alexander Teixeira de Mattos in 1915. The Megachile is a kind of bee that seals its nest with pieces of leaves.",
    text: "The long and useless barricades then belong to the last hours of the Megachile's life, when the eggs are all laid; the mother, whose ovaries are exhausted, persists in building. Her instinct is to cut out and heap up pieces of leaves; obeying this impulse, she cuts out and heaps up even when the supreme reason for this labour ceases. The eggs are no longer there, but some strength remains; and that strength is expended as the safety of the species demanded in the beginning. The wheels of action go on turning in the absence of the motives for action; they continue their movement as though by a sort of acquired velocity. What clearer proof can we hope to find of the unconsciousness of the animal stimulated by instinct?",
    source: fabreBees,
  },
  {
    id: "tp-p-whitman-astronomer",
    intro:
      "Text 1 is a poem by Walt Whitman, as printed in the 1892 edition of Leaves of Grass.",
    text: "When I heard the learn'd astronomer,\nWhen the proofs, the figures, were ranged in columns before me,\nWhen I was shown the charts and diagrams, to add, divide, and measure them,\nWhen I sitting heard the astronomer where he lectured with much applause in the lecture-room,\nHow soon unaccountable I became tired and sick,\nTill rising and gliding out I wander'd off by myself,\nIn the mystical moist night-air, and from time to time,\nLook'd up in perfect silence at the stars.",
    source: whitman,
  },
  {
    id: "tp-p-ball-venus",
    intro:
      "Text 2 is from Robert Ball's 1885 book The Story of the Heavens. Ball is describing the planet Venus.",
    text: "Who has not been delighted with the view of this glorious object? It is not to be seen at all times. For months together the star of evening is hidden from mortal gaze. Its beauties are even enhanced by the caprice and the uncertainty which attend its appearance. We do not say that there is any caprice in the movements of Venus, as known to those who diligently consult their almanacs. The movements of the lovely planet are there prescribed with a prosaic detail hardly in harmony with the character usually ascribed to the Goddess of Love. But to those who do not devote particular attention to the stars, the very unexpectedness of its appearance is one of its greatest charms.",
    source: ballHeavens,
  },
  {
    id: "tp-p-dickinson-success",
    intro: "The following text is a poem by Emily Dickinson, published in 1890.",
    text: "Success is counted sweetest\nBy those who ne'er succeed.\nTo comprehend a nectar\nRequires sorest need.\n\nNot one of all the purple host\nWho took the flag to-day\nCan tell the definition,\nSo clear, of victory,\n\nAs he, defeated, dying,\nOn whose forbidden ear\nThe distant strains of triumph\nBreak, agonized and clear!",
    source: dickinson,
  },
  {
    id: "tp-p-darwin-beetle",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin's ship is about ten miles from the coast, surrounded by butterflies. The Carabidae are a family of beetles.",
    text: "Some moths and hymenoptera accompanied the butterflies; and a fine beetle (Calosoma) flew on board. Other instances are known of this beetle having been caught far out at sea; and this is the more remarkable, as the greater number of the Carabidae seldom or never take wing. The day had been fine and calm, and the one previous to it equally so, with light and variable airs. Hence we cannot suppose that the insects were blown off the land, but we must conclude that they voluntarily took flight.",
    source: darwinBeagle,
  },
  {
    id: "tp-p-darwin-agouti",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. The Agouti is an animal that Darwin observed in South America.",
    text: "It is a singular fact, that although the Agouti is not now found as far south as Port St. Julian, yet that Captain Wood, in his voyage in 1670, talks of them as being numerous there. What cause can have altered, in a wide, uninhabited, and rarely-visited country, the range of an animal like this? It appears also, from the number shot by Captain Wood in one day at Port Desire, that they must have been considerably more abundant there formerly than at present.",
    source: darwinBeagle,
  },
  {
    id: "tp-p-darwin-islands",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin is describing the climate of the Galapagos Islands.",
    text: "Excepting during one short season, very little rain falls, and even then it is irregular; but the clouds generally hang low. Hence, whilst the lower parts of the islands are very sterile, the upper parts, at a height of a thousand feet and upwards, possess a damp climate and a tolerably luxuriant vegetation.",
    source: darwinBeagle,
  },
  {
    id: "tp-p-maeterlinck-queen",
    intro:
      "The following text is from Maurice Maeterlinck's 1901 book The Life of the Bee, translated by Alfred Sutro. A beekeeper is testing a way to give a hive a new queen. Huber was an earlier naturalist.",
    text: "He then lifts a corner of the inner cover of the orphaned hive, and places the strange queen on the top of one of the combs. Her former isolation having terrified her, she is delighted to find herself in the midst of the bees; and being famished she eagerly accepts the food they offer her. The workers, deceived by her assurance, do not examine her, but probably imagine that their old queen has returned, and welcome her joyfully. It would seem, therefore, that, contrary to the opinion of Huber and all other investigators, the bees are not capable of recognising their queen.",
    source: maeterlinck,
  },
  {
    id: "tp-p-dubois-cotton",
    intro:
      "The following text is from W. E. B. Du Bois's 1903 book The Souls of Black Folk. Du Bois is describing tenant farmers in Georgia.",
    text: "The currency of the Black Belt is cotton. It is a crop always salable for ready money, not usually subject to great yearly fluctuations in price, and one which the Negroes know how to raise. The landlord therefore demands his rent in cotton, and the merchant will accept mortgages on no other crop. There is no use asking the black tenant, then, to diversify his crops,--he cannot under this system.",
    source: dubois,
  },
  {
    id: "tp-p-ball-moon",
    intro: "The following text is from Robert Ball's 1885 book The Story of the Heavens.",
    text: "It will be easily seen that the apparent size of the moon must be connected with its real distance from the earth. Suppose, for the sake of illustration, that the moon were to recede into space, its size would seem to dwindle, and long ere it had reached the distance of even the very nearest of the other celestial bodies it would have shrunk into insignificance. On the other hand, if the moon were to come nearer to the earth, its apparent size would gradually increase until, when close to our globe, it would seem like a mighty continent stretching over the sky. We find that the apparent size of the moon is nearly constant, and hence we infer that the average distance of the same body is also nearly constant.",
    source: ballHeavens,
  },
  {
    id: "tp-p-darwin-gestures",
    intro:
      "Text 1 is from Charles Darwin's 1872 book The Expression of the Emotions in Man and Animals.",
    text: "He who gives way to violent gestures will increase his rage; he who does not control the signs of fear will experience fear in a greater degree; and he who remains passive when overwhelmed with grief loses his best chance of recovering elasticity of mind. These results follow partly from the intimate relation which exists between almost all the emotions and their outward manifestations; and partly from the direct influence of exertion on the heart, and consequently on the brain. Even the simulation of an emotion tends to arouse it in our minds.",
    source: darwinExpression,
  },
  {
    id: "tp-p-james-cheerful",
    intro: "Text 2 is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "Action seems to follow feeling, but really action and feeling go together; and by regulating the action, which is under the more direct control of the will, we can indirectly regulate the feeling, which is not. Thus the sovereign voluntary path to cheerfulness, if our spontaneous cheerfulness be lost, is to sit up cheerfully, to look round cheerfully, and to act and speak as if cheerfulness were already there. If such conduct does not make you soon feel cheerful, nothing else on that occasion can.",
    source: james,
  },
  {
    id: "tp-p-james-secret",
    intro:
      "Text 1 is from William James's 1899 book Talks to Teachers on Psychology: and to Students on Some of Life's Ideals.",
    text: "But this feeling is in each of us a vital secret, for sympathy with which we vainly look to others. The others are too much absorbed in their own vital secrets to take an interest in ours. Hence the stupidity and injustice of our opinions, so far as they deal with the significance of alien lives. Hence the falsity of our judgments, so far as they presume to decide in an absolute way on the value of other persons' conditions or ideals.",
    source: james,
  },
  {
    id: "tp-p-dubois-card",
    intro:
      "Text 2 is from W. E. B. Du Bois's 1903 book The Souls of Black Folk. Du Bois is recalling his childhood in New England.",
    text: "In a wee wooden schoolhouse, something put it into the boys' and girls' heads to buy gorgeous visiting-cards--ten cents a package--and exchange. The exchange was merry, till one girl, a tall newcomer, refused my card,--refused it peremptorily, with a glance. Then it dawned upon me with a certain suddenness that I was different from the others; or like, mayhap, in heart and life and longing, but shut out from their world by a vast veil.",
    source: dubois,
  },
  {
    id: "tp-p-darwin-valparaiso",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin is in the hills of Chile. Anson was an earlier British naval commander.",
    text: "The evening was fine, and the atmosphere so clear, that the masts of the vessels at anchor in the bay of Valparaiso, although no less than twenty-six geographical miles distant, could be distinguished clearly as little black streaks. A ship doubling the point under sail, appeared as a bright white speck. Anson expresses much surprise, in his voyage, at the distance at which his vessels were discovered from the coast; but he did not sufficiently allow for the height of the land, and the great transparency of the air.",
    source: darwinBeagle,
  },
  {
    id: "tp-p-maeterlinck-obeys",
    intro:
      "The following text is from Maurice Maeterlinck's 1901 book The Life of the Bee, translated by Alfred Sutro. The calyces are the parts of flowers that hold nectar.",
    text: "And whom does the queen-bee obey? She is ruled by nourishment given her; for she does not take her own food, but is fed like a child by the very workers whom her fecundity harasses. And the food these workers deal out is nicely proportioned to the abundance of flowers, to the spoil brought back by those who visit the calyces. Here, then, as everywhere else in the world, one part of the circle is wrapped in darkness; here, as everywhere, it is from without, from an unknown power, that the supreme order issues; and the bees, like ourselves, obey the nameless lord of the wheel that incessantly turns on itself, and crushes the wills that have set it in motion.",
    source: maeterlinck,
  },
  {
    id: "tp-p-james-cramming",
    intro:
      "The following text is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "You now see why 'cramming' must be so poor a mode of study. Cramming seeks to stamp things in by intense application immediately before the ordeal. But a thing thus learned can form but few associations. On the other hand, the same thing recurring on different days, in different contexts, read, recited on, referred to again and again, related to other things and reviewed, gets well wrought into the mental structure. This is the reason why you should enforce on your pupils habits of continuous application. There is no moral turpitude in cramming. It would be the best, because the most economical, mode of study if it led to the results desired. But it does not, and your older pupils can readily be made to see the reason why.",
    source: james,
  },
  {
    id: "tp-p-ball-gravity",
    intro: "The following text is from Robert Ball's 1885 book The Story of the Heavens.",
    text: "We are accustomed to regard gravitation as a force of stupendous magnitude. Does not gravitation control the moon in its revolution around the earth? Is not even the mighty earth itself retained in its path around the sun by the surpassing power of the sun's attraction? No doubt the actual force which keeps the earth in its path, as well as that which retains the moon in our neighbourhood, is of vast intensity, but that is because gravitation is in such cases associated with bodies of enormous mass. No one can deny that all bodies accessible to our observation appear to attract each other in accordance with the law of gravitation; but it must be confessed that, unless one or both of the attracting bodies is of gigantic dimensions, the intensity is almost immeasurably small.",
    source: ballHeavens,
  },
  {
    id: "tp-p-james-memory",
    intro:
      "The following text is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "We have, then, not so much a faculty of memory as many faculties of memory. We have as many as we have systems of objects habitually thought of in connection with each other. A given object is held in the memory by the associates it has acquired within its own system exclusively. Learning the facts of another system will in no wise help it to stay in the mind, for the simple reason that it has no 'cues' within that other system.",
    source: james,
  },
  {
    id: "tp-p-cather-oration",
    intro:
      "The following text is from Willa Cather's 1918 novel My Ántonia. The narrator, Jim, has just graduated from high school. Mrs. Harling is a neighbor.",
    text: "I thought my oration very good. It stated with fervour a great many things I had lately discovered. Mrs. Harling came to the Opera House to hear the Commencement exercises, and I looked at her most of the time while I made my speech. Her keen, intelligent eyes never left my face. Afterward she came back to the dressing-room where we stood, with our diplomas in our hands, walked up to me, and said heartily: 'You surprised me, Jim. I didn't believe you could do as well as that. You didn't get that speech out of books.' Among my graduation presents there was a silk umbrella from Mrs. Harling, with my name on the handle.",
    source: cather,
  },
  {
    id: "tp-p-darwin-potatoes",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin is crossing the Andes with two companions. A Papin's digester is an early pressure cooker.",
    text: 'At the place where we slept water necessarily boiled, from the diminished pressure of the atmosphere, at a lower temperature than it does in a less lofty country; the case being the converse of that of a Papin\'s digester. Hence the potatoes, after remaining for some hours in the boiling water, were nearly as hard as ever. The pot was left on the fire all night, and next morning it was boiled again, but yet the potatoes were not cooked. I found out this, by overhearing my two companions discussing the cause, they had come to the simple conclusion, "that the cursed pot [which was a new one] did not choose to boil potatoes."',
    source: darwinBeagle,
  },
  {
    id: "tp-p-ball-moonmap",
    intro: "The following text is from Robert Ball's 1885 book The Story of the Heavens.",
    text: "We often notice large blank spaces on maps of Africa and of Australia which indicate our ignorance of parts of the interior of those great continents. We can find no such blank spaces in the map of the moon. Astronomers know the surface of the moon better than geographers know the interior of Africa. Every spot on the face of the moon which is as large as an English parish has been mapped, and all the more important objects have been named.",
    source: ballHeavens,
  },
  {
    id: "tp-p-maeterlinck-novice",
    intro:
      "The following text is from Maurice Maeterlinck's 1901 book The Life of the Bee, translated by Alfred Sutro.",
    text: "The first impression of the novice before whom an observation-hive is opened will be one of some disappointment. He had been told that this little glass case contained an unparalleled activity, an infinite number of wise laws, and a startling amalgam of mystery, experience, genius, calculation, science, of various industries, of certitude and prescience, of intelligent habits and curious feelings and virtues. All that he sees is a confused mass of little reddish groups, somewhat resembling roasted coffee-berries, or bunches of raisins piled against the glass. They look more dead than alive; their movements are slow, incoherent, and incomprehensible.",
    source: maeterlinck,
  },
  {
    id: "tp-p-kepler-gratz",
    intro: "The following text is from Robert Ball's 1895 book Great Astronomers.",
    text: "The career of a scientific professor in those early days appears generally to have been marked by rather more striking vicissitudes than usually befall a professor in a modern university. Kepler was a Protestant, and as such he had been appointed to his professorship at Gratz. A change, however, having taken place in the religious belief entertained by the ruling powers of the University, the Protestant professors were expelled. It seems that special influence having been exerted in Kepler's case on account of his exceptional eminence, he was recalled to Gratz and reinstated in the tenure of his chair.",
    source: ballAstronomers,
  },
  {
    id: "tp-p-darwin-earthquake",
    intro:
      "Text 1 is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin is writing about life in Chile.",
    text: 'It is impossible to be much surprised at the fear which natives and old residents, though some of them known to be men of great command of mind, so generally experience during earthquakes. I think, however, this excess of panic may be partly attributed to a want of habit in governing their fear, as it is not a feeling they are ashamed of. Indeed, the natives do not like to see a person indifferent. I heard of two Englishmen who, sleeping in the open air during a smart shock, knowing that there was no danger, did not rise. The natives cried out indignantly, "Look at those heretics, they do not even get out of their beds!"',
    source: darwinBeagle,
  },
  {
    id: "tp-p-james-habits",
    intro: "Text 2 is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "It is very important that teachers should realize the importance of habit, and psychology helps us greatly at this point. We speak, it is true, of good habits and of bad habits; but, when people use the word 'habit,' in the majority of instances it is a bad habit which they have in mind. They talk of the smoking-habit and the swearing-habit and the drinking-habit, but not of the abstention-habit or the moderation-habit or the courage-habit. But the fact is that our virtues are habits as much as our vices. All our life, so far as it has definite form, is but a mass of habits,--practical, emotional, and intellectual,--systematically organized for our weal or woe, and bearing us irresistibly toward our destiny, whatever the latter may be.",
    source: james,
  },
  {
    id: "tp-p-darwin-crab",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin is describing a large crab that lives on coral islands and eats coconuts.",
    text: "To show the wonderful strength of the front pair of pincers, I may mention, that Captain Moresby confined one in a strong tin-box, which had held biscuits, the lid being secured with wire; but the crab turned down the edges and escaped. In turning down the edges, it actually punched many small holes quite through the tin!",
    source: darwinBeagle,
  },
  {
    id: "tp-p-james-toy",
    intro:
      "The following text is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "Suppose now you appear before the child with a new toy intended as a present for him. No sooner does he see the toy than he seeks to snatch it. You slap the hand; it is withdrawn, and the child cries. You then hold up the toy, smiling and saying, \"Beg for it nicely,--so!\" The child stops crying, imitates you, receives the toy, and crows with pleasure; and that little cycle of training is complete. You have substituted the new reaction of 'begging' for the native reaction of snatching, when that kind of impression comes.",
    source: james,
  },
  {
    id: "tp-p-darwin-stfe",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin is traveling in South America.",
    text: "In the morning we arrived at St. Fe. I was surprised to observe how great a change of climate a difference of only three degrees of latitude between this place and Buenos Ayres had caused. This was evident from the dress and complexion of the men--from the increased size of the ombu-trees--the number of new cacti and other plants--and especially from the birds. In the course of an hour I remarked half-a-dozen birds, which I had never seen at Buenos Ayres. Considering that there is no natural boundary between the two places, and that the character of the country is nearly similar, the difference was much greater than I should have expected.",
    source: darwinBeagle,
  },
  {
    id: "tp-p-james-genius",
    intro:
      "The following text is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "The genius of the interesting teacher consists in sympathetic divination of the sort of material with which the pupil's mind is likely to be already spontaneously engaged, and in the ingenuity which discovers paths of connection from that material to the matters to be newly learned. The principle is easy to grasp, but the accomplishment is difficult in the extreme. And a knowledge of such psychology as this which I am recalling can no more make a good teacher than a knowledge of the laws of perspective can make a landscape painter of effective skill.",
    source: james,
  },
  {
    id: "tp-p-dubois-atlanta",
    intro:
      "The following text is from W. E. B. Du Bois's 1903 book The Souls of Black Folk. The City of a Hundred Hills is Atlanta, Georgia.",
    text: "South of the North, yet north of the South, lies the City of a Hundred Hills, peering out from the shadows of the past into the promise of the future. I have seen her in the morning, when the first flush of day had half-roused her; she lay gray and still on the crimson soil of Georgia; then the blue smoke began to curl from her chimneys, the tinkle of bell and scream of whistle broke the silence, the rattle and roar of busy life slowly gathered and swelled, until the seething whirl of the city seemed a strange thing in a sleepy land.",
    source: dubois,
  },
  {
    id: "tp-p-dubois-commissioner",
    intro:
      "The following text is from W. E. B. Du Bois's 1903 book The Souls of Black Folk. As a college student, Du Bois is looking for a summer job teaching in Tennessee. The Veil is his term for the separation between Black and white Americans.",
    text: 'I secured the school. I remember the day I rode horseback out to the commissioner\'s house with a pleasant young white fellow who wanted the white school. The road ran down the bed of a stream; the sun laughed and the water jingled, and we rode on. "Come in," said the commissioner,--"come in. Have a seat. Yes, that certificate will do. Stay to dinner. What do you want a month?" "Oh," thought I, "this is lucky"; but even then fell the awful shadow of the Veil, for they ate first, then I--alone.',
    source: dubois,
  },
  {
    id: "tp-p-james-attention",
    intro:
      "The following text is from William James's 1899 book Talks to Teachers on Psychology. James is discussing how to hold a pupil's attention.",
    text: "If the topic be highly abstract, show its nature by concrete examples. If it be unfamiliar, trace some point of analogy in it with the known. If it be inhuman, make it figure as part of a story. If it be difficult, couple its acquisition with some prospect of personal gain. Above all things, make sure that it shall run through certain inner changes, since no unvarying object can possibly hold the mental field for long. Let your pupil wander from one aspect to another of your subject, if you do not wish him to wander from it altogether to something else, variety in unity being the secret of all interesting talk and thought. The relation of all these things to the native genius of the instructor is too obvious to need comment again.",
    source: james,
  },
  {
    id: "tp-p-dubois-college",
    intro:
      "Text 1 is from W. E. B. Du Bois's 1903 book The Souls of Black Folk. Du Bois is describing Atlanta University.",
    text: "The riddle of existence is the college curriculum that was laid before the Pharaohs, that was taught in the groves by Plato, that formed the trivium and quadrivium, and is to-day laid before the freedmen's sons by Atlanta University. And this course of study will not change; its methods will grow more deft and effectual, its content richer by toil of scholar and sight of seer; but the true college will ever have one goal,--not to earn meat, but to know the end and aim of that life which meat nourishes.",
    source: dubois,
  },
  {
    id: "tp-p-james-behavior",
    intro: "Text 2 is from William James's 1899 book Talks to Teachers on Psychology.",
    text: "Man is an organism for reacting on impressions: his mind is there to help determine his reactions, and the purpose of his education is to make them numerous and perfect. Our education means, in short, little more than a mass of possibilities of reaction, acquired at home, at school, or in the training of affairs. The teacher's task is that of supervising the acquiring process.",
    source: james,
  },
  {
    id: "tp-p-darwin-pointers",
    intro:
      "Text 1 is from Charles Darwin's 1872 book The Expression of the Emotions in Man and Animals. Pointers and setters are dogs bred for hunting.",
    text: "Many carnivorous animals, as they crawl towards their prey and prepare to rush or spring on it, lower their heads and crouch, partly, as it would appear, to hide themselves, and partly to get ready for their rush; and this habit in an exaggerated form has become hereditary in our pointers and setters.",
    source: darwinExpression,
  },
  {
    id: "tp-p-fabre-inborn",
    intro:
      "Text 2 is from J. Henri Fabre's The Life of the Spider, translated by Alexander Teixeira de Mattos in 1912. Fabre is discussing a spider and a wasp that each paralyze or kill their prey with one exact strike.",
    text: "If the instinct of these scientific murderers is not, in both cases, an inborn predisposition, inseparable from the animal, but an acquired habit, then I rack my brain in vain to understand how that habit can have been acquired.",
    source: fabreSpider,
  },
  {
    id: "tp-p-emma-marry",
    intro:
      "Text 1 is from Jane Austen's 1815 novel Emma. Emma lives at Hartfield with her father, and she is speaking to a friend.",
    text: "I have none of the usual inducements of women to marry. Were I to fall in love, indeed, it would be a different thing! but I never have been in love; it is not my way, or my nature; and I do not think I ever shall. And, without love, I am sure I should be a fool to change such a situation as mine. Fortune I do not want; employment I do not want; consequence I do not want: I believe few married women are half as much mistress of their husband's house as I am of Hartfield; and never, never could I expect to be so truly beloved and important; so always first and always right in any man's eyes as I am in my father's.",
    source: austenEmma,
  },
  {
    id: "tp-p-cather-lena",
    intro:
      "Text 2 is from Willa Cather's 1918 novel My Ántonia. Lena, who runs a dressmaking shop, is speaking to the narrator.",
    text: "Men are all right for friends, but as soon as you marry them they turn into cranky old fathers, even the wild ones. They begin to tell you what's sensible and what's foolish, and want you to stick at home all the time. I prefer to be foolish when I feel like it, and be accountable to nobody.",
    source: cather,
  },
  {
    id: "tp-p-melville-water",
    intro: "Text 1 is from Herman Melville's 1851 novel Moby-Dick.",
    text: "Say you are in the country; in some high land of lakes. Take almost any path you please, and ten to one it carries you down in a dale, and leaves you there by a pool in the stream. There is magic in it. Let the most absent-minded of men be plunged in his deepest reveries--stand that man on his legs, set his feet a-going, and he will infallibly lead you to water, if water there be in all that region. Should you ever be athirst in the great American desert, try this experiment, if your caravan happen to be supplied with a metaphysical professor. Yes, as every one knows, meditation and water are wedded for ever.",
    source: melville,
  },
  {
    id: "tp-p-chopin-sea",
    intro: "Text 2 is from Kate Chopin's 1899 novel The Awakening.",
    text: "The voice of the sea is seductive; never ceasing, whispering, clamoring, murmuring, inviting the soul to wander for a spell in abysses of solitude; to lose itself in mazes of inward contemplation. The voice of the sea speaks to the soul. The touch of the sea is sensuous, enfolding the body in its soft, close embrace.",
    source: chopin,
  },
  {
    id: "tp-p-maeterlinck-spirit",
    intro:
      'Text 1 is from Maurice Maeterlinck\'s The Life of the Bee, translated by Alfred Sutro in 1901. Maeterlinck uses the phrase "spirit of the hive" for whatever guides honeybees.',
    text: 'It is not like the special instinct that teaches the bird to construct its well planned nest, and then seek other skies when the day for migration returns. Nor is it a kind of mechanical habit of the race, or blind craving for life, that will fling the bees upon any wild hazard the moment an unforeseen event shall derange the accustomed order of phenomena. On the contrary, be the event never so masterful, the "spirit of the hive" still will follow it, step by step, like an alert and quickwitted slave, who is able to derive advantage even from his master\'s most dangerous orders.',
    source: maeterlinck,
  },
  {
    id: "tp-p-fabre-paper",
    intro:
      "Text 2 is from J. Henri Fabre's The Mason-Bees, translated by Alexander Teixeira de Mattos in 1914. Fabre covered a nest with a paper cone. The bees broke out of the nest but did not try to cut through the cone.",
    text: "Here are sturdy insects, to whom boring through granite is mere play, to whom a stopper of soft wood and a paper partition are walls quite easy to perforate despite the novelty of the material; and yet these vigorous housebreakers allow themselves to perish stupidly in the prison of a paper bag, which they could have torn open with one stroke of their mandibles! They are capable of tearing it, but they do not dream of doing so! . . . The Mason-bee perishes for lack of the smallest gleam of intelligence.",
    source: fabreMason,
  },
  {
    id: "tp-p-maeterlinck-kirby",
    intro:
      "The following text is from Maurice Maeterlinck's The Life of the Bee, translated by Alfred Sutro in 1901. Maeterlinck is quoting Kirby and Spence, two experts on insects who believed that bees act only by instinct. Propolis is a sticky material that bees gather from plants.",
    text: '"Show us," they say, "a single case where the pressure of events has inspired them with the idea, for instance, of substituting clay or mortar for wax or propolis; show us this, and we will admit their capacity for reasoning."',
    source: maeterlinck,
  },
  {
    id: "tp-p-ball-halley",
    intro:
      "The following text is from Robert S. Ball's 1895 book Great Astronomers. Ball is discussing Isaac Newton and Edmund Halley.",
    text: 'The intimate friendship between the two greatest astronomers of the time continued without interruption till the death of Newton. It has, indeed, been alleged that some serious cause of estrangement arose between them. There is, however, no satisfactory ground for this statement; indeed, it may be regarded as effectually disposed of by the fact that, in the year 1727, Halley took up the defence of his friend, and wrote two learned papers in support of Newton\'s "System of Chronology," which had been seriously attacked by a certain ecclesiastic.',
    source: ballAstronomers,
  },
  {
    id: "tp-p-ball-petavius",
    intro:
      "The following text is from Robert S. Ball's 1885 book The Story of the Heavens. Ball is discussing the idea that a central volcano threw out the material that forms a crater's outer wall, or rampart.",
    text: "There are ancient volcanoes on the moon forty or fifty miles in diameter; indeed, there is one well-formed ring, with a mountain rising in the centre, the diameter of which is no less than seventy-eight miles (Petavius). It seems difficult to conceive how a blowing cone at the centre could convey the materials to such a distance as the thirty-nine miles between the centre of Petavius and the rampart. The explanation is, however, facilitated when it is borne in mind that the force of gravitation is much less on the moon than on the earth.",
    source: ballHeavens,
  },
  {
    id: "tp-p-fabre-cement",
    intro:
      "The following text is from J. Henri Fabre's Bramble-Bees and Others, translated by Alexander Teixeira de Mattos in 1915. The Anthophora is a bee that nests in the ground.",
    text: "The cell is an oval cavity dug in the earthy mass. The wall has the same polish, the same chalky whiteness as the general passage. But the Anthophora does not limit herself to digging oval niches: to make her work more solid, she pours over the walls of the chamber a salivary liquid which not only whitens and varnishes but also penetrates to a depth of some millimetres into the sandy earth, which it turns into a hard cement. A similar precaution is taken with the passage; and therefore the whole is a solid piece of work capable of remaining in excellent condition for years.",
    source: fabreBees,
  },
  {
    id: "tp-p-chopin-highcamp",
    intro:
      "The following text is from Kate Chopin's 1899 novel The Awakening. The characters are at a dinner party.",
    text: "Mrs. Highcamp hung with languid but unaffected interest upon the warm and impetuous volubility of her left-hand neighbor, Victor Lebrun. Her attention was never for a moment withdrawn from him after seating herself at table; and when he turned to Mrs. Merriman, who was prettier and more vivacious than Mrs. Highcamp, she waited with easy indifference for an opportunity to reclaim his attention.",
    source: chopin,
  },
  {
    id: "tp-p-chopin-bathhouse",
    intro:
      "The following text is from Kate Chopin's 1899 novel The Awakening. Edna has been swimming with a group of friends.",
    text: "Edna went at once to the bath-house, and she had put on her dry clothes and was ready to return home before the others had left the water. She started to walk away alone. They all called to her and shouted to her. She waved a dissenting hand, and went on, paying no further heed to their renewed cries which sought to detain her.",
    source: chopin,
  },
  {
    id: "tp-p-darwin-steamer",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin is describing a bird of the Falkland Islands.",
    text: "These birds were in former days called, from their extraordinary manner of paddling and splashing upon the water, race-horses; but now they are named, much more appropriately, steamers. Their wings are too small and weak to allow of flight, but by their aid, partly swimming and partly flapping the surface of the water, they move very quickly. The manner is something like that by which the common house-duck escapes when pursued by a dog; but I am nearly sure that the steamer moves its wings alternately, instead of both together, as in other birds.",
    source: darwinBeagle,
  },
  {
    id: "tp-p-ball-newton-birth",
    intro: "The following text is from Robert S. Ball's 1895 book Great Astronomers.",
    text: "His father, Mr. Isaac Newton, had died a few months after his marriage to Harriet Ayscough, the daughter of Mr. James Ayscough, of Market Overton, in Rutlandshire. The little Isaac was at first so excessively frail and weakly that his life was despaired of. The watchful mother, however, tended her delicate child with such success that he seems to have thriven better than might have been expected from the circumstances of his infancy, and he ultimately acquired a frame strong enough to outlast the ordinary span of human life.",
    source: ballAstronomers,
  },
  {
    id: "tp-p-fabre-mason-stone",
    intro:
      "The following text is from J. Henri Fabre's Bramble-Bees and Others, translated by Alexander Teixeira de Mattos in 1915. A bee's laying is the full set of eggs that she produces.",
    text: "[If] the stone presents a large enough surface--a condition easily fulfilled--the Mason-bee has no reason to leave the support on which she began her laying and go in search of another whereon to deposit the rest of her eggs. She is too thrifty of her time and of her mortar to involve herself in such expenditure except for grave reasons. Consequently, each nest, at least when it is new, when the Bee herself has laid the first foundations, contains the entire laying.",
    source: fabreBees,
    edits: [{ original: "if", replacement: "If" }],
  },
  {
    id: "tp-p-dubois-josie",
    intro:
      "The following text is from W. E. B. Du Bois's 1903 book The Souls of Black Folk. Du Bois, a college student, is looking for a school in the hills of Tennessee where he can teach for the summer.",
    text: "The gaunt farmer made me welcome, and Josie, hearing my errand, told me anxiously that they wanted a school over the hill; that but once since the war had a teacher been there; that she herself longed to learn,--and thus she ran on, talking fast and loud, with much earnestness and energy.",
    source: dubois,
  },
  {
    id: "tp-p-washington-paradise",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. Washington was born into slavery in Virginia.",
    text: "I had no schooling whatever while I was a slave, though I remember on several occasions I went as far as the schoolhouse door with one of my young mistresses to carry her books. The picture of several dozen boys and girls in a schoolroom engaged in study made a deep impression upon me, and I had the feeling that to get into a schoolhouse and study in this way would be about the same as getting into paradise.",
    source: washington,
  },
  {
    id: "tp-p-emerson-crowd",
    intro: "The following text is from Ralph Waldo Emerson's 1841 essay “Self-Reliance.”",
    text: "What I must do is all that concerns me, not what the people think. . . . It is the harder because you will always find those who think they know what is your duty better than you know it. It is easy in the world to live after the world's opinion; it is easy in solitude to live after our own; but the great man is he who in the midst of the crowd keeps with perfect sweetness the independence of solitude.",
    source: emerson,
  },
  {
    id: "tp-p-bacon-crowd",
    intro:
      "The following text is from Francis Bacon's 1625 essay “Of Friendship.” Here, “to want” means to lack.",
    text: "But little do men perceive what solitude is, and how far it extendeth. For a crowd is not company; and faces are but a gallery of pictures; and talk but a tinkling cymbal, where there is no love. . . . But we may go further, and affirm most truly, that it is a mere and miserable solitude to want true friends; without which the world is but a wilderness; and even in this sense also of solitude, whosoever in the frame of his nature and affections, is unfit for friendship, he taketh it of the beast, and not from humanity.",
    source: bacon,
  },
  {
    id: "tp-p-thoreau-margin",
    intro:
      "The following text is from Henry David Thoreau's 1854 book Walden. A revery is a daydream.",
    text: "I love a broad margin to my life. Sometimes, in a summer morning, having taken my accustomed bath, I sat in my sunny doorway from sunrise till noon, rapt in a revery, amidst the pines and hickories and sumachs, in undisturbed solitude and stillness . . . . I grew in those seasons like corn in the night, and they were far better than any work of the hands would have been. They were not time subtracted from my life, but so much over and above my usual allowance.",
    source: thoreau,
  },
  {
    id: "tp-p-jerome-idling",
    intro:
      "The following text is from Jerome K. Jerome's 1886 book The Idle Thoughts of an Idle Fellow.",
    text: "It is impossible to enjoy idling thoroughly unless one has plenty of work to do. There is no fun in doing nothing when you have nothing to do. Wasting time is merely an occupation then, and a most exhausting one.",
    source: jerome,
  },
  {
    id: "tp-p-washington-happiest",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. Washington is describing his years as a student at the Hampton Institute.",
    text: "One of the things that impressed itself upon me deeply, the second year, was the unselfishness of the teachers. It was hard for me to understand how any individuals could bring themselves to the point where they could be so happy in working for others. Before the end of the year, I think I began learning that those who are happiest are those who do the most for others.",
    source: washington,
  },
  {
    id: "tp-p-twain-cutoff",
    intro:
      "The following text is from Mark Twain's 1883 book Life on the Mississippi. A cut-off is a new, shorter channel that a river makes for itself across a bend.",
    text: "A cut-off plays havoc with boundary lines and jurisdictions: for instance, a man is living in the State of Mississippi to-day, a cut-off occurs to-night, and to-morrow the man finds himself and his land over on the other side of the river, within the boundaries and subject to the laws of the State of Louisiana!",
    source: twain,
  },
  {
    id: "tp-p-forster-sister",
    intro:
      "The following text is from E. M. Forster's 1910 novel Howards End. Margaret's younger sister, Helen, has just written to say that she is in love. Margaret's aunt is offering to visit Helen in Margaret's place.",
    text: 'If her aunt could not see why she must go down, she was not going to tell her. She was not going to say "I love my dear sister; I must be near her at this crisis of her life." The affections are more reticent than the passions, and their expression more subtle. If she herself should ever fall in love with a man, she, like Helen, would proclaim it from the house-tops, but as she only loved a sister she used the voiceless language of sympathy.',
    source: forster,
  },
  {
    id: "tp-p-twain-delta",
    intro: "The following text is from Mark Twain's 1883 book Life on the Mississippi.",
    text: "The mud deposit gradually extends the land--but only gradually; it has extended it not quite a third of a mile in the two hundred years which have elapsed since the river took its place in history. The belief of the scientific people is, that the mouth used to be at Baton Rouge, where the hills cease, and that the two hundred miles of land between there and the Gulf was built by the river.",
    source: twain,
  },
  {
    id: "tp-p-twain-narrower",
    intro: "The following text is from Mark Twain's 1883 book Life on the Mississippi.",
    text: "It is a remarkable river in this: that instead of widening toward its mouth, it grows narrower; grows narrower and deeper. From the junction of the Ohio to a point half way down to the sea, the width averages a mile in high water: thence to the sea the width steadily diminishes, until, at the 'Passes,' above the mouth, it is but little over half a mile.",
    source: twain,
  },
  {
    id: "tp-p-cather-enigma",
    intro:
      "The following text is from Willa Cather's 1913 novel O Pioneers! John Bergson came from Sweden to farm on the Nebraska prairie.",
    text: "John Bergson had the Old-World belief that land, in itself, is desirable. But this land was an enigma. It was like a horse that no one knows how to break to harness, that runs wild and kicks things to pieces. He had an idea that no one understood how to farm it properly, and this he often discussed with Alexandra. Their neighbors, certainly, knew even less about farming than he did.",
    source: catherPioneers,
  },
  {
    id: "tp-p-franklin-governor",
    intro:
      "The following text is from Benjamin Franklin's autobiography, first published in 1791. As a young man, Franklin sailed to London because the governor of Pennsylvania had promised him letters of credit. The letters were never sent.",
    text: "But what shall we think of a governor's playing such pitiful tricks, and imposing so grossly on a poor ignorant boy! It was a habit he had acquired. He wish'd to please everybody; and, having little to give, he gave expectations.",
    source: franklin,
  },
  {
    id: "tp-p-chesterton-inconvenience",
    intro:
      "The following text is from G. K. Chesterton's 1908 book All Things Considered. Parts of London have been flooded.",
    text: "Nothing beyond inconvenience seems really to have been caused by them; and inconvenience, as I have said, is only one aspect, and that the most unimaginative and accidental aspect of a really romantic situation. An adventure is only an inconvenience rightly considered. An inconvenience is only an adventure wrongly considered.",
    source: chesterton,
  },
  {
    id: "tp-p-forster-baedeker",
    intro:
      "The following text is from E. M. Forster's 1908 novel A Room with a View. Miss Lavish is speaking to Lucy, a visitor to Florence. Baedeker was a publisher of travel guidebooks.",
    text: '"Tut, tut! Miss Lucy! I hope we shall soon emancipate you from Baedeker. He does but touch the surface of things. As to the true Italy--he does not even dream of it. The true Italy is only to be found by patient observation."',
    source: forsterRoom,
  },
  {
    id: "tp-p-twain-genoa",
    intro:
      "The following text is from Mark Twain's 1869 book The Innocents Abroad. Twain is traveling in Italy.",
    text: "This one said he was the most gifted linguist in Genoa, as far as English was concerned, and that only two persons in the city beside himself could talk the language at all. He showed us the birthplace of Christopher Columbus, and after we had reflected in silent awe before it for fifteen minutes, he said it was not the birthplace of Columbus, but of Columbus' grandmother!",
    source: twainInnocents,
  },
  {
    id: "tp-p-franklin-cocker",
    intro:
      "The following text is from Benjamin Franklin's autobiography, first published in 1791. Franklin is about sixteen years old.",
    text: "And now it was that, being on some occasion made asham'd of my ignorance in figures, which I had twice failed in learning when at school, I took Cocker's book of Arithmetick, and went through the whole by myself with great ease.",
    source: franklin,
  },
  {
    id: "tp-p-washington-eighteen",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. As a boy, Washington worked in a salt-furnace, a place where salt was made.",
    text: 'The number allotted to my stepfather was "18." At the close of the day\'s work the boss of the packers would come around and put "18" on each of our barrels, and I soon learned to recognize that figure wherever I saw it, and after a while got to the point where I could make that figure, though I knew nothing about any other figures or letters.',
    source: washington,
  },
  {
    id: "tp-p-darwin-plain",
    intro:
      "The following text is from Charles Darwin's 1845 book The Voyage of the Beagle. Darwin has climbed a mountain in Argentina.",
    text: "I was, on the whole, disappointed with this ascent. Even the view was . . . a plain like the sea, but without its beautiful colour and defined outline.",
    source: darwinBeagle,
  },
  {
    id: "tp-p-cather-grass",
    intro:
      "The following text is from Willa Cather's 1918 novel My Ántonia. The narrator, a boy, has just arrived in Nebraska.",
    text: "As I looked about me I felt that the grass was the country, as the water is the sea. The red of the grass made all the great prairie the colour of winestains, or of certain seaweeds when they are first washed up. And there was so much motion in it; the whole country seemed, somehow, to be running.",
    source: cather,
  },
  {
    id: "tp-p-lewis-main-street",
    intro:
      "The following text is from the opening of Sinclair Lewis's 1920 novel Main Street.",
    text: 'The town is, in our tale, called "Gopher Prairie, Minnesota." But its Main Street is the continuation of Main Streets everywhere. The story would be the same in Ohio or Montana, in Kansas or Kentucky or Illinois, and not very differently would it be told Up York State or in the Carolina hills.',
    source: lewis,
  },
  {
    id: "tp-p-dickens-slice",
    intro:
      "The following text is from Charles Dickens's 1861 novel Great Expectations. An escaped prisoner has threatened Pip, a young boy, and ordered him to bring food. Mrs. Joe is Pip's sister, and a safe is a cupboard for food.",
    text: "On the present occasion, though I was hungry, I dared not eat my slice. I felt that I must have something in reserve for my dreadful acquaintance, and his ally the still more dreadful young man. I knew Mrs. Joe's housekeeping to be of the strictest kind, and that my larcenous researches might find nothing available in the safe. Therefore I resolved to put my hunk of bread and butter down the leg of my trousers.",
    source: dickens,
  },
  {
    id: "tp-p-austen-knightley",
    intro: "The following text is from Jane Austen's 1815 novel Emma.",
    text: "Mr. Knightley, in fact, was one of the few people who could see faults in Emma Woodhouse, and the only one who ever told her of them: and though this was not particularly agreeable to Emma herself, she knew it would be so much less so to her father, that she would not have him really suspect such a circumstance as her not being thought perfect by every body.",
    source: austenEmma,
  },
  {
    id: "tp-p-eliot-sisters",
    intro:
      "The following text is from George Eliot's 1871 novel Middlemarch. Dorothea Brooke and her sister, Celia, have come to live in the country.",
    text: "The rural opinion about the new young ladies, even among the cottagers, was generally in favor of Celia, as being so amiable and innocent-looking, while Miss Brooke's large eyes seemed, like her religion, too unusual and striking. Poor Dorothea! compared with her, the innocent-looking Celia was knowing and worldly-wise; so much subtler is a human mind than the outside tissues which make a sort of blazonry or clock-face for it.",
    source: eliot,
  },
  {
    id: "tp-p-jerome-cats",
    intro:
      "The following text is from Jerome K. Jerome's 1886 book The Idle Thoughts of an Idle Fellow.",
    text: "As for cats, they nearly equal human beings for vanity. I have known a cat get up and walk out of the room on a remark derogatory to her species being made by a visitor, while a neatly turned compliment will set them purring for an hour.",
    source: jerome,
  },
  {
    id: "tp-p-washington-newspaper",
    intro:
      "The following text is from Booker T. Washington's 1901 autobiography Up from Slavery. Washington, then a boy, is living in Malden, West Virginia, soon after the Civil War.",
    text: "As soon as the coloured people found out that he could read, a newspaper was secured, and at the close of nearly every day's work this young man would be surrounded by a group of men and women who were anxious to hear him read the news contained in the papers. How I used to envy this man! He seemed to me to be the one young man in all the world who ought to be satisfied with his attainments.",
    source: washington,
  },
  {
    id: "tp-p-dubois-music",
    intro:
      "The following text is from W. E. B. Du Bois's 1903 book The Souls of Black Folk.",
    text: "Sprung from the African forests, where its counterpart can still be heard, it was adapted, changed, and intensified by the tragic soul-life of the slave, until, under the stress of law and whip, it became the one true expression of a people's sorrow, despair, and hope.",
    source: dubois,
  },
  {
    id: "tp-p-mansfield-stanley",
    intro:
      "The following text is from Katherine Mansfield's 1922 short story “At the Bay.” Stanley is going for an early swim.",
    text: "The water bubbled round his legs as Stanley Burnell waded out exulting. First man in as usual! He'd beaten them all again. And he swooped down to souse his head and neck.",
    source: mansfield,
  },
  {
    id: "tp-p-joyce-street",
    intro:
      "The following text is from James Joyce's 1914 short story “Araby.” A blind street is a street that is closed at one end.",
    text: "North Richmond Street, being blind, was a quiet street except at the hour when the Christian Brothers’ School set the boys free. An uninhabited house of two storeys stood at the blind end, detached from its neighbours in a square ground. The other houses of the street, conscious of decent lives within them, gazed at one another with brown imperturbable faces.",
    source: joyce,
  },
  {
    id: "tp-p-usgs-vulcano",
    text: 'The word "volcano" comes from the little island of Vulcano in the Mediterranean Sea off Sicily. Centuries ago, the people living in this area believed that Vulcano was the chimney of the forge of Vulcan--the blacksmith of the Roman gods. They thought that the hot lava fragments and clouds of dust erupting from Vulcano came from Vulcan\'s forge as he beat out thunderbolts for Jupiter, king of the gods, and weapons for Mars, the god of war. In Polynesia the people attributed eruptive activity to the beautiful but wrathful Pele, Goddess of Volcanoes, whenever she was angry or spiteful. Today we know that volcanic eruptions are not supernatural but can be studied and interpreted by scientists.',
    source: tilling,
  },
  {
    id: "tp-p-usgs-caverns",
    text: "The scientific study of earthquakes is comparatively new. Until the 18th century, few factual descriptions of earthquakes were recorded, and the natural cause of earthquakes was little understood. Those who did look for natural causes often reached conclusions that seem fanciful today; one popular theory was that earthquakes were caused by air rushing out of caverns deep in the Earth's interior.",
    source: shedlock,
  },
  {
    id: "tp-p-usgs-geyser-steam",
    text: "Erupting geysers provide spectacular displays of underground energy suddenly unleashed, but their mechanisms are not completely understood. Large amounts of hot water are presumed to fill underground cavities. The water, upon further heating, is violently ejected when a portion of it suddenly flashes into steam. This cycle can be repeated with remarkable regularity, as for example, at Old Faithful Geyser in Yellowstone National Park, which erupts on an average of about once every 65 minutes.",
    source: tilling,
  },
  {
    id: "tp-p-usgs-geyser-regular",
    text: "Despite all the variable factors involved in geyser eruptions, and all the changes that can take place from time to time to alter the pattern of those eruptions, several of the Yellowstone geysers function regularly, day after day, week after week, and year after year. Within this group of regulars is the most famous feature of all—Old Faithful—which has not missed an eruption in all the many decades that it has been under close observation. We can only conclude that nature has provided this incredible geyser with a stable plumbing system that is just right to trigger delightfully graceful eruptions at close-enough time intervals to suit the convenience of all Park visitors.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-impact",
    text: "Recent studies have shown that not all craters are of volcanic origin. Impact craters, formed by collisions with the Earth of large meteorites, asteroids, or comets, share with volcanoes the imprints of violent origin, as evidenced by severe disruption, and even local melting, of rock. Fragments of meteorites or chemically detectable traces of extraterrestrial materials and indications of strong forces acting from above, rather than from below, distinguish impact from volcanic features.",
    source: tilling,
  },
  {
    id: "tp-p-usgs-lava",
    text: "Lava is red hot when it pours or blasts out of a vent but soon changes to dark red, gray, black, or some other color as it cools and solidifies. Very hot, gas-rich lava containing abundant iron and magnesium is fluid and flows like hot tar, whereas cooler, gas-poor lava high in silicon, sodium, and potassium flows sluggishly, like thick honey in some cases or in others like pasty, blocky masses.",
    source: tilling,
  },
  {
    id: "tp-p-usgs-paricutin",
    text: "In 1943 a cinder cone started growing on a farm near the village of Paricutin in Mexico. Explosive eruptions caused by gas rapidly expanding and escaping from molten lava formed cinders that fell back around the vent, building up the cone to a height of 1,200 feet. The last explosive eruption left a funnel-shaped crater at the top of the cone. After the excess gases had largely dissipated, the molten rock quietly poured out on the surrounding surface of the cone and moved downslope as lava flows. This order of events--eruption, formation of cone and crater, lava flow--is a common sequence in the formation of cinder cones.",
    source: tilling,
  },
  {
    id: "tp-p-usgs-submarine",
    text: "Submarine volcanoes and volcanic vents are common features on certain zones of the ocean floor. Some are active at the present time and, in shallow water, disclose their presence by blasting steam and rock-debris high above the surface of the sea. Many others lie at such great depths that the tremendous weight of the water above them results in high, confining pressure and prevents the formation and explosive release of steam and gases. Even very large, deep-water eruptions may not disturb the ocean surface.",
    source: tilling,
  },
  {
    id: "tp-p-usgs-mars",
    text: "Martian and Hawaiian volcanoes closely resemble each other in form. Both are shield volcanoes, have gently sloping flanks, large multiple collapse pits at their centers, and appear to be built of fluid lavas that have left numerous flow features on their flanks. The most obvious difference between the two is size. The Martian shields are enormous. They can grow to over 17 miles in height and more than 350 miles across, in contrast to a maximum height of about 6 miles and width of 74 miles for the Hawaiian shields.",
    source: tilling,
  },
  {
    id: "tp-p-usgs-stress",
    text: "Geologists have found that earthquakes tend to reoccur along faults, which reflect zones of weakness in the Earth's crust. Even if a fault zone has recently experienced an earthquake, however, there is no guarantee that all the stress has been relieved. Another earthquake could still occur. In New Madrid, a great earthquake was followed by a large aftershock within 6 hours on December 16, 1811. Furthermore, relieving stress along one part of the fault may increase stress in another part; the New Madrid earthquakes in January and February 1812 may have resulted from this phenomenon.",
    source: shedlock,
  },
  {
    id: "tp-p-usgs-ground",
    text: "Earthquakes of large magnitude do not necessarily cause the most intense surface effects. The effect in a given region depends to a large degree on local surface and subsurface geologic conditions. An area underlain by unstable ground (sand, clay, or other unconsolidated materials), for example, is likely to experience much more noticeable effects than an area equally distant from an earthquake's epicenter but underlain by firm ground such as granite.",
    source: shedlock,
  },
  {
    id: "tp-p-usgs-odds",
    text: "Scientists study the past frequency of large earthquakes in order to determine the future likelihood of similar large shocks. For example, if a region has experienced four magnitude 7 or larger earthquakes during 200 years of recorded history, and if these shocks occurred randomly in time, then scientists would assign a 50 percent probability (that is, just as likely to happen as not to happen) to the occurrence of another magnitude 7 or larger quake in the region during the next 50 years.",
    source: shedlock,
  },
  {
    id: "tp-p-usgs-waterfall",
    text: "If a stream flows over rocks that are more resistant to erosion than the rocks immediately downstream, a ledge or bench will form across the streambed at that place because the less resistant rocks are worn away faster. And, as the ledge becomes higher, the softer downstream rocks will erode even faster. A true waterfall is one in which there is a free, vertical fall of water.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-young",
    text: "The existence of many waterfalls in Yellowstone today is due in large part to the fact that, because of recent volcanism and glaciation, much of the region’s topography is very young in terms of geologic time. Streams, even some of the largest ones, have not had enough time to wear away all the features that may produce waterfalls, cascades, or rapids along their channels. This is particularly true along the margins of lava flows, where there are sharp dropoffs between the tops of the flows and the lower ground beyond.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-plateau",
    text: "The landscape must have appeared as a gently rolling plateau, drained by sluggish, meandering streams and dotted here and there by volcanoes still rising above the general level of the ground. This plateau surface, however, probably stood at a maximum of only a few thousand feet above sea level, for animals and plants now found as fossils in the Absaroka volcanic rocks indicate that warm-temperature to even subtropical climates existed during the volcanic period.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-grains",
    text: "Granodiorite is probably the most attractive rock in the park. It is mostly white, but it contains large dark mineral grains that give it a “salt-and-pepper” appearance. The large size of the grains is a result of the molten rock cooling slowly at a considerable depth below the land surface—the individual minerals had a long time to grow before the “melt” solidified into rock. In contrast, the rocks formed from lavas that flowed onto the ground surface are generally fine grained because the lavas cooled too quickly for the mineral grains to grow appreciably.",
    source: crandell,
  },
  {
    id: "tp-p-nps-ice-pit",
    text: "So far unique on Jamestown Island is a circular unlined pit, 14 feet in top diameter, excavated 7 feet into a sandy substratum, and corresponding in general character to known 17th-and 18th-century ice pits in England. This pit which lies 250 feet east of the Visitor Center may have served a spacious house which once stood nearby. It may be assumed that the missing surface structure was circular, probably of brick, had a small door, and was roofed over with thatch or sod for insulation.",
    source: cotter,
  },
  {
    id: "tp-p-nps-perishable",
    text: "Most of the early industries at Jamestown were undoubtedly housed in perishable wooden structures that have left the least evident traces, such as frame sheds for forges and wine presses, carpenters' shops, and buildings used by various artisans and craftsmen. So far, only two industrial structures are clearly recognizable (aside from kilns), although their precise use is not certain.",
    source: cotter,
  },
  {
    id: "tp-p-nps-furniture",
    text: "Furniture hardware and accessories excavated at Jamestown include hinges, locks, drawer pulls, chest handles, escutcheon plates, upholstering tacks, hasps, and finials. Most of the furniture hardware is of brass (probably used after 1650). Since much of it is skillfully decorated, it is believed that it once was attached to furniture of high quality. Furniture used during the first two decades of the settlement, however, must have been simple with little or no ornamentation.",
    source: cotter,
  },
  {
    id: "tp-p-nps-glass",
    text: 'Glass was made at Jamestown in 1608-09, and again in 1621-24. It was, in all probability, the first commodity made by the English in a "factory" in the New World. Many glass fragments were found at the furnace site, but none was large enough to reveal what specific glass objects were made there. It appears that drinking glasses may have been among the items manufactured.',
    source: cotter,
  },
  {
    id: "tp-p-nps-pottery",
    text: "The pottery made locally, at Montezuma Castle and in the Verde Valley generally, consisted mainly of plain brown or red ware. The prehistoric people of the Verde, although apparently highly talented along certain other lines, seem never to have developed a really ornamental painted pottery of their own. Instead, they acquired decorated pottery from the north by trade with the Flagstaff area and the Hopi country.",
    source: montezuma,
  },
  {
    id: "tp-p-nps-caulkers",
    text: "At times skilled workers attempted to force the Navy’s hand, organizing to protest conditions. When the caulkers struck for higher wages in January 1835, the commandant, Commodore Jesse Elliott, fired them . . . . Two days later the “refractory caulkers,” unable to find work in the middle of the winter, asked to be rehired at their old wages. Wanting to remain on good terms with his employees, Elliott allowed the men to return.",
    source: navyYard,
  },
  {
    id: "tp-p-nps-walkout",
    text: "Yard workers considered unreasonable a change in their working hours made in 1852. By this time they were working a straight 10-hour day. But under the new policy, they had to work sunrise to sunset if that period contained even a minute less than 11 hours, thus adding up to an hour to their day during the winter. They walked off the job, forcing the Navy to rescind the policy.",
    source: navyYard,
  },
  {
    id: "tp-p-usda-third",
    text: 'The computer can be seen as the "third revolution" in American farming. The first revolution was the use of the horse, which added animal power to human power. The second was the switch from the horse to the tractor, which again expanded the power an individual could wield. But the computer is a different kind of technological advance because it adds to the farmer\'s power to manage.',
    source: farmComputers,
  },
  {
    id: "tp-p-usda-software",
    text: "Many computer experts strongly recommend against buying a computer first and then shopping for the software packages. So identify your needs and select the software packages or materials that will help you do what you want to with your computer. Then find the hardware to run the programs.",
    source: farmComputers,
  },
  {
    id: "tp-p-usgs-petroglyphs",
    text: "The faces of many older sandstone cliffs or ledges are darkened by desert varnish—a natural pigment of iron and manganese oxides. The prehistoric inhabitants of the Plateau learned that effective and enduring designs, called petroglyphs, could be created simply by chiseling or pecking through the thin dark layer to reveal the buff or tan sandstone beneath. Most petroglyphs were created by the Anasazi, but those showing men mounted on horses were done by Ute tribesmen after the Spaniards brought in horses in the 1500’s.",
    source: lohman,
  },
  {
    id: "tp-p-usgs-arches",
    text: "As to the number of arches in the park, I might begin by saying that there is no universal agreement as to how large a rock opening must be to qualify as an arch. The pamphlet formerly handed to visitors entering the park proclaimed that “Nearly 90 arches have been discovered, and others are probably hidden away in remote and rugged parts of the area,” but the average visitor probably sees less than a third of this number.",
    source: lohman,
  },
  {
    id: "tp-p-ball-craters",
    intro:
      "The following text is from Robert S. Ball's 1885 book The Story of the Heavens. Ball is describing a picture of an imaginary volcano on the moon. A rampart is a wall.",
    text: "We shall now attempt to account for the formation of the lunar craters. The most probable views on the subject seem to be those which have been set forth by Mr. Nasmyth . . . . The eruption is here shown in the fulness of its energy, when the internal forces are hurling forth ashes or stones which fall at a considerable distance from the vent. The materials thus accumulated constitute the rampart surrounding the crater.",
    source: ballHeavens,
  },
  {
    id: "tp-p-nps-raleigh-houses",
    text: "As has been indicated, the house sites of the colonists have never been found. They are described as having been decent dwelling houses near the fort and “about” the fort. They were probably built on the ground without basements or firm footings. This would explain the difficulty of finding traces of them. The location of the fort entrance on the west side would suggest that the main settlement lay west of that point, toward the upper end of the island. A more precise statement than this cannot be made at the present time.",
    source: porter,
  },
  {
    id: "tp-p-nps-trenches",
    text: 'The highlight of archeological discoveries at Jamestown is undoubtedly the long-forgotten buildings themselves, ranging from mansions to simple cottages. Since no accurate map of 17th-century "James Citty" is known to survive, and as only a few land tracts, often difficult to adjust to the ground, have come down to us, archeologists found that the best way to discover evidence was to cast a network of exploratory trenches over the area of habitation.',
    source: cotter,
  },
  {
    id: "tp-p-usgs-gradient",
    text: "Many stretches of the main river valleys in Yellowstone are broad and flat bottomed. In these, the stream gradients range from about 10 to 30 feet per mile, and there is little erosion going on at present (Hayden Valley is a good example, fig. 4). But here and there the gradients are steeper, and the valleys are narrow and rugged. In some places these streams drop 50 or even 100 feet per mile, and the fast-moving waters have carved deep V-shaped gorges.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-boulders",
    text: "A melt-water stream generally deposits coarse material wherever the slope of the valley floor decreases and the stream loses some of its velocity and carrying power. Only a flood may move the boulders farther downstream. However, the current carries fine material far downstream to deposit it in lakes, in Puget Sound, or in the Pacific Ocean. The Puyallup River, for example, is still very muddy where it enters Puget Sound at Tacoma, more than 40 miles from its source in the glaciers on Mount Rainier.",
    source: crandell,
  },
  {
    id: "tp-p-nps-gold-rush",
    text: "The California gold rush of 1849 and ensuing years, in addition to being on a much larger scale, was entirely different in character from the earlier Oregon migration. Oregon travelers were families, seeking farms; most of the California emigrants were young men, unmarried or unaccompanied by wives, who were seeking a quick fortune. Young women who did make the hazardous journey were besieged with suitors. There were weddings and honeymoons on the trail. There are also records of gold rush babies born in wagon beds.",
    source: mattes,
  },
  {
    id: "tp-p-nps-landmarks",
    text: "Today the hills of the North Platte Valley are not accounted among the scenic wonders of the United States; in Oregon Trail days, to emigrants who had been bored with the flatness and drabness of the Platte scenery, and who would be too exhausted later to appreciate the grandeur of the Rocky Mountains, the landmarks along the Platte had a captivating charm. Courthouse Rock and Chimney Rock were the appetizers; Scotts Bluff was the grand climax.",
    source: mattes,
  },
  {
    id: "tp-p-nps-guidebooks",
    text: "The emigrant guidebooks—Hastings, Fremont, Joseph Ware, and others—were usually adequate as a rough index to the whereabouts of obvious landmarks and choice campsites, but they were deficient in sound advice to the tenderfoot. It wasn’t always possible to reach a good campsite, and then one had to camp out on the prairie, conserving the precious water supply and eating a cold supper.",
    source: mattes,
  },
  {
    id: "tp-p-usgs-mudpots",
    text: "Mudpot activity differs from season to season throughout the year because of the varying amounts of rain and snow that fall upon the surface to further moisten the mud. Accordingly, mudpots are commonly drier in late summer and early fall than they are from winter through early summer.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-ice-mountain",
    text: "For the next 10,000 years, the ice thickened and spread out over more and more of the Park area. The mass centered over the Yellowstone Lake basin grew to a depth of 3,000 feet or more and dominated the entire scene; it formed a broad “mountain” of ice which became so high that it caused more snow to fall upon itself and was cold enough to prevent much of this snow from melting. Eventually the Pinedale glaciers covered about 90 percent of Yellowstone.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-snowfall",
    text: "We frequently hear the question: “Why are there glaciers on Mount Rainier?” A glacier forms wherever snowfall repeatedly exceeds melting over a period of years. Above 6,500-7,000 feet on Mount Rainier, more than 50 feet of snow falls each winter, and not all of it melts before the next winter. The survival of this snow from one year to the next depends partly on the cooler temperatures at the higher altitudes, and perhaps also on the somewhat deeper snowfalls there.",
    source: crandell,
  },
  {
    id: "tp-p-nps-planters",
    text: "In the year 1587, Sir Walter Raleigh organized another colonial expedition consisting of 150 persons. Its truer colonizing character was evidenced by the significant facts that, unlike the expedition of 1585, this one included women and children, and the men were called “planters.” Its government was also less military, since the direction of the enterprise in Virginia was to be in the hands of a syndicate of sub-patentees—a governor and 12 assistants whom Raleigh incorporated as the “Governor and Assistants of the Citie of Ralegh in Virginia.”",
    source: porter,
  },
  {
    id: "tp-p-nps-carpenters",
    text: "Excavated artifacts reveal that the Jamestown colonists built their houses in the same style as those they knew in England, insofar as local materials permitted. There were differences, however, for they were in a land replete with vast forests and untapped natural resources close at hand which they used to advantage. The Virginia known to the first settlers was a carpenter's paradise, and consequently the early buildings were the work of artisans in wood. The first rude shelters, the split-wood fencing, the clapboard roof, puncheon floors, cupboards, benches, stools, and wood plows are all examples of skilled working with wood.",
    source: cotter,
  },
  {
    id: "tp-p-nps-spoons",
    text: 'Types of spoons excavated include seal-heads, slipped ends, "puritans," and trifids. The majority were made of either pewter or latten metal (a brasslike alloy), although 3 in the collection were made of silver. The earliest spoons found have rounded bowls and 6-sided stems (handles), whereas those made after 1650 usually have oval bowls and flat, 4-sided handles. One of the silver spoons, with rounded bowl and slipped end, bears the initials of its owner, "WC/E," on the slipped end of the handle. This spoon appears to have been made between 1600 and 1625, and is still in excellent condition.',
    source: cotter,
  },
  {
    id: "tp-p-usgs-santa-cruz",
    text: "The Loma Prieta earthquake of 1989 demonstrated a wide range of effects. The Santa Cruz mountains suffered little damage from the seismic waves, even though they were close to the epicenter. The central core of the city of Santa Cruz, about 24 kilometers (15 miles) away from the epicenter, was almost completely destroyed. More than 80 kilometers (50 miles) away, the cities of San Francisco and Oakland suffered selective but severe damage, including the loss of more than 40 lives. The greatest destruction occurred in areas where roads and elevated structures were built on unstable ground underlain by loose, unconsolidated soils.",
    source: shedlock,
  },
  {
    id: "tp-p-usgs-plug",
    text: "When a composite volcano becomes dormant, erosion begins to destroy the cone. As the cone is stripped away, the hardened magma filling the conduit (the volcanic plug) and fissures (the dikes) becomes exposed, and it too is slowly reduced by erosion. Finally, all that remains is the plug and dike complex projecting above the land surface--a telltale remnant of the vanished volcano.",
    source: tilling,
  },
  {
    id: "tp-p-usgs-stromboli",
    text: 'Near the island of Vulcano, the volcano Stromboli has been in a state of nearly continuous, mild eruption since early Roman times. At night, sailors in the Mediterranean can see the glow from the fiery molten material that is hurled into the air. Very appropriately, Stromboli has been called "the lighthouse of the Mediterranean."',
    source: tilling,
  },
  {
    id: "tp-p-usgs-osceola",
    text: "Our best explanation of how the former top of the volcano was removed also solves the problem of finding an adequate source of material for the Osceola Mudflow. Before 5,800 years ago, the topmost part of Mount Rainier probably consisted of rock that had been weakened by hot volcanic fumes and solutions and partly converted to clay. Then, this mass of weak rock was jostled off or pushed off by a volcanic explosion and slid down the northeast side of the volcano. One or more of these mighty avalanches of moist clay and rock resulted in the Osceola Mudflow.",
    source: crandell,
  },
  {
    id: "tp-p-usgs-present",
    text: "Geologists believe that “the present is the key to the past.” After observing lava erupting from a present-day volcano or limestone forming in marine waters, we infer that similar types of ancient lavas or ancient limestones formed in virtually the same ways. This kind of reasoning is used to interpret the origins of all types of ancient rocks, for all the known geological processes that form rocks seem to have been operating since the earth’s beginning.",
    source: keefer,
  },
  {
    id: "tp-p-usgs-llano",
    text: "That part of the High Plains south of the Canadian River is called the Southern High Plains, or the Llano Estacado (staked plain). The origin of this name is uncertain, but it has been suggested that the term Llano Estacado was applied by early travelers because this part of the High Plains is so nearly flat and devoid of landmarks that it was necessary for those pioneers to set lines of stakes to permit them to retrace their routes.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-spruce",
    text: "When the last continental glacier stood near its maximum extent, some 12,000-14,000 years ago, spruce forest reached southward as far as Kansas, and the Great Plains farther south was covered by deciduous forest. The trees retreated northward as the ice front receded, and the Great Plains has been a treeless grassland for the last 8,000-10,000 years.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-skyline",
    text: "Suddenly, near Salina, Kans., the observant traveler senses a difference in the landscape. Instead of rounded hills, widely or closely spaced, he sees on the skyline flat surfaces, or remnants of flat surfaces. As he climbs gently westward these broken horizontal lines stand etched against the sky.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-young-land",
    text: "This downcutting and excavation by streams, then, which began between 5 and 10 million years ago, roughed out the landscape of the Great Plains and created the sections we call the Missouri Plateau, the Colorado Piedmont, the Pecos Valley, the Edwards Plateau, and the Plains Border Section. Nearly all the individual landforms that now attract the eye have been created by geologic processes during the last 2 million years. It truly is a young landscape.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-old-surface",
    text: "The surface of the High Plains, then, has been little modified by streams since the end of Ogallala deposition. It has been raised by regional uplift and pitted by solution and deflation, and large parts of it have been covered by wind-blown sand and silt. It has been drilled for oil and gas and extensively farmed, but it is still a geological rarity—a preserved land surface that is 5 million years old.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-narrow-valley",
    text: "The valley of the east-flowing, glacially diverted part of the Little Missouri River, however, is markedly different from that of the north-flowing preglacial river. It is much narrower and has steeper walls than the old valley. Because it is younger, it is little modified, except by huge landslides that have affected both walls of the valley.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-missouri-before",
    text: "Before the initial advance of the continental ice sheets, the Missouri River flowed northeastward into Canada and to Hudson Bay. Its major tributaries, the Yellowstone and the Little Missouri joined the Missouri in northwestern North Dakota. The east-flowing Knife, Heart, and Cannonball Rivers in North Dakota also joined a stream that flowed northward to Hudson Bay.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-missouri-after",
    text: "The advancing ice front blocked one after another of the northward-flowing streams of the region, diverting them eastward along the ice front. Shonkin Sag, north of the Highwood Mountains near Great Falls, Mont., is an abandoned diversion channel of the Missouri River, occupied when the ice front stood close to the north slopes of the Highwoods.",
    source: trimble,
  },
  {
    id: "tp-p-usgs-rock-clock",
    text: "Also contained in rocks once molten are radioactive elements whose isotopes provide Earth scientists with an atomic clock. Within these rocks, “parent” isotopes decay at a predictable rate to form “daughter” isotopes. By determining the relative amounts of parent and daughter isotopes, the age of these rocks can be calculated.",
    source: trimble,
  },
  {
    id: "tp-p-aec-el-nino",
    text: "Every few years, however, the Humboldt disappears. It moves out from shore or simply sinks, and a flow of warm, exhausted surface water known as El Niño takes its place. Simultaneously, torrential rains assault the coast. Fishes and birds die by the millions. Commercial fisheries are closed. The beaches reek with death. El Niño is a stark demonstration of man’s dependence on the sea and why he must learn more about it.",
    source: hull,
  },
  {
    id: "tp-p-aec-turning-over",
    text: "The water masses are constantly “turning over” in a cycle that may take hundreds of years, yet is essential to bring oxygen down to the creatures of the deeps, and nutrients (fertilizers) up from the sea floor to the surface. Here the floating phytoplankton (the plants of the sea) build through photosynthesis the organic material that will start the nutrient cycle all over again.",
    source: hull,
  },
  {
    id: "tp-p-aec-greenland",
    text: "In February 1962, when fallout from 1961 nuclear tests was high, tests south of Greenland showed that mixing of fallout was fairly rapid through the top 800 meters of water. At greater depths a colder, saltier layer of water contained only about half as much strontium-90, confirming other evidence that interchange between water masses of different physical and chemical properties is comparatively low.",
    source: hull,
  },
  {
    id: "tp-p-aec-turbidity",
    text: "Among other motions of the sea there are landslides, or turbidity currents, which are great boiling mixes of mud, rock, sand, and water rushing down submarine mountainsides at speeds of a mile a minute. They destroy everything in their paths and spread clouds of debris over the abyssal plains like a sandstorm, producing fanlike deposits radiating far out from the base of the slope.",
    source: hull,
  },
  {
    id: "tp-p-aec-tsunami",
    text: "And there are tsunamis, or seismic sea waves—popularly misnamed “tidal waves”—that transmit energy from undersea earthquakes or volcanic eruptions. At sea, these waves are only a few inches high, but they may travel great distances at 500 miles an hour. As they approach the shoaling waters of a coast, they are slowed to about 30 miles an hour and build up great surface waves capable of destroying harbor and coastal installations.",
    source: hull,
  },
  {
    id: "tp-p-aec-crabs",
    text: "Other findings indicate that crab populations may have seasonal up-and-down migrations that vary according to sex. It appears, in fact, that, except while mating and as juveniles, the male and female crab populations lead separate lives.",
    source: hull,
  },
  {
    id: "tp-p-aec-seafood",
    text: "Many types of seafood, however, when exposed to radiation from radioisotopes or small accelerators, can be stored under normal refrigeration for up to four weeks without deterioration. The process does not alter the appearance or taste of the seafood; it merely destroys bacteria that cause spoilage. This fact holds promise not only for the world’s protein-starved populations, but also for the economic well-being of commercial fishermen, whose markets would be much expanded.",
    source: hull,
  },
  {
    id: "tp-p-aec-salmon",
    text: "The anadromous (river-ascending) fishes, such as salmon, herring, sturgeon, and shad, concentrate in freshwater streams in untold numbers to spawn. After hatching, the young seek the ocean and scatter widely until they, too, feel the urge to return to the rivers and lakes whence they came, to spawn and die there as did their ancestors.",
    source: hull,
  },
  {
    id: "tp-p-aec-drifting",
    text: "Constantly drifting downward is a great volume of material—the dead bodies, skeletons, excrement, and other waste from sea life at all depths. As it sinks there is a constant exchange of matter between it and the surrounding water through chemical, physical, and biological processes. Eventually, the molecules of material added to the bottom sediments may be returned to the water mass by bacteriological action or the eating and living habits of sea floor animals.",
    source: hull,
  },
  {
    id: "tp-p-aec-desalting",
    text: "The installation of new and larger desalting plants will in itself require extensive additional oceanographic research. By the nature of their operation these plants will be discharging considerable volumes of heated water with a salt content higher than that of the sea.",
    source: hull,
  },
  {
    id: "tp-p-aec-red-dye",
    text: "Some years ago under the joint sponsorship of the AEC Division of Reactor Development and Technology and the Division of Biology and Medicine, the Waterlift Division of Cleveland Pneumatic Tool Company developed instrumentation and techniques for detecting the presence of the red dye, rhodamine-B, in concentrations as low as one-tenth part per billion. This method is now widely used both for groundwater studies and in the study of currents, diffusion, and pollution in rivers, lakes, and the ocean. In many cases, rhodamine-B is a better tracer in water than radioisotopes, due to the greater ease with which it is detected.",
    source: hull,
  },
  {
    id: "tp-p-aec-coins",
    text: "You know that both genuine minters and forgers often tried to save money by diluting their gold with less expensive metals such as silver and copper. Since the chances are slim that the forger’s product has the same concentration of gold, silver, and copper as the genuine coins, you realize that a chemical analysis would help you decide if the doubtful pieces were real or fake.",
    source: keisch,
  },
  {
    id: "tp-p-usgs-soil-ash",
    text: "Such persistent and widespread volcanism has resulted in many valuable natural resources throughout the world. For example, volcanic ash blown over thousands of square kilometers of land increases soil fertility for forests and agriculture by adding nutrients and acting as a mulch. Groundwater heated by large, still-hot magma bodies can be tapped for geothermal energy. And over many thousands of years, heated groundwater has concentrated valuable minerals, including copper, tin, gold, and silver, into deposits that are mined throughout the world.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-plates",
    text: "According to this theory, the Earth’s surface is made up of a patchwork of about a dozen large plates that move relative to one another at speeds from less than one centimeter to about ten centimeters per year (about the speed at which fingernails grow). These rigid plates, whose average thickness is about 80 kilometers, are spreading apart, sliding past each other, or colliding with each other in slow motion on top of the Earth’s hot, pliable interior. Volcanoes tend to form where plates collide or spread apart, but they can also grow in the middle of a plate, as for example the Hawaiian volcanoes.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-hawaii-magma",
    text: "Eruptions of Hawaiian volcanoes are typically non-explosive because of the composition of the magma. Almost all of the magma erupted from Hawaii’s volcanoes forms dark gray to black volcanic rock (called basalt), generally in the form of lava flows and, less commonly, as fragmented lava such as volcanic bombs, cinders, pumice, and ash. Basalt magma is more fluid than the other types of magma (andesite, dacite, and rhyolite). Consequently, expanding volcanic gases can escape from basalt relatively easily and can propel lava high into the air, forming brilliant fountains sometimes called “curtains of fire.”",
    source: brantley,
  },
  {
    id: "tp-p-usgs-kilauea-study",
    text: "Few places on Earth allow closer or more dramatic views of volcanic activity than Mauna Loa and Kilauea volcanoes on the island of Hawaii. Their frequent but usually non-explosive eruptions make them ideal for scientific study. Kilauea’s eruptions are so intensely monitored that scientists have assembled a detailed picture of the volcano’s magma reservoir “plumbing” system and how it behaves before and during eruptions.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-cascades",
    text: "Volcanoes of the Cascade Range erupt far less frequently than Kilauea and Mauna Loa, but they are more dangerous because of their violently explosive behavior and their proximity to populated and cultivated areas in Washington, Oregon, and California. The 1980 eruption of Mount St. Helens in southwest Washington dramatically illustrated the type of volcanic activity and destruction these volcanoes can produce.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-rainier-ice",
    text: "Mount Rainier has not produced a significant eruption in the past 500 years, but scientists consider it to be one of the most hazardous volcanoes in the Cascades. Mount Rainier has 26 glaciers containing more than five times as much snow and ice as all the other Cascade volcanoes combined. If only a small part of this ice were melted by volcanic activity, it would yield enough water to trigger enormous lahars.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-landslides",
    text: "The well-documented landslide at Mount St. Helens has helped geologists to recognize more than 200 similar deposits at other volcanoes in the world, including several other Cascade peaks. Geologists now realize that large landslides from volcanoes are far more common than previously thought—seventeen such volcanic landslides have occurred worldwide in the past 400 years. Consequently, when scientists evaluate the types of volcanic activity that may endanger people, giant landslides are now included, in addition to other types of volcanic activity such as lava flows, pyroclastic flows, lahars, and falling ash.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-jetliner",
    text: "On December 15, a jetliner enroute to Japan encountered an ash cloud while descending into Anchorage. The plane quickly lost power in all four engines and lost 4,000 meters in altitude before the pilots were able to restart the engines. The aircraft landed safely in Anchorage, but it sustained more than $80 million in damage.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-unrest",
    text: "Recently, scientists have recognized volcanic unrest at two calderas in the United States, Long Valley Caldera in eastern California and Yellowstone Caldera in Yellowstone National Park, Wyoming. Whether unrest at these calderas simply punctuates long periods of quiet or is the early warning sign of future eruptions is an important but still unanswered question.",
    source: brantley,
  },
  {
    id: "tp-p-usgs-desert",
    text: "Last but far from least among the factors responsible for the grandeur of the canyon country is the desert climate, which allows us to see virtually every foot of the vividly colored naked rocks and has made possible the creation and preservation of such a wide variety of fantastic sculptures. A wetter climate would have produced a far different and smoother landscape in which most of the rocks and land forms would have been hidden by vegetation.",
    source: canyonlands,
  },
  {
    id: "tp-p-usgs-meanders",
    text: "Meanders such as those above the confluence generally are formed by streams flowing in soft alluvium consisting of clay, silt, and sand, such as along the Mississippi River below Cairo, Ill. But there is no soft alluvium along the Colorado and Green Rivers, so how did these meanders form? They probably attained their serpentine shape while cutting in softer, younger material, which long ago was removed by erosion, and then continued to cut their crooked channels down, until they created the deep rock-walled canyons in which they now flow as “entrenched” meanders.",
    source: canyonlands,
  },
  {
    id: "tp-p-usgs-powell",
    text: "Although Major John Wesley Powell was not the first geologist to view the canyon lands, his two daring boat trips down the Green and Colorado Rivers in 1869 and 1871 made history by bringing to light the first descriptions of the geography and geology of what was then the largest remaining uncharted wilderness in the United States. Many landmarks along the canyons in the park were named by Powell and his men during those explorations.",
    source: canyonlands,
  },
  {
    id: "tp-p-usgs-cliff-climate",
    text: "There is some evidence that these early Utah people practiced a form of irrigation, using shallow ditches to carry water to their crops. There is also evidence that a change in climate sometime around the late 12th century brought about summer flash flooding and induced the cliff dwellers to abandon their Canyonlands homes and farms.",
    source: canyonlands,
  },
  {
    id: "tp-p-usgs-rincon",
    text: "At the mouth of Horseshoe Canyon, about 3 miles below Bowknot Bend, we pass a large rincon where the Green River shortened its course by about 3 miles. Some idea of the rincon’s antiquity is gained from the facts that the river is now some 350 feet lower than at cutoff time, whereas Bowknot Bend has shown no visible deepening in 97 years.",
    source: canyonlands,
  },
  {
    id: "tp-p-nps-kayenta",
    text: "In these villages the culture of the Kayenta Anasazi reached its peak and then deteriorated swiftly. A combination of circumstances, chief of which probably were soil erosion caused by poor agricultural practices and disease brought about by lack of sanitation, resulted in a rapid loss of population. The remaining Anasazi abandoned the Kayenta region shortly after A. D. 1300.",
    source: navajo,
  },
  {
    id: "tp-p-nps-horses",
    text: 'As early as 1609 "six mares and two horses" were brought to Jamestown. In 1611, 17 horses and mares arrived, and in 1614, Capt. Samuel Argall brought several more. Six years later in 1620, 20 horses were shipped from England. It is most surprising, therefore, that the census of 1625 recorded only 1 horse for the entire colony! By 1649, however, it was estimated that there were 300 horses in Virginia, and most of the successful farmers and wealthy planters owned them after 1650. During the following years, the number of horses increased greatly.',
    source: cotter,
  },
  {
    id: "tp-p-nps-tableware",
    text: "During the early years, many settlers probably ate with wooden spoons out of wooden bowls and trenchers, and drank from mugs made of horn, wood, or leather. . . . None of the perishable woodenware, horn, or leather items have been found at Jamestown, but a large assortment of more durable objects used at the table have been recovered.",
    source: cotter,
  },
  {
    id: "tp-p-nps-seafood",
    text: "When the first settlers planted their small colony at Jamestown, the tidewater rivers and bays and the Atlantic Ocean bordering the Virginia coast teemed with many kinds of fish and shellfish which were both edible and palatable. Varieties which the colonists soon learned to eat included sheepshead, shad, sturgeon, herring, sole, white salmon, bass, flounder, pike, bream, perch, rock, and drum, as well as oysters, crabs, and mussels. Seafood was an important source of food for the colonists, and at times, especially during the early years of the settlement, it was the main source.",
    source: cotter,
  },
  {
    id: "tp-p-nps-emigrant-food",
    text: "Although some of the better organized companies had ample provisions, many others miscalculated and suffered accordingly. True, buffalo, antelope, and other game were hunted; but the wildlife was frightened by the endless, noisy, dusty column, and the hunters who galloped forth with romantic notions of a dashing buffalo hunt often came back empty-handed.",
    source: mattes,
  },
  {
    id: "tp-p-usgs-piracy",
    text: "Then occurred an act of piracy that put to shame the mightiest exploits of Blackbeard and Captain Kidd. In latest Pliocene or earliest Pleistocene time additional uplift of the Uncompahgre arch, an unusually large flood, or both, caused the ancestral Colorado River to overflow its banks and spill across a low shale divide into the headwaters of the tributary. Some ponding may have preceded the spillover. With this enormously increased supply of water, the tributary cut down rapidly through the soft shale and captured the entire flow of the Colorado River, but the ancestral Gunnison River still flowed through Unaweep Canyon. Stream capture of this type is appropriately called “piracy.”",
    source: coloradoNM,
  },
  {
    id: "tp-p-usgs-dinosaur-tracks",
    text: "The remains of dinosaurs have been discovered in rocks of this age elsewhere, but near the Monument only their tracks have been found. Some of these, in coal mines along the Book Cliffs and near Cedaredge, are 38 inches across and their placement indicates an incredible stride of 16¼ feet! Had there been highways in Mesaverde time, this bipedal giant could have crossed them in two strides.",
    source: coloradoNM,
  },
  {
    id: "tp-p-usgs-first-animals",
    text: "Traces of primitive life have been found in some Proterozoic rocks in the form of lime-secreting algae and casts of worms, but no fossils of more advanced types have been found because at that time the primitive animals seemingly had not yet developed shells or skeletons. The ensuing Paleozoic Era saw the appearance and great development of shellfish, fish, amphibians, reptiles, and primitive plants.",
    source: coloradoNM,
  },
  {
    id: "tp-p-usgs-small-mammals",
    text: "The beginning of the Cenozoic Era 65 million years ago—give or take a few million years—marked the beginning of a long span of geologic time during which mammals became the ruling land animals. Remains of some small primitive mammals have been found in Mesozoic rocks, but these tiny newcomers did not have a chance to flourish until the formidable dinosaurs died out.",
    source: coloradoNM,
  },
  {
    id: "tp-p-usgs-mancos-sea",
    text: "Still later in the Cretaceous Period the whole region sank beneath the sea and stayed there a long time. Silt and limy mud were piled layer upon layer on the sea floor and hardened into the gray and black Mancos Shale. Thin layers of sand were cemented into sandstone, and layers of calcium-carbonate mud became chalk or limestone. Seashells and bones of sharks and seagoing reptiles have been found in the Mancos in many places.",
    source: coloradoNM,
  },
  {
    id: "tp-p-usgs-interior-seas",
    text: "For most of the half billion years from 570 million until about 70 million years ago, shallow seas lay across the interior of our continent. A thick sequence of layered sediments, mostly between 5,000 and 10,000 feet thick, but more in places, was deposited onto the subsiding floor of the interior ocean. These sediments, now consolidated into rock, rest on a floor of very old rocks that are much like the ancient rocks of the Superior Upland.",
    source: trimble,
  },
  {
    id: "tp-p-aec-tracks",
    text: "They reasoned that a region so intensely disturbed by the passage of a fission fragment should be etched more easily and deeply than the undisturbed surrounding crystal. That idea turned out to be correct, and fission tracks have now been found in almost every common mineral (since almost all minerals contain small amounts of uranium).",
    source: faul,
  },
  {
    id: "tp-p-aec-hourglass",
    text: "As far as anyone can tell, ¹⁴C was produced at a constant rate above the earth for at least 50,000 years before the first atomic bomb was exploded. In other words, the ¹⁴C cycle is like an hourglass in which the sand in the upper part is replenished as fast as it runs out through the hole in the waist. A process of this sort, where production equals decay, is called a SECULAR EQUILIBRIUM.",
    source: faul,
  },
  {
    id: "tp-p-aec-relative-age",
    text: "Long-range correlations between beds of the same age, distant halfway around the globe from each other, were made possible as the science of PALEONTOLOGY developed. The relative age of almost any rock containing even poorly preserved fossils could be determined anywhere in the world with precision. That is, the age of rock layers in relation to one another was known. But the real age—the absolute age—remained unknown until knowledge of radioactivity provided the necessary clocks.",
    source: faul,
  },
  {
    id: "tp-p-aec-fuel-cell",
    text: "Most of the impetus for developing the fuel cell as a practical device comes from the space program. The cell has admirable properties for space missions that are less than a few months in duration. It is a clean, quiet, vibrationless source of energy. Like the battery it has a high electrical overload capacity for supplying power peaks and is easily controlled. It can even provide potable water for a crew if the Bacon H - O cell is used. For short missions where large fuel supplies are not needed, it is also among the lightest power plants available.",
    source: corliss,
  },
  {
    id: "tp-p-aec-two-laws",
    text: "The Law of Conservation of Energy and Mass is also called the First Law of Thermodynamics. It is related to the Second Law of Thermodynamics, which also governs energy transformations. The Second Law says, in effect, that some energy will unavoidably be lost in all heat engines. The first two laws of thermodynamics have been paraphrased as (1) You can’t win; (2) You can’t even break even. Let us look at them further.",
    source: corliss,
  },
  {
    id: "tp-p-aec-remote",
    text: "In contrast to the thermocouple wires’ efficiency of less than 1%, SNAP 3 series generators have overall efficiencies exceeding 5%. This value is still low compared to the 35-40% obtained in a modern steam power plant, but SNAP 3 generators can operate unattended in remote localities where steam plants would be totally unacceptable.",
    source: corliss,
  },
  {
    id: "tp-p-aec-affinities",
    text: "The battery derives its energy from its complement of chemical fuel. The voltage difference arises because of the different strengths of the chemical bonds. The chemical bond is basically an electrostatic one; some atoms have stronger electrical affinities than others.",
    source: corliss,
  },
  {
    id: "tp-p-usgs-many-pasts",
    text: "Colorado National Monument is a land of brightly colored cliff-walled canyons and towering monoliths—a majestic sample of mysterious canyonlands that stretch hundreds of miles to the west and south. Now a desert region more than a mile above the sea, it was not always so. More than a billion years ago the site of the Monument was deep beneath the sea. Later, lofty mountains were pushed up only to be obliterated eventually by the slow but relentless forces of erosion. Millions of years later the earth shook to the stride of 10-ton dinosaurs—then the sea returned again and sharks swam over the region looking for food.",
    source: coloradoNM,
  },
  {
    id: "tp-p-aec-unexplored",
    text: "Vast areas of the world are still geologically unexplored. The geologic time scale is still fragmentary and crude. Thousands of important geologic questions remain to be defined, explored, and answered by nuclear age determination. And—as is inevitable in science—many of them will lead to new questions. It is apparent that dating techniques have barely begun to be used and understood by geologists.",
    source: faul,
  },
  {
    id: "tp-p-nps-candles",
    text: "The candle, made of either tallow or bayberry wax, was the standard lighting device at Jamestown. Pine torches were often used out of doors, and rushlights and candlewood were undoubtedly used in the humbler dwellings during the very early years of the settlement. Candlesticks unearthed at Jamestown include a large brass pricket holder, one made of English sgraffito-ware, several incomplete earthenware holders, and parts of delftware candlesticks. Many fragments of brass and iron candlesticks, as well as a few candle snuffers, have also been recovered.",
    source: cotter,
  },
  {
    id: "tp-p-krat-census",
    intro:
      "The following text is from Charles T. Vorhies and Walter P. Taylor’s 1922 government bulletin on the banner-tailed kangaroo rat, a desert animal that digs its den in a mound of earth.",
    text: "One’s first impression of a well-occupied spectabilis area is that a large family must inhabit each den, but, as previously mentioned, we have gradually been compelled to shift from this conception to the idea of but a single animal to a mound, except when the young are present. Therefore a census of the adult kangaroo rat population can readily be made, simply by counting the mounds.",
    source: vorhies,
  },
  {
    id: "tp-p-krat-soil",
    intro:
      "Text 2 is from Charles T. Vorhies and Walter P. Taylor’s 1922 government bulletin on the kangaroo rat, a desert animal whose tunnels often fall in.",
    text: "Since collapses are rather frequent during rainy seasons . . . the kangaroo rats, where abundant, as on the Range Reserve, may well be a factor in increasing soil porosity and fertility; for in the course of time they probably have succeeded in plowing and cultivating the whole surface layer of the soil.",
    source: vorhies,
  },
  {
    id: "tp-p-krat-drought",
    intro:
      "The following text is from Charles T. Vorhies and Walter P. Taylor’s 1922 government bulletin on the kangaroo rat, a small animal that eats and stores grass.",
    text: "On the United States Range Reserve the food material appropriated by the kangaroo rat during good years is inappreciable. There is such an excess of forage grass produced that all the rodents together make very little difference. But with the periodic recurrence of lean years, when drought conditions are such that little or no grass grows, the effects of rodent damage not only become apparent, but may be a critical factor determining whether a given number of domestic animals can be grazed on the area.",
    source: vorhies,
  },
  {
    id: "tp-p-wolf-sharing",
    intro:
      "The following text is from L. David Mech and others’ 1971 study of wolves in Minnesota. A wolf’s “kill rate” is the number of deer killed in a period divided by the number of wolves.",
    text: "It is significant that the pack of five wolves had a lower kill rate per wolf than did single wolves and pairs. This is explainable because the ability of wolves to kill deer during early 1969 was much greater than usual. Thus single wolves probably could kill deer just as easily as could packs, but they did not need to share them.",
    source: mech,
  },
  {
    id: "tp-p-wolf-surplus",
    intro:
      "The following text is from L. David Mech and others’ 1971 study of wolves in Minnesota. The authors are explaining why some wolves traveled farther each day after heavy snow fell.",
    text: "For one thing, the wolves apparently did not need to spend so much time hunting as before. Because of the deep snow, the ability of wolves to capture deer increased, and the animals had a surplus of food. Perhaps under such conditions wolves may use more of their energy for traveling than for hunting.",
    source: mech,
  },
  {
    id: "tp-p-wolf-density",
    intro:
      "The following text is from L. David Mech and others’ 1971 study of wolves in Minnesota. The authors are comparing an earlier study, from 1948 to 1953, with their own.",
    text: "The average “pack” size in the earlier years was 2.8, compared with 4.2 at present; thus pack sizes are significantly larger at present (95 percent level). This indicates that the population density from 1967 to 1969 may have been higher than from 1948 to 1953. This apparent change may be attributable to a reduction in snaring, trapping, and aerial hunting that took place between the two periods as a result of changes in State game regulations.",
    source: mech,
  },
  {
    id: "tp-p-io-volcanoes",
    intro:
      "The following text is from a 1979 report by the National Aeronautics and Space Administration (NASA). Two spacecraft, Voyager 1 and Voyager 2, had flown past Jupiter’s moon Io four months apart. Of the seven volcanoes that Voyager 2 could see, six were still active.",
    text: "The giant volcano observed by Voyager 1 over the “hoofprint” region had become inactive. Scientists, therefore, believe that the satellite is undergoing continuous volcanic activity, making Io’s surface the most active in the solar system.",
    source: voyager,
  },
  {
    id: "tp-p-europa-crust",
    intro:
      "The following text is from a 1979 report by the National Aeronautics and Space Administration (NASA) on the moons of Jupiter.",
    text: "Europa, approximately the same size and density as our Moon, is the brightest Galilean satellite. The surface displays a complex array of streaks, indicating that the crust has been fractured. In contrast to its icy neighbors Ganymede and Callisto, Europa has very few impact craters. The relative absence of features and low topography indicate that the crust is young and probably warm a few kilometers below the surface.",
    source: voyager,
  },
  {
    id: "tp-p-jupiter-storm",
    intro:
      "Text 2 is from a 1979 report by the National Aeronautics and Space Administration (NASA).",
    text: "The Great Red Spot on Jupiter is a tremendous atmospheric storm, twice the size of Earth, that has been observed for centuries. The Great Red Spot rotates counterclockwise with one revolution every six days. Wind currents on the top flow east to west, and currents on the bottom flow west to east. This Voyager 1 picture shows the complex flow and turbulent patterns that result from the Great Red Spot’s interactions with these flows.",
    source: voyager,
  },
  {
    id: "tp-p-ball-red-spot",
    intro:
      "Text 1 is from Robert Ball’s 1885 book The Story of the Heavens. Ball is discussing the features that can be seen on the planet Jupiter.",
    text: "If Jupiter were a solid, and if these features were engraved upon its surface, then it is perfectly clear that the time of rotation as found by any one spot must coincide precisely with the time yielded by any other spot; but this is not observed to be the case. In fact, it would be nearer the truth to say that each spot gives a special period of its own. Nor are the differences very minute. It has been found that the time in which the red spot (the latitude of which is about 25 deg. south) is carried round is five minutes longer than that required by some peculiar white marks near the equator.",
    source: ballHeavens,
  },
  {
    id: "tp-p-dna-marking",
    intro:
      "The following text is from Walter E. Kisieleski and Renato Baserga’s 1967 booklet on the study of cells.",
    text: "Once we realize that a cell that is making new DNA (as most cells do) must divide to keep the amount of DNA per cell constant, it follows that a cell that is making DNA is one that is soon destined to divide. If we can now mark newly made DNA with a radioactive isotope, we can actually mark and thus identify cells that are preparing to divide.",
    source: kisieleski,
  },
  {
    id: "tp-p-glades-pine-fire",
    intro:
      "Text 2 is from Jean Craighead George’s 1972 handbook on the Everglades of Florida.",
    text: "There is another condition essential to the survival of the pine forest in this region—fire. We usually think of fire as the enemy of forest vegetation; but that is not true here. The pines that grow in this part of Florida have a natural resistance to fire. Their thick, corky bark insulates their trunks from the flames. And strangely enough the fire actually seems to help with pine reproduction; it destroys competing vegetation and exposes the mineral soil seedlings need. If there has been a good cone crop, you will find an abundant growth of pine seedlings after a fire in the pinelands.",
    source: george,
  },
  {
    id: "tp-p-glades-hardwoods",
    intro:
      "Text 2 is from Jean Craighead George’s 1972 handbook on the Everglades of Florida.",
    text: "What would happen if the pinelands were protected from fire? Examine a pine forest where there have been no recent fires. You will note that there are many small hardwood (broadleaved) trees growing in the shade of the pines. These hardwoods would eventually shade out the light-demanding pine seedlings, and take over as the old pines died off. But under normal conditions, lightning-caused fires sweep at fairly frequent intervals through the pineland. Since the hardwoods have little resistance to fire, they are pruned back.",
    source: george,
  },
  {
    id: "tp-p-glades-roads",
    intro:
      "The following text is from Jean Craighead George’s 1972 handbook on the Everglades of Florida. Fires had once swept often through the pine forests there.",
    text: "With the opening up of south Florida for farming and industry, man’s works—particularly roads and canals—soon crisscrossed the region, forming barriers to the spread of the fires. Suppression of fire by farmers, lumbermen, and park managers also lessened their effect. Thus the hardwoods, which previously had been held back by fire, tended to replace the pines.",
    source: george,
  },
  {
    id: "tp-p-rainier-resin",
    intro:
      "Text 1 is from Grenville F. Allen’s 1916 booklet on the forests of Mount Rainier, in Washington State.",
    text: "The bare white trunks of fire-killed amabilis and alpine firs bear witness to numerous fires which occurred from time to time before the regulations governing the park went into effect. The little resin pockets in the bark of these trees blaze fiercely for a short time and the heat separates the bark from the trunk. In this way the tree is killed, although the naked trunk is left untouched by fire. The destruction of the alpine forest in this way is often erroneously attributed to disease or to the depredations of insects.",
    source: allen,
  },
  {
    id: "tp-p-rainier-burning",
    intro:
      "Text 1 is from Grenville F. Allen’s 1916 booklet on the forests of Mount Rainier. The author is describing the Klickitat people, who came to the mountain each summer to hunt and to pick berries.",
    text: "It was also their custom to systematically set out fires as they returned. Burning made the country better for the Indians. The fires kept down the brush and made it more accessible. Deer could be more easily seen and tracked and the huckleberry patches spread more widely over the hills.",
    source: allen,
  },
  {
    id: "tp-p-rainier-lightning",
    intro:
      "The following text is from Grenville F. Allen’s 1916 booklet on the forests of Mount Rainier.",
    text: "No considerable part of the lower forests of the park has been burned. The principal danger is from lightning. However, few of the trees struck are ignited and these fires are usually extinguished by the rain. On account of the coolness of the air and its greater humidity the fire danger in the forests on the lower slopes of Mount Rainier seems much less than it is in corresponding situations in the main range of the Cascades.",
    source: allen,
  },
  {
    id: "tp-p-darwin-gardener",
    intro:
      "Text 1 is from Charles Darwin’s 1881 book on earthworms. “Mould” here means soil.",
    text: "They periodically expose the mould to the air, and sift it so that no stones larger than the particles which they can swallow are left in it. They mingle the whole intimately together, like a gardener who prepares fine soil for his choicest plants.",
    source: darwin,
  },
  {
    id: "tp-p-muir-treetop",
    intro:
      "The following text is from John Muir's 1894 book The Mountains of California. Muir has spent hours at the top of a tall tree in order to enjoy a windstorm.",
    text: "When the storm began to abate, I dismounted and sauntered down through the calming woods. The storm-tones died away, and, turning toward the east, I beheld the countless hosts of the forests hushed and tranquil, towering above one another on the slopes of the hills like a devout audience. The setting sun filled them with amber light, and seemed to say, while they listened, “My peace I give unto you.”",
    source: muirMountains,
  },
  {
    id: "tp-p-muir-argali",
    intro:
      "The following text is from John Muir's 1894 book The Mountains of California. The argali is a large wild sheep of Asia. Georges Cuvier was a French naturalist.",
    text: "Cuvier conjectures that since central Asia seems to be the region where the sheep first appeared, and from which it has been distributed, the argali may have been distributed over this continent from Asia by crossing Bering Strait on ice. This conjecture is not so ill founded as at first sight would appear; for the Strait is only about fifty miles wide, is interrupted by three islands, and is jammed with ice nearly every winter.",
    source: muirMountains,
  },
  {
    id: "tp-p-muir-ritter",
    intro:
      "The following text is from John Muir's 1894 book The Mountains of California. Muir is climbing a mountain by himself.",
    text: "I thus made my way into a wilderness of crumbling spires and battlements, built together in bewildering combinations, and glazed in many places with a thin coating of ice, which I had to hammer off with stones. The situation was becoming gradually more perilous; but, having passed several dangerous spots, I dared not think of descending; for, so steep was the entire ascent, one would inevitably fall to the glacier in case a single misstep were made.",
    source: muirMountains,
  },
  {
    id: "tp-p-muir-silence",
    intro:
      "The following text is from John Muir's 1894 book The Mountains of California. Muir is looking out from the top of a mountain.",
    text: "Standing here in the deep, brooding silence all the wilderness seems motionless, as if the work of creation were done. But in the midst of this outer steadfastness we know there is incessant motion and change. Ever and anon, avalanches are falling from yonder peaks. These cliff-bound glaciers, seemingly wedged and immovable, are flowing like water and grinding the rocks beneath them. The lakes are lapping their granite shores and wearing them away, and every one of these rills and young rivers is fretting the air into music, and carrying the mountains to the plains.",
    source: muirMountains,
  },
  {
    id: "tp-p-addams-inventor",
    intro:
      "The following text is from Jane Addams's 1910 book Twenty Years at Hull-House. Addams is describing a neighbor.",
    text: "Still another of these impressive old women was an inveterate inventor. Although she had seen prosperous days in England, when we knew her, she subsisted largely upon the samples given away at the demonstration counters of the department stores, and on bits of food which she cooked on a coal shovel in the furnace of the apartment house whose basement back room she occupied. Although her inventions were not practicable, various experts to whom they were submitted always pronounced them suggestive and ingenious.",
    source: addams,
  },
  {
    id: "tp-p-addams-roses",
    intro:
      "The following text is from Jane Addams's 1910 book Twenty Years at Hull-House. An Italian woman has admired some roses at Hull-House, a community center in Chicago.",
    text: "She would not believe for an instant that they had been grown in America. She said that she had lived in Chicago for six years and had never seen any roses, whereas in Italy she had seen them every summer in great profusion. During all that time, of course, the woman had lived within ten blocks of a florist's window; she had not been more than a five-cent car ride away from the public parks; but she had never dreamed of faring forth for herself, and no one had taken her. Her conception of America had been the untidy street in which she lived and had made her long struggle to adapt herself to American ways. But in spite of some untoward experiences, we were constantly impressed with the uniform kindness and courtesy we received.",
    source: addams,
  },
  {
    id: "tp-p-huxley-magnet",
    intro:
      "The following text is from Thomas H. Huxley's 1893 collection Science & Education. Huxley is advising a teacher of science.",
    text: "Don't be satisfied with telling him that a magnet attracts iron. Let him see that it does; let him feel the pull of the one upon the other for himself. And, especially, tell him that it is his duty to doubt until he is compelled, by the absolute authority of Nature, to believe that which is written in books. Pursue this discipline carefully and conscientiously, and you may make sure that, however scanty may be the measure of information which you have poured into the boy's mind, you have created an intellectual habit of priceless value in practical life.",
    source: huxley,
  },
  {
    id: "tp-p-huxley-revival",
    intro:
      "The following text is from Thomas H. Huxley's 1893 collection Science & Education. The Renascence is the Renaissance.",
    text: 'The period of the Renascence is commonly called that of the "Revival of Letters," as if the influences then brought to bear upon the mind of Western Europe had been wholly exhausted in the field of literature. I think it is very commonly forgotten that the revival of science, effected by the same agency, although less conspicuous, was not less momentous. In fact, the few and scattered students of nature of that day picked up the clue to her secrets exactly as it fell from the hands of the Greeks a thousand years before.',
    source: huxley,
  },
  {
    id: "tp-p-huxley-languages",
    intro:
      "The following text is from Thomas H. Huxley's 1893 collection Science & Education. He is describing a new college.",
    text: "Instruction in English, French, and German is provided, and thus the three greatest literatures of the modern world are made accessible to the student. French and German, and especially the latter language, are absolutely indispensable to those who desire full knowledge in any department of science.",
    source: huxley,
  },
  {
    id: "tp-p-huxley-candid",
    intro:
      "The following text is from Thomas H. Huxley's 1893 collection Science & Education. Huxley is speaking in favor of teaching science in schools.",
    text: "And this is one of the most important of questions, because my side (I am afraid I am a terribly candid friend) sometimes spoils its cause by going in for too much. There are other forms of culture beside physical science; and I should be profoundly sorry to see the fact forgotten, or even to observe a tendency to starve, or cripple, literary, or aesthetic, culture for the sake of science.",
    source: huxley,
  },
  {
    id: "tp-p-huxley-chess",
    intro:
      "The following text is from Thomas H. Huxley's 1893 collection Science & Education.",
    text: "The chess-board is the world, the pieces are the phenomena of the universe, the rules of the game are what we call the laws of Nature. The player on the other side is hidden from us. We know that his play is always fair, just and patient. But also we know, to our cost, that he never overlooks a mistake, or makes the smallest allowance for ignorance. To the man who plays well, the highest stakes are paid, with that sort of overflowing generosity with which the strong shows delight in strength. And one who plays ill is checkmated—without haste, but without remorse.",
    source: huxley,
  },
  {
    id: "tp-p-dewey-desks",
    intro:
      "The following text is from John Dewey's 1899 book The School and Society. Dewey was a philosopher who ran an experimental school in Chicago.",
    text: "Some few years ago I was looking about the school supply stores in the city, trying to find desks and chairs which seemed thoroughly suitable from all points of view—artistic, hygienic, and educational—to the needs of the children. We had a good deal of difficulty in finding what we needed, and finally one dealer, more intelligent than the rest, made this remark: “I am afraid we have not what you want. You want something at which the children may work; these are all for listening.” That tells the story of the traditional education.",
    source: dewey,
  },
  {
    id: "tp-p-dewey-listening",
    intro:
      "The following text is from John Dewey's 1899 book The School and Society. Dewey has been describing the furniture of an ordinary classroom.",
    text: "It is all made “for listening”—for simply studying lessons out of a book is only another kind of listening; it marks the dependency of one mind upon another. The attitude of listening means, comparatively speaking, passivity, absorption; that there are certain ready-made materials which are there, which have been prepared by the school superintendent, the board, the teacher, and of which the child is to take in as much as possible in the least possible time.",
    source: dewey,
  },
  {
    id: "tp-p-lincoln-hooker",
    intro:
      "The following text is from an 1863 letter by President Abraham Lincoln to Joseph Hooker, whom he has just made commander of an army.",
    text: "I have placed you at the head of the Army of the Potomac. Of course I have done this upon what appear to me to be sufficient reasons, and yet I think it best for you to know that there are some things in regard to which I am not quite satisfied with you. I believe you to be a brave and skillful soldier, which of course I like. . . . You have confidence in yourself, which is a valuable if not an indispensable quality. You are ambitious, which within reasonable bounds does good rather than harm; but I think that during General Burnside's command of the army you have taken counsel of your ambition and thwarted him as much as you could, in which you did a great wrong to the country and to a most meritorious and honorable brother officer.",
    source: lincolnPapers,
  },
  {
    id: "tp-p-muir-ouzel",
    intro:
      "The following text is from John Muir's 1894 book The Mountains of California. The water ouzel is a small bird.",
    text: "Among all the countless waterfalls I have met in the course of ten years’ exploration in the Sierra, whether among the icy peaks, or warm foot-hills, or in the profound yosemitic cañons of the middle region, not one was found without its Ouzel. No cañon is too cold for this little bird, none too lonely, provided it be rich in falling water. Find a fall, or cascade, or rushing rapid, anywhere upon a clear stream, and there you will surely find its complementary Ouzel, flitting about in the spray, diving in foaming eddies, whirling like a leaf among beaten foam-bells; ever vigorous and enthusiastic, yet self-contained, and neither seeking nor shunning your company.",
    source: muirMountains,
  },
  {
    id: "tp-p-huxley-bookwork",
    intro:
      "The following text is from Thomas H. Huxley's 1893 collection Science & Education. He is discussing men who begin to study medicine.",
    text: "Not only are men trained in mere book-work, ignorant of what observation means, but the habit of learning from books alone begets a disgust of observation. The book-learned student will rather trust to what he sees in a book than to the witness of his own eyes.",
    source: huxley,
  },
  {
    id: "tp-p-thoreau-jackknife",
    intro:
      "The following text is from Henry David Thoreau's 1854 book Walden. Rodgers was a well-known maker of knives.",
    text: "How could youths better learn to live than by at once trying the experiment of living? Methinks this would exercise their minds as much as mathematics. . . . Which would have advanced the most at the end of a month—the boy who had made his own jackknife from the ore which he had dug and smelted, reading as much as would be necessary for this—or the boy who had attended the lectures on metallurgy at the Institute in the meanwhile, and had received a Rodgers' penknife from his father?",
    source: thoreau,
  },
  {
    id: "tp-p-pinchot-simple",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation. Pinchot was the first head of the United States Forest Service.",
    text: "The principles which the word Conservation has come to embody are not many, and they are exceedingly simple. I have had occasion to say a good many times that no other great movement, has ever achieved such progress in so short a time, or made itself felt in so many directions with such vigor and effectiveness, as the movement for the conservation of natural resources.",
    source: pinchot,
  },
  {
    id: "tp-p-pinchot-oil",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation. Pinchot was the first head of the United States Forest Service.",
    text: "Many oil and gas fields, as in Pennsylvania, West Virginia, and the Mississippi Valley, have already failed, yet vast amounts of gas continue to be poured into the air and great quantities of oil into the streams. Cases are known in which great volumes of oil were systematically burned in order to get rid of it.",
    source: pinchot,
  },
  {
    id: "tp-p-pinchot-plan",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation. Pinchot was the first head of the United States Forest Service.",
    text: "A progressive plan for the development of our waterways is essential. Pending the completion of that plan, which should neither be weakened by excessive haste nor drowned in excessive deliberation, work should proceed at once on some of the greater projects which we know already will be essential under any plan that may be devised. First and foremost of these by unanimous consent is the improvement of the Mississippi River.",
    source: pinchot,
  },
  {
    id: "tp-p-pinchot-water",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation. Pinchot argues that companies should not own the power of public rivers.",
    text: "There is no reason why the water-power interests should be given the people’s property freely and forever except that they would like to have it that way. I suspect that the mere wishes of the special interests, although they have been the mainspring of much public action for many years, have begun to lose their compelling power. A good way to begin to regulate corporations would be to stop them from regulating us.",
    source: pinchot,
  },
  {
    id: "tp-p-pinchot-many",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation. Pinchot was the first head of the United States Forest Service.",
    text: "In addition to the principles of development and preservation of our resources there is a third principle. It is this: The natural resources must be developed and preserved for the benefit of the many, and not merely for the profit of a few.",
    source: pinchot,
  },
  {
    id: "tp-p-pinchot-timber",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation. Pinchot has said that the National Forests hold about twenty percent of the country’s timber land.",
    text: "But it needs no argument to prove that this comparatively small area will be insufficient to meet the demand which is now exhausting an area four times as great, or to prevent the suffering I have described. Measures of greater vigor are imperatively required.",
    source: pinchot,
  },
  {
    id: "tp-p-keller-drawbacks",
    intro:
      "The following text is from Helen Keller’s 1903 autobiography The Story of My Life. Keller, who could neither see nor hear, is describing her first year at a school for girls. Miss Sullivan was her teacher and companion.",
    text: "In spite, however, of these advantages, there were serious drawbacks to my progress. Miss Sullivan could not spell out in my hand all that the books required, and it was very difficult to have textbooks embossed in time to be of use to me, although my friends in London and Philadelphia were willing to hasten the work. For a while, indeed, I had to copy my Latin in braille, so that I could recite with the other girls. My instructors soon became sufficiently familiar with my imperfect speech to answer my questions readily and correct mistakes.",
    source: keller,
  },
  {
    id: "tp-p-keller-silence",
    intro:
      "The following text is from Helen Keller’s 1903 autobiography The Story of My Life. An illness has just left Keller, who was not yet two years old, unable to see or hear.",
    text: "But I was too young to realize what had happened. When I awoke and found that all was dark and still, I suppose I thought it was night, and I must have wondered why day was so long coming. Gradually, however, I got used to the silence and darkness that surrounded me, and forgot that it had ever been day.",
    source: keller,
  },
  {
    id: "tp-p-keller-newspapers",
    intro:
      "The following text is from Helen Keller’s 1903 autobiography The Story of My Life. Keller became blind and deaf before she was two years old.",
    text: "My earliest distinct recollection of my father is making my way through great drifts of newspapers to his side and finding him alone, holding a sheet of paper before his face. I was greatly puzzled to know what he was doing. I imitated this action, even wearing his spectacles, thinking they might help solve the mystery. But I did not find out the secret for several years. Then I learned what those papers were, and that my father edited one of them.",
    source: keller,
  },
  {
    id: "tp-p-chesterton-toy",
    intro:
      "The following text is from G. K. Chesterton’s 1909 book Tremendous Trifles. Chesterton, a well-known writer, has been building a toy theater out of cardboard.",
    text: "But though I have worked much harder at the toy theatre than I ever worked at any tale or article, I cannot finish it; the work seems too heavy for me. I have to break off and betake myself to lighter employments; such as the biographies of great men.",
    source: chestertonTrifles,
  },
  {
    id: "tp-p-chesterton-jury",
    intro:
      "The following text is from G. K. Chesterton’s 1909 book Tremendous Trifles. Chesterton is writing about judges, lawyers, and police officers, who see trials every day.",
    text: "Strictly they do not see the prisoner in the dock; all they see is the usual man in the usual place. They do not see the awful court of judgment; they only see their own workshop. Therefore, the instinct of Christian civilisation has most wisely declared that into their judgments there shall upon every occasion be infused fresh blood and fresh thoughts from the streets.",
    source: chestertonTrifles,
  },
  {
    id: "tp-p-lark-gesture",
    intro:
      "The following text is from Willa Cather’s 1915 novel The Song of the Lark. Dr. Archie is a physician in a small town in Colorado.",
    text: "One July night, when the moon was full, Dr. Archie was coming up from the depot, restless and discontented, wishing there were something to do. He carried his straw hat in his hand, and kept brushing his hair back from his forehead with a purposeless, unsatisfied gesture.",
    source: catherLark,
  },
  {
    id: "tp-p-lark-jewelry",
    intro:
      "The following text is from Willa Cather’s 1915 novel The Song of the Lark. Thea is a girl in a small town in Colorado.",
    text: "Thea had a curious passion for jewelry. She wanted every shining stone she saw, and in summer she was always going off into the sand hills to hunt for crystals and agates and bits of pink chalcedony. She had two cigar boxes full of stones that she had found or traded for, and she imagined that they were of enormous value. She was always planning how she would have them set.",
    source: catherLark,
  },
  {
    id: "tp-p-roosevelt-ending",
    intro:
      "The following text is from Theodore Roosevelt’s 1916 book A Book-Lover’s Holidays in the Open. Critics, he has said, look down on readers who want a happy ending.",
    text: "Now, in really great books—in an epic like Milton’s, in dramas like those of AEschylus and Sophocles—I am entirely willing to accept and even demand tragedy, and also in some poetry that cannot be called great, but not in good, readable novels, of sufficient length to enable me to get interested in the hero and heroine!",
    source: roosevelt,
  },
  {
    id: "tp-p-roosevelt-reserves",
    intro:
      "The following text is from Theodore Roosevelt’s 1916 book A Book-Lover’s Holidays in the Open.",
    text: "The preservation of game and of wild life generally—aside from the noxious species—on these reserves is of incalculable benefit to the people as a whole. As the game increases in these national refuges and nurseries it overflows into the surrounding country. Very wealthy men can have private game-preserves of their own. But the average man of small or moderate means can enjoy the vigorous pastime of the chase, and indeed can enjoy wild nature, only if there are good general laws, properly enforced, for the preservation of the game and wild life, and if, furthermore, there are big parks or reserves provided for the use of all our people, like those of the Yellowstone, the Yosemite, and the Colorado.",
    source: roosevelt,
  },
  {
    id: "tp-p-roosevelt-lake",
    intro:
      "The following text is from Theodore Roosevelt’s 1916 book A Book-Lover’s Holidays in the Open. Roosevelt is traveling through the mountains between Chile and Argentina.",
    text: "At Nahuel Huapi we were met by a little lake steamer, on which we spent the next four hours. The lake is of bold and irregular outline, with many deep bays, and with mountain walls standing as promontories between the bays. For a couple of hours the scenery was as beautiful as it had been during any part of the two days, especially when we looked back at the mass of snow-shrouded peaks.",
    source: roosevelt,
  },
  {
    id: "tp-p-muir-words",
    intro:
      "The following text is from John Muir’s 1901 book Our National Parks. Muir has been describing Yosemite National Park.",
    text: "But to get all this into words is a hopeless task. The leanest sketch of each feature would need a whole chapter. Nor would any amount of space, however industriously scribbled, be of much avail. To defrauded town toilers, parks in magazine articles are like pictures of bread to the hungry. I can write only hints to incite good wanderers to come to the feast.",
    source: muirParks,
  },
  {
    id: "tp-p-muir-fool",
    intro: "The following text is from John Muir’s 1901 book Our National Parks.",
    text: "Any fool can destroy trees. They cannot run away; and if they could, they would still be destroyed,—chased and hunted down as long as fun or a dollar could be got out of their bark hides, branching horns, or magnificent bole backbones. Few that fell trees plant them; nor would planting avail much towards getting back anything like the noble primeval forests.",
    source: muirParks,
  },
  {
    id: "tp-p-willows-boat",
    intro:
      "The following text is from Kenneth Grahame’s 1908 novel The Wind in the Willows. The Mole has never seen a river before today.",
    text: "The Rat said nothing, but stooped and unfastened a rope and hauled on it; then lightly stepped into a little boat which the Mole had not observed. It was painted blue outside and white within, and was just the size for two animals; and the Mole’s whole heart went out to it at once, even though he did not yet fully understand its uses.",
    source: grahame,
  },
  {
    id: "tp-p-willows-winter",
    intro:
      "The following text is from Kenneth Grahame’s 1908 novel The Wind in the Willows.",
    text: "In the winter time the Rat slept a great deal, retiring early and rising late. During his short day he sometimes scribbled poetry or did other small domestic jobs about the house; and, of course, there were always animals dropping in for a chat, and consequently there was a good deal of story-telling and comparing notes on the past summer and all its doings.",
    source: grahame,
  },
  {
    id: "tp-p-keller-father",
    intro:
      "The following text is from Helen Keller’s 1903 autobiography The Story of My Life. Keller became blind and deaf before she was two years old.",
    text: "My father was most loving and indulgent, devoted to his home, seldom leaving us, except in the hunting season. He was a great hunter, I have been told, and a celebrated shot. Next to his family he loved his dogs and gun. His hospitality was great, almost to a fault, and he seldom came home without bringing a guest. His special pride was the big garden where, it was said, he raised the finest watermelons and strawberries in the county; and to me he brought the first ripe grapes and the choicest berries. I remember his caressing touch as he led me from tree to tree, from vine to vine, and his eager delight in whatever pleased me.",
    source: keller,
  },
  {
    id: "tp-p-keller-snow",
    intro:
      "The following text is from Helen Keller’s 1903 autobiography The Story of My Life. Keller, who was blind and deaf, is visiting a village in New England.",
    text: "Then came a day when the chill air portended a snowstorm. We rushed out-of-doors to feel the first few tiny flakes descending. Hour by hour the flakes dropped silently, softly from their airy height to the earth, and the country became more and more level. A snowy night closed upon the world, and in the morning one could scarcely recognize a feature of the landscape. All the roads were hidden, not a single landmark was visible, only a waste of snow with trees rising out of it.",
    source: keller,
  },
  {
    id: "tp-p-chesterton-train",
    intro: "The following text is from G. K. Chesterton’s 1909 book Tremendous Trifles.",
    text: "I remember seeing a crowd of factory girls getting into an empty train at a wayside country station. There were about twenty of them; they all got into one carriage; and they left all the rest of the train entirely empty. That is the real love of humanity. That is the definite pleasure in the immediate proximity of one’s own kind. Only this coarse, rank, real love of men seems to be entirely lacking in those who propose the love of humanity as a substitute for all other love; honourable, rationalistic idealists.",
    source: chestertonTrifles,
  },
  {
    id: "tp-p-muir-bear",
    intro: "The following text is from John Muir’s 1901 book Our National Parks.",
    text: "The Sierra bear, brown or gray, the sequoia of the animals, tramps over all the park, though few travelers have the pleasure of seeing him. On he fares through the majestic forests and cañons, facing all sorts of weather, rejoicing in his strength, everywhere at home, harmonizing with the trees and rocks and shaggy chaparral. Happy fellow! his lines have fallen in pleasant places,—lily gardens in silver-fir forests, miles of bushes in endless variety and exuberance of bloom over hill-waves and valleys and along the banks of streams, cañons full of music and waterfalls, parks fair as Eden,—places in which one might expect to meet angels rather than bears.",
    source: muirParks,
  },
  {
    id: "tp-p-darwin-garden",
    intro:
      "The following text is from Charles Darwin’s 1859 book On the Origin of Species. Darwin is discussing plants that people have grown for a long time.",
    text: "The result of the various, quite unknown, or dimly seen laws of variation is infinitely complex and diversified. It is well worth while carefully to study the several treatises published on some of our old cultivated plants, as on the hyacinth, potato, even the dahlia, etc.; and it is really surprising to note the endless points in structure and constitution in which the varieties and sub-varieties differ slightly from each other. The whole organisation seems to have become plastic, and tends to depart in some small degree from that of the parental type.",
    source: darwinOrigin,
  },
  {
    id: "tp-p-darwin-lines",
    intro:
      "The following text is from Charles Darwin’s 1859 book On the Origin of Species. Darwin is discussing how naturalists divide living things into species.",
    text: "Certainly no clear line of demarcation has as yet been drawn between species and sub-species—that is, the forms which in the opinion of some naturalists come very near to, but do not quite arrive at the rank of species; or, again, between sub-species and well-marked varieties, or between lesser varieties and individual differences. These differences blend into each other in an insensible series; and a series impresses the mind with the idea of an actual passage.",
    source: darwinOrigin,
  },
  {
    id: "tp-p-darwin-flyingfish",
    intro:
      "The following text is from Charles Darwin’s 1859 book On the Origin of Species.",
    text: "Seeing that a few members of such water-breathing classes as the Crustacea and Mollusca are adapted to live on the land, and seeing that we have flying birds and mammals, flying insects of the most diversified types, and formerly had flying reptiles, it is conceivable that flying-fish, which now glide far through the air, slightly rising and turning by the aid of their fluttering fins, might have been modified into perfectly winged animals. If this had been effected, who would have ever imagined that in an early transitional state they had been inhabitants of the open ocean, and had used their incipient organs of flight exclusively, as far as we know, to escape being devoured by other fish?",
    source: darwinOrigin,
  },
  {
    id: "tp-p-darwin-eye",
    intro:
      "The following text is from Charles Darwin’s 1859 book On the Origin of Species. Darwin is discussing how complex organs could develop step by step.",
    text: "He who will go thus far, if he find on finishing this treatise that large bodies of facts, otherwise inexplicable, can be explained by the theory of descent, ought not to hesitate to go further, and to admit that a structure even as perfect as the eye of an eagle might be formed by natural selection, although in this case he does not know any of the transitional grades. His reason ought to conquer his imagination; though I have felt the difficulty far too keenly to be surprised at any degree of hesitation in extending the principle of natural selection to such startling lengths.",
    source: darwinOrigin,
  },
  {
    id: "tp-p-darwin-remains",
    intro:
      "The following text is from Charles Darwin’s 1859 book On the Origin of Species. Darwin is discussing the islands of the Malay Archipelago.",
    text: "But we have every reason to believe that the terrestrial productions of the archipelago would be preserved in an excessively imperfect manner in the formations which we suppose to be there accumulating. I suspect that not many of the strictly littoral animals, or of those which lived on naked submarine rocks, would be embedded; and those embedded in gravel or sand, would not endure to a distant epoch. Wherever sediment did not accumulate on the bed of the sea, or where it did not accumulate at a sufficient rate to protect organic bodies from decay, no remains could be preserved.",
    source: darwinOrigin,
  },
  {
    id: "tp-p-wharton-leisure",
    intro:
      "The following text is from Edith Wharton’s 1905 novel The House of Mirth. Lily Bart is on a walk in the country with her friend Selden.",
    text: "The excursionists would be gone at least four hours; Lily and Selden had the whole afternoon before them, and the sense of leisure and safety gave the last touch of lightness to her spirit. With so much time to talk, and no definite object to be led up to, she could taste the rare joys of mental vagrancy.",
    source: whartonMirth,
  },
  {
    id: "tp-p-wharton-gryce",
    intro:
      "The following text is from Edith Wharton’s 1905 novel The House of Mirth. Percy Gryce owns a famous collection of old books and papers on American history, which are called Americana.",
    text: "Mr. Gryce’s interest in Americana had not originated with himself: it was impossible to think of him as evolving any taste of his own. An uncle had left him a collection already noted among bibliophiles; the existence of the collection was the only fact that had ever shed glory on the name of Gryce, and the nephew took as much pride in his inheritance as though it had been his own work. Indeed, he gradually came to regard it as such, and to feel a sense of personal complacency when he chanced on any reference to the Gryce Americana. Anxious as he was to avoid personal notice, he took, in the printed mention of his name, a pleasure so exquisite and excessive that it seemed a compensation for his shrinking from publicity.",
    source: whartonMirth,
  },
  {
    id: "tp-p-wharton-train",
    intro:
      "The following text is from Edith Wharton’s 1905 novel The House of Mirth. Lily Bart is on a train to Bellomont, a country house, and is looking for someone she knows.",
    text: "Her search was rewarded by the discovery of a very blond young man with a soft reddish beard, who, at the other end of the carriage, appeared to be dissembling himself behind an unfolded newspaper. Lily’s eye brightened, and a faint smile relaxed the drawn lines of her mouth. She had known that Mr. Percy Gryce was to be at Bellomont, but she had not counted on the luck of having him to herself in the train; and the fact banished all perturbing thoughts of Mr. Rosedale. Perhaps, after all, the day was to end more favourably than it had begun.",
    source: whartonMirth,
  },
  {
    id: "tp-p-wharton-spring",
    intro: "The following text is from Edith Wharton’s 1905 novel The House of Mirth.",
    text: "The New York winter had presented an interminable perspective of snow-burdened days, reaching toward a spring of raw sunshine and furious air, when the ugliness of things rasped the eye as the gritty wind ground into the skin. Selden, immersed in his work, had told himself that external conditions did not matter to a man in his state, and that cold and ugliness were a good tonic for relaxed sensibilities. When an urgent case summoned him abroad to confer with a client in Paris, he broke reluctantly with the routine of the office; and it was only now that, having despatched his business, and slipped away for a week in the south, he began to feel the renewed zest of spectatorship that is the solace of those who take an objective interest in life.",
    source: whartonMirth,
  },
  {
    id: "tp-p-wharton-boarding",
    intro:
      "The following text is from Edith Wharton’s 1905 novel The House of Mirth. Lily Bart, who grew up among rich people, now has little money and lives in a boarding house.",
    text: "She lay late in bed, refusing the coffee and fried eggs which the friendly Irish servant thrust through her door, and hating the intimate domestic noises of the house and the cries and rumblings of the street. Her week of idleness had brought home to her with exaggerated force these small aggravations of the boarding-house world, and she yearned for that other luxurious world, whose machinery is so carefully concealed that one scene flows into another without perceptible agency.",
    source: whartonMirth,
  },
  {
    id: "tp-p-yosemite-cedar",
    intro:
      "The following text is from John Muir’s 1912 book The Yosemite. Muir is describing trees that grow on bare rock high in the mountains.",
    text: "On the tops of the domes is found the sturdy, storm-enduring red cedar (Juniperus occidentalis). It never makes anything like a forest here, but stands out separate and independent in the wind, clinging by slight joints to the rock, with scarce a handful of soil in sight of it, seeming to depend chiefly on snow and air for nourishment, and yet it has maintained tough health on this diet for two thousand years or more. The largest hereabouts are from five to six feet in diameter and fifty feet in height.",
    source: muirYosemite,
  },
  {
    id: "tp-p-yosemite-keith",
    intro:
      "The following text is from John Muir’s 1912 book The Yosemite. Muir is describing Hetch Hetchy, a valley to the north of Yosemite Valley.",
    text: "One of my later visits to the Valley was made in the autumn of 1907 with the late William Keith, the artist. The leaf-colors were then ripe, and the great godlike rocks in repose seemed to glow with life. The artist, under their spell, wandered day after day along the river and through the groves and gardens, studying the wonderful scenery; and, after making about forty sketches, declared with enthusiasm that although its walls were less sublime in height, in picturesque beauty and charm Hetch Hetchy surpassed even Yosemite.",
    source: muirYosemite,
  },
  {
    id: "tp-p-yosemite-dogwood",
    intro:
      "The following text is from John Muir’s 1912 book The Yosemite. An involucre is a ring of leaves around a flower.",
    text: "Some of the involucres of the flowering dogwood measure six to eight inches in diameter, and the whole tree when in flower looks as if covered with snow. In the spring when the streams are in flood it is the whitest of trees. In Indian summer the leaves become bright crimson, making a still grander show than the flowers.",
    source: muirYosemite,
  },
  {
    id: "tp-p-yosemite-streams",
    intro: "The following text is from John Muir’s 1912 book The Yosemite.",
    text: "The great annual spring thaw usually begins in May in the forest region, and in June and July on the high Sierra, varying somewhat both in time and fullness with the weather and the depth of the snow. Toward the end of summer the streams are at their lowest ebb, few even of the strongest singing much above a whisper they slip and ripple through gravel and boulder-beds from pool to pool in the hollows of their channels, and drop in pattering showers like rain, and slip down precipices and fall in sheets of embroidery, fold over fold. But, however low their singing, it is always ineffably fine in tone, in harmony with the restful time of the year.",
    source: muirYosemite,
  },
  {
    id: "tp-p-yosemite-clouds",
    intro: "The following text is from John Muir’s 1912 book The Yosemite.",
    text: "It was one of those brooding, changeful days that come between Indian summer and winter, when the leaf colors have grown dim and the clouds come and go among the cliffs like living creatures looking for work: now hovering aloft, now caressing rugged rock-brows with great gentleness, or, wandering afar over the tops of the forests, touching the spires of fir and pine with their soft silken fringes as if trying to tell the glad news of the coming of snow.",
    source: muirYosemite,
  },
  {
    id: "tp-p-yosemite-beds",
    intro:
      "The following text is from John Muir’s 1912 book The Yosemite. Muir is describing his friend Galen Clark, a guide with whom he camped in the mountains.",
    text: "In cooking his mess of oatmeal porridge and making tea, his pot was always the first to boil, and I used to wonder why, with all his skill in scrambling through brush in the easiest way, and preparing his meals, he was so utterly careless about his beds. He would lie down anywhere on any ground, rough or smooth, without taking pains even to remove cobbles or sharp-angled rocks protruding through the grass or gravel, saying that his own bones were as hard as any stones and could do him no harm.",
    source: muirYosemite,
  },
  {
    id: "tp-p-yosemite-lamon",
    intro:
      "The following text is from John Muir’s 1912 book The Yosemite. Muir is describing James Lamon, an early settler.",
    text: "He first heard Yosemite spoken of as a very beautiful mountain valley and after making two excursions in the summers of 1857 and 1858 to see the wonderful place, he made up his mind to quit roving and make a permanent home in it. In April, 1859, he moved into it, located a garden opposite the Half Dome, set out a lot of apple, pear and peach trees, planted potatoes, etc., that he had packed in on a “contrary old mule,” and worked for his board in building a hotel which was afterwards purchased by Mr. Hutchings. His neighbors thought he was very foolish in attempting to raise crops in so high and cold a valley, and warned him that he could raise nothing and sell nothing, and would surely starve.",
    source: muirYosemite,
  },
  {
    id: "tp-p-yosemite-sequoia",
    intro: "The following text is from John Muir’s 1912 book The Yosemite.",
    text: "It is generally believed that the sequoia was once far more widely distributed over the Sierra; but after long and careful study I have come to the conclusion that it never was, at least since the close of the glacial period, because a diligent search along the margins of the groves, and in the gaps between fails to reveal a single trace of its previous existence beyond its present bounds. Notwithstanding, I feel confident that if every sequoia in the Range were to die today, numerous monuments of their existence would remain, of so imperishable a nature as to be available for the student more than ten thousand years hence.",
    source: muirYosemite,
  },
  {
    id: "tp-p-douglass-steamers",
    intro:
      "The following text is from Frederick Douglass’s 1855 autobiography My Bondage and My Freedom. Douglass, who was enslaved, is being sent by boat from Baltimore to a town on the coast of Maryland.",
    text: "On my way from Baltimore to St. Michael’s, down the Chesapeake bay, our sloop—the “Amanda”—was passed by the steamers plying between that city and Philadelphia, and I watched the course of those steamers, and, while going to St. Michael’s, I formed a plan to escape from slavery; of which plan, and matters connected therewith the kind reader shall learn more hereafter.",
    source: douglassBondage,
  },
  {
    id: "tp-p-douglass-writing",
    intro:
      "The following text is from Frederick Douglass’s 1855 autobiography My Bondage and My Freedom. Douglass had escaped from slavery and was giving talks against it.",
    text: "In a little less than four years, therefore, after becoming a public lecturer, I was induced to write out the leading facts connected with my experience in slavery, giving names of persons, places, and dates—thus putting it in the power of any who doubted, to ascertain the truth or falsehood of my story of being a fugitive slave.",
    source: douglassBondage,
  },
  {
    id: "tp-p-johnson-school",
    intro:
      "The following text is from James Weldon Johnson’s 1912 novel The Autobiography of an Ex-Colored Man. The narrator is remembering his childhood in Connecticut.",
    text: "My school days ran along very pleasantly. I stood well in my studies, not always so well with regard to my behavior. I was never guilty of any serious misconduct, but my love of fun sometimes got me into trouble. I remember, however, that my sense of humor was so sly that most of the trouble usually fell on the head of the other fellow. My ability to play on the piano at school exercises was looked upon as little short of marvelous in a boy of my age. I was not chummy with many of my mates, but, on the whole, was about as popular as it is good for a boy to be.",
    source: johnson,
  },
  {
    id: "tp-p-johnson-graduation",
    intro:
      "The following text is from James Weldon Johnson’s 1912 novel The Autobiography of an Ex-Colored Man.",
    text: "All of these newly awakened ideas and thoughts took the form of a definite aspiration on the day I graduated from the grammar school. And what a day that was! The girls in white dresses, with fresh ribbons in their hair; the boys in new suits and creaky shoes; the great crowd of parents and friends; the flowers, the prizes and congratulations, made the day seem to me one of the greatest importance. I was on the program, and played a piano solo which was received by the audience with that amount of applause which I had come to look upon as being only the just due of my talent.",
    source: johnson,
  },
  {
    id: "tp-p-johnson-factory",
    intro:
      "The following text is from James Weldon Johnson’s 1912 novel The Autobiography of an Ex-Colored Man. The narrator, who grew up in the North, is working in Florida.",
    text: "Just when I was beginning to look upon Jacksonville as my permanent home and was beginning to plan about marrying the young school teacher, raising a family, and working in a cigar factory the rest of my life, for some reason, which I do not now remember, the factory at which I worked was indefinitely shut down. Some of the men got work in other factories in town; some decided to go to Key West and Tampa, others made up their minds to go to New York for work. All at once a desire like a fever seized me to see the North again and I cast my lot with those bound for New York.",
    source: johnson,
  },
  {
    id: "tp-p-johnson-journey",
    intro:
      "The following text is from James Weldon Johnson’s 1912 novel The Autobiography of an Ex-Colored Man. The narrator is remembering how he and his mother left Georgia when he was small.",
    text: "On the day after the coin was put around my neck my mother and I started on what seemed to me an endless journey. I knelt on the seat and watched through the train window the corn and cotton fields pass swiftly by until I fell asleep. When I fully awoke, we were being driven through the streets of a large city—Savannah. I sat up and blinked at the bright lights. At Savannah we boarded a steamer which finally landed us in New York. From New York we went to a town in Connecticut, which became the home of my boyhood.",
    source: johnson,
  },
  {
    id: "tp-p-wells-plight",
    intro:
      "The following text is from H. G. Wells’s 1895 novel The Time Machine. Several guests at dinner have been waiting for their host, the Time Traveller, who has just opened the door.",
    text: "He was in an amazing plight. His coat was dusty and dirty, and smeared with green down the sleeves; his hair disordered, and as it seemed to me greyer—either with dust and dirt or because its colour had actually faded. His face was ghastly pale; his chin had a brown cut on it—a cut half-healed; his expression was haggard and drawn, as by intense suffering. For a moment he hesitated in the doorway, as if he had been dazzled by the light. Then he came into the room. He walked with just such a limp as I have seen in footsore tramps. We stared at him in silence, expecting him to speak.",
    source: wells,
  },
  {
    id: "tp-p-wells-audience",
    intro:
      "The following text is from H. G. Wells’s 1895 novel The Time Machine. The Time Traveller has just finished telling his guests a story about a journey to the future.",
    text: "He took up his pipe, and began, in his old accustomed manner, to tap with it nervously upon the bars of the grate. There was a momentary stillness. Then chairs began to creak and shoes to scrape upon the carpet. I took my eyes off the Time Traveller’s face, and looked round at his audience. They were in the dark, and little spots of colour swam before them. The Medical Man seemed absorbed in the contemplation of our host. The Editor was looking hard at the end of his cigar—the sixth. The Journalist fumbled for his watch. The others, as far as I remember, were motionless.",
    source: wells,
  },
  {
    id: "tp-p-wells-wait",
    intro:
      "The following text is from H. G. Wells’s 1895 novel The Time Machine. The narrator has just learned that the Time Traveller has disappeared from his house.",
    text: "At that I understood. At the risk of disappointing Richardson I stayed on, waiting for the Time Traveller; waiting for the second, perhaps still stranger story, and the specimens and photographs he would bring with him. But I am beginning now to fear that I must wait a lifetime. The Time Traveller vanished three years ago. And, as everybody knows now, he has never returned.",
    source: wells,
  },
  {
    id: "tp-p-wells-lamp",
    intro:
      "The following text is from H. G. Wells’s 1895 novel The Time Machine. The Time Traveller has said that he built a machine that travels through time, and his guests are not sure that they believe him.",
    text: "He caught up the lamp swiftly, and carried it, flaring red, through the door into the corridor. We followed him. There in the flickering light of the lamp was the machine sure enough, squat, ugly, and askew, a thing of brass, ebony, ivory, and translucent glimmering quartz. Solid to the touch—for I put out my hand and felt the rail of it—and with brown spots and smears upon the ivory, and bits of grass and moss upon the lower parts, and one rail bent awry.",
    source: wells,
  },
  {
    id: "tp-p-bates-turtles",
    intro:
      "The following text is from Henry Walter Bates’s 1863 book The Naturalist on the River Amazons.",
    text: "On arriving at the edge of the forest I mounted the sentinel’s stage, just in time to see the turtles retreating to the water on the opposite side of the sand-bank, after having laid their eggs. The sight was well worth the trouble of ascending the shaky ladder. They were about a mile off, but the surface of the sands was blackened with the multitudes which were waddling towards the river; the margin of the praia was rather steep, and they all seemed to tumble head first down the declivity into the water.",
    source: bates,
  },
  {
    id: "tp-p-bates-hummingbird",
    intro:
      "The following text is from Henry Walter Bates’s 1863 book The Naturalist on the River Amazons.",
    text: "In the orange groves and other parts, humming-birds were plentiful, but I did not notice more than three species. I saw one day a little pigmy belonging to the genus Phæthornis in the act of washing itself in a brook; perched on a thin branch, one end of which was under water. It dipped itself, then fluttered its wings and pruned its feathers, and seemed thoroughly to enjoy itself alone in the shady nook which it had chosen—a place overshadowed by broad leaves of ferns and Heliconiæ. I thought, as I watched it, that there was no need for poets to invent elves and gnomes whilst Nature furnishes us with such marvellous little sprites ready at hand.",
    source: bates,
  },
  {
    id: "tp-p-bates-macaw",
    intro:
      "The following text is from Henry Walter Bates’s 1863 book The Naturalist on the River Amazons.",
    text: "We saw here, for the first time, the splendid Hyacinthine macaw (Macrocercus hyacinthinus, Lath., the Araruna of the natives), one of the finest and rarest species of the Parrot family. It only occurs in the interior of Brazil, from 16° S. lat. to the southern border of the Amazons valley. It is three feet long from the beak to the tip of the tail, and is entirely of a soft hyacinthine blue colour, except round the eyes, where the skin is naked and white. It flies in pairs, and feeds on the hard nuts of several palms, but especially of the Mucujá (Acrocomia lasiospatha). These nuts, which are so hard as to be difficult to break with a heavy hammer, are crushed to a pulp by the powerful beak of this macaw.",
    source: bates,
  },
  {
    id: "tp-p-bates-tide",
    intro:
      "The following text is from Henry Walter Bates’s 1863 book The Naturalist on the River Amazons.",
    text: "The fact of the tide being felt 530 miles up the Amazons, passing from the main stream to one of its affluents 380 miles from its mouth, and thence to a branch in the third degree, is a proof of the extreme flatness of the land which forms the lower part of the Amazonian valley. This uniformity of level is shown also in the broad lake-like expanses of water formed near their mouths by the principal affluents which cross the valley to join the main river.",
    source: bates,
  },
  {
    id: "tp-p-eliot-comfort",
    intro:
      "The following text is from George Eliot’s 1861 novel Silas Marner. The people of the village of Raveloe have been trying to comfort Silas, who was robbed.",
    text: "I suppose one reason why we are seldom able to comfort our neighbours with our words is that our goodwill gets adulterated, in spite of ourselves, before it can pass our lips. We can send black puddings and pettitoes without giving them a flavour of our own egoism; but language is a stream that is almost sure to smack of a mingled soil. There was a fair proportion of kindness in Raveloe; but it was often of a beery and bungling sort, and took the shape least allied to the complimentary and hypocritical.",
    source: eliotSilas,
  },
  {
    id: "tp-p-eliot-guineas",
    intro:
      "The following text is from George Eliot’s 1861 novel Silas Marner. Silas Marner, a weaver who lives alone, has come home to his supper. Guineas are gold coins.",
    text: "As soon as he was warm he began to think it would be a long while to wait till after supper before he drew out his guineas, and it would be pleasant to see them on the table before him as he ate his unwonted feast. For joy is the best of wine, and Silas’s guineas were a golden wine of that sort.",
    source: eliotSilas,
  },
  {
    id: "tp-p-eliot-wedding",
    intro: "The following text is from George Eliot’s 1861 novel Silas Marner.",
    text: "There was one time of the year which was held in Raveloe to be especially suitable for a wedding. It was when the great lilacs and laburnums in the old-fashioned gardens showed their golden and purple wealth above the lichen-tinted walls, and when there were calves still young enough to want bucketfuls of fragrant milk. People were not so busy then as they must become when the full cheese-making and the mowing had set in; and besides, it was a time when a light bridal dress could be worn with comfort and seen to advantage.",
    source: eliotSilas,
  },
  {
    id: "tp-p-eliot-animals",
    intro:
      "The following text is from George Eliot’s 1861 novel Silas Marner. Eppie and her father, Silas, are coming home, and a donkey has followed them.",
    text: "But the sound of a sharp bark inside, as Eppie put the key in the door, modified the donkey’s views, and he limped away again without bidding. The sharp bark was the sign of an excited welcome that was awaiting them from a knowing brown terrier, who, after dancing at their legs in a hysterical manner, rushed with a worrying noise at a tortoise-shell kitten under the loom, and then rushed back with a sharp bark again, as much as to say, “I have done my duty by this feeble creature, you perceive”; while the lady-mother of the kitten sat sunning her white bosom in the window, and looked round with a sleepy air of expecting caresses, though she was not going to take any trouble for them.",
    source: eliotSilas,
  },
  {
    id: "tp-p-dickens-day",
    intro:
      "The following text is from Charles Dickens’s 1861 novel Great Expectations. The narrator, Pip, has just described his first visit to a rich lady’s house.",
    text: "That was a memorable day to me, for it made great changes in me. But it is the same with any life. Imagine one selected day struck out of it, and think how different its course would have been. Pause you who read this, and think for a moment of the long chain of iron or gold, of thorns or flowers, that would never have bound you, but for the formation of the first link on one memorable day.",
    source: dickens,
  },
  {
    id: "tp-p-worms-fish",
    intro:
      "The following text is from Charles Darwin’s 1881 book The Formation of Vegetable Mould Through the Action of Worms. Vegetable mould is the dark layer of soil at the surface.",
    text: "In the year 1869, Mr. Fish rejected my conclusions with respect to the part which worms have played in the formation of vegetable mould, merely on account of their assumed incapacity to do so much work. He remarks that “considering their weakness and their size, the work they are represented to have accomplished is stupendous.” Here we have an instance of that inability to sum up the effects of a continually recurrent cause, which has often retarded the progress of science, as formerly in the case of geology, and more recently in that of the principle of evolution.",
    source: darwinWorms,
  },
  {
    id: "tp-p-ball-stone",
    intro:
      "The following text is from Robert S. Ball’s 1885 book The Story of the Heavens.",
    text: "What is more familiar than the fact that when a stone is dropped it will fall to the ground? No one at first thinks the matter even worthy of remark. People are often surprised at seeing a piece of iron drawn to a magnet. Yet the fall of a stone to the ground is the manifestation of a force quite as interesting as the force of magnetism. It is the earth which draws the stone, just as the magnet draws the iron. In each case the force is one of attraction; but while the magnetic attraction is confined to a few substances, and is of comparatively limited importance, the attraction of gravitation is significant throughout the universe.",
    source: ballHeavens,
  },
  {
    id: "tp-p-ball-milky",
    intro: "The following text is from Robert S. Ball’s 1895 book Great Astronomers.",
    text: "Galileo’s celestial discoveries now succeeded each other rapidly. That beautiful Milky Way, which has for ages been the object of admiration to all lovers of nature, never disclosed its true nature to the eye of man till the astronomer of Padua turned on it his magic tube. The splendid zone of silvery light was then displayed as star-dust scattered over the black background of the sky. It was observed that though the individual stars were too small to be seen severally without optical aid, yet such was their incredible number that the celestial radiance produced that luminosity with which every stargazer was so familiar.",
    source: ballAstronomers,
  },
  {
    id: "tp-p-pinchot-first",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation.",
    text: "The first great fact about conservation is that it stands for development. There has been a fundamental misconception that conservation means nothing but the husbanding of resources for future generations. There could be no more serious mistake. Conservation does mean provision for the future, but it means also and first of all the recognition of the right of the present generation to the fullest necessary use of all the resources with which this country is so abundantly blessed. Conservation demands the welfare of this generation first, and afterward the welfare of the generations to follow.",
    source: pinchot,
  },
  {
    id: "tp-p-pinchot-coal",
    intro:
      "The following text is from Gifford Pinchot’s 1910 book The Fight for Conservation. Prodigal means wasteful.",
    text: "The prodigal squandering of our mineral fuels proceeds unchecked in the face of the fact that such resources as these, once used or wasted, can never be replaced. If waste like this were not chiefly thoughtless, it might well be characterized as the deliberate destruction of the Nation’s future.",
    source: pinchot,
  },
  {
    id: "tp-p-quakes-plates",
    intro:
      "The following text is from Kaye M. Shedlock and Louis C. Pakiser’s 1996 booklet Earthquakes, published by the U.S. Geological Survey. Earth’s surface is made of large moving plates.",
    text: "Earthquakes can also occur within plates, although plate-boundary earthquakes are much more common. Less than 10 percent of all earthquakes occur within plate interiors. As plates continue to move and plate boundaries change over geologic time, weakened boundary regions become part of the interiors of the plates. These zones of weakness within the continents can cause earthquakes in response to stresses that originate at the edges of the plate or in the deeper crust. The New Madrid earthquakes of 1811-12 and the 1886 Charleston earthquake occurred within the North American plate.",
    source: quakes,
  },
  {
    id: "tp-p-muir-don",
    intro:
      "The following text is from John Muir’s 1911 book My First Summer in the Sierra. In July 1869, Muir is traveling through the mountains with a flock of sheep that belongs to a man called the Don.",
    text: "The Don has gone ahead on one of the pack animals to spy out the land to the north of Yosemite in search of the best point for a central camp. Much higher than this we cannot now go, for the upper pastures, said to be better than any hereabouts, are still buried in heavy winter snow. Glad I am that camp is to be fixed in the Yosemite region, for many a glorious ramble I’ll have along the top of the walls, and then what landscapes I shall find with their new mountains and cañons, forests and gardens, lakes and streams and falls.",
    source: muir,
  },
  {
    id: "tp-p-eliot-casket",
    intro:
      "The following text is from George Eliot’s 1871 novel Middlemarch. Dorothea and Celia are sisters. They are looking at jewels that belonged to their mother.",
    text: "The casket was soon open before them, and the various jewels spread out, making a bright parterre on the table. It was no great collection, but a few of the ornaments were really of remarkable beauty, the finest that was obvious at first being a necklace of purple amethysts set in exquisite gold work, and a pearl cross with five brilliants in it. Dorothea immediately took up the necklace and fastened it round her sister’s neck, where it fitted almost as closely as a bracelet; but the circle suited the Henrietta-Maria style of Celia’s head and neck, and she could see that it did, in the pier-glass opposite.",
    source: eliot,
  },
  {
    id: "tp-p-wharton-days",
    intro: "The following text is from Edith Wharton’s 1920 novel The Age of Innocence.",
    text: "The next two or three days dragged by heavily. The taste of the usual was like cinders in his mouth, and there were moments when he felt as if he were being buried alive under his future. He heard nothing of the Countess Olenska, or of the perfect little house, and though he met Beaufort at the club they merely nodded at each other across the whist-tables. It was not till the fourth evening that he found a note awaiting him on his return home. “Come late tomorrow: I must explain to you. Ellen.” These were the only words it contained.",
    source: wharton,
  },
  {
    id: "tp-p-roots-collector",
    intro:
      "The following text is from Alice Henkel’s 1907 bulletin American Root Drugs. It gives advice to people who dig up wild roots and sell them for use in medicine.",
    text: "Another important matter that the collector sometimes overlooks is the proper cleaning and drying of the roots. To insure a good market for his crude drugs the collector should be certain not only that he has the right plant, but that it is collected at the proper season of the year, and that he has a clean and thoroughly dried article.",
    source: drugRoots,
  },
  {
    id: "tp-p-jerome-hardup",
    intro:
      "The following text is from Jerome K. Jerome’s 1886 book The Idle Thoughts of an Idle Fellow. To be hard up is to be short of money. A fiver is a five-pound note.",
    text: "There are degrees in being hard up. We are all hard up, more or less—most of us more. Some are hard up for a thousand pounds; some for a shilling. Just at this moment I am hard up myself for a fiver. I only want it for a day or two. I should be certain of paying it back within a week at the outside, and if any lady or gentleman among my readers would kindly lend it me, I should be very much obliged indeed. They could send it to me under cover to Messrs. Field & Tuer, only, in such case, please let the envelope be carefully sealed. I would give you my I.O.U. as security.",
    source: jerome,
  },
  {
    id: "tp-p-faraday-shadow",
    intro:
      "The following text is from Michael Faraday’s 1861 book The Chemical History of a Candle. In a lecture, Faraday is showing the shadow that a candle and its flame cast on a screen.",
    text: "You observe the shadow of the candle and of the wick; then there is a darkish part, as represented in the diagram, and then a part which is more distinct. Curiously enough, however, what we see in the shadow as the darkest part of the flame is, in reality, the brightest part; and here you see streaming upwards the ascending current of hot air, as shewn by Hooke, which draws out the flame, supplies it with air, and cools the sides of the cup of melted fuel.",
    source: faraday,
  },
  {
    id: "tp-p-london-dave",
    intro:
      "The following text is from Jack London’s 1903 novel The Call of the Wild. Dave is a sled dog who has fallen ill. The drivers have taken him out of his place in the team and put him behind the sleds.",
    text: "With the last remnant of his strength he managed to stagger along behind till the train made another stop, when he floundered past the sleds to his own, where he stood alongside Sol-leks. His driver lingered a moment to get a light for his pipe from the man behind. Then he returned and started his dogs. They swung out on the trail with remarkable lack of exertion, turned their heads uneasily, and stopped in surprise. The driver was surprised, too; the sled had not moved. He called his comrades to witness the sight. Dave had bitten through both of Sol-leks’s traces, and was standing directly in front of the sled in his proper place.",
    source: london,
  },
  {
    id: "tp-p-london-lead",
    intro:
      "The following text is from Jack London’s 1903 novel The Call of the Wild. Buck and Sol-leks are sled dogs. Spitz, the lead dog of the team, has just died.",
    text: "While Perrault packed the camp outfit and loaded the sled, the dog-driver proceeded to harness the dogs. Buck trotted up to the place Spitz would have occupied as leader; but François, not noticing him, brought Sol-leks to the coveted position. In his judgment, Sol-leks was the best lead-dog left. Buck sprang upon Sol-leks in a fury, driving him back and standing in his place.",
    source: london,
  },
  {
    id: "tp-p-cather-grandfather",
    intro:
      "The following text is from Willa Cather’s 1918 novel My Ántonia. The narrator, a boy, has just met his grandfather for the first time.",
    text: "Grandfather’s eyes were not at all like those of an old man; they were bright blue, and had a fresh, frosty sparkle. His teeth were white and regular—so sound that he had never been to a dentist in his life. He had a delicate skin, easily roughened by sun and wind. When he was a young man his hair and beard were red; his eyebrows were still coppery.",
    source: cather,
  },
  {
    id: "tp-p-mansfield-swim",
    intro:
      "The following text is from Katherine Mansfield’s 1922 story “At the Bay”. Early in the morning, Stanley has met a neighbor in the sea and has told him that he has no time to talk.",
    text: "Jonathan was gone before Stanley had finished. “Pass, friend!” said the bass voice gently, and he slid away through the water with scarcely a ripple... But curse the fellow! He’d ruined Stanley’s bathe. What an unpractical idiot the man was! Stanley struck out to sea again, and then as quickly swam in again, and away he rushed up the beach. He felt cheated.",
    source: mansfield,
  },
];
