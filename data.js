// ============================================================
//  TELUGU LEARNING DATA
// ============================================================

const VOWELS = [
  { letter: "అ", roman: "a",   sound: "a",   meaning: "First vowel",    example: "అమ్మ (Amma) = Mother",   color: "#FF6B6B", emoji: "🌺" },
  { letter: "ఆ", roman: "aa",  sound: "aa",  meaning: "Long A",         example: "ఆకాశం (Aakaasham) = Sky", color: "#FF8E53", emoji: "🌙" },
  { letter: "ఇ", roman: "i",   sound: "i",   meaning: "Short I",        example: "ఇల్లు (Illu) = House",    color: "#FFC06E", emoji: "🏠" },
  { letter: "ఈ", roman: "ee",  sound: "ee",  meaning: "Long I",         example: "ఈగ (Eega) = Fly",         color: "#A8E063", emoji: "🪰" },
  { letter: "ఉ", roman: "u",   sound: "u",   meaning: "Short U",        example: "ఉప్పు (Uppu) = Salt",     color: "#56CCF2", emoji: "🧂" },
  { letter: "ఊ", roman: "oo",  sound: "oo",  meaning: "Long U",         example: "ఊర (Oora) = Village",     color: "#6B73FF", emoji: "🌄" },
  { letter: "ఋ", roman: "ru",  sound: "ru",  meaning: "Vowel Ru",       example: "ఋషి (Rushi) = Sage",      color: "#A855F7", emoji: "🧙" },
  { letter: "ఎ", roman: "e",   sound: "e",   meaning: "Short E",        example: "ఎలుక (Eluka) = Mouse",    color: "#F472B6", emoji: "🐭" },
  { letter: "ఏ", roman: "ee",  sound: "ae",  meaning: "Long E",         example: "ఏనుగు (Eenugu) = Elephant",color: "#FB923C", emoji: "🐘" },
  { letter: "ఐ", roman: "ai",  sound: "ai",  meaning: "Ai sound",       example: "ఐదు (Aidu) = Five",       color: "#FACC15", emoji: "5️⃣" },
  { letter: "ఒ", roman: "o",   sound: "o",   meaning: "Short O",        example: "ఒంట్రి (Ontari) = Alone", color: "#34D399", emoji: "🌿" },
  { letter: "ఓ", roman: "oo",  sound: "oh",  meaning: "Long O",         example: "ఓడ (Oda) = Ship",         color: "#60A5FA", emoji: "⛵" },
  { letter: "ఔ", roman: "au",  sound: "au",  meaning: "Au sound",       example: "ఔషధం (Aushadham) = Medicine",color: "#C084FC", emoji: "💊" },
  { letter: "అం","roman":"am",  sound: "am",  meaning: "Anusvara",       example: "అంబ (Amba) = Mother",     color: "#F87171", emoji: "🌸" },
  { letter: "అః","roman":"ah",  sound: "ah",  meaning: "Visarga",        example: "నమః (Namah) = Salutation", color: "#FB923C", emoji: "🙏" },
  { letter: "అఁ","roman":"an",  sound: "an",  meaning: "Chandrabindu",   example: "Nasal sound",              color: "#A3E635", emoji: "🌙" },
];

