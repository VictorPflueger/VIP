/* Prototypes, demos and tech-showcases: the cards on prototypes.html, and the rows of Exhibit 1 on the
 * home page. The prototypes page has two parts (see group below); within each part, the cards keep the
 * order listed here.
 *
 * TO ADD A PROTOTYPE, DEMO OR TECH-SHOWCASE: copy one block from { to }, paste it where the card
 * should appear in its part (the functional cards come first, the methodological ones last, after
 * their comment line), and change the values. Keep the quotes around text and the comma after each
 * block.
 *
 *   name         Card title.                                                         (required)
 *   lang         The language of the name, when it is not English, e.g. "de" for a  (optional)
 *                German name; the page marks it so screen readers say it right.
 *   kind         What it is: "prototype", "demo" or "showcase"; shown as the card's     (optional)
 *                first tag, and the card's hint reads "Open the prototype", "Open the
 *                demo" or "Open the showcase". Without a kind, the card is a prototype.
 *   group        Which part of the page the card sits in: "functional" (under          (optional)
 *                "Functional prototypes, demos & tech-showcases") or "methodological"
 *                (under "Methodological prototypes & tools"). Without a group, the
 *                card is functional.
 *   subtitle     One line under the title, also shown in the home page's Exhibit 1.   (optional)
 *   description  One or two short sentences.                                         (required)
 *   url          Where a click on the card leads: the live version.                  (required)
 *   code         Link to the source code, shown as a second link on the card.        (optional)
 *   icon         The prototype's page icon: the Vici icon in its band or favicon,     (optional)
 *                read from its own repository, e.g. "search", "clock" or "layers"
 *                (all icons: Vici's docs, Guidelines → Icons). Where a prototype is still
 *                on Vici 1.x, write its icon's 2.0 name (README.md lists the three renames).
 *                A picture in images/prototypes/ also works; it is shown as it is.
 *                Without an icon, the card shows none.
 *   tags         A few keywords, shown as tags. The last one is the card's topic,      (optional)
 *                which groups it in the home page's Exhibit 1.
 *   note         A short practical note, e.g. how to try it or what data it uses.    (optional)
 *
 * Save the file and reload the page: the card appears, and the home page's exhibit and counter
 * update. Pictures have to sit in this site's own folder (images/prototypes/), because the pages
 * load nothing from other sites. If a card does not appear, the browser console (F12) says which
 * value is missing.
 */
