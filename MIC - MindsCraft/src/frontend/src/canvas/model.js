export const COLORS = [["yellow", "Yellow"], ["orange", "Orange"], ["pink", "Pink"], ["violet", "Violet"], ["blue", "Blue"], ["green", "Green"]];
export const STATUSES = [["assumption", "Assumption", "dash"], ["validated", "Validated", "check"], ["invalidated", "Invalidated", "x"]];
export const COLOR_KEYS = COLORS.map((c) => c[0]);
export const STATUS_KEYS = STATUSES.map((s) => s[0]);
export const CURRENCIES = ["€", "$", "£", "CHF", "kr"];
export const MONEY = { rev: 1, cost: -1 };

export const TPL = {
  bmc: {
    name: "Business Model Canvas",
    short: "Business Model",
    credit: "Business Model Canvas by Strategyzer AG, CC BY-SA 3.0.",
    blocks: [
      ["kp", "l1", "Key Partners", "partners", "Who helps you deliver? Suppliers, alliances and co-makers you depend on.", "Partners"],
      ["ka", "l2", "Key Activities", "activities", "What must you do exceptionally well to deliver the value?", "Activities"],
      ["kr", "l3", "Key Resources", "resources", "What must you own or control: people, tools, know-how, cash?", "Resources"],
      ["vp", "c", "Value Propositions", "value", "What job do you get done for each segment, and why you?", "Value"],
      ["cr", "r2", "Customer Relationships", "heart", "How do you win, keep and grow each segment?", "Relationships"],
      ["ch", "r3", "Channels", "truck", "How do segments find you, buy, and receive what you offer?", "Channels"],
      ["cs", "r1", "Customer Segments", "people", "Who are you creating value for? Who matters most?", "Segments"],
      ["cost", "bl", "Cost Structure", "tag", "The biggest costs this model creates. Add a monthly amount to each.", "Costs"],
      ["rev", "br", "Revenue Streams", "coins", "What each segment pays for, and how. Add a monthly amount to each.", "Revenue"],
    ],
    fill: ["cs", "vp", "ch", "cr", "rev", "kr", "ka", "kp", "cost"],
  },
  lean: {
    name: "Lean Canvas",
    short: "Lean",
    credit: "Lean Canvas by Ash Maurya, adapted from the Business Model Canvas, CC BY-SA 3.0.",
    blocks: [
      ["problem", "l1", "Problem", "alert", "The top three problems, and how people solve them today.", "Problem"],
      ["solution", "l2", "Solution", "key", "The smallest set of features that solves each problem.", "Solution"],
      ["metrics", "l3", "Key Metrics", "gauge", "The few numbers that tell you it is working.", "Metrics"],
      ["uvp", "c", "Unique Value Proposition", "value", "One clear message: why you are different and worth attention.", "Value"],
      ["advantage", "r2", "Unfair Advantage", "shield", "What cannot easily be copied or bought?", "Advantage"],
      ["channels", "r3", "Channels", "truck", "Your path to customers, free and paid.", "Channels"],
      ["segments", "r1", "Customer Segments", "people", "Target customers, and the early adopters among them.", "Segments"],
      ["cost", "bl", "Cost Structure", "tag", "Acquisition, delivery, people, tools. Add a monthly amount to each.", "Costs"],
      ["rev", "br", "Revenue Streams", "coins", "Revenue model, prices, lifetime value. Add a monthly amount to each.", "Revenue"],
    ],
    fill: ["problem", "segments", "uvp", "solution", "channels", "rev", "cost", "metrics", "advantage"],
  },
  vpc: {
    name: "Value Proposition Canvas",
    short: "Value Proposition",
    credit: "Value Proposition Canvas by Strategyzer AG (strategyzer.com).",
    blocks: [
      ["gc", "gc", "Gain Creators", "chart", "How exactly your offer creates the gains this customer wants.", "Gain creators"],
      ["ps", "ps", "Products & Services", "pkg", "What you offer that helps this customer get their jobs done.", "Products"],
      ["pr", "pr", "Pain Relievers", "pill", "How exactly your offer removes or eases specific pains.", "Pain relievers"],
      ["gains", "gains", "Gains", "smile", "Outcomes and benefits they want, expect or would love.", "Gains"],
      ["jobs", "jobs", "Customer Jobs", "list", "What they are trying to get done: functional, social, emotional.", "Jobs"],
      ["pains", "pains", "Pains", "frown", "What annoys them before, during and after the job.", "Pains"],
    ],
    fill: ["jobs", "pains", "gains", "ps", "pr", "gc"],
  },
  vp: {
    name: "Value Proposition",
    short: "Value proposition",
    credit: "Value Proposition Canvas by Strategyzer AG (strategyzer.com).",
    blocks: [
      ["gc", "gc", "Gain Creators", "chart", "How exactly your offer creates the gains this customer wants.", "Gain creators"],
      ["ps", "ps", "Products & Services", "pkg", "What you offer that helps this customer get their jobs done.", "Products"],
      ["pr", "pr", "Pain Relievers", "pill", "How exactly your offer removes or eases specific pains.", "Pain relievers"],
    ],
    fill: ["ps", "pr", "gc"],
  },
  cs: {
    name: "Customer Segment",
    short: "Customer segment",
    credit: "Value Proposition Canvas by Strategyzer AG (strategyzer.com).",
    blocks: [
      ["gains", "gains", "Gains", "smile", "Outcomes and benefits they want, expect or would love.", "Gains"],
      ["jobs", "jobs", "Customer Jobs", "list", "What they are trying to get done: functional, social, emotional.", "Jobs"],
      ["pains", "pains", "Pains", "frown", "What annoys them before, during and after the job.", "Pains"],
    ],
    fill: ["jobs", "pains", "gains"],
  },
};

