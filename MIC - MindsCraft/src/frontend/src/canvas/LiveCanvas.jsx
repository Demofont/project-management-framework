import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Icon } from "./icons.jsx";
import {
  ACCENT, COLORS, CURRENCIES, MONEY, RECT, STATUSES, TPL,
  ago, blockOf, childrenOf, endOrder, fmtMoney, isSchema, moneyOf, notesIn, notesOf, pageLabel, pageRoot, parseAmount, sortedCanvases, toMarkdown,
} from "./model.js";
import { CanvasProvider, useCanvas } from "./store.jsx";
import { askCanvas, reviewCanvas, suggestNotes } from "./assistant.js";
import "./canvas.css";

const POINTS = {
  cs: [["jobs", "Jobs"], ["pains", "Pains"], ["gains", "Gains"]],
  vp: [["ps", "Products & services"], ["gc", "Gain creators"], ["pr", "Pain relievers"]],
  vpc: [["jobs", "Jobs"], ["pains", "Pains"], ["gains", "Gains"], ["ps", "Products & services"], ["gc", "Gain creators"], ["pr", "Pain relievers"]],
};

function noteMatch(note, focus, query) {
  const q = query.trim().toLowerCase();
  let match = true;
  if (focus?.kind === "color") match = note.color === focus.value;
  else if (focus?.kind === "status") match = note.status === focus.value;
  else if (focus?.kind === "ids") match = focus.value.includes(note.id);
  if (match && q) match = note.text.toLowerCase().includes(q);
  const active = !!(focus || q);
  return { dim: active && !match, hl: focus?.kind === "ids" && match };
}

function NoteFace({ note, canvas }) {
  return (
    <>
      <div className="txt">{note.text}</div>
      {note.status !== "assumption" && (
        <i className={`stc ${note.status === "validated" ? "ok" : "bad"}`} title={note.status === "validated" ? "Validated" : "Invalidated"}>
          <Icon name={note.status === "validated" ? "check" : "x"} />
        </i>
      )}
      {note.amount != null && note.block in MONEY && <div className="amt">{fmtMoney(note.amount, canvas.currency)}/mo</div>}
    </>
  );
}

function NoteEditor({ canvas, note, block, seedColor, draftRef, onCommit, onCancel, onDelete }) {
  const initial = note || { text: "", color: seedColor || "yellow", status: "assumption", amount: null, block };
  const [text, setText] = useState(initial.text);
  const [color, setColor] = useState(initial.color);
  const [status, setStatus] = useState(initial.status);
  const [amountText, setAmountText] = useState(initial.amount == null ? "" : String(initial.amount));
  const [move, setMove] = useState(initial.block);
  const taRef = useRef(null);
  const tpl = TPL[canvas.template];

  const publish = (next) => { draftRef.current = next; };
  const draft = (over = {}) => ({
    text, color, status, block: move,
    amount: parseAmount(amountText),
    ta: taRef,
    ...over,
  });
  publish(draft());

  useLayoutEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(ta.value.length, ta.value.length);
  }, []);

  const autosize = (el) => {
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  return (
    <article
      className={`note editing c-${color}`}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) onCommit(); }}
      onKeyDown={(e) => {
        if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); onCancel(); }
        else if (e.key === "Enter" && !e.shiftKey && !e.isComposing && (e.target.classList.contains("ta") || e.target.classList.contains("amt-in"))) {
          e.preventDefault();
          onCommit({ chain: !note });
        }
      }}
    >
      <textarea
        ref={taRef}
        className="ta"
        rows={2}
        maxLength={400}
        placeholder="Write a short note"
        aria-label="Note text"
        value={text}
        onChange={(e) => { setText(e.target.value); autosize(e.target); publish(draft({ text: e.target.value })); }}
      />
      <div className="tools">
        <div className="sws" role="group" aria-label="Colour">
          {COLORS.map(([k, name]) => (
            <button
              key={k}
              type="button"
              className={`sw c-${k}${k === color ? " on" : ""}`}
              aria-pressed={k === color}
              title={canvas.labels[k] || name}
              aria-label={canvas.labels[k] ? `${name}: ${canvas.labels[k]}` : name}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => { setColor(k); publish(draft({ color: k })); }}
            />
          ))}
        </div>
        <div className="seg" role="group" aria-label="Status">
          {STATUSES.map(([k, name, icon]) => (
            <button
              key={k}
              type="button"
              className={`sb${k === status ? " on" : ""}`}
              data-status={k}
              aria-pressed={k === status}
              title={name}
              aria-label={name}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => { setStatus(k); publish(draft({ status: k })); }}
            >
              <Icon name={icon} />
            </button>
          ))}
          <span className="stl">{STATUSES.find((s) => s[0] === status)[1]}</span>
        </div>
        <label className="amtin" hidden={!(move in MONEY)}>
          <span>{canvas.currency}</span>
          <input
            className="amt-in"
            type="text"
            inputMode="decimal"
            placeholder="0"
            aria-label="Amount per month"
            autoComplete="off"
            value={amountText}
            onChange={(e) => { setAmountText(e.target.value); publish(draft({ amount: parseAmount(e.target.value), amountText: e.target.value })); }}
          />
          <span>/mo</span>
        </label>
        <select
          className="mv"
          aria-label="Block"
          value={move}
          onChange={(e) => { setMove(e.target.value); publish(draft({ block: e.target.value })); }}
        >
          {tpl.fill.map((k) => <option key={k} value={k}>{blockOf(canvas.template, k)[2]}</option>)}
        </select>
        <span className="sp" />
        <button type="button" className="ib" title="Delete note" aria-label="Delete note" onMouseDown={(e) => e.preventDefault()} onClick={onDelete}>
          <Icon name="trash" />
        </button>
        <button type="button" className="done" onMouseDown={(e) => e.preventDefault()} onClick={() => onCommit({ refocus: true })}>Done</button>
      </div>
    </article>
  );
}

