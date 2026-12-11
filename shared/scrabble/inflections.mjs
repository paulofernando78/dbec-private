// Formas flexionadas geradas a partir de uma entrada do dicionário.
// A lista do Scrabble aceita a palavra da entrada e estas formas regulares,
// para que o aluno não seja bloqueado ao jogar “played”, “studies” ou “bigger”.

const VOWELS = new Set(["a", "e", "i", "o", "u"]);

const IRREGULAR_NOUNS = new Map([
  ["man", "men"],
  ["woman", "women"],
  ["child", "children"],
  ["person", "people"],
  ["foot", "feet"],
  ["tooth", "teeth"],
  ["goose", "geese"],
  ["mouse", "mice"],
  ["louse", "lice"],
  ["ox", "oxen"],
  ["criterion", "criteria"],
  ["phenomenon", "phenomena"],
  ["analysis", "analyses"],
  ["axis", "axes"],
  ["basis", "bases"],
  ["crisis", "crises"],
  ["diagnosis", "diagnoses"],
  ["emphasis", "emphases"],
  ["hypothesis", "hypotheses"],
  ["matrix", "matrices"],
  ["oasis", "oases"],
  ["paralysis", "paralyses"],
  ["synthesis", "syntheses"],
  ["thesis", "theses"],
  ["vertex", "vertices"],
  ["datum", "data"],
  ["medium", "media"],
  ["curriculum", "curricula"],
  ["index", "indices"],
  ["appendix", "appendices"],
  ["cactus", "cacti"],
  ["fungus", "fungi"],
  ["stimulus", "stimuli"],
  ["syllabus", "syllabi"],
  ["alumnus", "alumni"],
  ["bacterium", "bacteria"],
  ["sheep", "sheep"],
  ["fish", "fish"],
  ["deer", "deer"],
  ["series", "series"],
  ["species", "species"],
  ["aircraft", "aircraft"],
  ["means", "means"],
]);

const F_TO_VES = new Set([
  "calf",
  "elf",
  "half",
  "hoof",
  "knife",
  "leaf",
  "life",
  "loaf",
  "scarf",
  "self",
  "shelf",
  "thief",
  "wife",
  "wolf",
]);

const O_TAKES_ES = new Set([
  "buffalo",
  "cargo",
  "echo",
  "embargo",
  "hero",
  "mosquito",
  "potato",
  "tomato",
  "torpedo",
  "veto",
  "volcano",
]);

// Substantivos que só existem no plural (ou que já são plural): não recebem
// uma forma com -s.
const PLURAL_ONLY = new Set([
  "accommodation",
  "advice",
  "arms",
  "athletics",
  "baggage",
  "banking",
  "behaviour",
  "behavior",
  "belongings",
  "billiards",
  "bread",
  "butter",
  "cattle",
  "cheese",
  "clothes",
  "clothing",
  "coffee",
  "congratulations",
  "cooking",
  "courage",
  "cycling",
  "darts",
  "diabetes",
  "economics",
  "education",
  "earnings",
  "engineering",
  "equipment",
  "ethics",
  "evidence",
  "farming",
  "fear",
  "fishing",
  "flour",
  "food",
  "furniture",
  "garbage",
  "glasses",
  "goods",
  "groceries",
  "gymnastics",
  "happiness",
  "hardware",
  "headquarters",
  "hiking",
  "homework",
  "housework",
  "information",
  "jeans",
  "jewellery",
  "jewelry",
  "jogging",
  "juice",
  "knowledge",
  "learning",
  "linguistics",
  "litter",
  "luggage",
  "machinery",
  "marketing",
  "mathematics",
  "maths",
  "means",
  "meat",
  "milk",
  "mining",
  "money",
  "music",
  "news",
  "nursing",
  "outskirts",
  "pajamas",
  "pants",
  "patience",
  "people",
  "permission",
  "physics",
  "police",
  "politics",
  "pollution",
  "premises",
  "progress",
  "pyjamas",
  "rabies",
  "remains",
  "research",
  "rice",
  "rubbish",
  "running",
  "sadness",
  "salt",
  "savings",
  "scenery",
  "scissors",
  "series",
  "shopping",
  "shorts",
  "skiing",
  "software",
  "species",
  "staff",
  "stairs",
  "statistics",
  "sugar",
  "surroundings",
  "swimming",
  "tea",
  "teaching",
  "thanks",
  "traffic",
  "transport",
  "trash",
  "travel",
  "trousers",
  "valuables",
  "violence",
  "water",
  "weather",
]);

