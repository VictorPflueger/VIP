/* Prompt engineering: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The prompt in the exhibit is an example written for this page. */
window.VIP_TOPIC({
  id: "prompt-engineering",
  checked: "2026-12-08",
  level: "basics",
  minutes: 5,
  before: [],
  oneLine: "Prompt engineering is writing the instructions a model gets [[as carefully as a brief for a new colleague]]: the task, the context, the format and an example of good work.",
  picture: "Imagine handing a task to a capable temp on their first morning. “Summarise these emails” gets you something. “You are helping the sales lead prepare for Monday. Summarise these emails in five bullet points, customer complaints first, and flag anything that needs an answer this week. Here is last week’s summary as an example” gets you what you need. The temp did not get smarter; the brief did.",
  steps: [
    "Say who the model is helping and why, so it can judge what matters.",
    "State the task in one clear sentence, then add the context it cannot know: the documents, the reader, the rules.",
    "Describe the output exactly: its format, its length and what to do when information is missing.",
    "Show one or two examples of a good answer, then test the prompt on real cases and change one thing at a time."
  ],
  exhibit: {
    kind: "table",
    caption: "The parts of a good prompt, filled in for a weekly email summary",
    columns: ["Part", "What it says", "Example"],
    point: 3,
    rows: [
      ["Role and purpose", "Who the answer is for and why", "You help the sales lead prepare for the Monday meeting."],
      ["Task", "What to do, in one sentence", "Summarise the customer emails below."],
      ["Context", "What the model cannot know", "The emails from last week, each with sender and date."],
      ["Output format", "Shape, length and order", "Five bullet points at most, complaints first; mark anything needing an answer this week with “Reply by Friday”."],
      ["When unsure", "What to do with gaps", "If an email is unclear, say so instead of guessing."],
      ["Example", "One good answer to copy", "Last week’s summary, as the sales lead approved it."]
    ],
    note: "The output format is the part most often left out, and the one that most changes what comes back.",
    source: "Source: the parts follow the prompt engineering guides of Anthropic and OpenAI; the example is made up for this page."
  },
  matters: "The same model can look useless or excellent depending on the prompt. Prompt engineering is the cheapest lever there is: no training, no new tools, changes in minutes. In a product, the prompt is part of the code, so it deserves the same care: versions, tests on real cases and a record of why each line is there.",
  watchOut: [
    "A prompt that works on three examples can fail on the thirtieth. Keep a set of test cases and run them after every change.",
    "Long lists of rules written in capital letters, such as “never do this”, tend to make a model overly cautious. Explaining the reason for a rule usually works better.",
    "A prompt tuned for one model may behave differently on another, or on the next version of the same model."
  ],
  deeper: [
    "Giving a few worked examples in the prompt, called few-shot prompting, was one of the first findings about large models: {{GPT-3}} could do many tasks from examples alone, without any training for them (Brown and others, 2020).",
    "Asking for structured output, such as {{JavaScript}} Object Notation (JSON) that follows a schema, makes answers easy for a program to read; many providers can now enforce the schema."
  ],
  terms: [
    ["Prompt", "everything the model is given before it answers: instructions, documents and the question"],
    ["System prompt", "standing instructions set by the developer that apply to the whole conversation"],
    ["Few-shot", "including a few examples of input and good output in the prompt"]
  ],
  related: ["system-prompting", "few-shot-prompting", "structured-outputs", "prompt-order"],
  sources: [
    ["Anthropic: Prompt engineering overview", "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"],
    ["OpenAI: Prompt engineering guide", "https://platform.openai.com/docs/guides/prompt-engineering"],
    ["Brown and others: Language models are few-shot learners (2020)", "https://arxiv.org/abs/2005.14165"]
  ]
});