window.PROTOTYPES = [
  {
    name: "Rebate Hunter",
    kind: "prototype",
    subtitle: "Procurement Rebate Hunter",
    description: "An AI agent that finds supplier rebates a company earned but never claimed, works out what is owed and by when, and proposes costed recovery options for your approval.",
    url: "https://victorpflueger.github.io/PROC-Rebate-Hunter/",
    code: "https://github.com/VictorPflueger/PROC-Rebate-Hunter",
    icon: "search",
    tags: ["Agentic AI", "Procurement"],
    note: "Free simulation, no API key needed. Fictional company, no client data.",
  },
  {
    name: "Navigator",
    kind: "prototype",
    subtitle: "Supply Chain Disruption Navigator",
    description: "An AI agent that detects supply chain disruptions, works out which plant stops when and what it costs, and proposes costed responses for your approval.",
    url: "https://victorpflueger.github.io/supply-chain-navigator/",
    code: "https://github.com/VictorPflueger/supply-chain-navigator",
    icon: "globe",
    tags: ["Agentic AI", "Supply chain"],
    note: "Free simulation, no API key needed. Fictional company, no client data.",
  },
  {
    name: "Timetable Translator",
    kind: "prototype",
    subtitle: "Two timetables, one truth",
    description: "An AI agent that finds where railway passenger information contradicts the operational timetable, checks it against track and train sensors, works out who will act on the wrong information and how soon, and proposes costed responses for your approval.",
    url: "https://victorpflueger.github.io/physicalAI-scheduler/",
    code: "https://github.com/VictorPflueger/physicalAI-scheduler",
    icon: "clock",
    tags: ["Agentic AI", "Physical AI", "Rail"],
    note: "Free simulation, no API key needed. Fictional trains, no client data.",
  },
  {
    name: "Dispatch Lab",
    kind: "prototype",
    subtitle: "T-Brain Mobility Challenge",
    description: "The Neu-Frankfurt rail scenario simulated in your browser under three dispatching strategies, from the challenge’s baseline to a planner that serves every stop.",
    url: "https://victorpflueger.github.io/mobilitychallenge/",
    code: "https://github.com/VictorPflueger/mobilitychallenge",
    icon: "flag",
    tags: ["Optimisation", "Rail"],
    note: "Runs in your browser, no data leaves it. The scenario is the challenge’s fictional network.",
  },
  {
    name: "Duty Radar",
    kind: "prototype",
    subtitle: "Find, cluster and price duties",
    description: "An AI agent that inventories the reporting and documentation duties in a slice of federal law, finds duties that ask for the same data, prices them with the federal compliance-cost method and drafts relief options for your approval.",
    url: "https://victorpflueger.github.io/dutyradar/",
    code: "https://github.com/VictorPflueger/dutyradar",
    icon: "filter",
    tags: ["Agentic AI", "Public sector"],
    note: "Free simulation, no API key needed. Real federal law, assumed case numbers.",
  },
  {
    name: "Price Variance Agent",
    kind: "prototype",
    subtitle: "Procurement price variance",
    description: "An AI agent that finds where a group pays different prices for the same item or service, makes the prices comparable, separates the justified from the unexplained part and proposes costed options for your approval.",
    url: "https://victorpflueger.github.io/PROC-price-variance/",
    code: "https://github.com/VictorPflueger/PROC-price-variance",
    icon: "trend-down",
    tags: ["Agentic AI", "Procurement"],
    note: "Free simulation, no API key needed. Fictional company, no client data.",
  },
  {
    name: "Sovereignty Assessment",
    kind: "prototype",
    subtitle: "Digital sovereignty of German public services",
    description: "An AI agent finds who makes and who runs each building block of a German public service, with a source for every finding. Code scores it per layer of the Deutschland-Stack and compares it with similar services.",
    url: "https://victorpflueger.github.io/sovereigntyassessment/",
    code: "https://github.com/VictorPflueger/sovereigntyassessment",
    icon: "grid",
    tags: ["Agentic AI", "Public sector"],
    note: "Free simulation, no API key needed. Indicative scores, not an official assessment.",
  },
  {
    name: "Data Quality Agent",
    kind: "prototype",
    subtitle: "Procurement data quality",
    description: "An AI agent that finds missing and contradictory procurement data, works out the root cause, who has to act and what it costs, and proposes costed fixes for your approval.",
    url: "https://victorpflueger.github.io/PROC-data-quality/",
    code: "https://github.com/VictorPflueger/PROC-data-quality",
    icon: "check",
    tags: ["Agentic AI", "Procurement"],
    note: "Free simulation, no API key needed. Fictional company, no client data.",
  },
  {
    name: "Repack Pilot",
    kind: "showcase",
    subtitle: "Physical AI repacking showcase",
    description: "A simulated robot cell, planned by an AI agent, repacks mixed pallets into store orders overnight and learns from surprises. An engine prices every 1,000 units in labour hours and euros, manual baseline against the hybrid cell.",
    url: "https://victorpflueger.github.io/physicalAI-repacking/",
    code: "https://github.com/VictorPflueger/physicalAI-repacking",
    icon: "layers",
    tags: ["Physical AI", "Agentic AI", "Logistics"],
    note: "Free simulation, no API key needed. Fictional retailer, no client data.",
  },
  {
    name: "Reefer Watch",
    kind: "prototype",
    subtitle: "Container maintenance at sea",
    description: "An app and three AI agents that help a ship’s crew keep refrigerated containers working, from the bay plan to the alarm, the repair report and the cheapest port for spare parts.",
    url: "https://victorpflueger.github.io/ContainerMaintenance/",
    code: "https://github.com/VictorPflueger/ContainerMaintenance",
    icon: "cube",
    tags: ["Agentic AI", "Maritime"],
    note: "Free simulation, no API key needed. Fictional ship, no client data.",
  },
  {
    name: "Feinplaner",
    lang: "de",
    kind: "prototype",
    subtitle: "Construction timetables on time",
    description: "Shows in five steps how AI clears a rail network company’s backlog of construction timetables: it sorts train runs by deadline, drafts a timetable for each and checks it against six rules, and a person approves it.",
    url: "https://victorpflueger.github.io/FPE-Prototyp/",
    code: "https://github.com/VictorPflueger/FPE-Prototyp",
    icon: "timetable",
    tags: ["Generative AI", "Rail"],
    note: "Free simulation with synthetic data, no API key needed. In German.",
  },
  {
    name: "Fplo Lotse",
    lang: "de",
    kind: "prototype",
    subtitle: "Late timetable orders, read and checked",
    description: "Shows in six steps how an assistant with AI helps a railway company read, check and act on a late timetable order (Fplo). The planner decides, the assistant does the routine work.",
    url: "https://victorpflueger.github.io/FPLO-Prototyp/",
    code: "https://github.com/VictorPflueger/FPLO-Prototyp",
    icon: "memo",
    tags: ["Generative AI", "Rail"],
    note: "Free simulation with invented data, no API key needed. In German.",
  },

  // Methodological prototypes and tools: the page's second part (group: "methodological").
  {
    name: "Business Model Canvas Challenger",
    kind: "prototype",
    group: "methodological",
    subtitle: "Find where a business model breaks, and rebuild it",
    description: "AI agents that complete a company’s Business Model Canvas, find where it breaks, put a yearly figure on each issue and propose how to rebuild the weak blocks. Code computes every figure, and every run ends in a report to save as PDF.",
    url: "https://victorpflueger.github.io/BMC-challenger/",
    code: "https://github.com/VictorPflueger/BMC-challenger",
    icon: "layout",
    tags: ["Agentic AI", "Strategy"],
    note: "Free simulation, no API key needed; a live run uses your own Claude key. In English and German.",
  },
  {
    name: "SWOT Challenger",
    kind: "prototype",
    group: "methodological",
    subtitle: "Strengths, weaknesses, opportunities and threats, put to the test",
    description: "AI agents that complete a company’s SWOT analysis, challenge every item, put a figure on what is wrong or missing and turn it into strategies.",
    url: "https://victorpflueger.github.io/SWOT-challenger/",
    code: "https://github.com/VictorPflueger/SWOT-challenger",
    icon: "scale",
    tags: ["Agentic AI", "Strategy"],
    note: "Work in progress. In English and German.",
  },
  {
    name: "PESTEL Challenger",
    kind: "prototype",
    group: "methodological",
    subtitle: "Outside forces, put to the test",
    description: "AI agents that complete a company’s PESTEL analysis, challenge it, put a figure on each outside force and propose what to do or watch.",
    url: "https://victorpflueger.github.io/PESTEL-challenger/",
    code: "https://github.com/VictorPflueger/PESTEL-challenger",
    icon: "radar",
    tags: ["Agentic AI", "Strategy"],
    note: "Work in progress. In English and German.",
  },
  {
    name: "Prototype Ideator",
    kind: "prototype",
    group: "methodological",
    subtitle: "From documents to agentic-AI prototypes worth building",
    description: "AI agents that read documents about a company, map its business issues and KPIs, and propose agentic-AI prototypes that each improve a named KPI. Code scores and ranks the ideas, and you shortlist the one to build.",
    url: "https://victorpflueger.github.io/PrototypeIdeator/",
    code: "https://github.com/VictorPflueger/PrototypeIdeator",
    icon: "sparkle",
    tags: ["Agentic AI", "Innovation"],
    note: "Work in progress. In English and German.",
  },
];