// Terceira pessoa irregular: só os verbos que não seguem a regra.
const IRREGULAR_THIRD = new Map([
  ["be", ["am", "is", "are"]],
  ["have", ["has"]],
  ["do", ["does"]],
  ["go", ["goes"]],
]);

// Formas irregulares válidas. Quando a forma regular também existe
// (“showed”, “smelled”), ela está na lista, e a regular não é gerada de novo.
const IRREGULAR_VERBS = new Map([
  ["bet", ["bet"]],
  ["bid", ["bid"]],
  ["broadcast", ["broadcast"]],
  ["cost", ["cost"]],
  ["forget", ["forgot", "forgotten"]],
  ["input", ["input"]],
  ["offset", ["offset"]],
  ["output", ["output"]],
  ["reset", ["reset"]],
  ["thrust", ["thrust"]],
  ["upset", ["upset"]],
  ["arise", ["arose", "arisen"]],
  ["awake", ["awoke", "awoken", "awaked"]],
  ["bear", ["bore", "borne"]],
  ["beat", ["beat", "beaten"]],
  ["bind", ["bound"]],
  ["bite", ["bit", "bitten"]],
  ["bleed", ["bled"]],
  ["blow", ["blew", "blown"]],
  ["breed", ["bred"]],
  ["burst", ["burst"]],
  ["cast", ["cast"]],
  ["cling", ["clung"]],
  ["creep", ["crept"]],
  ["deal", ["dealt"]],
  ["dig", ["dug"]],
  ["dive", ["dived", "dove"]],
  ["dream", ["dreamed", "dreamt"]],
  ["dwell", ["dwelled", "dwelt"]],
  ["fly", ["flew", "flown"]],
  ["forbid", ["forbade", "forbidden"]],
  ["forecast", ["forecast"]],
  ["forgive", ["forgave", "forgiven"]],
  ["foresee", ["foresaw", "foreseen"]],
  ["grind", ["ground"]],
  ["hang", ["hung", "hanged"]],
  ["kneel", ["kneeled", "knelt"]],
  ["knit", ["knitted", "knit"]],
  ["lay", ["laid"]],
  ["leap", ["leaped", "leapt"]],
  ["learn", ["learned", "learnt"]],
  ["lie", ["lay", "lain", "lied"]],
  ["mistake", ["mistook", "mistaken"]],
  ["overcome", ["overcame"]],
  ["prove", ["proved", "proven"]],
  ["quit", ["quit"]],
  ["rid", ["rid"]],
  ["sew", ["sewed", "sewn"]],
  ["shave", ["shaved", "shaven"]],
  ["shed", ["shed"]],
  ["shrink", ["shrank", "shrunk"]],
  ["sow", ["sowed", "sown"]],
  ["speed", ["sped", "speeded"]],
  ["spoil", ["spoiled", "spoilt"]],
  ["strive", ["strove", "striven"]],
  ["swell", ["swelled", "swollen"]],
  ["tread", ["trod", "trodden"]],
  ["undergo", ["underwent", "undergone"]],
  ["uphold", ["upheld"]],
  ["be", ["was", "were", "been"]],
  ["have", ["had"]],
  ["do", ["did", "done"]],
  ["go", ["went", "gone"]],
  ["say", ["said"]],
  ["get", ["got", "gotten"]],
  ["make", ["made"]],
  ["know", ["knew", "known"]],
  ["think", ["thought"]],
  ["take", ["took", "taken"]],
  ["see", ["saw", "seen"]],
  ["come", ["came"]],
  ["give", ["gave", "given"]],
  ["find", ["found"]],
  ["tell", ["told"]],
  ["become", ["became"]],
  ["show", ["showed", "shown"]],
  ["leave", ["left"]],
  ["feel", ["felt"]],
  ["put", ["put"]],
  ["bring", ["brought"]],
  ["begin", ["began", "begun"]],
  ["keep", ["kept"]],
  ["hold", ["held"]],
  ["write", ["wrote", "written"]],
  ["stand", ["stood"]],
  ["hear", ["heard"]],
  ["let", ["let"]],
  ["mean", ["meant"]],
  ["set", ["set"]],
  ["meet", ["met"]],
  ["run", ["ran"]],
  ["pay", ["paid"]],
  ["sit", ["sat"]],
  ["speak", ["spoke", "spoken"]],
  ["lead", ["led"]],
  ["read", ["read"]],
  ["grow", ["grew", "grown"]],
  ["lose", ["lost"]],
  ["fall", ["fell", "fallen"]],
  ["send", ["sent"]],
  ["build", ["built"]],
  ["understand", ["understood"]],
  ["draw", ["drew", "drawn"]],
  ["break", ["broke", "broken"]],
  ["spend", ["spent"]],
  ["cut", ["cut"]],
  ["rise", ["rose", "risen"]],
  ["drive", ["drove", "driven"]],
  ["buy", ["bought"]],
  ["wear", ["wore", "worn"]],
  ["choose", ["chose", "chosen"]],
  ["eat", ["ate", "eaten"]],
  ["drink", ["drank", "drunk"]],
  ["sing", ["sang", "sung"]],
  ["swim", ["swam", "swum"]],
  ["throw", ["threw", "thrown"]],
  ["catch", ["caught"]],
  ["fight", ["fought"]],
  ["teach", ["taught"]],
  ["seek", ["sought"]],
  ["sell", ["sold"]],
  ["win", ["won"]],
  ["sleep", ["slept"]],
  ["sweep", ["swept"]],
  ["weep", ["wept"]],
  ["feed", ["fed"]],
  ["flee", ["fled"]],
  ["freeze", ["froze", "frozen"]],
  ["hide", ["hid", "hidden"]],
  ["hit", ["hit"]],
  ["hurt", ["hurt"]],
  ["lend", ["lent"]],
  ["light", ["lit", "lighted"]],
  ["ride", ["rode", "ridden"]],
  ["ring", ["rang", "rung"]],
  ["shake", ["shook", "shaken"]],
  ["shine", ["shone", "shined"]],
  ["shoot", ["shot"]],
  ["shut", ["shut"]],
  ["sink", ["sank", "sunk"]],
  ["slide", ["slid"]],
  ["smell", ["smelled", "smelt"]],
  ["spell", ["spelled", "spelt"]],
  ["spill", ["spilled", "spilt"]],
  ["spit", ["spat"]],
  ["split", ["split"]],
  ["spread", ["spread"]],
  ["spring", ["sprang", "sprung"]],
  ["steal", ["stole", "stolen"]],
  ["stick", ["stuck"]],
  ["sting", ["stung"]],
  ["stink", ["stank", "stunk"]],
  ["strike", ["struck"]],
  ["swear", ["swore", "sworn"]],
  ["sweat", ["sweat", "sweated"]],
  ["swing", ["swung"]],
  ["tear", ["tore", "torn"]],
  ["wake", ["woke", "woken"]],
  ["weave", ["wove", "woven"]],
  ["wed", ["wed", "wedded"]],
  ["wet", ["wet", "wetted"]],
  ["wind", ["wound"]],
  ["withdraw", ["withdrew", "withdrawn"]],
  ["wring", ["wrung"]],
]);

