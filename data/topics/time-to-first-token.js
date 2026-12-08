/* Time to first token: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The timings are illustrative; the gates check that they add up. */
window.VIP_TOPIC({
  id: "time-to-first-token",
  checked: "2026-12-08",
  level: "basics",
  minutes: 3,
  before: ["tokenisation"],
  oneLine: "Time to first token is how long you wait [[before the first word of an answer appears]]; after that, the speed between words decides how long the rest takes.",
  picture: "Ordering at a counter has two waits: the time until someone starts serving you, and the pace at which the plates then arrive. A model’s answer works the same way. Time to first token is the first wait; the gap between tokens is the pace.",
  steps: [
    "Your request travels to the provider and waits in a queue if the servers are busy.",
    "The model reads the whole prompt at once. A long prompt takes longer to read, so it pushes the first token back.",
    "The first token is written and sent. This moment is the time to first token.",
    "Every further token follows after a short gap, the inter-token latency, until the answer is complete."
  ],
  exhibit: {
    kind: "timeline",
    caption: "One answer of 50 tokens over time, in seconds",
    unit: "s",
    end: 2,
    axis: [0, 0.5, 1, 1.5, 2],
    first: 0.5,
    gap: 0.03,
    tokens: 50,
    spans: [
      { from: 0, to: 0.5, label: "Time to first token: 0.5 s" },
      { from: 0.5, to: 1.97, label: "49 gaps of 30 ms: 1.47 s" }
    ],
    note: "The first token, in colour, arrives after 0.5 s; the other 49 follow every 30 ms. The whole answer takes 1.97 s.",
    source: "Source: illustrative timings. End-to-end time is time to first token plus inter-token latency times the tokens after the first, as NVIDIA’s benchmarking guide defines them."
  },
  matters: "People judge a chat by how soon it starts to answer, so streaming the words as they come makes a slow model feel fast. For a voice assistant or an autocomplete, the first token is nearly all that counts. For a report generated in the background, total time and cost per request matter more.",
  watchOut: [
    "An average hides the bad moments. Look at the 95th percentile, the time 19 of 20 requests beat, because that is what users remember.",
    "Reasoning models think before they answer, often for several seconds, so their first visible word comes late even when the servers are idle.",
    "A long system prompt or many retrieved documents raise the time to first token on every request. Prompt caching takes much of that cost away."
  ],
  deeper: [
    "End-to-end latency equals time to first token plus inter-token latency times the number of output tokens minus one. Here: 0.5 s plus 49 times 0.03 s, 1.97 s.",
    "The first phase, reading the prompt, is called prefill and is limited by computing power; writing token after token is called decode and is limited mostly by how fast the chip’s memory can be read."
  ],
  terms: [
    ["Token", "the piece of text a model reads and writes one at a time, often a whole word or part of one"],
    ["Latency", "the time from asking to getting"]
  ],
  related: ["inter-token-latency", "throughput", "streaming", "prompt-caching"],
  sources: [
    ["NVIDIA: LLM inference benchmarking, metrics (2025)", "https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html"],
    ["NVIDIA: LLM benchmarking, fundamental concepts (2025)", "https://developer.nvidia.com/blog/llm-benchmarking-fundamental-concepts"]
  ]
});