const SCHEMA = new Set(["vpc", "vp", "cs"]);

export function isSchema(canvas) {
  return !!canvas && SCHEMA.has(canvas.template);
}

export const ACCENT = {
  l1: "#4cc9ff", l2: "#36d6c3", l3: "#8b9dff", c: "#ffd166",
  r1: "#ff9b54", r2: "#ff6fae", r3: "#b18cff", bl: "#ff6b6b", br: "#5ee38b",
  ps: "#ffd166", gc: "#5ee38b", pr: "#ff6b6b", gains: "#5ee38b", jobs: "#ff9b54", pains: "#ff6b6b",
  vm: "#ffd166", cp: "#ff9b54",
};

export const RECT = {
  ps: [3, 31, 27, 38],
  gc: [37, 3.5, 60, 31],
  pr: [37, 65.5, 60, 31],
  gains: [21, 11, 37.5, 30],
  jobs: [70.5, 31, 25, 38],
  pains: [21, 59, 37.5, 30],
};

export const blockOf = (tpl, key) => TPL[tpl].blocks.find((b) => b[0] === key);

const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);

export function normNote(id, d) {
  return {
    id,
    canvas: str(d.canvas, 200),
    block: str(d.block, 40),
    text: str(d.text, 2000),
    color: COLOR_KEYS.includes(d.color) ? d.color : "yellow",
    status: STATUS_KEYS.includes(d.status) ? d.status : "assumption",
    amount: num(d.amount),
    order: num(d.order) ?? (num(d.createdAt) ?? 0),
    createdBy: str(d.createdBy, 200) || null,
    updatedBy: str(d.updatedBy, 200) || null,
    createdAt: num(d.createdAt) ?? 0,
    updatedAt: num(d.updatedAt) ?? (num(d.createdAt) ?? 0),
  };
}

export function normCanvas(id, d) {
  const L = d.labels && typeof d.labels === "object" ? d.labels : {};
  const labels = {};
  for (const k of COLOR_KEYS) labels[k] = str(L[k], 40);
  return {
    id,
    title: str(d.title, 120) || "Untitled canvas",
    template: TPL[d.template] ? d.template : "bmc",
    currency: CURRENCIES.includes(d.currency) ? d.currency : "€",
    version: Math.max(1, Math.round(num(d.version) ?? 1)),
    labels,
    example: d.example === true,
    segment: str(d.segment, 120),
    parent: str(d.parent, 200) || null,
    createdBy: str(d.createdBy, 200) || null,
    createdAt: num(d.createdAt) ?? 0,
    updatedAt: num(d.updatedAt) ?? 0,
    updatedBy: str(d.updatedBy, 200) || null,
  };
}