function LiveCanvas() {
  const api = useCanvas();
  const {
    canvases, notes, cur, ready, past, toast, setCur, addNote, patchNote, removeNote,
    addCanvas, patchCanvas, dropCanvas, dupCanvas, dismissToast, showToast,
  } = api;
  const canvas = canvases[cur] || null;
  const navigate = useNavigate();
  const canvasId = useParams().canvasId || "";

  const [edit, setEdit] = useState(null);
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState(null);
  const [pop, setPop] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [title, setTitle] = useState(canvas?.title || "");
  const [segment, setSegment] = useState(canvas?.segment || "");
  const [dragUi, setDragUi] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [drawer, setDrawer] = useState(false);
  const [question, setQuestion] = useState("");
  const [askBusy, setAskBusy] = useState(false);
  const [askView, setAskView] = useState(null);
  const [ghosts, setGhosts] = useState({});
  const [busyBlock, setBusyBlock] = useState(null);
  const askCtl = useRef(null);
  const blockCtl = useRef(null);

  const editRef = useRef(edit);
  const draftRef = useRef(null);
  const dragRef = useRef(null);
  const floatRef = useRef(null);
  const boardRef = useRef(null);
  const topRef = useRef(null);
  const searchRef = useRef(null);
  const titleFocus = useRef(false);
  const skipTitle = useRef(false);
  const segFocus = useRef(false);
  const skipSeg = useRef(false);
  const skipNav = useRef(false);
  const beginDragRef = useRef(null);
  const bag = useRef({});
  editRef.current = edit;
  bag.current = { notes, cur, canvases, query, focus, pop, api, drawer };

  useEffect(() => {
    document.title = canvas ? `${canvas.title} · Live Business Canvas` : "Live Business Canvas";
  }, [canvas]);

  useEffect(() => {
    if (!titleFocus.current) setTitle(canvas?.title || "");
  }, [canvas?.id, canvas?.title]);

  useEffect(() => {
    if (!segFocus.current) setSegment(canvas?.segment || "");
  }, [canvas?.id, canvas?.segment]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = toast.t;
    const timer = setTimeout(() => dismissToast(t), toast.withUndo ? 6500 : 3200);
    return () => clearTimeout(timer);
  }, [toast, dismissToast]);

  useLayoutEffect(() => {
    const el = topRef.current;
    if (!el) return undefined;
    const apply = () => el.parentElement?.style.setProperty("--top", `${el.offsetHeight}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [canvas?.id, canvas?.title, canvas?.example]);

  useEffect(() => {
    if (!ready || !canvasId || !bag.current.canvases[canvasId] || canvasId === bag.current.cur) return;
    skipNav.current = true;
    bag.current.commit?.();
    setCur(canvasId);
  }, [canvasId, setCur, ready]);

  useEffect(() => {
    if (!ready) return;
    if (skipNav.current) { skipNav.current = false; return; }
    if (cur && canvasId !== cur) navigate(`/canvas/${encodeURIComponent(cur)}`, { replace: true });
    if (!cur && canvasId) navigate("/canvas", { replace: true });
  }, [cur, canvasId, navigate, ready]);

  const cancelEdit = () => {
    editRef.current = null;
    draftRef.current = null;
    setEdit(null);
  };

  const commitEdit = ({ chain = false, refocus = false } = {}) => {
    const current = editRef.current;
    if (!current) return;
    const d = draftRef.current;
    editRef.current = null;
    if (!d) { setEdit(null); return; }
    const text = (d.ta?.current?.value ?? d.text ?? "").trim().slice(0, 400);
    const fields = { text, color: d.color, status: d.status, amount: d.amount, block: d.block };
    if (!current.id) {
      if (text) addNote(fields.block, fields);
      if (chain && text) {
        const next = { id: null, block: fields.block, seq: Date.now(), color: bag.current.focus?.kind === "color" ? bag.current.focus.value : "yellow" };
        editRef.current = next;
        setEdit(next);
      } else setEdit(null);
      return;
    }
    if (!text) { removeNote(current.id); setEdit(null); return; }
    const orig = bag.current.notes[current.id];
    if (orig) {
      const patch = {};
      for (const k of ["text", "color", "status", "amount", "block"]) if (fields[k] !== orig[k]) patch[k] = fields[k];
      if ("block" in patch) patch.order = endOrder(bag.current.notes, orig.canvas, fields.block);
      if (Object.keys(patch).length) patchNote(current.id, patch, "block" in patch ? "Move note" : "Edit note");
    }
    setEdit(null);
    if (refocus) requestAnimationFrame(() => document.querySelector(`[data-id="${CSS.escape(current.id)}"]`)?.focus());
  };
  bag.current.commit = commitEdit;

  const startEdit = (id, block, color) => {
    if (!bag.current.cur) return;
    if (editRef.current?.id && id && editRef.current.id === id) return;
    if (editRef.current) commitEdit();
    const note = id ? bag.current.notes[id] : null;
    if (id && !note) return;
    const next = {
      id: id || null,
      block: note ? note.block : block,
      seq: Date.now(),
      color: color || (bag.current.focus?.kind === "color" ? bag.current.focus.value : "yellow"),
    };
    editRef.current = next;
    setEdit(next);
  };
  bag.current.startEdit = startEdit;

  const doUndo = () => {
    if (editRef.current) { cancelEdit(); return; }
    api.undo();
  };

  useEffect(() => {
    setGhosts({});
    setBusyBlock(null);
    blockCtl.current?.abort();
  }, [canvas?.id]);

  const suggestBlock = async (block) => {
    if (!canvas) return;
    if (busyBlock === block) { blockCtl.current?.abort(); return; }
    const ctl = new AbortController();
    blockCtl.current = ctl;
    setBusyBlock(block);
    try {
      const res = await suggestNotes(canvas, canvases, notes, block, ctl.signal);
      if (ctl.signal.aborted) return;
      const next = res.notes.map((item) => ({ ...item, id: `${block}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` }));
      setGhosts((prev) => ({ ...prev, [block]: [...(prev[block] || []), ...next] }));
      if (!next.length) showToast("No suggestions came back. Try again.");
    } catch (error) {
      if (error?.name !== "AbortError" && error?.code !== "cancelled") showToast("Could not suggest notes. Try again.");
    } finally {
      if (blockCtl.current === ctl) { blockCtl.current = null; setBusyBlock(null); }
    }
  };

  const acceptGhost = (block, ghost) => {
    addNote(block, { text: ghost.text, color: ghost.color, status: "assumption" });
    setGhosts((prev) => ({ ...prev, [block]: (prev[block] || []).filter((item) => item.id !== ghost.id) }));
  };
  const dismissGhost = (block, ghost) => {
    setGhosts((prev) => ({ ...prev, [block]: (prev[block] || []).filter((item) => item.id !== ghost.id) }));
  };

  const runAsk = async (kind) => {
    if (!canvas || askBusy) return;
    const q = question.trim();
    if (kind === "ask" && !q) return;
    askCtl.current?.abort();
    const ctl = new AbortController();
    askCtl.current = ctl;
    setAskBusy(true);
    setAskView(kind === "stress" ? { status: "Reading the canvas…" } : { status: "Thinking…", question: q });
    try {
      if (kind === "stress") {
        const res = await reviewCanvas(canvas, canvases, notes, ctl.signal);
        if (!ctl.signal.aborted) setAskView({ verdict: res.verdict, findings: res.findings, source: res.source });
      } else {
        await askCanvas(canvas, canvases, notes, q, ctl.signal, (text) => {
          if (!ctl.signal.aborted) setAskView({ question: q, answer: text });
        });
      }
    } catch (error) {
      if (error?.name !== "AbortError" && error?.code !== "cancelled") setAskView({ error: "Could not finish that. Try again." });
    } finally {
      if (askCtl.current === ctl) { askCtl.current = null; setAskBusy(false); }
    }
  };

  useEffect(() => {
    const onDown = (e) => {
      if (editRef.current && !e.target.closest?.(".note.editing, .scrim, .sheet, .toast")) bag.current.commit?.();
      if (!e.target.closest?.(".menu-wrap")) setPop(null);
    };
    const onKey = (e) => {
      const typing = e.target.closest?.("input,textarea,select,[contenteditable]");
      if (document.querySelector(".canvas-root .scrim")) {
        if (e.key === "Escape") setDialog(null);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "z" && !typing) {
        e.preventDefault();
        if (editRef.current) cancelEdit();
        else bag.current.api.undo();
      } else if (e.key === "Escape") {
        if (bag.current.pop) setPop(null);
        else if (bag.current.drawer) setDrawer(false);
        else if (bag.current.focus || bag.current.query) { setFocus(null); setQuery(""); }
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const indexInBlock = (blk, x, y, dragId) => {
      const kids = [...blk.querySelectorAll(".note[data-id]")].filter((el) => el.dataset.id !== dragId);
      for (let i = 0; i < kids.length; i += 1) {
        const r = kids[i].getBoundingClientRect();
        if (y < r.top || (y <= r.bottom && x < r.left + r.width / 2)) return i;
      }
      return kids.length;
    };
    const beginDrag = (session) => {
      if (dragRef.current !== session || session.dead) return;
      const el = session.el?.isConnected ? session.el : document.querySelector(`[data-id="${CSS.escape(session.id)}"]`);
      if (!el) { dragRef.current = null; return; }
      const note = bag.current.notes[session.id];
      if (!note) { dragRef.current = null; return; }
      const r = el.getBoundingClientRect();
      session.on = true;
      session.dx = session.x0 - r.left;
      session.dy = session.y0 - r.top;
      session.w = r.width;
      session.h = r.height;
      const full = notesIn(bag.current.notes, note.canvas, note.block);
      session.block = note.block;
      session.index = Math.max(0, full.findIndex((n) => n.id === session.id));
      setDragUi({ id: session.id, block: session.block, index: session.index, w: r.width, h: r.height });
      if (!session.raf) session.raf = requestAnimationFrame(function loop() {
        const s = dragRef.current;
        if (!s?.on) return;
        const m = 64;
        const dy = s.y < m ? -(m - s.y) / 3 : s.y > window.innerHeight - m ? (s.y - window.innerHeight + m) / 3 : 0;
        if (dy) window.scrollBy(0, dy);
        s.raf = requestAnimationFrame(loop);
      });
    };
    beginDragRef.current = beginDrag;
    const onMove = (e) => {
      const s = dragRef.current;
      if (!s || e.pointerId !== s.pid) return;
      s.x = e.clientX;
      s.y = e.clientY;
      if (!s.on) {
        const dist = Math.hypot(e.clientX - s.x0, e.clientY - s.y0);
        if (s.touch) {
          if (dist > 10) { clearTimeout(s.timer); s.dead = true; }
          return;
        }
        if (dist < 6) return;
        beginDrag(s);
        if (!s.on) return;
      }
      if (floatRef.current) {
        floatRef.current.style.transform = `translate(${e.clientX - s.dx}px,${e.clientY - s.dy}px) rotate(1.5deg)`;
      }
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const blk = hit?.closest?.(".blk");
      if (!blk || !boardRef.current?.contains(blk)) return;
      const block = blk.dataset.b;
      const index = indexInBlock(blk, e.clientX, e.clientY, s.id);
      if (s.block !== block || s.index !== index) {
        s.block = block;
        s.index = index;
        setDragUi((u) => (u ? { ...u, block, index } : u));
      }
    };
    const finish = (commit) => {
      const s = dragRef.current;
      dragRef.current = null;
      clearTimeout(s?.timer);
      cancelAnimationFrame(s?.raf);
      if (!s?.on) return;
      setDragUi(null);
      if (!commit) return;
      const note = bag.current.notes[s.id];
      if (!note || !s.block) return;
      const inBlock = notesIn(bag.current.notes, note.canvas, s.block);
      const others = inBlock.filter((n) => n.id !== note.id);
      const at = Math.max(0, Math.min(s.index ?? 0, others.length));
      const currentAt = inBlock.findIndex((n) => n.id === note.id);
      if (s.block === note.block && currentAt === at) return;
      const po = at > 0 ? others[at - 1].order : null;
      const no = at < others.length ? others[at].order : null;
      const order = po != null && no != null ? (po + no) / 2 : po != null ? po + 1 : no != null ? no - 1 : 1;
      bag.current.api.patchNote(note.id, { block: s.block, order }, s.block === note.block ? "Reorder note" : "Move note");
    };
    const onUp = (e) => {
      const s = dragRef.current;
      if (!s || e.pointerId !== s.pid) return;
      const was = s.on;
      const dead = s.dead;
      const id = s.id;
      finish(true);
      if (!was && !dead) bag.current.startEdit(id);
    };
    const onCancel = (e) => {
      const s = dragRef.current;
      if (!s || e.pointerId !== s.pid) return;
      finish(false);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
  }, []);

  useLayoutEffect(() => {
    const s = dragRef.current;
    if (!s?.on || !floatRef.current) return;
    floatRef.current.style.transform = `translate(${s.x - s.dx}px,${s.y - s.dy}px) rotate(1.5deg)`;
  }, [dragUi]);

  const onNotePointerDown = (e, note) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target.closest("button,input,textarea,select,a")) return;
    if (editRef.current) return;
    const session = {
      id: note.id, el: e.currentTarget, x0: e.clientX, y0: e.clientY,
      x: e.clientX, y: e.clientY, pid: e.pointerId, on: false, touch: e.pointerType !== "mouse",
    };
    dragRef.current = session;
    if (session.touch) session.timer = setTimeout(() => beginDragRef.current?.(session), 380);
  };

  const openNew = (template = "bmc") => {
    commitEdit();
    setPop(null);
    setDialog({ type: "new", template, title: "" });
  };
  const openSettings = () => {
    if (!canvas) return;
    commitEdit();
    setPop(null);
    setDialog({
      type: "settings",
      title: canvas.title,
      currency: canvas.currency,
      labels: { ...canvas.labels },
    });
  };
  const askDelete = () => {
    if (!canvas) return;
    commitEdit();
    setPop(null);
    setDialog({ type: "delete" });
  };

  const commitTitleFrom = (value) => {
    if (!canvas) return;
    const v = value.trim().slice(0, 80);
    if (v && v !== canvas.title) patchCanvas(canvas.id, { title: v }, "Rename canvas");
    else setTitle(canvas.title);
  };

  const commitSegmentFrom = (value) => {
    if (!isSchema(canvas)) return;
    const v = value.trim().slice(0, 120);
    if (v !== canvas.segment) patchCanvas(canvas.id, { segment: v }, "Rename segment");
    else setSegment(canvas.segment || "");
  };

  const schemaHost = (template) => {
    if (!canvas || (template !== "vp" && template !== "cs")) return null;
    if (canvas.template === "bmc" || canvas.template === "lean" || canvas.template === "vp" || canvas.template === "vpc") return canvas;
    return pageRoot(canvas, canvases);
  };

  const createNew = (template, rawTitle) => {
    const key = TPL[template] ? template : "bmc";
    const host = key === "vp" || key === "cs" ? schemaHost(key) : null;
    const name = (rawTitle || "").trim().slice(0, 80) || (host ? host.title : "Untitled canvas");
    addCanvas(key, name, host ? { parent: host.id, segment: "" } : {});
  };

  const addSchemaPage = (template) => {
    const host = schemaHost(template);
    if (!host) return;
    commitEdit();
    addCanvas(template, host.title, { parent: host.id, segment: "" });
  };

  const copyMarkdown = async () => {
    if (!canvas) return;
    const md = toMarkdown(canvas, notes);
    try {
      await navigator.clipboard.writeText(md);
      showToast("Markdown copied");
    } catch {
      showToast("Copying is blocked here. Try Download instead.");
    }
  };
  const downloadMarkdown = () => {
    if (!canvas) return;
    const md = toMarkdown(canvas, notes);
    const name = `${(canvas.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "canvas")}.md`;
    const blob = new Blob([md], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast(`Saved ${name}`);
  };

  const templateKey = canvas?.template || "bmc";
  const tpl = TPL[templateKey];
  const chain = [];
  if (canvas) {
    const seen = new Set();
    let cursor = canvas;
    const stack = [];
    while (cursor && !seen.has(cursor.id)) {
      seen.add(cursor.id);
      stack.push(cursor);
      cursor = cursor.parent && canvases[cursor.parent];
    }
    chain.push(...stack.reverse());
  }
  const subs = canvas ? childrenOf(canvas.id, canvases) : [];
  const pages = [...chain, ...subs.filter((item) => !chain.some((entry) => entry.id === item.id))];
  const menuRoots = sortedCanvases(canvases, notes).filter((item) => !isSchema(item) || !(item.parent && canvases[item.parent]));
  const pageIcon = (template) => (template === "cs" ? "person" : template === "vp" || template === "vpc" ? "gift" : "grid");
  const schemaTail = isSchema(canvas) ? ` · ${canvas.segment || (canvas.template === "cs" ? "Customer segment" : "Value proposition")}` : "";
  const money = canvas ? moneyOf(canvas, notes) : null;
  const net = money ? money.rev - money.cost : 0;
  const mine = canvas ? notesOf(notes, canvas.id) : [];
  const colorCount = {};
  const statusCount = {};
  for (const n of mine) {
    colorCount[n.color] = (colorCount[n.color] || 0) + 1;
    statusCount[n.status] = (statusCount[n.status] || 0) + 1;
  }
  const dragged = dragUi ? notes[dragUi.id] : null;

  const go = (id) => {
    commitEdit();
    setPop(null);
    setFocus(null);
    setCur(id);
  };

  if (!ready) {
    return (
      <div className="canvas-root">
        <div className="canvas-app">
          <p className="credit">Loading canvases…</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`canvas-root${dragUi ? " dragging" : ""}${drawer ? " dr" : ""}`}>
      <div className="canvas-app">
        <div ref={topRef}>
          <header className="bar">
            <Link to="/" className="btn ghost">Apps</Link>
            <div className="menu-wrap">
              <button type="button" className="btn cv" aria-haspopup="true" aria-expanded={pop === "cv"} onClick={() => setPop((p) => (p === "cv" ? null : "cv"))}>
                <Icon name="canvas" />
                <span>{canvas ? `${canvas.title}${schemaTail}${canvas.version > 1 ? ` · v${canvas.version}` : ""}` : "No canvas"}</span>
                <Icon name="chev" className="i chev" />
              </button>
              {pop === "cv" && (
                <div className="pop" role="menu">
                  <div className="pop-h">Canvases</div>
                  {menuRoots.map((item) => {
                    const branch = (node, depth) => (
                      <div key={node.id} className="grp">
                        <button type="button" role="menuitemradio" className={depth ? "sub" : undefined} style={depth > 1 ? { paddingLeft: 16 + depth * 14 } : undefined} aria-checked={node.id === cur} onClick={() => go(node.id)}>
                          <span className="pt"><b>{depth ? pageLabel(node) : node.title}</b>{node.id === cur && <Icon name="check" />}</span>
                          <span className="ps">{TPL[node.template].short} · v{node.version} · {notesOf(notes, node.id).length} notes{node.example ? " · example" : ""}</span>
                        </button>
                        {childrenOf(node.id, canvases).map((child) => branch(child, depth + 1))}
                      </div>
                    );
                    return branch(item, 0);
                  })}
                  <hr />
                  <button type="button" className="act" onClick={() => openNew("bmc")}><Icon name="plus" /><span>New canvas</span></button>
                  {canvas && <button type="button" className="act" onClick={() => { setPop(null); dupCanvas(); }}><Icon name="dup" /><span>Save as version {canvas.version + 1}</span></button>}
                  {canvas && <button type="button" className="act" onClick={openSettings}><Icon name="gear" /><span>Canvas settings</span></button>}
                  {canvas && <button type="button" className="act danger" onClick={askDelete}><Icon name="trash" /><span>Delete this {isSchema(canvas) ? "page" : "canvas"}</span></button>}
                </div>
              )}
            </div>
            <button type="button" className="btn ghost hide-s" onClick={() => openNew("bmc")}><Icon name="plus" /><span>New canvas</span></button>
            <span className="grow" />
            <span className="sync" role="status" data-s="local" title="Saved in this browser only"><i /><span>Saved in this browser only</span></span>
            {canvas && (
              <button type="button" className="btn ask" aria-label="Ask about this canvas" title="Ask about this canvas" aria-expanded={drawer} onClick={() => setDrawer((open) => !open)}>
                <Icon name="sparkle" /><span className="hide-s">Ask</span>
              </button>
            )}
            <button type="button" className="btn icon" aria-label="Undo" title="Undo (Ctrl+Z)" disabled={!past.length} onClick={doUndo}><Icon name="undo" /></button>
            <div className="menu-wrap">
              <button type="button" className="btn icon" aria-label="Export" title="Export" aria-haspopup="true" aria-expanded={pop === "exp"} onClick={() => setPop((p) => (p === "exp" ? null : "exp"))}>
                <Icon name="download" />
              </button>
              {pop === "exp" && (
                <div className="pop right" role="menu">
                  <button type="button" className="act" onClick={() => { setPop(null); downloadMarkdown(); }}><Icon name="download" /><span>Download as Markdown</span></button>
                  <button type="button" className="act" onClick={() => { setPop(null); copyMarkdown(); }}><Icon name="copy" /><span>Copy as Markdown</span></button>
                </div>
              )}
            </div>
          </header>
          <section className="head">
            <div className="ttl">
              {canvas && (
                <nav className="pages" aria-label="Pages of this canvas">
                  {pages.map((item) => (
                    <button key={item.id} type="button" className="pg" aria-current={item.id === canvas.id ? "page" : undefined} onClick={() => item.id !== canvas.id && go(item.id)}>
                      <Icon name={pageIcon(item.template)} />
                      <span>{pageLabel(item)}</span>
                    </button>
                  ))}
                  {canvas && (canvas.template === "bmc" || canvas.template === "lean" || canvas.template === "vp" || canvas.template === "vpc") && (
                    <>
                      <button type="button" className="pg add" title="Add a value proposition sub-process" onClick={() => addSchemaPage("vp")}>
                        <Icon name="plus" /><span>Value proposition</span>
                      </button>
                      <button type="button" className="pg add" title="Add a customer segment sub-process" onClick={() => addSchemaPage("cs")}>
                        <Icon name="plus" /><span>Customer segment</span>
                      </button>
                    </>
                  )}
                </nav>
              )}
              <div className="kind">{tpl.name}</div>
              <input
                className="title"
                maxLength={80}
                aria-label="Canvas name"
                autoComplete="off"
                spellCheck={false}
                value={title}
                readOnly={!canvas}
                onChange={(e) => setTitle(e.target.value)}
                onFocus={() => { titleFocus.current = true; }}
                onBlur={(e) => {
                  titleFocus.current = false;
                  if (skipTitle.current) { skipTitle.current = false; return; }
                  commitTitleFrom(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); }
                  else if (e.key === "Escape") {
                    e.preventDefault();
                    skipTitle.current = true;
                    setTitle(canvas?.title || "");
                    e.currentTarget.blur();
                  }
                }}
              />
              <label className="segf" hidden={!isSchema(canvas)}>
                <span>Customer segment</span>
                <input
                  maxLength={120}
                  placeholder="Who is this value proposition for?"
                  autoComplete="off"
                  aria-label="Customer segment"
                  value={segment}
                  readOnly={!canvas}
                  onChange={(e) => setSegment(e.target.value)}
                  onFocus={() => { segFocus.current = true; }}
                  onBlur={(e) => {
                    segFocus.current = false;
                    if (skipSeg.current) { skipSeg.current = false; return; }
                    commitSegmentFrom(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); }
                    else if (e.key === "Escape") {
                      e.preventDefault();
                      skipSeg.current = true;
                      setSegment(canvas?.segment || "");
                      e.currentTarget.blur();
                    }
                  }}
                />
              </label>
              {canvas?.example && <p className="exnote">Example canvas with sample content. Start your own with New canvas.</p>}
            </div>
            <dl className="meta">
              <div><dt>Designed by</dt><dd className="people">–</dd></div>
              <div><dt>Updated</dt><dd>{canvas ? ago(Math.max(canvas.updatedAt || 0, ...mine.map((n) => n.updatedAt || 0)), now) : "–"}</dd></div>
              <div><dt>Version</dt><dd>{canvas ? `v${canvas.version}` : "–"}</dd></div>
              {canvas && (templateKey === "bmc" || templateKey === "lean") && (
                <div className="netbox">
                  <dt>Net per month</dt>
                  {money?.any ? (
                    <dd className={`net${net > 0 ? " pos" : ""}${net < 0 ? " neg" : ""}`} title={`Revenue ${fmtMoney(money.rev, canvas.currency)} minus costs ${fmtMoney(money.cost, canvas.currency)}, invalidated notes left out`}>
                      {fmtMoney(net, canvas.currency, true)}
                    </dd>
                  ) : (
                    <dd className="net none">—</dd>
                  )}
                  <dd className="netsub">{money?.any ? (money.rev ? `${Math.round((money.proven / money.rev) * 100)}% of revenue validated` : "") : "No monthly amounts yet"}</dd>
                </div>
              )}
            </dl>
          </section>
          <div className="keys">
            <div className="chips">
              {canvas && COLORS.filter(([k]) => colorCount[k] || canvas.labels[k]).map(([k, name]) => {
                const pressed = focus?.kind === "color" && focus.value === k;
                return (
                  <button key={k} type="button" className={`chip${pressed ? " on" : ""}`} aria-pressed={pressed} title={`Show only ${(canvas.labels[k] || name).toLowerCase()} notes`} onClick={() => setFocus(pressed ? null : { kind: "color", value: k })}>
                    <i className={`dot c-${k}`} />
                    <span>{canvas.labels[k] || name}</span>
                    <b>{colorCount[k] || 0}</b>
                  </button>
                );
              })}
              {canvas && (
                <button type="button" className="chip edit" onClick={openSettings}>
                  {Object.values(canvas.labels).some(Boolean) ? "Edit key" : "Name the colours"}
                </button>
              )}
              {canvas && <span className="sep" aria-hidden="true" />}
              {canvas && STATUSES.map(([k, name, icon]) => {
                const pressed = focus?.kind === "status" && focus.value === k;
                return (
                  <button key={k} type="button" className={`chip st-${k}${pressed ? " on" : ""}`} aria-pressed={pressed} onClick={() => setFocus(pressed ? null : { kind: "status", value: k })}>
                    <Icon name={icon} />
                    <span>{name}</span>
                    <b>{statusCount[k] || 0}</b>
                  </button>
                );
              })}
            </div>
            <label className="find">
              <Icon name="search" />
              <input ref={searchRef} type="search" placeholder="Find a note" aria-label="Find a note" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
          </div>
        </div>
        <div className="stage">
          <main ref={boardRef} className={`board${canvas ? " ai" : " wait"}${templateKey === "vp" || templateKey === "cs" || templateKey === "vpc" ? ` t-vpc t-${templateKey}` : ""}`} aria-label="Canvas">
            {(() => {
              const nodes = Object.fromEntries(tpl.blocks.map(([key, slot, blockTitle, icon, hint]) => {
              const order = tpl.fill.indexOf(key);
              let cards = canvas ? notesIn(notes, canvas.id, key) : [];
              if (dragUi?.id) cards = cards.filter((n) => n.id !== dragUi.id);
              const items = cards.map((n) => (edit?.id === n.id ? { type: "edit", note: n } : { type: "note", note: n }));
              if (dragUi?.block === key) {
                const at = Math.max(0, Math.min(dragUi.index, items.length));
                items.splice(at, 0, { type: "ph" });
              }
              const showNew = !!(edit && !edit.id && edit.block === key && canvas);
              let total = 0;
              let anyAmount = false;
              if (canvas && key in MONEY) {
                for (const n of notesIn(notes, canvas.id, key)) {
                  if (n.amount != null) {
                    anyAmount = true;
                    if (n.status !== "invalidated") total += n.amount;
                  }
                }
              }
              const rect = templateKey === "vp" || templateKey === "cs" || templateKey === "vpc" ? RECT[key] : null;
              const subprocessKind = canvas && ((templateKey === "bmc" && (key === "vp" || key === "cs")) || (templateKey === "lean" && (key === "uvp" || key === "segments")))
                ? (key === "cs" || key === "segments" ? "cs" : "vp")
                : null;
              const subprocesses = subprocessKind ? childrenOf(canvas.id, canvases).filter((item) => item.template === subprocessKind) : [];
              const empty = items.length === 0 && !showNew && subprocesses.length === 0;
              const node = (
                <section
                  key={key}
                  className={`blk${order === 8 ? " o8" : ""}${empty ? " is-empty" : ""}`}
                  data-b={key}
                  style={rect
                    ? { "--o": order, "--ac": ACCENT[slot], "--x": `${rect[0]}%`, "--y": `${rect[1]}%`, "--w": `${rect[2]}%`, "--h": `${rect[3]}%` }
                    : { "--a": slot, "--o": order, "--ac": ACCENT[slot] }}
                  aria-label={blockTitle}
                  onDoubleClick={(e) => {
                    if (!canvas || e.target.closest(".note,button,input,textarea,select")) return;
                    startEdit(null, key);
                  }}
                >
                  <header className="bh">
                    <span className="bic"><Icon name={icon} /></span>
                    <h2>{blockTitle}</h2>
                    {key in MONEY && <span className="tot">{anyAmount ? `${fmtMoney(total, canvas.currency)}/mo` : ""}</span>}
                    <span className="cnt" />
                    <button type="button" className={`ib sug${busyBlock === key ? " busy" : ""}`} title={busyBlock === key ? "Stop suggestions" : "Suggest notes for this block"} aria-label={busyBlock === key ? "Stop suggestions" : `Suggest ${blockTitle} notes`} onClick={() => suggestBlock(key)}>
                      <Icon name="sparkle" />
                    </button>
                    <button type="button" className="ib add" title="Add a note" aria-label={`Add a note to ${blockTitle}`} onClick={() => startEdit(null, key)}>
                      <Icon name="plus" />
                    </button>
                  </header>
                  <p className="hint">{hint}</p>
                  {subprocessKind && (
                    <div className="visions">
                      {subprocesses.map((item) => (
                        <section key={item.id} className="vision">
                          <button type="button" className="vision-h" onClick={() => go(item.id)}>
                            <Icon name={pageIcon(item.template)} />
                            <span>{item.segment || pageLabel(item)}</span>
                          </button>
                          {(POINTS[item.template] || []).map(([block, label]) => {
                            const points = notesIn(notes, item.id, block);
                            if (!points.length) return null;
                            return (
                              <div key={block} className="vision-g">
                                <h3>{label}</h3>
                                <ul>
                                  {points.map((n) => (
                                    <li key={n.id} className={`st-${n.status}`}>{n.text}</li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </section>
                      ))}
                      <button type="button" className="sublink add" title={subprocessKind === "vp" ? "Add a value proposition sub-process" : "Add a customer segment sub-process"} onClick={() => addSchemaPage(subprocessKind)}>
                        <Icon name="plus" />
                        <span>{subprocessKind === "vp" ? "Value proposition" : "Customer segment"}</span>
                      </button>
                    </div>
                  )}
                  <div className="notes">
                    {items.map((item, i) => {
                      if (item.type === "ph") return <div key="ph" className="note ph" style={{ minHeight: dragUi.h }} />;
                      if (item.type === "edit") {
                        return (
                          <NoteEditor
                            key={edit.seq}
                            canvas={canvas}
                            note={item.note}
                            block={key}
                            draftRef={draftRef}
                            onCommit={commitEdit}
                            onCancel={cancelEdit}
                            onDelete={() => { editRef.current = null; draftRef.current = null; removeNote(item.note.id); setEdit(null); }}
                          />
                        );
                      }
                      const n = item.note;
                      const mark = noteMatch(n, focus, query);
                      return (
                        <article
                          key={n.id}
                          data-id={n.id}
                          className={`note c-${n.color} st-${n.status}${mark.dim ? " dim" : ""}${mark.hl ? " hl" : ""}`}
                          tabIndex={0}
                          role="button"
                          aria-label={`${n.text}${n.status === "assumption" ? "" : `, ${n.status}`}. Press Enter to edit`}
                          onPointerDown={(e) => onNotePointerDown(e, n)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); startEdit(n.id); }
                            else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); removeNote(n.id); }
                          }}
                        >
                          <NoteFace note={n} canvas={canvas} />
                        </article>
                      );
                    })}
                    {showNew && (
                      <NoteEditor
                        key={edit.seq}
                        canvas={canvas}
                        note={null}
                        block={key}
                        seedColor={edit.color}
                        draftRef={draftRef}
                        onCommit={commitEdit}
                        onCancel={cancelEdit}
                        onDelete={cancelEdit}
                      />
                    )}
                    {busyBlock === key && <div className="note ghost think"><div className="txt">Reading this block…</div></div>}
                    {(ghosts[key] || []).map((ghost) => (
                      <div key={ghost.id} className={`note ghost c-${ghost.color}`} title="Suggested for this block">
                        <div className="txt">{ghost.text}</div>
                        <div className="gact">
                          <button type="button" data-g="add" onClick={() => acceptGhost(key, ghost)}>Add</button>
                          <button type="button" data-g="no" aria-label="Dismiss suggestion" title="Dismiss" onClick={() => dismissGhost(key, ghost)}><Icon name="x" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
              return [key, node];
            }));
            if (templateKey !== "vp" && templateKey !== "cs" && templateKey !== "vpc") return tpl.blocks.map((block) => nodes[block[0]]);
            const pick = (keys) => keys.map((key) => nodes[key]);
            const showSquare = templateKey !== "cs";
            const showCircle = templateKey !== "vp";
            return (
              <div className="vpcwrap">
                {showSquare && (
                  <div className="shape sq" style={{ "--ac": ACCENT.vm }}>
                    <svg className="frame" viewBox="0 0 100 100" aria-hidden="true">
                      <rect x=".6" y=".6" width="98.8" height="98.8" rx="2.4" />
                      <path d="M.6 .6 50 50M.6 99.4 50 50M50 50h49.4" />
                    </svg>
                    <div className="core" title="Value proposition"><Icon name="gift" /></div>
                    {pick(["gc", "ps", "pr"])}
                  </div>
                )}
                {templateKey === "vpc" && (
                  <div className="fitc" aria-hidden="true">
                    <svg viewBox="0 0 76 24"><path d="M2 12h25M21 6l6 6-6 6M74 12H49M55 6l-6 6 6 6" /></svg>
                    <span>Fit</span>
                  </div>
                )}
                {showCircle && (
                  <div className="shape ci" style={{ "--ac": ACCENT.cp }}>
                    <svg className="frame" viewBox="0 0 100 100" aria-hidden="true">
                      <circle cx="50" cy="50" r="49.3" />
                      <path d="M50 50H.7M50 50 84.9 15.1M50 50l34.9 34.9" />
                    </svg>
                    <div className="core" title="Customer segment"><Icon name="person" /></div>
                    {pick(["gains", "jobs", "pains"])}
                  </div>
                )}
              </div>
            );
            })()}
          </main>
          {!canvas && (
            <div className="empty">
              <div>
                <h2>No canvases yet</h2>
                <p>Start with the nine classic blocks, or the problem-first Lean Canvas.</p>
                <div className="ecta">
                  <button type="button" className="btn primary" onClick={() => openNew("bmc")}>Business Model Canvas</button>
                  <button type="button" className="btn" onClick={() => openNew("lean")}>Lean Canvas</button>
                </div>
              </div>
            </div>
          )}
        </div>
        <p className="credit">{tpl.credit}</p>
      </div>

      {dragged && canvas && (
        <article ref={floatRef} className={`note floating c-${dragged.color} st-${dragged.status}`} style={{ width: dragUi.w, height: dragUi.h }}>
          <NoteFace note={dragged} canvas={canvas} />
        </article>
      )}

      {dialog && (
        <div className="scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setDialog(null); }}>
          <div className="sheet" role="dialog" aria-modal="true" onKeyDown={(e) => {
            if (e.key === "Enter" && e.target.tagName === "INPUT" && !e.isComposing) {
              e.preventDefault();
              if (dialog.type === "new") {
                createNew(dialog.template, dialog.title);
                setDialog(null);
              } else if (dialog.type === "settings" && canvas) {
                const titleNext = dialog.title.trim().slice(0, 80) || canvas.title;
                const currency = CURRENCIES.includes(dialog.currency) ? dialog.currency : "€";
                patchCanvas(canvas.id, { title: titleNext, currency, labels: dialog.labels }, "Change canvas settings");
                setDialog(null);
              }
            }
          }}>
            {dialog.type === "new" && (
              <>
                <h2>New canvas</h2>
                <label className="fld">Name
                  <input autoFocus maxLength={80} placeholder="e.g. Weekend coffee cart" autoComplete="off" value={dialog.title} onChange={(e) => setDialog({ ...dialog, title: e.target.value })} />
                </label>
                <fieldset className="tpl">
                  <legend>Template</legend>
                  <label>
                    <input type="radio" name="tpl" checked={dialog.template === "bmc"} onChange={() => setDialog({ ...dialog, template: "bmc" })} />
                    <span><b>Business Model Canvas</b><small>How you create, deliver and capture value, in nine blocks.</small></span>
                  </label>
                  <label>
                    <input type="radio" name="tpl" checked={dialog.template === "lean"} onChange={() => setDialog({ ...dialog, template: "lean" })} />
                    <span><b>Lean Canvas</b><small>Problem first, for an idea you have not proven yet.</small></span>
                  </label>
                  <label>
                    <input type="radio" name="tpl" checked={dialog.template === "vp"} onChange={() => setDialog({ ...dialog, template: "vp" })} />
                    <span><b>Value proposition</b><small>The offer: products and services, gain creators and pain relievers.</small></span>
                  </label>
                  <label>
                    <input type="radio" name="tpl" checked={dialog.template === "cs"} onChange={() => setDialog({ ...dialog, template: "cs" })} />
                    <span><b>Customer segment</b><small>The customer: jobs, pains and gains. A sub-process of this canvas.</small></span>
                  </label>
                </fieldset>
                <div className="drow">
                  <button type="button" className="btn" onClick={() => setDialog(null)}>Cancel</button>
                  <button type="button" className="btn primary" onClick={() => { createNew(dialog.template, dialog.title); setDialog(null); }}>Create canvas</button>
                </div>
              </>
            )}
            {dialog.type === "settings" && (
              <>
                <h2>Canvas settings</h2>
                <label className="fld">Name
                  <input autoFocus maxLength={80} autoComplete="off" value={dialog.title} onChange={(e) => setDialog({ ...dialog, title: e.target.value })} />
                </label>
                <label className="fld">Currency for amounts
                  <select value={dialog.currency} onChange={(e) => setDialog({ ...dialog, currency: e.target.value })}>
                    {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <div className="fld">
                  <span>Colour key: what each note colour stands for, such as a customer segment</span>
                  <div className="keyrows">
                    {COLORS.map(([k, name]) => (
                      <label key={k} className="keyrow">
                        <i className={`c-${k}`} aria-hidden="true" />
                        <input maxLength={40} placeholder={name} aria-label={`${name} stands for`} value={dialog.labels[k] || ""} onChange={(e) => setDialog({ ...dialog, labels: { ...dialog.labels, [k]: e.target.value } })} />
                      </label>
                    ))}
                  </div>
                </div>
                <div className="drow">
                  <button type="button" className="btn ghost danger" onClick={() => setDialog({ type: "delete" })}>Delete canvas</button>
                  <span className="grow" />
                  <button type="button" className="btn" onClick={() => setDialog(null)}>Cancel</button>
                  <button type="button" className="btn primary" onClick={() => {
                    const titleNext = dialog.title.trim().slice(0, 80) || canvas.title;
                    const currency = CURRENCIES.includes(dialog.currency) ? dialog.currency : "€";
                    const labels = {};
                    for (const k of Object.keys(dialog.labels)) labels[k] = dialog.labels[k].trim().slice(0, 40);
                    if (titleNext !== canvas.title || currency !== canvas.currency || COLORS.some(([k]) => (labels[k] || "") !== (canvas.labels[k] || ""))) {
                      patchCanvas(canvas.id, { title: titleNext, currency, labels }, "Change canvas settings");
                    }
                    setDialog(null);
                  }}>Save</button>
                </div>
              </>
            )}
            {dialog.type === "delete" && canvas && (
              <>
                <h2>{isSchema(canvas) ? "Delete this page?" : "Delete this canvas?"}</h2>
                <p>{`“${isSchema(canvas) ? pageLabel(canvas) : canvas.title}” and its ${mine.length} note${mine.length === 1 ? "" : "s"} will be removed.${childrenOf(canvas.id, canvases).length ? ` Its ${childrenOf(canvas.id, canvases).length} sub-process page${childrenOf(canvas.id, canvases).length === 1 ? " stays" : "s stay"}, unlinked.` : ""} You can undo straight after.`}</p>
                <div className="drow">
                  <button type="button" className="btn" onClick={() => setDialog(null)}>Cancel</button>
                  <button type="button" className="btn redfill" onClick={() => { const id = canvas.id; setDialog(null); dropCanvas(id); }}>Delete</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {drawer && canvas && (
        <aside className="drawer" aria-label="Assistant">
          <div className="dh">
            <h2>Assistant</h2>
            <button type="button" className="btn icon ghost" aria-label="Close" onClick={() => setDrawer(false)}><Icon name="x" /></button>
          </div>
          <p className="mute">It reads this canvas, including its value propositions and customer segments. Inside Claude it uses your account. Here it reviews the notes on the page.</p>
          <button type="button" className="btn primary wide" disabled={askBusy} onClick={() => runAsk("stress")}>
            {canvas.template === "vp" || canvas.template === "cs" || canvas.template === "vpc" ? "Check the fit" : "Stress-test this canvas"}
          </button>
          <form className="askf" onSubmit={(e) => { e.preventDefault(); runAsk("ask"); }}>
            <textarea rows={3} maxLength={600} placeholder="Ask about this canvas, for example which segment to serve first" aria-label="Question" value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); runAsk("ask"); } }} />
            <div className="row">
              <button type="submit" className="btn" disabled={askBusy}>Ask</button>
              {askBusy && <button type="button" className="btn ghost" onClick={() => askCtl.current?.abort()}>Stop</button>}
            </div>
          </form>
          <div className="askout" aria-live="polite">
            {askView?.status && <p className="mute">{askView.status}</p>}
            {askView?.question && <p className="q">{askView.question}</p>}
            {askView?.answer && <p className="ans">{askView.answer}</p>}
            {askView?.verdict && askView.verdict !== askView.findings?.[0]?.title && <p className="verdict">{askView.verdict}</p>}
            {askView?.error && <p className="err">{askView.error}</p>}
            {(askView?.findings || []).map((finding) => (
              <article key={finding.title} className="fc">
                <h3>{finding.title}</h3>
                {finding.detail && <p>{finding.detail}</p>}
                {finding.test && <p className="test"><b>Cheapest test: </b>{finding.test}</p>}
                {finding.notes?.some((id) => notes[id]) && (
                  <button type="button" className="btn" onClick={() => { setFocus({ kind: "ids", value: finding.notes.filter((id) => notes[id]), label: finding.title.slice(0, 40) }); if (window.innerWidth < 1100) setDrawer(false); }}>
                    Show {finding.notes.filter((id) => notes[id]).length} note{finding.notes.filter((id) => notes[id]).length === 1 ? "" : "s"} on the canvas
                  </button>
                )}
              </article>
            ))}
          </div>
        </aside>
      )}

      {toast && (
        <div className="toast" role="status">
          <span>{toast.msg}</span>
          {toast.withUndo && <button type="button" onClick={() => { dismissToast(toast.t); doUndo(); }}>Undo</button>}
        </div>
      )}
    </div>
  );
}

export default function CanvasRoute() {
  const initialId = useParams().canvasId || "";
  return (
    <CanvasProvider initialId={initialId}>
      <LiveCanvas />
    </CanvasProvider>
  );
}
