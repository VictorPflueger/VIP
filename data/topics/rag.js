/* Retrieval-augmented generation: one topic of the Data science & AI tab, written in the explanation system
   (README.md, "The explanation system"). */
window.VIP_TOPIC({
  id: "rag",
  checked: "2026-12-08",
  level: "basics",
  minutes: 5,
  before: ["embeddings", "hallucination"],
  oneLine: "Retrieval-augmented generation lets a model [[look things up in your own documents before it answers]], instead of relying on what it remembers from training.",
  picture: "Think of an open-book exam. A student who must answer from memory will sometimes misremember or make things up. A student allowed to look up the relevant pages first, and to quote them, gives answers you can check. Retrieval-augmented generation turns a model into the second student.",
  steps: [
    "Ahead of time, your documents are cut into short passages, and each passage is stored with its embedding in a searchable index.",
    "When a question comes in, the system searches the index for the passages closest to it in meaning, often together with a plain keyword search.",
    "The best few passages are pasted into the prompt, next to the question and an instruction to answer only from them.",
    "The model writes its answer from those passages and names the ones it used, so a reader can check them."
  ],
  exhibit: {
    kind: "flow",
    caption: "What happens between a question and an answer in retrieval-augmented generation",
    point: 1,
    steps: [
      ["A question comes in", "“How much may I spend on a hotel night?”"],
      ["Search your documents", "Find the passages closest in meaning, from an index built ahead of time"],
      ["Keep the best passages", "Usually 3 to 10, often re-ranked by a second model"],
      ["Build the prompt", "Instruction, the passages with their names, then the question"],
      ["The model answers and cites", "“Up to €150 a night (travel policy, section 4).”"]
    ],
    note: "Step 2 decides the quality: the model can only be as right as the passages it is handed.",
    source: "Source: the method as described by Lewis and others (2020) and in Anthropic’s guide to contextual retrieval (2024); the question and answer are made up."
  },
  matters: "Retrieval-augmented generation is the most common way companies put language models to work on their own knowledge: policies, contracts, manuals, tickets. It keeps answers current without retraining, shows where each answer comes from and can respect who may see which document. It is usually cheaper and faster to set up than fine-tuning a model.",
  watchOut: [
    "When the search misses the right passage, the model answers from the wrong ones, or from memory, and sounds just as sure. Measure the search on its own, not only the final answers.",
    "Badly cut passages, such as a table split in half or a heading without its text, are a frequent cause of poor answers.",
    "Everything retrieved goes into the prompt, so a document holding hidden instructions can steer the model. Treat retrieved text as data, not as orders."
  ],
  deeper: [
    "Pure meaning search misses exact terms such as product codes, so most systems combine it with keyword search (called hybrid search) and then re-rank the merged results with a second model.",
    "Anthropic reported in 2024 that adding a short line of context to each passage before indexing, such as which document and section it comes from, cut failed searches by 35 %. Together with keyword search it cut them by 49 %, and by 67 % with re-ranking on top."
  ],
  terms: [
    ["Retrieval", "finding the passages that fit a question"],
    ["Index", "the stored passages with their embeddings, built so they can be searched quickly"],
    ["Re-ranking", "a second, slower pass that sorts the found passages by how well they answer the question"]
  ],
  related: ["chunking", "embeddings", "hybrid-search", "reranking", "citations"],
  sources: [
    ["Lewis and others: Retrieval-augmented generation for knowledge-intensive NLP tasks (2020)", "https://arxiv.org/abs/2005.11401"],
    ["Anthropic: Introducing contextual retrieval (2024)", "https://www.anthropic.com/news/contextual-retrieval"]
  ]
});