const IRREGULAR_ADJECTIVES = new Map([
  ["good", ["better", "best"]],
  ["bad", ["worse", "worst"]],
  ["far", ["farther", "farthest", "further", "furthest"]],
  ["little", ["less", "least"]],
  ["old", ["older", "oldest", "elder", "eldest"]],
]);

// Verbos terminados em CVC com a última sílaba tônica dobram a consoante.
const DOUBLE_VERBS = new Set([
  "abet",
  "abhor",
  "admit",
  "allot",
  "acquit",
  "befit",
  "begin",
  "chitchat",
  "format",
  "kidnap",
  "program",
  "rebut",
  "recap",
  "commit",
  "compel",
  "concur",
  "confer",
  "control",
  "defer",
  "deter",
  "emit",
  "equip",
  "excel",
  "expel",
  "forget",
  "forbid",
  "occur",
  "omit",
  "patrol",
  "permit",
  "prefer",
  "propel",
  "rebel",
  "refer",
  "regret",
  "submit",
  "transfer",
  "transmit",
  "upset",
]);

const vowelGroups = (word) => (word.match(/[aeiouy]+/g) ?? []).length;

const endsWithConsonant = (word) => /[^aeiou]$/.test(word);

const isCvc = (word) => {
  if (word.length < 3) return false;
  const [before, middle, last] = [...word.slice(-3)];
  return (
    !VOWELS.has(last) &&
    last !== "w" &&
    last !== "x" &&
    last !== "y" &&
    VOWELS.has(middle) &&
    !VOWELS.has(before)
  );
};

