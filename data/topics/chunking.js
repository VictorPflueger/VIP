/* Chunking: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The token counts come from the o200k_base tokeniser; the gates count them again. */
window.VIP_TOPIC({
  id: "chunking",
  checked: "2026-12-08",
  level: "intermediate",
  minutes: 4,
  before: ["rag", "tokenisation"],
  oneLine: "Chunking cuts long documents into short passages before they are indexed, [[small enough to be precise and large enough to make sense on their own]].",
  picture: "Imagine making index cards from a textbook so that you can find answers quickly. Copy a whole chapter onto one card and you never find the one sentence you need. Copy one sentence per card and each card loses its context. Chunking is deciding how much goes on each card, and whether neighbouring cards repeat a line so that nothing falls between them.",
  steps: [
    "The document is turned into plain text, keeping headings, lists and tables where possible.",
    "It is cut into chunks of a target size, often a few hundred tokens, preferably at natural breaks such as paragraphs or sentences.",
    "Neighbouring chunks may share a little text, called overlap, so that a statement cut at the border still appears whole in one chunk.",
    "Each chunk is stored with its embedding and a note of where it came from: the document, the section and the page."
  ],
  exhibit: {
    kind: "tokens",
    caption: "A five-sentence travel policy cut into two chunks of three sentences, with an overlap of one sentence; the number under each sentence is its length in tokens",
    tokeniser: "o200k_base",
    point: [1, 0],
    rows: [
      { label: "Chunk 1: 32 tokens", unit: "sentence", pieces: [["Staff may book economy class for flights under six hours.", 11], ["Business class needs a manager’s approval in advance.", 10], ["Hotel costs are refunded up to €150 a night.", 11]] },
      { label: "Chunk 2: 35 tokens", unit: "sentence", pieces: [["Hotel costs are refunded up to €150 a night.", 11], ["Receipts must be uploaded within 30 days of the trip.", 13], ["Late receipts are refunded only after a review by finance.", 11]] }
    ],
    note: "The hotel sentence is in both chunks. A question about hotel receipts now finds one chunk that holds both the limit and the deadline.",
    source: "Source: a made-up policy text; token counts from the o200k_base tokeniser, run on 8 December 2026 with the open gpt-tokenizer library. Real chunks are usually 10 to 30 times longer."
  },
  matters: "Chunking is one of the cheapest settings to change in retrieval-augmented generation and one of the most decisive. Chunks that are too big bury the answer among other text and cost tokens; chunks that are too small lose the context that makes them findable. Cutting through a table or separating a heading from its text produces passages that no search will match.",
  watchOut: [
    "There is no best chunk size for every document. Test a few sizes on real questions and measure how often the right chunk is found.",
    "Overlap repeats text, so it makes the index bigger and can return near-duplicate chunks; a small overlap is usually enough.",
    "A chunk that says “it” or “the above” loses its meaning when found alone. Adding the document title or a one-line summary to each chunk helps."
  ],
  deeper: [
    "Beyond fixed sizes, chunks can follow the document’s structure (headings and sections), or a model can choose the breaks where the topic changes, called semantic chunking.",
    "A common pattern is to search small chunks for precision and then hand the model the larger parent section around the best match, called parent-child chunking."
  ],
  terms: [
    ["Chunk", "one passage cut from a document, stored and searched on its own"],
    ["Overlap", "text repeated at the end of one chunk and the start of the next"]
  ],
  related: ["parent-child-chunks", "contextual-retrieval", "document-parsing", "embeddings"],
  sources: [
    ["Pinecone: Chunking strategies for LLM applications", "https://www.pinecone.io/learn/chunking-strategies/"],
    ["Anthropic: Introducing contextual retrieval (2024)", "https://www.anthropic.com/news/contextual-retrieval"]
  ]
});
