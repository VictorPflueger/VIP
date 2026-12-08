/* Agentic AI: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). */
window.VIP_TOPIC({
  id: "agentic-ai",
  checked: "2026-12-08",
  level: "basics",
  minutes: 5,
  before: ["prompt-engineering"],
  oneLine: "An AI agent is a model that works towards a goal in a loop: [[it decides the next step, uses a tool, reads the result and decides again]], until the goal is met.",
  picture: "Compare asking a colleague a question with asking them to book a trip. For the question they just answer. For the trip they check the calendar, search for flights, compare prices, notice a clash, search again, book and confirm. Each step depends on what the last one turned up. An agent is a model allowed to work like the second colleague.",
  steps: [
    "The agent gets a goal and a set of tools it may use, such as a search, a database query, a calculator or sending an email, each described in words.",
    "The model decides the next step. If a tool would help, it writes a request to call it, with the inputs it wants to use.",
    "The surrounding program runs the tool and gives the result back to the model as new text.",
    "The model reads the result and decides again: call another tool, try a different way or finish with an answer. A step limit stops it from running forever."
  ],
  exhibit: {
    kind: "flow",
    caption: "The loop of an AI agent, with a made-up goal",
    point: 1,
    steps: [
      ["Get the goal", "“Find our three largest customers in Bavaria and draft a note to each.”"],
      ["Decide the next step", "The model plans: “first, query the customer list”"],
      ["Call a tool", "The program runs the database query the model asked for"],
      ["Read the result", "The three customers and their contacts come back as text"],
      ["Finish or go round again", "Here: draft three notes and hand them to a person to send"]
    ],
    loop: "Steps 2 to 4 repeat until the model decides the goal is met or a step limit is reached.",
    note: "Step 2 is what makes it an agent: the model, not the programmer, chooses what happens next.",
    source: "Source: the loop as described in Anthropic’s “Building effective agents” (2024) and by Yao and others (2022); the goal is made up."
  },
  matters: "Agents move models from answering to doing: researching across many sources, working through a support ticket, changing code and testing it. That reach is also the risk. Every tool an agent can call is something it can call wrongly, and mistakes compound over many steps. The useful question is often not “can an agent do this?” but “does this need an agent, or would a fixed sequence of steps do?”",
  watchOut: [
    "Many tasks need no agent. A fixed workflow, with the model used at chosen steps, is cheaper, faster and easier to test.",
    "Give an agent only the tools and permissions the task needs, and ask a person to approve anything that cannot be undone, such as payments or sending emails.",
    "Text the agent reads, such as a web page or an email, can contain instructions meant to hijack it. Treat everything a tool returns as data."
  ],
  deeper: [
    "The pattern of alternating a written thought, an action and an observation was named ReAct (reasoning and acting) by Yao and others in 2022.",
    "Anthropic separates workflows, where code fixes the path and models fill in steps, from agents, where the model directs its own path, and advises starting with the simplest that works."
  ],
  terms: [
    ["Tool", "a function the agent may ask the program to run, described to the model in words"],
    ["Tool call", "the model’s written request to run a tool with given inputs"],
    ["Step limit", "the most rounds of the loop allowed before the agent must stop"]
  ],
  related: ["agent-loop", "tool-calling", "stop-conditions", "human-in-the-loop", "prompt-injection"],
  sources: [
    ["Anthropic: Building effective agents (2024)", "https://www.anthropic.com/engineering/building-effective-agents"],
    ["Yao and others: ReAct, synergizing reasoning and acting in language models (2022)", "https://arxiv.org/abs/2210.03629"]
  ]
});
