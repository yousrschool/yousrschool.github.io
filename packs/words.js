// Picture words (audio is always available, so a pupil never needs to read an untaught letter to play).
// W[first sound] = [[word, clip-art name], …]
export const W = {
  "م": [["مَوْز", "Banana"], ["مِفْتَاح", "Key"], ["مِقَصّ", "Scissors"], ["مِظَلَّة", "Umbrella"], ["مِلْعَقَة", "Spoon"]],
  "ب": [["بَطَّة", "Duck"], ["بَيْت", "House"], ["بَاب", "Door"], ["بَقَرَة", "Cow"], ["بَيْضَة", "Egg"], ["بُومَة", "Owl"]],
  "ر": [["رِيشَة", "Feather"], ["رُوبُوت", "Robot"], ["رِسَالَة", "Envelope"]],
  "ل": [["لَيْمُون", "Lemon"], ["لِسَان", "Tongue"]],
  "ت": [["تُفَّاحَة", "Red apple"], ["تِمْسَاح", "Crocodile"], ["تَاج", "Crown"], ["تِلْفَاز", "Television"]],
  "د": [["دِيك", "Rooster"], ["دُبّ", "Bear"], ["دَرَّاجَة", "Bicycle"], ["دَلْو", "Bucket"], ["دُلْفِين", "Dolphin"]],
  "ع": [["عِنَب", "Grapes"], ["عَيْن", "Eye"], ["عُصْفُور", "Bird"], ["عَنْكَبُوت", "Spider"]],
  "ه": [["هِلَال", "Crescent moon"], ["هَاتِف", "Telephone"], ["هَدِيَّة", "Wrapped gift"]],
  "ج": [["جَمَل", "Camel"], ["جَرَس", "Bell"], ["جَزَر", "Carrot"], ["جُبْن", "Cheese wedge"], ["جَوَارِب", "Socks"]],
  "ح": [["حِصَان", "Horse"], ["حَقِيبَة", "Backpack"], ["حِذَاء", "Running shoe"], ["حَافِلَة", "Bus"], ["حَلِيب", "Glass of milk"]],
  "س": [["سَمَكَة", "Fish"], ["سَيَّارَة", "Automobile"], ["سَرِير", "Bed"], ["سَاعَة", "Alarm clock"], ["سُلَحْفَاة", "Turtle"]],
  "ش": [["شَمْس", "Sun"], ["شَجَرَة", "Deciduous tree"], ["شَمْعَة", "Candle"]],
  // sounds outside term 1: pictures for distractors only
  "ق": [["قَلَم", "Pencil"], ["قِطَار", "Locomotive"]], "ك": [["كِتَاب", "Open book"], ["كُرَة", "Soccer ball"]],
  "ن": [["نَجْمَة", "Star"], ["نَحْلَة", "Honeybee"]], "ف": [["فِيل", "Elephant"], ["فَرَاشَة", "Butterfly"]],
  "و": [["وَرْدَة", "Rose"]], "ض": [["ضِفْدَع", "Frog"]], "ز": [["زَرَافَة", "Giraffe"]],
};
export const LETTERS = ["م", "ب", "ر", "ل", "ت", "د", "ع", "ه", "ج", "ح", "س", "ش"]; // 1AP term 1, official order
export const LNAME = { "م": "الْمِيم", "ب": "الْبَاء", "ر": "الرَّاء", "ل": "اللَّام", "ت": "التَّاء", "د": "الدَّال", "ع": "الْعَيْن", "ه": "الْهَاء", "ج": "الْجِيم", "ح": "الْحَاء", "س": "السِّين", "ش": "الشِّين" };
// start / middle / end forms (و د ر keep two shapes)
export const FORMS = { "م": ["مـ", "ـمـ", "ـم"], "ب": ["بـ", "ـبـ", "ـب"], "ر": ["ر", "ـر", "ـر"], "ل": ["لـ", "ـلـ", "ـل"], "ت": ["تـ", "ـتـ", "ـت"], "د": ["د", "ـد", "ـد"],
  "ع": ["عـ", "ـعـ", "ـع"], "ه": ["هـ", "ـهـ", "ـه"], "ج": ["جـ", "ـجـ", "ـج"], "ح": ["حـ", "ـحـ", "ـح"], "س": ["سـ", "ـسـ", "ـس"], "ش": ["شـ", "ـشـ", "ـش"] };