const CONSONANTS = [
  // Ka varga
  { letter: "క", roman: "ka",  sound: "ka",  meaning: "Ka",   example: "కాకి (Kaaki) = Crow",        color: "#FF6B6B", emoji: "🐦‍⬛" },
  { letter: "ఖ", roman: "kha", sound: "kha", meaning: "Kha",  example: "ఖర్జూరం (Kharjuram) = Date", color: "#FF8E53", emoji: "🌴" },
  { letter: "గ", roman: "ga",  sound: "ga",  meaning: "Ga",   example: "గుర్రం (Gurram) = Horse",     color: "#FFC06E", emoji: "🐴" },
  { letter: "ఘ", roman: "gha", sound: "gha", meaning: "Gha",  example: "ఘంట (Ghanta) = Bell",         color: "#A8E063", emoji: "🔔" },
  { letter: "ఙ", roman: "nga", sound: "nga", meaning: "Nga",  example: "Nasal G sound",               color: "#56CCF2", emoji: "🎵" },
  // Cha varga
  { letter: "చ", roman: "cha", sound: "cha", meaning: "Cha",  example: "చేప (Chepa) = Fish",          color: "#6B73FF", emoji: "🐟" },
  { letter: "ఛ", roman: "chha",sound: "chha",meaning: "Chha", example: "ఛత్రం (Chhatra) = Umbrella",  color: "#A855F7", emoji: "☂️" },
  { letter: "జ", roman: "ja",  sound: "ja",  meaning: "Ja",   example: "జల్లెడ (Jalleda) = Sieve",    color: "#F472B6", emoji: "🌊" },
  { letter: "ఝ", roman: "jha", sound: "jha", meaning: "Jha",  example: "ఝరి (Jhari) = Waterfall",     color: "#FB923C", emoji: "💧" },
  { letter: "ఞ", roman: "nya", sound: "nya", meaning: "Nya",  example: "Nasal J sound",               color: "#FACC15", emoji: "🎵" },
  // Ta varga (retroflex)
  { letter: "ట", roman: "ta",  sound: "ta",  meaning: "Ta (retroflex)",  example: "టమాట (Tamaata) = Tomato", color: "#FF6B6B", emoji: "🍅" },
  { letter: "ఠ", roman: "tha", sound: "tha", meaning: "Tha (retroflex)", example: "ఠాకూర్ (Thaakur) = Lord",  color: "#34D399", emoji: "👑" },
  { letter: "డ", roman: "da",  sound: "da",  meaning: "Da (retroflex)",  example: "డబ్బు (Dabbu) = Money",    color: "#60A5FA", emoji: "💰" },
  { letter: "ఢ", roman: "dha", sound: "dha", meaning: "Dha (retroflex)", example: "ఢంకా (Dhankaa) = Drum",    color: "#C084FC", emoji: "🥁" },
  { letter: "ణ", roman: "na",  sound: "na",  meaning: "Na (retroflex)",  example: "వేణువు (Venavu) = Flute",  color: "#F87171", emoji: "🎵" },
  // Ta varga (dental)
  { letter: "త", roman: "tha", sound: "tha", meaning: "Tha (dental)",   example: "తమ్ముడు (Tammadu) = Brother",color: "#FF6B6B", emoji: "👦" },
  { letter: "థ", roman: "tha", sound: "tha2",meaning: "Tha2 (dental)",  example: "థాలి (Thaali) = Plate",    color: "#FB923C", emoji: "🍽️" },
  { letter: "ద", roman: "da",  sound: "da2", meaning: "Da (dental)",    example: "దారి (Daari) = Path/Road", color: "#FACC15", emoji: "🛤️" },
  { letter: "ధ", roman: "dha", sound: "dha2",meaning: "Dha (dental)",   example: "ధనం (Dhanam) = Wealth",    color: "#A8E063", emoji: "💎" },
  { letter: "న", roman: "na",  sound: "na2", meaning: "Na (dental)",    example: "నక్క (Nakka) = Fox",        color: "#56CCF2", emoji: "🦊" },
  // Pa varga
  { letter: "ప", roman: "pa",  sound: "pa",  meaning: "Pa",  example: "పాము (Paamu) = Snake",          color: "#6B73FF", emoji: "🐍" },
  { letter: "ఫ", roman: "pha", sound: "pha", meaning: "Pha", example: "ఫలం (Phalam) = Fruit",          color: "#A855F7", emoji: "🍎" },
  { letter: "బ", roman: "ba",  sound: "ba",  meaning: "Ba",  example: "బాతు (Baatu) = Duck",            color: "#F472B6", emoji: "🦆" },
  { letter: "భ", roman: "bha", sound: "bha", meaning: "Bha", example: "భూమి (Bhoomi) = Earth",          color: "#FB923C", emoji: "🌍" },
  { letter: "మ", roman: "ma",  sound: "ma",  meaning: "Ma",  example: "మావి (Maavi) = Mango tree",      color: "#FACC15", emoji: "🌳" },
  // Ya varga
  { letter: "య", roman: "ya",  sound: "ya",  meaning: "Ya",  example: "యానం (Yaanam) = Vehicle",        color: "#34D399", emoji: "🚗" },
  { letter: "ర", roman: "ra",  sound: "ra",  meaning: "Ra",  example: "రాజు (Raaju) = King",             color: "#60A5FA", emoji: "👑" },
  { letter: "ల", roman: "la",  sound: "la",  meaning: "La",  example: "లేడి (Ledi) = Deer",              color: "#C084FC", emoji: "🦌" },
  { letter: "వ", roman: "va",  sound: "va",  meaning: "Va",  example: "వంక (Vanka) = Curve",             color: "#F87171", emoji: "🌊" },
  { letter: "శ", roman: "sha", sound: "sha", meaning: "Sha", example: "శంఖు (Shankhu) = Conch",          color: "#FF6B6B", emoji: "🐚" },
  { letter: "ష", roman: "sha2",sound: "sha2",meaning: "Sha2",example: "షర్ట్ (Shart) = Shirt",           color: "#FB923C", emoji: "👕" },
  { letter: "స", roman: "sa",  sound: "sa",  meaning: "Sa",  example: "సూర్యుడు (Suryudu) = Sun",       color: "#FACC15", emoji: "☀️" },
  { letter: "హ", roman: "ha",  sound: "ha",  meaning: "Ha",  example: "హంస (Hamsa) = Swan",              color: "#A8E063", emoji: "🦢" },
  { letter: "ళ", roman: "la2", sound: "la2", meaning: "La (retroflex)", example: "వేళ్ళు (Vellu) = Fingers",color: "#56CCF2", emoji: "🖐️" },
  { letter: "క్ష","roman":"ksha",sound:"ksha",meaning:"Ksha",example: "క్షమ (Kshama) = Forgiveness",    color: "#6B73FF", emoji: "🙏" },
  { letter: "ఱ", roman: "rra", sound: "rra", meaning: "Rra", example: "Retroflex R",                    color: "#A855F7", emoji: "🎵" },
];