const byOrder = (a, b) => a.order - b.order || a.createdAt - b.createdAt || (a.id < b.id ? -1 : 1);

export function notesOf(notes, canvasId) {
  return Object.values(notes).filter((n) => n.canvas === canvasId);
}

export function notesIn(notes, canvasId, block) {
  return notesOf(notes, canvasId).filter((n) => n.block === block).sort(byOrder);
}

export function pageRoot(canvas, canvases) {
  let current = canvas;
  const seen = new Set();
  while (current && isSchema(current) && !seen.has(current.id)) {
    seen.add(current.id);
    const parent = current.parent && canvases[current.parent];
    if (!parent) return null;
    current = parent;
  }
  return current || null;
}

export function childrenOf(id, canvases) {
  return Object.values(canvases)
    .filter((item) => isSchema(item) && item.parent === id)
    .sort((a, b) => a.createdAt - b.createdAt || (a.id < b.id ? -1 : 1));
}

export function pageLabel(canvas) {
  if (canvas.template === "cs" || canvas.template === "vp" || canvas.template === "vpc") {
    return canvas.segment || (canvas.template === "cs" ? "Customer segment" : "Value proposition");
  }
  if (canvas.template === "lean") return "Lean canvas";
  return "Business model";
}

export function endOrder(notes, canvasId, block) {
  return notesIn(notes, canvasId, block).reduce((m, n) => Math.max(m, n.order), 0) + 1;
}

export function lastTouch(canvas, notes) {
  let t = canvas.updatedAt || canvas.createdAt;
  for (const n of Object.values(notes)) {
    if (n.canvas === canvas.id && n.updatedAt > t) t = n.updatedAt;
  }
  return t;
}

export function sortedCanvases(canvases, notes) {
  return Object.values(canvases).sort((a, b) => lastTouch(b, notes) - lastTouch(a, notes));
}

export function moneyOf(canvas, notes) {
  let rev = 0, cost = 0, any = false, proven = 0;
  for (const n of notesOf(notes, canvas.id)) {
    if (n.amount == null || !(n.block in MONEY)) continue;
    any = true;
    if (n.status === "invalidated") continue;
    if (n.block === "rev") {
      rev += n.amount;
      if (n.status === "validated") proven += n.amount;
    } else cost += n.amount;
  }
  return { rev, cost, any, proven };
}

export function fmtMoney(v, cu, sign) {
  const a = Math.abs(v);
  const s = a.toLocaleString("en-GB", { maximumFractionDigits: a < 100 && a % 1 ? 2 : 0 });
  const pre = v < 0 ? "−" : sign && v > 0 ? "+" : "";
  return pre + (cu.length > 1 ? `${cu} ` : cu) + s;
}

export function parseAmount(raw) {
  let s = String(raw).replace(/[^\d.,-]/g, "");
  if (!s || !/\d/.test(s)) return null;
  const i = Math.max(s.lastIndexOf(","), s.lastIndexOf("."));
  let n;
  if (i < 0) n = Number(s);
  else {
    const tail = s.slice(i + 1);
    const both = s.includes(",") && s.includes(".");
    n = !both && tail.length === 3
      ? Number(s.replace(/[.,]/g, ""))
      : Number(`${s.slice(0, i).replace(/[.,]/g, "")}.${tail}`);
  }
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
}

export function ago(t, now = Date.now()) {
  if (!t || t < Date.UTC(2000, 0, 1)) return "–";
  const s = Math.max(0, (now - t) / 1000);
  if (s < 50) return "Just now";
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  const d = new Date(t);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: d.getFullYear() === new Date(now).getFullYear() ? undefined : "numeric",
  });
}