// the same three pictures as the pupil book: letter heard at the start / middle / end
export const POS = {
  "م": [["مَوْز", "Banana"], ["سَمَكَة", "Fish"], ["قَلَم", "Pencil"]], "ب": [["بَطَّة", "Duck"], ["زُبْدَة", "Butter"], ["عِنَب", "Grapes"]],
  "ر": [["رِيشَة", "Feather"], ["جَرَس", "Bell"], ["قَمَر", "Full moon"]], "ل": [["لَيْمُون", "Lemon"], ["نَحْلَة", "Honeybee"], ["فِيل", "Elephant"]],
  "ت": [["تُفَّاحَة", "Red apple"], ["كِتَاب", "Open book"], ["بَيْت", "House"]], "د": [["دِيك", "Rooster"], ["وَرْدَة", "Rose"], ["أَسَد", "Lion"]],
  "ع": [["عِنَب", "Grapes"], ["مِلْعَقَة", "Spoon"], ["ضِفْدَع", "Frog"]], "ه": [["هِلَال", "Crescent moon"], ["زَهْرَة", "Tulip"], ["وَجْه", "Grinning face"]],
  "ج": [["جَمَل", "Camel"], ["دَجَاجَة", "Chicken"], ["ثَلْج", "Snowflake"]], "ح": [["حِصَان", "Horse"], ["نَحْلَة", "Honeybee"], ["مِفْتَاح", "Key"]],
  "س": [["سَمَكَة", "Fish"], ["مِسْطَرَة", "Straight ruler"], ["شَمْس", "Sun"]], "ش": [["شَجَرَة", "Deciduous tree"], ["فَرَاشَة", "Butterfly"], ["عُشّ", "Nest with eggs"]],
};
// look-alikes used as distractors. Only letters already taught are ever offered (filtered by `upTo`).
export const ALIKE = { "م": "بهع", "ب": "تمل", "ر": "دلب", "ل": "برم", "ت": "بدل", "د": "رلت", "ع": "حجه", "ه": "معد", "ج": "حعت", "ح": "جعه", "س": "شتع", "ش": "ستج" };
// Decodable words: only taught letters + long vowels. n = lesson number (letter pair) from which the word can be read.
// seg = the written pieces, right to left; their concatenation is the word.
export const READ = [
  { w: "بَاب", i: "Door", n: 1, seg: ["بَـ", "ا", "ب"] }, { w: "بَابَا", i: "Man beard", n: 1, seg: ["بَـ", "ا", "بَـ", "ا"] }, { w: "مَامَا", i: "Woman", n: 1, seg: ["مَـ", "ا", "مَـ", "ا"] },
  { w: "مَال", i: "Money bag", n: 2, seg: ["مَـ", "ا", "ل"] }, { w: "رِمَال", i: "Desert", n: 2, seg: ["رِ", "مَـ", "ا", "ل"] },
  { w: "دَار", i: "House", n: 3, seg: ["دَ", "ا", "ر"] }, { w: "تُوت", i: "Blueberries", n: 3, seg: ["تُـ", "و", "ت"] },
  { w: "هِلَال", i: "Crescent moon", n: 4, seg: ["هِـ", "لَـ", "ا", "ل"] },
  { w: "جَمَل", i: "Camel", n: 5, seg: ["جَـ", "مَـ", "ل"] }, { w: "تَاج", i: "Crown", n: 5, seg: ["تَـ", "ا", "ج"] }, { w: "حَلِيب", i: "Glass of milk", n: 5, seg: ["حَـ", "لِـ", "ـيـ", "ب"] },
  { w: "حَمَام", i: "Dove", n: 5, seg: ["حَـ", "مَـ", "ا", "م"] }, { w: "جِدَار", i: "Brick", n: 5, seg: ["جِـ", "دَ", "ا", "ر"] }, { w: "بَحْر", i: "Water wave", n: 5, seg: ["بَـ", "حْـ", "ر"] }, { w: "دَجَاج", i: "Chicken", n: 5, seg: ["دَ", "جَـ", "ا", "ج"] },
  { w: "جَرَس", i: "Bell", n: 6, seg: ["جَـ", "رَ", "س"] }, { w: "سَرِير", i: "Bed", n: 6, seg: ["سَـ", "رِ", "يـ", "ر"] }, { w: "شَمْس", i: "Sun", n: 6, seg: ["شَـ", "مْـ", "س"] },
  { w: "رِيش", i: "Feather", n: 6, seg: ["رِ", "يـ", "ش"] }, { w: "حَاسُوب", i: "Laptop", n: 6, seg: ["حَـ", "ا", "سُـ", "و", "ب"] }, { w: "تِمْسَاح", i: "Crocodile", n: 6, seg: ["تِـ", "مْـ", "سَـ", "ا", "ح"] },
];
// oral vocabulary of the two themes (العائلة والمدرسة · الحي والقرية)
export const VOCAB = {
  school: [["قَلَم", "Pencil"], ["كِتَاب", "Open book"], ["حَقِيبَة", "Backpack"], ["مِسْطَرَة", "Straight ruler"], ["مِقَصّ", "Scissors"], ["جَرَس", "Bell"]],
  home: [["سَرِير", "Bed"], ["كُرْسِيّ", "Chair"], ["تِلْفَاز", "Television"], ["مِلْعَقَة", "Spoon"], ["بَاب", "Door"], ["نَافِذَة", "Window"]],
  farm: [["بَقَرَة", "Cow"], ["دَجَاجَة", "Chicken"], ["خَرُوف", "Ewe"], ["جَرَّار", "Tractor"], ["دِيك", "Rooster"], ["شَجَرَة", "Deciduous tree"]],
  street: [["سَيَّارَة", "Automobile"], ["حَافِلَة", "Bus"], ["دَرَّاجَة", "Bicycle"], ["مَسْجِد", "Mosque"]],
  jobs: [["طَبِيب", "Man health worker"], ["شُرْطِيّ", "Man police officer"], ["فَلَّاح", "Man farmer"], ["مُعَلِّمَة", "Woman teacher"]],
};
// more decodable words without a picture (used to look for a letter inside a word)
export const MORE = [["رَامِي", 2], ["رِيم", 2], ["مَالِي", 2], ["بَرِيد", 3], ["مُدِير", 3], ["عِيد", 4], ["بَعِيد", 4], ["رَبِيع", 4], ["عُمَر", 4], ["هَادِي", 4], ["مَاهِر", 4], ["رِيح", 5], ["جُحَا", 5], ["سَلَام", 6], ["سَعِيد", 6], ["شَارِع", 6], ["مِشْمِش", 6]];