const NUMBERS = [
  { digit: "౦", num: 0, roman: "sunna",  sound: "zero",  english: "0",  meaning: "Zero",  color: "#FF6B6B", emoji: "0️⃣" },
  { digit: "౧", num: 1, roman: "okati",  sound: "one",   english: "1",  meaning: "One",   color: "#FF8E53", emoji: "1️⃣" },
  { digit: "౨", num: 2, roman: "rendu",  sound: "two",   english: "2",  meaning: "Two",   color: "#FFC06E", emoji: "2️⃣" },
  { digit: "౩", num: 3, roman: "mooadu", sound: "three", english: "3",  meaning: "Three", color: "#A8E063", emoji: "3️⃣" },
  { digit: "౪", num: 4, roman: "naalu",  sound: "four",  english: "4",  meaning: "Four",  color: "#56CCF2", emoji: "4️⃣" },
  { digit: "౫", num: 5, roman: "aidu",   sound: "five",  english: "5",  meaning: "Five",  color: "#6B73FF", emoji: "5️⃣" },
  { digit: "౬", num: 6, roman: "aaru",   sound: "six",   english: "6",  meaning: "Six",   color: "#A855F7", emoji: "6️⃣" },
  { digit: "౭", num: 7, roman: "edu",    sound: "seven", english: "7",  meaning: "Seven", color: "#F472B6", emoji: "7️⃣" },
  { digit: "౮", num: 8, roman: "enimidi",sound: "eight", english: "8",  meaning: "Eight", color: "#FB923C", emoji: "8️⃣" },
  { digit: "౯", num: 9, roman: "tommidi",sound: "nine",  english: "9",  meaning: "Nine",  color: "#FACC15", emoji: "9️⃣" },
  { digit: "౧౦",num:10, roman: "padi",   sound: "ten",   english: "10", meaning: "Ten",   color: "#34D399", emoji: "🔟" },
];

// Motivational phrases in Telugu
const PRAISE_PHRASES = [
  { te: "శభాష్!", en: "Excellent!", emoji: "🌟" },
  { te: "చాలా బాగుంది!", en: "Very good!", emoji: "🎉" },
  { te: "అద్భుతం!", en: "Wonderful!", emoji: "✨" },
  { te: "నువ్వు తెలివైనవాడు!", en: "You are smart!", emoji: "🧠" },
  { te: "అద్భుతంగా చేశావు!", en: "Amazing job!", emoji: "🏆" },
  { te: "కొనసాగించు!", en: "Keep going!", emoji: "💪" },
];