const shouldDouble = (word) => {
  if (!endsWithConsonant(word)) return false;
  if (DOUBLE_VERBS.has(word)) return isCvc(word);
  return vowelGroups(word) === 1 && isCvc(word);
};

const plural = (word) => {
  if (IRREGULAR_NOUNS.has(word)) return IRREGULAR_NOUNS.get(word);
  if (F_TO_VES.has(word)) {
    return word.endsWith("fe")
      ? `${word.slice(0, -2)}ves`
      : `${word.slice(0, -1)}ves`;
  }
  if (/(s|x|z|ch|sh)$/.test(word)) return `${word}es`;
  if (/[^aeiou]y$/.test(word)) return `${word.slice(0, -1)}ies`;
  if (O_TAKES_ES.has(word)) return `${word}es`;
  return `${word}s`;
};

const thirdPerson = (word) => {
  if (IRREGULAR_THIRD.has(word)) return IRREGULAR_THIRD.get(word);
  if (/(s|x|z|ch|sh|o)$/.test(word)) return [`${word}es`];
  if (/[^aeiou]y$/.test(word)) return [`${word.slice(0, -1)}ies`];
  return [`${word}s`];
};

const gerund = (word) => {
  if (word === "be") return "being";
  if (word.length < 2) return null;
  if (word.endsWith("ie")) return `${word.slice(0, -2)}ying`;
  if (word.endsWith("e") && !/(ee|oe|ye)$/.test(word)) return `${word.slice(0, -1)}ing`;
  if (word.endsWith("c")) return `${word}king`;
  if (shouldDouble(word)) return `${word}${word.at(-1)}ing`;
  return `${word}ing`;
};

const pastSimple = (word) => {
  if (word.length < 3) return null;
  if (word.endsWith("e")) return `${word}d`;
  if (/[^aeiou]y$/.test(word)) return `${word.slice(0, -1)}ied`;
  if (word.endsWith("c")) return `${word}ked`;
  if (shouldDouble(word)) return `${word}${word.at(-1)}ed`;
  return `${word}ed`;
};

const comparative = (word) => {
  if (IRREGULAR_ADJECTIVES.has(word)) return IRREGULAR_ADJECTIVES.get(word);
  if (
    /(ing|ed|ful|less|ous|ive|al|ic|able|ible|ly|ant|ent|ary|ory|ish|nt|wn)$/.test(
      word,
    )
  ) {
    return null;
  }
  const groups = vowelGroups(word);
  if (groups > 2) return null;
  if (groups === 2 && !/(y|ow|le|er|et|ure)$/.test(word)) return null;
  if (word.endsWith("y") && !/[aeiou]y$/.test(word)) {
    const stem = word.slice(0, -1);
    return [`${stem}ier`, `${stem}iest`];
  }
  if (word.endsWith("e")) return [`${word}r`, `${word}st`];
  if (shouldDouble(word)) {
    return [`${word}${word.at(-1)}er`, `${word}${word.at(-1)}est`];
  }
  return [`${word}er`, `${word}est`];
};

