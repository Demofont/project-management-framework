import { createContext, useCallback, useContext, useEffect, useReducer } from "react";
import { endOrder, isSchema, lastTouch, normCanvas, normNote, seedState } from "./model.js";

const LS = "live-canvas-v1";
const Ctx = createContext(null);
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function pairs(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") return Object.entries(value);
  return [];
}

function readStored() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS) || "null");
    if (raw && pairs(raw.canvases).length) {
      const canvases = {};
      const notes = {};
      for (const [id, data] of pairs(raw.canvases)) canvases[id] = normCanvas(id, data || {});
      for (const [id, data] of pairs(raw.notes)) {
        const note = normNote(id, data || {});
        if (canvases[note.canvas]) notes[id] = note;
      }
      if (Object.keys(canvases).length) return { canvases, notes };
    }
  } catch { /* storage blocked or unreadable */ }
  return null;
}

export function loadState() {
  return readStored() || seedState();
}

function ingestFile(state, file) {
  const list = Array.isArray(file?.canvases) ? file.canvases : [];
  for (const canvas of list) {
    if (!canvas || typeof canvas.id !== "string" || !canvas.id) continue;
    state.canvases[canvas.id] = normCanvas(canvas.id, canvas);
  }
  for (const note of file?.notes || []) {
    if (!note || typeof note.id !== "string" || !note.id) continue;
    const norm = normNote(note.id, note);
    if (state.canvases[norm.canvas]) state.notes[note.id] = norm;
  }
}

function ownedByCatalog(canvas, fileIds, canvases, seen = new Set()) {
  if (!canvas || seen.has(canvas.id)) return false;
  if (fileIds.has(canvas.id)) return true;
  seen.add(canvas.id);
  if (!canvas.parent) return false;
  return ownedByCatalog(canvases[canvas.parent], fileIds, canvases, seen);
}

export async function loadCatalog(initialId) {
  let fromFiles = null;
  try {
    const catalogRes = await fetch("/data/catalog.json");
    if (!catalogRes.ok) throw new Error("missing catalog");
    const catalog = await catalogRes.json();
    const names = Array.isArray(catalog.projects) ? catalog.projects : [];
    const files = await Promise.all(names.map(async (name) => {
      const res = await fetch(`/data/projects/${encodeURIComponent(name)}`);
      if (!res.ok) throw new Error(name);
      return res.json();
    }));
    const state = { canvases: {}, notes: {} };
    for (const file of files) ingestFile(state, file);
    if (Object.keys(state.canvases).length) fromFiles = state;
  } catch { /* folder unavailable; local storage or the built-in example remains */ }

  const local = readStored();
  if (!fromFiles) {
    const loaded = local || seedState();
    const cur = initialId && loaded.canvases[initialId] ? initialId : pickCur(loaded.canvases, loaded.notes);
    return { ...loaded, cur };
  }

  const fileIds = new Set(Object.keys(fromFiles.canvases));
  const canvases = { ...fromFiles.canvases };
  const notes = { ...fromFiles.notes };
  if (local) {
    for (const canvas of Object.values(local.canvases)) {
      if (!ownedByCatalog(canvas, fileIds, local.canvases)) canvases[canvas.id] = canvas;
    }
    for (const note of Object.values(local.notes)) {
      if (canvases[note.canvas] && !fileIds.has(note.canvas)) notes[note.id] = note;
    }
  }
  const cur = initialId && canvases[initialId] ? initialId : pickCur(canvases, notes);
  return { canvases, notes, cur };
}

function pickCur(canvases, notes) {
  let stored = null;
  try { stored = localStorage.getItem(`${LS}:cur`); } catch { /* storage blocked */ }
  if (stored && canvases[stored]) return stored;
  return Object.values(canvases).sort((a, b) => lastTouch(b, notes) - lastTouch(a, notes))[0]?.id ?? null;
}

function save(state) {
  try {
    localStorage.setItem(LS, JSON.stringify({
      canvases: Object.entries(state.canvases),
      notes: Object.entries(state.notes),
    }));
    if (state.cur) localStorage.setItem(`${LS}:cur`, state.cur);
    else localStorage.removeItem(`${LS}:cur`);
  } catch { /* storage blocked */ }
}

function pushUndo(state, label) {
  const undo = [...state.undo, {
    label,
    snap: {
      canvases: structuredClone(state.canvases),
      notes: structuredClone(state.notes),
      cur: state.cur,
    },
  }];
  if (undo.length > 80) undo.shift();
  return undo;
}

