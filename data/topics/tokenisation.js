/* Tokenisation: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The pieces and numbers in the exhibit come from the o200k_base tokeniser;
   the gates encode the three texts again and compare. */
window.VIP_TOPIC({
  id: "tokenisation",
  checked: "2026-12-08",
  level: "basics",
  minutes: 4,
  before: [],
  oneLine: "A language model never sees letters or words: it reads and writes [[tokens]], small pieces of text that each have a number.",
  picture: "Think of a box of fridge magnets for writing messages. There is a magnet for common words such as “the” or “coffee”, and magnets for pieces such as “un”, “bel” or “isation” to build the rare words. Tokenisation is choosing which magnets spell out a text, and every magnet has a number on the back.",
  steps: [
    "Before training, a tokeniser is built from a large pile of text. It starts with single characters and keeps merging the pairs that occur most often, until it has a fixed list of pieces, often between 50,000 and 200,000.",
    "When you send text to a model, the tokeniser cuts it into the longest pieces on that list and replaces each piece with its number.",
    "The model works only with those numbers. It reads them and predicts the number of the next piece, one piece at a time.",
    "The tokeniser turns the numbers the model writes back into text, which is what you read."
  ],
  exhibit: {
    kind: "tokens",
    caption: "Three sentences cut into tokens, each with its number in the tokeniser’s list",
    tokeniser: "o200k_base",
    point: [1, 5],
    rows: [
      { label: "An everyday English sentence: 8 words, 9 tokens", unit: "token", pieces: [["My", 5444], [" favourite", 22127], [" drink", 8879], [" in", 306], [" the", 290], [" morning", 8709], [" is", 382], [" coffee", 12525], [".", 13]] },
      { label: "Rarer words: 4 words, 9 tokens", unit: "token", pieces: [["Un", 2265], ["bel", 9880], ["ievably", 153516], [",", 11], [" token", 6602], ["isation", 6993], [" splits", 76848], [" words", 6391], [".", 13]] },
      { label: "The same idea in German: 6 words, 10 tokens", unit: "token", pieces: [["Mein", 105295], [" Lieblings", 105589], ["get", 522], ["rän", 51178], ["k", 74], [" am", 939], [" Morgen", 79869], [" ist", 2496], [" Kaffee", 107328], [".", 13]] }
    ],
    texts: ["My favourite drink in the morning is coffee.", "Unbelievably, tokenisation splits words.", "Mein Lieblingsgetränk am Morgen ist Kaffee."],
    note: "Common English words are one token each, space included (shown as a dot). “Tokenisation” takes two, and the German sentence needs more tokens for fewer words.",
    source: "Source: the o200k_base tokeniser, which OpenAI uses for GPT-4o, run on 8 December 2026 with the open gpt-tokenizer library. Other models use other lists and cut the same text differently."
  },
  matters: "Everything about using a model is counted in tokens: the price of a request, how much text fits into the model’s memory at once and how long an answer takes. Text in languages other than English, code and unusual words need more tokens for the same content, so they cost more and fill the memory sooner. Tokens also explain some odd mistakes, such as a model miscounting the letters in a word it only ever saw as two pieces.",
  watchOut: [
    "A token is not a word. For English, a rough rule is three quarters of a word per token, or about 4 characters, but only the model’s own tokeniser gives the true count.",
    "Two models from different providers can count the same text differently, so a price per million tokens is only comparable together with the tokeniser.",
    "Numbers are often cut into odd groups of digits, which is one reason models make mistakes in arithmetic."
  ],
  deeper: [
    "The method that builds most tokenisers is called byte pair encoding. It works on bytes rather than letters, so any text, emoji included, can be written with the list, even if a rare character takes several tokens.",
    "The list of pieces is fixed when the model is trained. A model cannot learn new tokens later; it only learns new ways to combine the ones it has."
  ],
  terms: [
    ["Token", "a piece of text on the tokeniser’s list, often a word, part of a word or a punctuation mark"],
    ["Tokeniser", "the program that cuts text into tokens and turns them back into text"],
    ["Vocabulary", "the fixed list of all tokens a model knows"]
  ],
  related: ["embeddings", "context-window", "token-pricing", "token-estimation"],
  sources: [
    ["Sennrich, Haddow and Birch: Neural machine translation of rare words with subword units (2015)", "https://arxiv.org/abs/1508.07909"],
    ["OpenAI: What are tokens and how to count them", "https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them"]
  ]
});
