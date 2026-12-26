import { COLOR_KEYS, MONEY, TPL, blockOf, childrenOf, fmtMoney, moneyOf, notesIn, notesOf } from "./model.js";

const PAIR = {
  ch: "cs", cr: "cs", rev: "vp", vp: "cs", cs: "vp", cost: "ka", ka: "vp", kr: "ka", kp: "ka",
  problem: "segments", solution: "problem", channels: "segments", segments: "problem",
  uvp: "segments", metrics: "solution", advantage: "uvp",
  jobs: "pains", pains: "jobs", gains: "jobs", ps: "jobs", pr: "pains", gc: "gains",
};

const clip = (text, n = 12) => String(text || "").replace(/\s+/g, " ").trim().split(" ").slice(0, n).join(" ");

export function canvasBrief(canvas, canvases, notes) {
  const pages = [canvas, ...childrenOf(canvas.id, canvases)];
  const lines = [];
  const m = moneyOf(canvas, notes);
  if (m.any) lines.push(`Monthly totals, invalidated notes left out: revenue ${fmtMoney(m.rev, canvas.currency)}, costs ${fmtMoney(m.cost, canvas.currency)}, net ${fmtMoney(m.rev - m.cost, canvas.currency, true)}. ${m.rev ? Math.round((m.proven / m.rev) * 100) : 0}% of revenue is validated.`);
  for (const page of pages) {
    const tpl = TPL[page.template];
    if (!tpl) continue;
    lines.push("", `# ${page.title}${page.segment ? ` · ${page.segment}` : ""} (${tpl.short})`);
    for (const key of tpl.fill) {
      const block = blockOf(page.template, key);
      const items = notesIn(notes, page.id, key);
      lines.push(`[${block[2]}]`);
      if (!items.length) lines.push("(empty)");
      for (const n of items) {
        lines.push(`- ${n.id} | ${n.color}${page.labels[n.color] ? ` (${page.labels[n.color]})` : ""} | ${n.status}${key in MONEY && n.amount != null ? ` | ${fmtMoney(n.amount, page.currency)} a month` : ""} | ${n.text.replace(/\s+/g, " ").slice(0, 300)}`);
      }
    }
  }
  return lines.join("\n").slice(0, 60000);
}

export function localSuggest(canvas, notes, block) {
  const info = blockOf(canvas.template, block);
  const mine = notesIn(notes, canvas.id, block);
  const source = PAIR[block] ? notesIn(notes, canvas.id, PAIR[block]) : [];
  const out = [];
  for (const item of source) {
    if (out.length >= 3) break;
    const lead = clip(item.text, 8).toLowerCase();
    if (mine.some((n) => n.text.toLowerCase().includes(lead.slice(0, 18)))) continue;
    const text = block in MONEY
      ? clip(`${clip(item.text, 6)}, amount still to test`, 12)
      : clip(`${clip(item.text, 7)}`, 12);
    if (!text || mine.some((n) => n.text.toLowerCase() === text.toLowerCase())) continue;
    out.push({ text, color: COLOR_KEYS.includes(item.color) ? item.color : "yellow" });
  }
  if (!out.length && !mine.length) out.push({ text: clip(info[4], 12), color: "yellow" });
  return out.slice(0, 3);
}