export function toMarkdown(canvas, notes) {
  const t = TPL[canvas.template];
  const m = moneyOf(canvas, notes);
  const L = [
    `# ${canvas.title}${isSchema(canvas) && canvas.segment ? ` · ${canvas.segment}` : ""}`,
    "",
    `${t.name} · version ${canvas.version} · updated ${new Date(lastTouch(canvas, notes) || Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`,
    "",
  ];
  const key = COLORS.filter(([k]) => canvas.labels[k]).map(([k, name]) => `${name}: ${canvas.labels[k]}`);
  if (key.length) L.push(`Colour key: ${key.join(" · ")}`, "");
  for (const block of t.fill) {
    const ns = notesIn(notes, canvas.id, block);
    let tot = 0, any = false;
    for (const n of ns) {
      if (n.amount != null) {
        any = true;
        if (n.status !== "invalidated") tot += n.amount;
      }
    }
    const title = blockOf(canvas.template, block)[2];
    L.push(`## ${title}${block in MONEY && any ? ` (${fmtMoney(tot, canvas.currency)} a month)` : ""}`, "");
    if (!ns.length) L.push("_Empty_");
    for (const n of ns) {
      L.push(`- ${n.text.replace(/\s*\n+\s*/g, " ")}`
        + (block in MONEY && n.amount != null ? ` · ${fmtMoney(n.amount, canvas.currency)}/mo` : "")
        + (canvas.labels[n.color] ? ` · ${canvas.labels[n.color]}` : "")
        + (n.status === "validated" ? " · ✓ validated" : n.status === "invalidated" ? " · ✗ invalidated" : ""));
    }
    L.push("");
  }
  if (m.any) {
    L.push(`**Net per month: ${fmtMoney(m.rev - m.cost, canvas.currency, true)}** (revenue ${fmtMoney(m.rev, canvas.currency)}, costs ${fmtMoney(m.cost, canvas.currency)}, invalidated notes left out)`, "");
  }
  return L.join("\n");
}

export function seedState() {
  const t = Date.now();
  const canvas = normCanvas("ex-canvas", {
    title: "Weekend coffee cart",
    template: "bmc",
    currency: "€",
    version: 1,
    example: true,
    labels: { blue: "Weekday", pink: "Weekend" },
    createdAt: t,
    updatedAt: t,
  });
  const rows = [
    ["cs", "Office workers within a ten-minute walk", "blue", "validated", null, 1],
    ["cs", "Saturday market crowd", "pink", "assumption", null, 2],
    ["vp", "Good coffee in under three minutes", "yellow", "validated", null, 1],
    ["vp", "Pastry from the bakery next door", "pink", "assumption", null, 2],
    ["ch", "Morning slot outside the station", "blue", "assumption", null, 1],
    ["ch", "Saturday stall on the market row", "pink", "validated", null, 2],
    ["cr", "Remember weekday regulars by name", "blue", "assumption", null, 1],
    ["cr", "Stamp card, the tenth coffee free", "yellow", "assumption", null, 2],
    ["rev", "Espresso and filter, about forty a day", "green", "validated", 3600, 1],
    ["rev", "Pastry add-on", "pink", "assumption", 640, 2],
    ["kr", "One reliable espresso machine", "yellow", "assumption", null, 1],
    ["kr", "Two people who can run the stall", "yellow", "assumption", null, 2],
    ["ka", "Pull the same shot every time", "yellow", "validated", null, 1],
    ["ka", "Pick up beans from the roaster", "yellow", "assumption", null, 2],
    ["kp", "Local roaster on thirty-day terms", "yellow", "validated", null, 1],
    ["kp", "Market organiser, seasonal pitch", "pink", "assumption", null, 2],
    ["cost", "Beans, milk and cups", "orange", "assumption", 1400, 1],
    ["cost", "Pitch fee", "orange", "assumption", 220, 2],
    ["cost", "Wages for two", "orange", "assumption", 1600, 3],
  ];
  const notes = {};
  rows.forEach((row, i) => {
    const id = `ex-${i + 1}`;
    notes[id] = normNote(id, {
      canvas: canvas.id,
      block: row[0],
      text: row[1],
      color: row[2],
      status: row[3],
      amount: row[4],
      order: row[5],
      createdAt: t,
      updatedAt: t,
    });
  });
  return { canvases: { [canvas.id]: canvas }, notes };
}