const tokens = (partOfSpeech) =>
  String(partOfSpeech ?? "")
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);

const BLOCKED = new Set([
  "abbreviation",
  "expression",
  "idiom",
  "idiomatic",
  "interjection",
  "modal",
  "phrase",
  "plural",
  "prefix",
  "proper",
  "proverb",
  "term",
]);

const PROPER_WORDS = new Set([
  "april",
  "august",
  "botox",
  "december",
  "february",
  "friday",
  "january",
  "july",
  "june",
  "march",
  "may",
  "monday",
  "november",
  "october",
  "saturday",
  "september",
  "sunday",
  "thursday",
  "tuesday",
  "wednesday",
]);

// Verbos que de fato terminam em -ing; qualquer outro verbo assim é gerúndio.
const ING_BASE_VERBS = new Set([
  "bring",
  "cling",
  "ding",
  "fling",
  "ping",
  "ring",
  "sing",
  "sling",
  "spring",
  "sting",
  "string",
  "swing",
  "wing",
  "wring",
]);

// Verbos que terminam em -ed sem serem particípio (“seed”, “feed”).
const ED_BASE_VERBS = new Set([
  "bleed",
  "breed",
  "embed",
  "exceed",
  "feed",
  "need",
  "proceed",
  "seed",
  "shred",
  "sled",
  "speed",
  "succeed",
  "wed",
  "weed",
]);

const looksLikeInflectedVerb = (word, knownWords) => {
  if (word.endsWith("ing")) return !ING_BASE_VERBS.has(word);
  if (word.endsWith("ed")) return !ED_BASE_VERBS.has(word);
  if (word.endsWith("s") && !word.endsWith("ss")) {
    return Boolean(knownWords?.has(word.slice(0, -1)));
  }
  return false;
};

const formsFor = (word, partOfSpeech, knownWords) => {
  const words = tokens(partOfSpeech);
  if (words.some((token) => BLOCKED.has(token))) return [];
  if (!/^[a-z]{2,15}$/.test(word)) return [];
  if (PROPER_WORDS.has(word)) return [];
  if (
    /(past of|participle of|superlative of|comparative of|past tense|past and past participle)/.test(
      String(partOfSpeech).toLowerCase(),
    )
  ) {
    return [];
  }

  // Entradas que já são uma forma flexionada (“seemed”, “nitpicks”,
  // “slipped”) não geram outras formas.
  if (
    words.includes("verb") &&
    !words.includes("noun") &&
    looksLikeInflectedVerb(word, knownWords)
  ) {
    return [];
  }

  const forms = new Set();

  if (words.includes("noun")) {
    const looksPlural =
      PLURAL_ONLY.has(word) ||
      word.endsWith("ies") ||
      (word.endsWith("s") &&
        !word.endsWith("ss") &&
        (knownWords?.has(word.slice(0, -1)) ||
          (word.endsWith("ies") && knownWords?.has(`${word.slice(0, -3)}y`))));
    if (!looksPlural && (word.length > 2 || IRREGULAR_NOUNS.has(word))) {
      forms.add(plural(word));
    }
  }

  if (words.includes("verb")) {
    for (const form of thirdPerson(word)) forms.add(form);
    forms.add(gerund(word));
    const irregular = IRREGULAR_VERBS.get(word);
    if (irregular) {
      for (const form of irregular) forms.add(form);
    } else {
      forms.add(pastSimple(word));
    }
  }

  if (words.includes("adjective")) {
    for (const form of comparative(word) ?? []) forms.add(form);
  }

  return [...forms].filter(
    (form) => form && form !== word && /^[a-z]{2,15}$/.test(form),
  );
};

export const inflectedForms = (word, partOfSpeech, knownWords) => {
  const normalized = String(word ?? "").trim().toLowerCase();
  return formsFor(normalized, partOfSpeech, knownWords);
};