export function localReview(canvas, canvases, notes) {
  const findings = [];
  const tpl = TPL[canvas.template];
  const mine = notesOf(notes, canvas.id);
  for (const key of tpl.fill) {
    if (notesIn(notes, canvas.id, key).length) continue;
    const block = blockOf(canvas.template, key);
    findings.push({
      title: `${block[2]} is empty`,
      detail: block[4],
      test: "Write the one note you are most sure of.",
      notes: [],
    });
  }
  const risky = mine.filter((n) => n.status === "assumption" && ["rev", "cs", "vp", "segments", "uvp", "problem"].includes(n.block));
  if (risky.length) {
    findings.push({
      title: "The model leans on untested notes",
      detail: `${risky.length} assumption${risky.length === 1 ? "" : "s"} sit in the blocks this model depends on.`,
      test: "Test the largest one this week, with the cheapest check that could prove it wrong.",
      notes: risky.slice(0, 6).map((n) => n.id),
    });
  }
  const m = moneyOf(canvas, notes);
  if (m.any && m.rev < m.cost) {
    findings.push({
      title: "Costs are higher than revenue",
      detail: `Net is ${fmtMoney(m.rev - m.cost, canvas.currency, true)} a month, invalidated notes left out.`,
      test: "Cut one cost, or name the revenue that covers it.",
      notes: mine.filter((n) => n.block === "cost" || n.block === "rev").map((n) => n.id).slice(0, 8),
    });
  }
  if (m.rev && m.proven / m.rev < 0.5) {
    findings.push({
      title: "Most revenue is still a guess",
      detail: `Only ${Math.round((m.proven / m.rev) * 100)}% of monthly revenue is validated.`,
      test: "Validate the largest untested revenue note first.",
      notes: mine.filter((n) => n.block === "rev" && n.status !== "validated").map((n) => n.id),
    });
  }
  for (const segment of [...new Set(childrenOf(canvas.id, canvases).map((p) => p.segment).filter(Boolean))]) {
    const customer = childrenOf(canvas.id, canvases).find((p) => p.template === "cs" && p.segment === segment);
    const offer = childrenOf(canvas.id, canvases).find((p) => (p.template === "vp" || p.template === "vpc") && p.segment === segment);
    if (!customer || !offer) continue;
    const pains = notesIn(notes, customer.id, "pains");
    const relievers = notesIn(notes, offer.id, "pr");
    const gains = notesIn(notes, customer.id, "gains");
    const creators = notesIn(notes, offer.id, "gc");
    if (pains.length && !relievers.length) {
      findings.push({
        title: `${segment} has pains with no relief`,
        detail: "The customer named pains, and the offer does not answer them yet.",
        test: "Write one pain reliever for the sharpest pain.",
        notes: pains.map((n) => n.id),
      });
    }
    if (gains.length && !creators.length) {
      findings.push({
        title: `${segment} has gains with no creator`,
        detail: "The customer named gains the offer does not create yet.",
        test: "Write one gain creator for the gain they would pay for.",
        notes: gains.map((n) => n.id),
      });
    }
  }
  const kept = findings.slice(0, 5);
  return {
    verdict: kept.length ? kept[0].title : "Nothing urgent. The blocks that are filled hang together.",
    findings: kept,
  };
}

export function localAsk(canvas, canvases, notes, question) {
  const q = question.toLowerCase();
  const m = moneyOf(canvas, notes);
  if (/net|revenue|cost|profit|money|price/.test(q) && m.any) {
    const streams = notesIn(notes, canvas.id, "rev").filter((n) => n.status !== "invalidated" && n.amount != null);
    const list = streams.map((n) => `${clip(n.text, 6)} ${fmtMoney(n.amount, canvas.currency)}`).join(", ");
    return `Revenue is ${fmtMoney(m.rev, canvas.currency)} a month and costs are ${fmtMoney(m.cost, canvas.currency)}, so the net is ${fmtMoney(m.rev - m.cost, canvas.currency, true)}. ${m.rev ? Math.round((m.proven / m.rev) * 100) : 0}% of that revenue is validated.${list ? ` Streams: ${list}.` : ""}`;
  }
  if (/segment|who|customer|first/.test(q)) {
    const people = notesIn(notes, canvas.id, canvas.template === "lean" ? "segments" : "cs");
    if (!people.length) return "No customer is named yet. Start with the one you could talk to this week.";
    const labels = canvas.labels || {};
    const ranked = [...people].sort((a, b) => (b.status === "validated") - (a.status === "validated"));
    return `Named customers: ${ranked.map((n) => `${n.text}${n.status === "validated" ? " (validated)" : ""}${labels[n.color] ? `, ${labels[n.color]}` : ""}`).join("; ")}. Serve the validated one first. If none is validated, pick the one you can reach without a new channel.`;
  }
  const review = localReview(canvas, canvases, notes);
  return `${review.verdict} ${review.findings.slice(0, 2).map((f) => f.detail).join(" ")}`.trim();
}

let samplePromise = null;
export function claudeSample() {
  const host = typeof window !== "undefined" ? window.claude : null;
  if (!host || typeof host.use !== "function") return Promise.resolve(null);
  if (!samplePromise) {
    samplePromise = host.use("sample").then((sample) => (typeof sample === "function" ? sample : null)).catch(() => null);
  }
  return samplePromise;
}