function reducer(state, action) {
  switch (action.type) {
    case "set-cur":
      if (!state.canvases[action.id]) return state;
      return { ...state, cur: action.id };
    case "toast":
      return { ...state, toast: { msg: action.msg, withUndo: !!action.withUndo, t: Date.now() } };
    case "dismiss-toast":
      if (!state.toast || state.toast.t !== action.t) return state;
      return { ...state, toast: null };
    case "undo": {
      const entry = state.undo[state.undo.length - 1];
      if (!entry) return state;
      return {
        canvases: entry.snap.canvases,
        notes: entry.snap.notes,
        cur: entry.snap.cur,
        undo: state.undo.slice(0, -1),
        toast: { msg: `Undone: ${entry.label.toLowerCase()}`, withUndo: false, t: Date.now() },
      };
    }
    case "add-note": {
      const canvas = state.canvases[state.cur];
      if (!canvas || !action.fields.text?.trim()) return state;
      const id = uid("n");
      const t = Date.now();
      const note = normNote(id, {
        canvas: canvas.id,
        block: action.block,
        text: action.fields.text,
        color: action.fields.color,
        status: action.fields.status,
        amount: action.fields.amount ?? null,
        order: action.fields.order ?? endOrder(state.notes, canvas.id, action.block),
        createdAt: t,
        updatedAt: t,
      });
      return {
        ...state,
        notes: { ...state.notes, [id]: note },
        undo: pushUndo(state, "Add note"),
        toast: null,
      };
    }
    case "patch-note": {
      const prev = state.notes[action.id];
      if (!prev) return state;
      const note = normNote(action.id, { ...prev, ...action.patch, updatedAt: Date.now() });
      return {
        ...state,
        notes: { ...state.notes, [action.id]: note },
        undo: pushUndo(state, action.label || "Edit note"),
        toast: null,
      };
    }
    case "remove-note": {
      if (!state.notes[action.id]) return state;
      const notes = { ...state.notes };
      delete notes[action.id];
      return {
        ...state,
        notes,
        undo: pushUndo(state, "Delete note"),
        toast: { msg: "Note deleted", withUndo: true, t: Date.now() },
      };
    }
    case "add-canvas": {
      const id = uid("c");
      const t = Date.now();
      const canvas = normCanvas(id, {
        title: action.title || "Untitled canvas",
        template: action.template,
        currency: "€",
        version: 1,
        labels: {},
        parent: action.parent || null,
        segment: action.segment || "",
        createdAt: t,
        updatedAt: t,
      });
      return {
        ...state,
        canvases: { ...state.canvases, [id]: canvas },
        cur: id,
        undo: pushUndo(state, "Create canvas"),
        toast: null,
      };
    }
    case "patch-canvas": {
      const prev = state.canvases[action.id];
      if (!prev) return state;
      const canvas = normCanvas(action.id, { ...prev, ...action.patch, updatedAt: Date.now() });
      return {
        ...state,
        canvases: { ...state.canvases, [action.id]: canvas },
        undo: pushUndo(state, action.label || "Change canvas settings"),
        toast: null,
      };
    }
    case "drop-canvas": {
      const removed = state.canvases[action.id];
      if (!removed) return state;
      const canvases = { ...state.canvases };
      delete canvases[action.id];
      const notes = Object.fromEntries(Object.entries(state.notes).filter(([, n]) => n.canvas !== action.id));
      let cur = state.cur;
      if (cur === action.id) {
        const parent = removed.parent && canvases[removed.parent];
        cur = parent
          ? parent.id
          : Object.values(canvases).sort((a, b) => lastTouch(b, notes) - lastTouch(a, notes))[0]?.id ?? null;
      }
      return {
        ...state,
        canvases,
        notes,
        cur,
        undo: pushUndo(state, "Delete canvas"),
        toast: { msg: isSchema(removed) ? "Page deleted" : "Canvas deleted", withUndo: true, t: Date.now() },
      };
    }
    case "dup-canvas": {
      const c = state.canvases[state.cur];
      if (!c) return state;
      const id = uid("c");
      const t = Date.now();
      const { id: _old, ...rest } = c;
      const canvas = normCanvas(id, { ...structuredClone(rest), version: c.version + 1, example: false, createdAt: t, updatedAt: t });
      const notes = { ...state.notes };
      for (const n of Object.values(state.notes)) {
        if (n.canvas !== c.id) continue;
        const nid = uid("n");
        const { id: _nid, ...nr } = n;
        notes[nid] = normNote(nid, { ...structuredClone(nr), canvas: id, createdAt: t, updatedAt: t });
      }
      return {
        ...state,
        canvases: { ...state.canvases, [id]: canvas },
        notes,
        cur: id,
        undo: pushUndo(state, "Duplicate canvas"),
        toast: { msg: `Version ${canvas.version} created. The earlier version stays in your canvases.`, withUndo: false, t: Date.now() },
      };
    }
    case "hydrate":
      return { canvases: action.canvases, notes: action.notes, cur: action.cur, undo: [], toast: null, ready: true };
    default:
      return state;
  }
}

function init() {
  return { canvases: {}, notes: {}, cur: null, undo: [], toast: null, ready: false };
}

export function CanvasProvider({ initialId, children }) {
  const [state, dispatch] = useReducer(reducer, null, init);
  useEffect(() => {
    let cancel = false;
    loadCatalog(initialId).then((loaded) => {
      if (!cancel) dispatch({ type: "hydrate", canvases: loaded.canvases, notes: loaded.notes, cur: loaded.cur });
    });
    return () => { cancel = true; };
  }, [initialId]);
  useEffect(() => {
    if (!state.ready) return;
    save(state);
  }, [state]);
  const setCur = useCallback((id) => dispatch({ type: "set-cur", id }), []);
  const api = {
    canvases: state.canvases,
    notes: state.notes,
    cur: state.cur,
    ready: state.ready,
    past: state.undo,
    toast: state.toast,
    setCur,
    addNote: (block, fields) => dispatch({ type: "add-note", block, fields }),
    patchNote: (id, patch, label) => dispatch({ type: "patch-note", id, patch, label }),
    removeNote: (id) => dispatch({ type: "remove-note", id }),
    addCanvas: (template, title, extra = {}) => dispatch({ type: "add-canvas", template, title, parent: extra.parent, segment: extra.segment }),
    patchCanvas: (id, patch, label) => dispatch({ type: "patch-canvas", id, patch, label }),
    dropCanvas: (id) => dispatch({ type: "drop-canvas", id }),
    dupCanvas: () => dispatch({ type: "dup-canvas" }),
    undo: () => dispatch({ type: "undo" }),
    dismissToast: (t) => dispatch({ type: "dismiss-toast", t }),
    showToast: (msg) => dispatch({ type: "toast", msg }),
  };
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useCanvas() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCanvas must be used within CanvasProvider");
  return ctx;
}
