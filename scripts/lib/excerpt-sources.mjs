// Excerpt ID prefixes and the public-domain edition files that verify them.
// scripts/verify-excerpts.mjs reads these files from a folder you supply; the
// build only checks that every quoted excerpt belongs to a registered edition.
// Project Gutenberg plain-text files can be downloaded from gutenberg.org or
// from the GITenberg mirror on GitHub, which republishes the same files.
// Presidential addresses are US government works. Their check files are the
// C-SPAN transcripts in the NLTK data repository on GitHub
// (packages/corpora/inaugural.zip and state_union.zip), renamed with an
// inaugural- or sotu- prefix because both corpora use names like 1981-Reagan.txt.
// Internet Archive files are the item's full-text OCR (<identifier>_djvu.txt);
// scripts/verify-excerpts.mjs maps their scanner errors to the printed reading.
export const EXCERPT_SOURCES = Object.freeze({
  "polo-": {
    files: ["polo-v1.txt", "polo-v2.txt"],
    label: "Project Gutenberg #10636 and #12410 (Yule–Cordier Marco Polo, 1903)",
  },
  "boccaccio-": {
    files: ["decameron.txt"],
    label: "Project Gutenberg #23700 (Payne's Decameron, 1886)",
  },
  "battuta-": {
    files: ["gibb-ocr.txt"],
    label: "Internet Archive full-text OCR of travelsinasiaafr0000ibnb (Gibb, 1929)",
  },
  "busbecq-": {
    files: ["busbecq-v1.txt"],
    label: "Project Gutenberg #53629 (Forster and Daniell's Busbecq, 1881, vol. 1)",
  },
  "luther-": {
    files: ["luther-theses.txt"],
    label: "Project Gutenberg #274 (Works of Martin Luther, vol. 1, 1915)",
  },
  "smith-": {
    files: ["smith-wealth.txt"],
    label:
      "Project Gutenberg #3300 (Adam Smith, The Wealth of Nations), converted to UTF-8",
  },
  "montaigne-": {
    files: ["montaigne-essays.txt"],
    label: "Project Gutenberg #3600 (Cotton's Montaigne, ed. Hazlitt, 1877)",
  },
  "locke-": {
    files: ["locke-second-treatise.txt"],
    label: "Project Gutenberg #7370 (Locke, Second Treatise of Government)",
  },
  "wollstonecraft-": {
    files: ["wollstonecraft-vindication.txt"],
    label:
      "Project Gutenberg #3420 (Wollstonecraft, A Vindication of the Rights of Woman)",
  },
  "paine-": {
    files: ["paine-common-sense.txt"],
    label: "Project Gutenberg #147 (Paine, Common Sense)",
  },
  "manifesto-": {
    files: ["communist-manifesto.txt"],
    label: "Project Gutenberg #61 (Communist Manifesto, 1888 English edition)",
  },
  "smiles-": {
    files: ["smiles-self-help.txt"],
    label: "Project Gutenberg #935 (Smiles, Self-Help, 1897 edition)",
  },
  "mill-": {
    files: ["mill-on-liberty.txt"],
    label: "Project Gutenberg #34901 (Mill, On Liberty)",
  },
  "reed-": {
    files: ["reed-ten-days.txt"],
    label: "Project Gutenberg #3076 (Reed, Ten Days That Shook the World)",
  },
  "keynes-": {
    files: ["keynes-consequences.txt"],
    label: "Project Gutenberg #15776 (Keynes, The Economic Consequences of the Peace)",
  },
  "truman-inaugural-": {
    files: ["inaugural-1949-Truman.txt"],
    label: "NLTK inaugural corpus, 1949-Truman.txt (C-SPAN transcript)",
  },
  "kennedy-inaugural-": {
    files: ["inaugural-1961-Kennedy.txt"],
    label: "NLTK inaugural corpus, 1961-Kennedy.txt (C-SPAN transcript)",
  },
  "bush-sotu-1990-": {
    files: ["sotu-1990-Bush.txt"],
    label: "NLTK State of the Union corpus, 1990-Bush.txt (C-SPAN transcript)",
  },
  "nixon-sotu-1970-": {
    files: ["sotu-1970-Nixon.txt"],
    label:
      "NLTK State of the Union corpus, 1970-Nixon.txt (C-SPAN transcript), converted from Latin-1 to UTF-8",
  },
  "reagan-inaugural-": {
    files: ["inaugural-1981-Reagan.txt"],
    label: "NLTK inaugural corpus, 1981-Reagan.txt (C-SPAN transcript)",
  },
  "clinton-sotu-2000-": {
    files: ["sotu-2000-Clinton.txt"],
    label: "NLTK State of the Union corpus, 2000-Clinton.txt (C-SPAN transcript)",
  },
  "gwbush-sotu-2003-": {
    files: ["sotu-2003-GWBush.txt"],
    label: "NLTK State of the Union corpus, 2003-GWBush.txt (C-SPAN transcript)",
  },
  "zhao-": {
    files: ["zhao-hirth-rockhill-ocr.txt"],
    label:
      "Internet Archive full-text OCR of b29353087 (Hirth and Rockhill's Chau Ju-kua, 1911)",
  },
  "barani-": {
    files: ["elliot-dowson-v3-ocr.txt"],
    label:
      "Internet Archive full-text OCR of bub_gb_dB7qafVTrKkC (Elliot and Dowson, History of India, vol. 3, 1871)",
  },
  "qianlong-": {
    files: ["backhouse-bland-annals-ocr.txt"],
    label:
      "Internet Archive full-text OCR of cu31924023125796 (Backhouse and Bland, Annals & Memoirs of the Court of Peking, 1914)",
  },
  "roy-": {
    files: ["rammohun-roy-1906-ocr.txt"],
    label:
      "Internet Archive full-text OCR of the-english-works-of-raja-rammohan-ray-1906 (Panini Office, 1906)",
  },
  "rizal-": {
    files: ["rizal-century-hence.txt"],
    label: "Project Gutenberg #35899 (Rizal, The Philippines a Century Hence, 1912)",
  },
  "mexico-constitution-1917-": {
    files: ["mexican-review-1917-ocr.txt"],
    label:
      "Internet Archive full-text OCR of mexicanconstitut00mexi (Branch's translation in The Mexican Review, March 1917)",
  },
  "gandhi-": {
    files: ["gandhi-wheel-of-fortune.txt"],
    label: "Project Gutenberg #41954 (Gandhi, The Wheel of Fortune, 1922)",
  },
  "sun-yatsen-": {
    files: ["sun-international-development.txt"],
    label:
      "Project Gutenberg #45188 (Sun Yat-sen, The International Development of China, 1922)",
  },
  "harriot-": {
    files: ["harriot-report.txt"],
    label:
      "Project Gutenberg #4247 (Thomas Harriot, A Briefe and True Report of the New Found Land of Virginia, 1588), file 4247.txt",
  },
  "rowlandson-": {
    files: ["rowlandson-narrative.txt"],
    label:
      "Project Gutenberg #851 (Mary Rowlandson, Narrative of the Captivity and Restoration), file 851.txt",
  },
  "edwards-": {
    files: ["edwards-sermons.txt"],
    label:
      "Project Gutenberg #34632 (Selected Sermons of Jonathan Edwards, ed. Gardiner, 1904), file 34632.txt",
  },
  "equiano-": {
    files: ["equiano-narrative.txt"],
    label:
      "Standard Ebooks edition of Equiano, The Interesting Narrative (chapters 1-12), converted from XHTML to plain text",
  },
  "declaration-": {
    files: ["declaration-of-independence.txt"],
    label:
      "Project Gutenberg #16780 (The Declaration of Independence of the United States of America), file 16780.txt",
  },
  "constitution-": {
    files: ["us-constitution.txt"],
    label: "Project Gutenberg #5 (The United States Constitution), file 5-0.txt",
  },
  "federalist-": {
    files: ["federalist-papers.txt"],
    label:
      "Project Gutenberg #1404 (The Federalist Papers, Hamilton, Madison, and Jay), file 1404.txt",
  },
  "jefferson-inaugural-": {
    files: ["inaugural-1801-Jefferson.txt"],
    label: "NLTK inaugural corpus, 1801-Jefferson.txt (C-SPAN transcript)",
  },
  "monroe-": {
    files: ["monroe-state-of-union.txt"],
    label:
      "Project Gutenberg #5014 (State of the Union Addresses of James Monroe), file 5014.txt",
  },
  "tocqueville-": {
    files: ["tocqueville-democracy-v1.txt"],
    label:
      "Project Gutenberg #815 (Tocqueville, Democracy in America, vol. 1, Reeve translation), file 815.txt",
  },
  "jackson-": {
    files: ["jackson-state-of-union.txt"],
    label:
      "Project Gutenberg #5016 (State of the Union Addresses of Andrew Jackson), file 5016.txt",
  },
  "seneca-falls-": {
    files: ["woman-suffrage-v1.txt"],
    label:
      "Project Gutenberg #28020 (History of Woman Suffrage, vol. 1, Stanton, Anthony, and Gage), file 28020.txt",
  },
  "douglass-": {
    files: ["douglass-narrative.txt"],
    label:
      "Project Gutenberg #23 (Narrative of the Life of Frederick Douglass, an American Slave), file 23.txt",
  },
  "bondage-": {
    files: ["douglass-bondage.txt"],
    label:
      "Project Gutenberg #202 (Frederick Douglass, My Bondage and My Freedom), file 202.txt",
  },
  "james-talks-": {
    files: ["james-talks.txt"],
    label: "Project Gutenberg #16287 (William James, Talks to Teachers on Psychology)",
  },
  "washington-atlanta-": {
    files: ["washington-slavery.txt"],
    label: "Project Gutenberg #2376 (Booker T. Washington, Up from Slavery)",
  },
  "huxley-method-": {
    files: ["huxley-method.txt"],
    label:
      "Project Gutenberg #2923 (T. H. Huxley, lecture III to working men), file 2923.txt",
  },
  "franklin-autobiography-": {
    files: ["franklin-autobiography.txt"],
    label: "Project Gutenberg #20203 (The Autobiography of Benjamin Franklin)",
  },
  "keller-life-": {
    files: ["keller-life.txt"],
    label: "Project Gutenberg #2397 (Helen Keller, The Story of My Life)",
  },
  "darwin-origin-": {
    files: ["darwin-origin.txt"],
    label:
      "Project Gutenberg #1228 (Charles Darwin, On the Origin of Species, first edition)",
  },
  "pinchot-fight-": {
    files: ["pinchot-fight.txt"],
    label: "Project Gutenberg #11238 (Gifford Pinchot, The Fight for Conservation)",
  },
  "muir-yosemite-": {
    files: ["muir-yosemite.txt"],
    label: "Project Gutenberg #7091 (John Muir, The Yosemite)",
  },
  "roosevelt-holidays-": {
    files: ["roosevelt-holidays.txt"],
    label:
      "Project Gutenberg #34135 (Theodore Roosevelt, A Book-Lover's Holidays in the Open)",
  },
  "norris-guide-": {
    files: ["norris-guide.txt"],
    label:
      "Project Gutenberg #66364 (George A. Algard, Guide to the Norris Geyser Basin)",
  },
  "organic-act-1916-": {
    files: ["organic-act-1916.txt"],
    label: "nps.gov, NPS Organic Act of 1916 (39 Stat. 535), section 1",
  },
  "chesterton-": {
    files: ["chesterton-things.txt"],
    label: "Project Gutenberg #11505 (G. K. Chesterton, All Things Considered)",
  },
  "shelley-frankenstein-": {
    files: ["shelley-frankenstein.txt"],
    label: "Project Gutenberg #84 (Mary Shelley, Frankenstein)",
  },
  "dickens-expectations-": {
    files: ["dickens-expectations.txt"],
    label: "Project Gutenberg #1400 (Charles Dickens, Great Expectations)",
  },
  "glaspell-trifles-": {
    files: ["glaspell-plays.txt"],
    label: "Project Gutenberg #10623 (Susan Glaspell, Plays)",
  },
  "ibsen-doll-": {
    files: ["ibsen-dolls-house.txt"],
    label:
      "Project Gutenberg #2542 (Henrik Ibsen, A Doll’s House, in English translation)",
  },
  "hull-house-": {
    files: ["addams-hull-house.txt"],
    label: "Project Gutenberg #1325 (Jane Addams, Twenty Years at Hull-House, 1910)",
  },
  "lincoln-second-inaugural-": {
    files: ["lincoln-second-inaugural.txt"],
    label: "The Avalon Project (Lincoln, Second Inaugural Address, 1865), as plain text",
  },
  "muir-mountains-": {
    files: ["muir-mountains.txt"],
    label: "Project Gutenberg #10012 (John Muir, The Mountains of California, 1894)",
  },
  "lincoln-hooker-": {
    files: ["lincoln-writings-6.txt"],
    label:
      "Project Gutenberg #2658 (The Papers and Writings of Abraham Lincoln, Volume 6)",
  },
  "franklin-convention-": {
    files: ["franklin-convention.txt"],
    label: "The Avalon Project (Madison Debates, September 17, 1787), as plain text",
  },
  "kennedy-1961-": {
    files: ["kennedy-1961.txt"],
    label: "The Avalon Project (Kennedy, Inaugural Address, 1961), as plain text",
  },
  "roosevelt-arena-": {
    files: ["roosevelt-arena.txt"],
    label:
      "The American Presidency Project (Theodore Roosevelt, April 23, 1910), as plain text",
  },
  "swift-": {
    files: ["swift-proposal.txt"],
    label: "Project Gutenberg #1080 (Jonathan Swift, A Modest Proposal, 1729)",
  },
  "johnson-letter-": {
    files: ["boswell-johnson-1.txt"],
    label: "Project Gutenberg #1564 (Boswell, Life of Johnson, volume 1)",
  },
  "twain-german-": {
    files: ["twain-tramp.txt"],
    label: "Project Gutenberg #119 (Mark Twain, A Tramp Abroad, 1880)",
  },
  "origin-": {
    files: ["darwin-origin.txt"],
    label: "Project Gutenberg #1228 (Charles Darwin, On the Origin of Species, 1859)",
  },
  "common-sense-": {
    files: ["paine-common-sense-147.txt"],
    label: "Project Gutenberg #147 (Thomas Paine, Common Sense, 1776)",
  },
  "huxley-education-": {
    files: ["huxley-education.txt"],
    label: "Project Gutenberg #7150 (T. H. Huxley, Science & Education, 1893)",
  },
  "dewey-school-": {
    files: ["dewey-school.txt"],
    label: "Project Gutenberg #53910 (John Dewey, The School and Society, 1899)",
  },
  "hawthorne-birthmark-": {
    files: ["hawthorne-mosses.txt"],
    label: "Project Gutenberg #512 (Hawthorne, Mosses from an Old Manse)",
  },
  "poe-usher-": {
    files: ["poe-usher.txt"],
    label: "Project Gutenberg #932 (Poe, The Fall of the House of Usher)",
  },
  "poe-tell-tale-": {
    files: ["poe-works-2.txt"],
    label: "Project Gutenberg #2148 (The Works of Edgar Allan Poe, Volume 2)",
  },
  "maupassant-necklace-": {
    files: ["maupassant-stories.txt"],
    label: "Project Gutenberg #3090 (Maupassant, Original Short Stories)",
  },
  "woolf-mark-": {
    files: ["woolf-monday.txt"],
    label: "Project Gutenberg #29220 (Virginia Woolf, Monday or Tuesday)",
  },
  "shelley-ozymandias": {
    files: ["shelley-poems.txt"],
    label: "Project Gutenberg #4800 (Shelley, Complete Poetical Works)",
  },
  "whitman-spider": {
    files: ["whitman-leaves.txt"],
    label: "Project Gutenberg #1322 (Whitman, Leaves of Grass)",
  },
  "keats-to-autumn": {
    files: ["keats-1820.txt"],
    label: "Project Gutenberg #23684 (Keats, Poems Published in 1820)",
  },
  "burns-red-rose": {
    files: ["burns-poems.txt"],
    label: "Project Gutenberg #1279 (Burns, Poems and Songs)",
  },
  "hardy-man-killed": {
    files: ["hardy-laughingstocks.txt"],
    label: "Project Gutenberg #2997 (Hardy, Time’s Laughingstocks)",
  },
  "dickinson-hope": {
    files: ["dickinson-poems-complete.txt"],
    label: "Project Gutenberg #12242 (Dickinson, Poems, Three Series)",
  },
  "lazarus-colossus": {
    files: ["lazarus-poems.txt"],
    label: "Project Gutenberg #3295 (The Poems of Emma Lazarus, Volume 1)",
  },
  "macbeth-": {
    files: ["shakespeare-macbeth.txt"],
    label: "Project Gutenberg #1533 (Shakespeare, Macbeth)",
  },
  "gatsby-": {
    files: ["fitzgerald-gatsby.txt"],
    label: "Project Gutenberg #64317 (Fitzgerald, The Great Gatsby)",
  },
  "hawthorne-veil-": {
    files: ["hawthorne-twice-told.txt"],
    label: "Project Gutenberg #13707 (Hawthorne, Twice-Told Tales)",
  },
  "crane-boat-": {
    files: ["crane-open-boat.txt"],
    label: "Project Gutenberg #45524 (Crane, The Open Boat and Other Stories)",
  },
  "gilman-wallpaper-": {
    files: ["gilman-wallpaper.txt"],
    label: "Project Gutenberg #1952 (Gilman, The Yellow Wallpaper)",
  },
  "frost-stopping-": {
    files: ["frost-new-hampshire.txt"],
    label: "Project Gutenberg #58611 (Frost, New Hampshire, 1923)",
  },
  "frost-fire-": {
    files: ["frost-new-hampshire.txt"],
    label: "Project Gutenberg #58611 (Frost, New Hampshire, 1923)",
  },
  "mckay-": {
    files: ["mckay-harlem-shadows.txt"],
    label: "Project Gutenberg #64989 (McKay, Harlem Shadows, 1922)",
  },
  "blake-": {
    files: ["blake-songs.txt"],
    label: "Project Gutenberg #1934 (Blake, Songs of Innocence and of Experience)",
  },
  "donne-": {
    files: ["donne-poems-1.txt"],
    label: "Project Gutenberg #48688 (The Poems of John Donne, Volume 1)",
  },
  "pride-": {
    files: ["austen-pride.txt"],
    label: "Project Gutenberg #1342 (Austen, Pride and Prejudice)",
  },
  "hamlet-": {
    files: ["shakespeare-hamlet.txt"],
    label: "Project Gutenberg #1524 (Shakespeare, Hamlet)",
  },
  "huck-": {
    files: ["twain-huck-finn.txt"],
    label: "Project Gutenberg #76 (Twain, Adventures of Huckleberry Finn)",
  },
  "walden-": {
    files: ["thoreau-walden.txt"],
    label:
      "Project Gutenberg #205 (Henry David Thoreau, Walden, and On the Duty of Civil Disobedience)",
  },
  "bacon-": {
    files: ["bacon-essays.txt"],
    label: "Project Gutenberg #575 (Francis Bacon, Essays)",
  },
  "twain-": {
    files: ["twain-mississippi.txt"],
    label: "Project Gutenberg #245 (Mark Twain, Life on the Mississippi)",
  },
  "dubois-": {
    files: ["dubois-souls.txt"],
    label: "Project Gutenberg #408 (W. E. B. Du Bois, The Souls of Black Folk)",
  },
  "tremendous-": {
    files: ["chesterton-tremendous.txt"],
    label: "Project Gutenberg #8092 (G. K. Chesterton, Tremendous Trifles)",
  },
  "chopin-": {
    files: ["chopin-awakening-stories.txt"],
    label:
      "Project Gutenberg #160 (Kate Chopin, The Awakening and Selected Short Stories)",
  },
  "mansfield-": {
    files: ["mansfield-garden-party.txt"],
    label:
      "Project Gutenberg #1429 (Katherine Mansfield, The Garden Party and Other Stories)",
  },
  "joyce-": {
    files: ["joyce-dubliners.txt"],
    label: "Project Gutenberg #2814 (James Joyce, Dubliners), file 2814-0.txt",
  },
  "housman-": {
    files: ["housman-shropshire.txt"],
    label: "Project Gutenberg #5720 (A. E. Housman, A Shropshire Lad)",
  },
  "shakespeare-sonnet-": {
    files: ["shakespeare-sonnets.txt"],
    label: "Project Gutenberg #1041 (Shakespeare’s Sonnets)",
  },
  "frost-road-": {
    files: ["frost-mountain-interval.txt"],
    label: "Project Gutenberg #29345 (Robert Frost, Mountain Interval)",
  },
  "frost-storm-": {
    files: ["frost-boys-will.txt"],
    label: "Project Gutenberg #3021 (Robert Frost, A Boy’s Will)",
  },
  "dickinson-": {
    files: ["dickinson-poems-1890.txt"],
    label: "Project Gutenberg #2678 (Emily Dickinson, Poems, first series)",
  },
  "dunbar-": {
    files: ["dunbar-complete-poems.txt"],
    label: "Project Gutenberg #18338 (The Complete Poems of Paul Laurence Dunbar)",
  },
  "millay-": {
    files: ["millay-figs.txt"],
    label: "Project Gutenberg #4399 (Edna St. Vincent Millay, A Few Figs from Thistles)",
  },
  "polk-inaugural-": {
    files: ["inaugural-1845-Polk.txt"],
    label: "NLTK inaugural corpus, 1845-Polk.txt (C-SPAN transcript)",
  },
  "polk-message-": {
    files: ["polk-state-of-union.txt"],
    label:
      "Project Gutenberg #5019 (State of the Union Addresses of James Polk), file 5019-8.txt, converted to UTF-8",
  },
  "thoreau-": {
    files: ["thoreau-civil-disobedience.txt"],
    label:
      "Project Gutenberg #71 (Thoreau, On the Duty of Civil Disobedience), file 71-0.txt",
  },
  "lincoln-ottawa-": {
    files: ["lincoln-noted-speeches.txt"],
    label:
      "Project Gutenberg #48364 (Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate), file 48364-0.txt",
  },
  "lincoln-cooper-": {
    files: ["lincoln-noted-speeches.txt"],
    label:
      "Project Gutenberg #48364 (Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate), file 48364-0.txt",
  },
  "lincoln-first-inaugural-": {
    files: ["inaugural-1861-Lincoln.txt"],
    label: "NLTK inaugural corpus, 1861-Lincoln.txt (C-SPAN transcript)",
  },
  "emancipation-": {
    files: ["lincoln-noted-speeches.txt"],
    label:
      "Project Gutenberg #48364 (Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate), file 48364-0.txt",
  },
  "gettysburg-": {
    files: ["lincoln-noted-speeches.txt"],
    label:
      "Project Gutenberg #48364 (Noted Speeches of Abraham Lincoln, Including the Lincoln-Douglas Debate), file 48364-0.txt",
  },
  "zitkala-": {
    files: ["zitkala-stories.txt"],
    label: "Project Gutenberg #10376 (Zitkala-Sa, American Indian Stories, 1921)",
  },
  "up-from-slavery-": {
    files: ["washington-slavery.txt"],
    label: "Project Gutenberg #2376 (Booker T. Washington, Up from Slavery, 1901)",
  },
  "wells-": {
    files: ["wells-southern-horrors.txt"],
    label: "Project Gutenberg #14975 (Ida B. Wells, Southern Horrors, 1892)",
  },
  "carnegie-": {
    files: ["carnegie-wealth.txt"],
    label:
      "Swarthmore College transcription of the North American Review, June 1889 (Carnegie, Wealth), as plain text",
  },
  "riis-": {
    files: ["riis-other-half.txt"],
    label: "Project Gutenberg #45502 (Riis, How the Other Half Lives, 1890)",
  },
  "sumner-": {
    files: ["sumner-social-classes.txt"],
    label: "Project Gutenberg #18603 (Sumner, What Social Classes Owe to Each Other)",
  },
  "cleveland-": {
    files: ["cleveland-texas-seed.txt"],
    label:
      "The American Presidency Project (Cleveland, veto of February 16, 1887), as plain text",
  },
  "omaha-": {
    files: ["omaha-platform.txt"],
    label:
      "The American Presidency Project (Populist Party Platform of 1892), as plain text",
  },
  "plunkitt-": {
    files: ["plunkitt.txt"],
    label: "Project Gutenberg #2810 (Riordon, Plunkitt of Tammany Hall, 1905)",
  },
  "anti-imperialist-": {
    files: ["antiimp-platform.txt"],
    label:
      "Internet Modern History Sourcebook (Anti-Imperialist League platform, 1899), as plain text",
  },
  "sinclair-": {
    files: ["sinclair-jungle.txt"],
    label: "Project Gutenberg #140 (Sinclair, The Jungle, 1906)",
  },
  "wilson-war-": {
    files: ["wilson-war-1917.txt"],
    label: "The American Presidency Project (Wilson, April 2, 1917), as plain text",
  },
  "fdr-one-third-": {
    files: ["fdr-second-inaugural.txt"],
    label:
      "The Avalon Project (Roosevelt, Second Inaugural Address, 1937), as plain text",
  },
  "fdr-quarantine-": {
    files: ["fdr-quarantine.txt"],
    label: "The American Presidency Project (Roosevelt, October 5, 1937), as plain text",
  },
  "korematsu-": {
    files: ["korematsu.txt"],
    label:
      "Legal Information Institute (Korematsu v. United States, 1944), as plain text",
  },
  "eo-8802-": {
    files: ["eo-8802.txt"],
    label: "National Archives (Executive Order 8802, 1941), as plain text",
  },
  "truman-doctrine-": {
    files: ["truman-doctrine.txt"],
    label: "The Avalon Project (Truman, March 12, 1947), as plain text",
  },
  "brown-v-board-": {
    files: ["brown.txt"],
    label: "National Archives (Brown v. Board of Education, 1954), as plain text",
  },
  "eisenhower-farewell-": {
    files: ["eisenhower-farewell.txt"],
    label: "The Avalon Project (Eisenhower, January 17, 1961), as plain text",
  },
  "johnson-michigan-": {
    files: ["johnson-michigan.txt"],
    label: "The American Presidency Project (Johnson, May 22, 1964), as plain text",
  },
  "johnson-promise-": {
    files: ["johnson-promise.txt"],
    label: "The American Presidency Project (Johnson, March 15, 1965), as plain text",
  },
  "johnson-immigration-": {
    files: ["johnson-immigration.txt"],
    label: "The American Presidency Project (Johnson, October 3, 1965), as plain text",
  },
  "nixon-environment-": {
    files: ["nixon-1970.txt"],
    label: "The American Presidency Project (Nixon, January 22, 1970), as plain text",
  },
  "carter-confidence-": {
    files: ["carter-confidence.txt"],
    label: "The American Presidency Project (Carter, July 15, 1979), as plain text",
  },
  "reagan-1981-": {
    files: ["reagan-1981.txt"],
    label: "The Avalon Project (Reagan, First Inaugural Address, 1981), as plain text",
  },
  "reagan-berlin-": {
    files: ["reagan-berlin.txt"],
    label: "The American Presidency Project (Reagan, June 12, 1987), as plain text",
  },
  "bush-2001-": {
    files: ["bush-2001.txt"],
    label: "The American Presidency Project (Bush, September 20, 2001), as plain text",
  },
  "clinton-1996-": {
    files: ["clinton-1996.txt"],
    label: "The American Presidency Project (Clinton, January 23, 1996), as plain text",
  },
  "bellamy-": {
    files: ["bellamy-backward.txt"],
    label: "Project Gutenberg #624 (Bellamy, Looking Backward)",
  },
  "hayes-inaugural-": {
    files: ["inaugural-1877-Hayes.txt"],
    label: "NLTK inaugural corpus, 1877-Hayes.txt (C-SPAN transcript)",
  },
});

export function excerptSourceFor(id) {
  const prefix = Object.keys(EXCERPT_SOURCES).find((key) => id.startsWith(key));
  return prefix ? { prefix, ...EXCERPT_SOURCES[prefix] } : null;
}