function takeNotes(raw) {
  const list = Array.isArray(raw?.notes) ? raw.notes : Array.isArray(raw) ? raw : [];
  return list.slice(0, 4).map((item) => ({
    text: String(item?.text || "").trim().slice(0, 200),
    color: COLOR_KEYS.includes(item?.color) ? item.color : "yellow",
  })).filter((item) => item.text);
}

export async function suggestNotes(canvas, canvases, notes, block, signal) {
  const sample = await claudeSample();
  if (!sample?.json) return { notes: localSuggest(canvas, notes, block), source: "local" };
  const info = blockOf(canvas.template, block);
  const prompt = `You are helping fill in a ${TPL[canvas.template].name} for "${canvas.title}"${canvas.segment ? `, for the customer segment "${canvas.segment}"` : ""}.

The canvas so far:
${canvasBrief(canvas, canvases, notes)}

Suggest 3 new sticky notes for the "${info[2]}" block (${info[4]}).
Each note is at most 12 words, concrete and specific to this business, and does not repeat an existing note.
Reply with only JSON like {"notes":[{"text":"...","color":"yellow"}]}.`;
  try {
    const res = await sample.json(prompt, { modelTier: "quick", signal, cache: false });
    const list = takeNotes(res);
    return { notes: list.length ? list : localSuggest(canvas, notes, block), source: "claude" };
  } catch (error) {
    if (error?.name === "AbortError" || error?.code === "cancelled") throw error;
    return { notes: localSuggest(canvas, notes, block), source: "local" };
  }
}

export async function reviewCanvas(canvas, canvases, notes, signal) {
  const sample = await claudeSample();
  if (!sample?.json) return { ...localReview(canvas, canvases, notes), source: "local" };
  const fit = canvas.template === "vp" || canvas.template === "cs" || canvas.template === "vpc";
  const focus = fit
    ? "Check the fit between the offer and the customer. Find the issues that matter most: pains with no pain reliever, gains with no gain creator, and jobs no product supports."
    : "Find the issues that matter most: gaps, risky untested assumptions, numbers that do not add up, and contradictions between blocks.";
  const prompt = `Act as a practical business coach reviewing this ${TPL[canvas.template].name} for "${canvas.title}".

${canvasBrief(canvas, canvases, notes)}

${focus}
Reply with only JSON like {"verdict":"one sentence","findings":[{"title":"at most 8 words","detail":"at most 35 words","test":"at most 25 words","notes":["note ids"]}]}.`;
  try {
    const res = await sample.json(prompt, { signal, cache: false });
    const findings = Array.isArray(res?.findings) ? res.findings.slice(0, 6).map((f) => ({
      title: String(f.title || "Finding").slice(0, 120),
      detail: String(f.detail || "").slice(0, 500),
      test: String(f.test || "").slice(0, 400),
      notes: (Array.isArray(f.notes) ? f.notes : []).map(String),
    })) : [];
    if (!findings.length && !res?.verdict) return { ...localReview(canvas, canvases, notes), source: "local" };
    return { verdict: String(res?.verdict || "").slice(0, 300), findings, source: "claude" };
  } catch (error) {
    if (error?.name === "AbortError" || error?.code === "cancelled") throw error;
    return { ...localReview(canvas, canvases, notes), source: "local" };
  }
}

export async function askCanvas(canvas, canvases, notes, question, signal, onText) {
  const sample = await claudeSample();
  if (typeof sample !== "function") {
    const text = localAsk(canvas, canvases, notes, question);
    onText?.(text);
    return { text, source: "local" };
  }
  let text = "";
  await sample(`You are a practical business coach. Answer the question about this ${TPL[canvas.template].name} for "${canvas.title}" in plain text, under 160 words, with no headings and no markdown symbols.

${canvasBrief(canvas, canvases, notes)}

Question: ${question.slice(0, 600)}`, {
    signal,
    cache: false,
    onText: ({ text: next }) => { text = next; onText?.(next); },
  });
  if (!text) text = localAsk(canvas, canvases, notes, question);
  return { text, source: "claude" };
}
