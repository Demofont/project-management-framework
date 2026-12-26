import { useState, useRef, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";

/* ─────────────────────────────────────────────────────────────
   DesignNode — Progressive Typing Canvas · Polyglot interiors
   The kernel is four primitives: node, port, relation,
   progressive typing. Everything else — ArchiMate, BPMN,
   Business Model Canvas — is a pluggable TYPE PACK.
   Every node can hold an interior model written in a different
   language: double-click to descend, breadcrumb to return.
   Design language: the night blueprint.
   ───────────────────────────────────────────────────────────── */

const BG      = "#0A0D15";
const SHEET   = "#0E1220";
const CARD    = "#151A2A";
const PANEL   = "#10141F";
const INKTXT  = "#E9E7DF";
const HAIR    = "#242B3E";
const PENCIL  = "#5E6577";
const MUTED   = "#8B90A0";
const SIGNAL  = "#F26D4F";
const APPROVE = "#6FCF8E";
const GRID    = "#7FB4D9";

/* ═════════════════ TYPE PACKS ═════════════════ */

const ARCHI_LAYERS = {
  Motivation:     { ink: "#A78BFA", rank: 0 },
  Strategy:       { ink: "#E0B073", rank: 1 },
  Business:       { ink: "#EAD06A", rank: 2 },
  Application:    { ink: "#6EC1E8", rank: 3 },
  Technology:     { ink: "#7FD49A", rank: 4 },
  Implementation: { ink: "#EF8FB4", rank: 5 },
};
const A = (layer, cat) => ({ group: layer, ink: ARCHI_LAYERS[layer].ink, shape: "rect", cat, rank: ARCHI_LAYERS[layer].rank });

const PACKS = {
  archimate: {
    name: "ArchiMate 3.2",
    short: "ArchiMate",
    groups: Object.fromEntries(Object.entries(ARCHI_LAYERS).map(([k, v]) => [k, v.ink])),
    elements: {
      Stakeholder: A("Motivation", "motivation"), Driver: A("Motivation", "motivation"),
      Goal: A("Motivation", "motivation"), Outcome: A("Motivation", "motivation"),
      Principle: A("Motivation", "motivation"), Requirement: A("Motivation", "motivation"),
      Resource: A("Strategy", "activeStructure"), Capability: A("Strategy", "behavior"),
      "Course of Action": A("Strategy", "behavior"), "Value Stream": A("Strategy", "behavior"),
      "Business Actor": A("Business", "activeStructure"), "Business Role": A("Business", "activeStructure"),
      "Business Process": A("Business", "behavior"), "Business Service": A("Business", "behavior"),
      "Business Object": A("Business", "passive"),
      "Application Component": A("Application", "activeStructure"), "Application Service": A("Application", "behavior"),
      "Application Function": A("Application", "behavior"), "Data Object": A("Application", "passive"),
      Node: A("Technology", "activeStructure"), Device: A("Technology", "activeStructure"),
      "System Software": A("Technology", "activeStructure"), "Technology Service": A("Technology", "behavior"),
      Artifact: A("Technology", "passive"),
      "Work Package": A("Implementation", "behavior"), Deliverable: A("Implementation", "passive"),
      Plateau: A("Implementation", "composite"), Gap: A("Implementation", "passive"),
    },
    relations: ["Association", "Serving", "Realization", "Assignment", "Access", "Influence", "Triggering", "Flow", "Composition", "Aggregation", "Specialization"],
    relStyle: {
      Association:    { dash: null,  end: "none",      start: "none" },
      Serving:        { dash: null,  end: "open",      start: "none" },
      Realization:    { dash: "2 4", end: "hollowTri", start: "none" },
      Assignment:     { dash: null,  end: "filledTri", start: "dot" },
      Access:         { dash: "2 4", end: "open",      start: "none" },
      Influence:      { dash: "7 4", end: "open",      start: "none" },
      Triggering:     { dash: null,  end: "filledTri", start: "none" },
      Flow:           { dash: "8 4", end: "filledTri", start: "none" },
      Composition:    { dash: null,  end: "none",      start: "filledDiamond" },
      Aggregation:    { dash: null,  end: "none",      start: "hollowDiamond" },
      Specialization: { dash: null,  end: "hollowTri", start: "none" },
    },
    validate(rel, srcT, tgtT) {
      const s = this.elements[srcT], t = this.elements[tgtT];
      const warn = (msg) => ({ status: "warn", msg });
      const ok = { status: "ok", msg: "Consistent with the simplified metamodel." };
      switch (rel) {
        case "Assignment": return s.cat !== "activeStructure" ? warn("Assignment usually goes from active structure to behavior.") : ok;
        case "Access": return t.cat !== "passive" ? warn("Access should target a passive element (object / artifact).") : ok;
        case "Realization": return s.rank < t.rank ? warn("Realization runs from the more concrete element to the more abstract one.") : ok;
        case "Serving": return t.cat === "motivation" ? warn("Motivation elements aren't served — consider Influence.") : ok;
        case "Influence": return t.cat !== "motivation" ? warn("Influence usually targets a motivation element.") : ok;
        case "Composition":
        case "Aggregation": return s.group !== t.group ? warn("Whole–part relations usually stay within one layer.") : ok;
        case "Triggering":
        case "Flow": return s.cat === "passive" || t.cat === "passive" ? warn("Triggering / Flow connects behavioral (or active) elements.") : ok;
        case "Specialization": return srcT !== tgtT ? warn("Specialization relates two elements of the same type.") : ok;
        default: return ok;
      }
    },
  },

  bpmn: {
    name: "BPMN 2.0 subset",
    short: "BPMN",
    groups: { Events: "#7FD49A", Activities: "#6EC1E8", Gateways: "#EAD06A", Data: "#A78BFA" },
    elements: {
      "Start Event":        { group: "Events", ink: "#7FD49A", shape: "circle" },
      "Intermediate Event": { group: "Events", ink: "#E0B073", shape: "circle" },
      "End Event":          { group: "Events", ink: "#E8756D", shape: "circle" },
      Task:                 { group: "Activities", ink: "#6EC1E8", shape: "rect" },
      "User Task":          { group: "Activities", ink: "#6EC1E8", shape: "rect" },
      "Service Task":       { group: "Activities", ink: "#6EC1E8", shape: "rect" },
      "Exclusive Gateway":  { group: "Gateways", ink: "#EAD06A", shape: "diamond", glyph: "×" },
      "Parallel Gateway":   { group: "Gateways", ink: "#EAD06A", shape: "diamond", glyph: "+" },
      "Data Object":        { group: "Data", ink: "#A78BFA", shape: "rect" },
    },
    relations: ["Sequence Flow", "Message Flow", "Association"],
    relStyle: {
      "Sequence Flow": { dash: null,  end: "filledTri", start: "none" },
      "Message Flow":  { dash: "7 4", end: "open",      start: "dot" },
      Association:     { dash: "2 4", end: "none",      start: "none" },
    },
    validate(rel, srcT, tgtT) {
      const warn = (msg) => ({ status: "warn", msg });
      const ok = { status: "ok", msg: "Consistent with BPMN sequencing rules." };
      const s = this.elements[srcT], t = this.elements[tgtT];
      if (rel === "Sequence Flow") {
        if (srcT === "End Event") return warn("Sequence flow cannot leave an End Event.");
        if (tgtT === "Start Event") return warn("Sequence flow cannot enter a Start Event.");
        if (s.group === "Data" || t.group === "Data") return warn("Data objects attach via Association, not sequence flow.");
        return ok;
      }
      if (rel === "Message Flow") {
        if (s.group === "Data" || t.group === "Data") return warn("Data objects attach via Association.");
        return ok;
      }
      return ok;
    },
  },

  bmc: {
    name: "Business Model Canvas",
    short: "BM Canvas",
    groups: { Infrastructure: "#6EC1E8", Offer: "#EAD06A", Customers: "#EF8FB4", Finance: "#7FD49A" },
    elements: {
      "Key Partners":           { group: "Infrastructure", ink: "#6EC1E8", shape: "rect" },
      "Key Activities":         { group: "Infrastructure", ink: "#6EC1E8", shape: "rect" },
      "Key Resources":          { group: "Infrastructure", ink: "#6EC1E8", shape: "rect" },
      "Value Proposition":      { group: "Offer", ink: "#EAD06A", shape: "schema-vp" },
      "Customer Relationships": { group: "Customers", ink: "#EF8FB4", shape: "rect" },
      Channels:                 { group: "Customers", ink: "#EF8FB4", shape: "rect" },
      "Customer Segments":      { group: "Customers", ink: "#EF8FB4", shape: "schema-cs" },
      "Cost Structure":         { group: "Finance", ink: "#7FD49A", shape: "rect" },
      "Revenue Streams":        { group: "Finance", ink: "#7FD49A", shape: "rect" },
    },
    relations: ["Association", "Flow"],
    relStyle: {
      Association: { dash: null,  end: "none",      start: "none" },
      Flow:        { dash: "8 4", end: "filledTri", start: "none" },
    },
    validate() {
      return { status: "ok", msg: "Canvas relations are informal — the metamodel imposes no constraints." };
    },
  },

  vp: {
    name: "Value Proposition",
    short: "Value proposition",
    schema: "square",
    groups: { "Value proposition": "#EAD06A", "Customer segment": "#EF8FB4" },
    elements: {
      "Value Proposition": { group: "Value proposition", ink: "#EAD06A", shape: "schema-vp" },
      "Customer Segment": { group: "Customer segment", ink: "#EF8FB4", shape: "schema-cs" },
    },
    relations: ["Association"],
    relStyle: { Association: { dash: null, end: "none", start: "none" } },
    validate() { return { status: "ok", msg: "A sub-process inside this value proposition." }; },
  },

  cs: {
    name: "Customer Segment",
    short: "Customer segment",
    schema: "circle",
    groups: { "Customer segment": "#EF8FB4", "Value proposition": "#EAD06A" },
    elements: {
      "Customer Segment": { group: "Customer segment", ink: "#EF8FB4", shape: "schema-cs" },
      "Value Proposition": { group: "Value proposition", ink: "#EAD06A", shape: "schema-vp" },
    },
    relations: ["Association"],
    relStyle: { Association: { dash: null, end: "none", start: "none" } },
    validate() { return { status: "ok", msg: "A sub-process inside this customer segment." }; },
  },
};

const schemaKindFor = (elementType) => (
  elementType === "Value Proposition" ? "vp"
    : elementType === "Customer Segment" || elementType === "Customer Segments" ? "cs"
      : null
);

const elementTypeFor = (pack, kind) => {
  const names = kind === "cs" ? ["Customer Segments", "Customer Segment"] : ["Value Proposition"];
  return names.find((name) => pack.elements[name]) || names[names.length - 1];
};

const packSpectrum = (packKey) =>
  `linear-gradient(90deg, ${Object.values(PACKS[packKey].groups).join(", ")})`;

/* ── pack-aware soft validation wrapper (adds port-acceptance) ── */
function validateRelation(packKey, rel, src, tgt) {
  if (!rel || !src || !tgt) return { status: "untyped" };
  if (!rel.relationType || !src.elementType || !tgt.elementType)
    return { status: "untyped", msg: "Untyped. Refine node and relation types to check against the metamodel." };
  const tPort = tgt.ports.find((p) => p.id === rel.targetPort);
  if (tPort && tPort.accepts !== "any" && tPort.accepts !== rel.relationType)
    return { status: "warn", msg: `Target port only accepts ${tPort.accepts}.` };
  return PACKS[packKey].validate(rel.relationType, src.elementType, tgt.elementType);
}

/* ═════════════════ GEOMETRY ═════════════════ */
const RECT_W = 184, COMPACT_W = 76, COMPACT_H = 96, PORT_STEP = 20, PORTS_Y = 48;
const inPorts = (n) => n.ports.filter((p) => p.dir === "in");
const outPorts = (n) => n.ports.filter((p) => p.dir === "out");

const elMeta = (packKey, n) => (n.elementType ? PACKS[packKey].elements[n.elementType] : null);
const nodeShape = (packKey, n) => {
  const kind = n.subModel?.pack === "vp" || n.subModel?.pack === "cs" ? n.subModel.pack : schemaKindFor(n.elementType);
  if (kind === "vp") return "schema-vp";
  if (kind === "cs") return "schema-cs";
  return elMeta(packKey, n)?.shape || "rect";
};
const nodeW = (packKey, n) => {
  const shape = nodeShape(packKey, n);
  if (shape === "schema-vp" || shape === "schema-cs") return 168;
  return shape === "rect" ? RECT_W : COMPACT_W;
};
const nodeH = (packKey, n) => {
  const shape = nodeShape(packKey, n);
  if (shape === "schema-vp" || shape === "schema-cs") return 168;
  return shape === "rect"
    ? Math.max(76, PORTS_Y + Math.max(inPorts(n).length, outPorts(n).length) * PORT_STEP + 4)
    : COMPACT_H;
};

function portPos(packKey, node, port) {
  const list = port.dir === "in" ? inPorts(node) : outPorts(node);
  const i = list.findIndex((p) => p.id === port.id);
  const w = nodeW(packKey, node);
  const shape = nodeShape(packKey, node);
  if (shape === "rect" || shape === "schema-vp" || shape === "schema-cs")
    return { x: port.dir === "in" ? node.x : node.x + w, y: node.y + PORTS_Y + i * PORT_STEP };
  const baseY = node.y + 34 - ((list.length - 1) * PORT_STEP) / 2;
  return { x: port.dir === "in" ? node.x : node.x + w, y: baseY + i * PORT_STEP };
}
const bez = (a, b) => {
  const dx = Math.max(48, Math.abs(b.x - a.x) * 0.45);
  return { c1: { x: a.x + dx, y: a.y }, c2: { x: b.x - dx, y: b.y } };
};
const bezPoint = (a, c1, c2, b, t) => {
  const u = 1 - t;
  return {
    x: u*u*u*a.x + 3*u*u*t*c1.x + 3*u*t*t*c2.x + t*t*t*b.x,
    y: u*u*u*a.y + 3*u*u*t*c1.y + 3*u*t*t*c2.y + t*t*t*b.y,
  };
};

function EndMarker({ kind, at, dir, color }) {
  if (kind === "none") return null;
  const ang = (Math.atan2(dir.y, dir.x) * 180) / Math.PI;
  const rot = `rotate(${ang} ${at.x} ${at.y})`;
  if (kind === "open")
    return <path transform={rot} d={`M ${at.x - 10} ${at.y - 5} L ${at.x} ${at.y} L ${at.x - 10} ${at.y + 5}`} fill="none" stroke={color} strokeWidth="1.5" />;
  if (kind === "filledTri")
    return <path transform={rot} d={`M ${at.x - 11} ${at.y - 5} L ${at.x} ${at.y} L ${at.x - 11} ${at.y + 5} Z`} fill={color} />;
  if (kind === "hollowTri")
    return <path transform={rot} d={`M ${at.x - 13} ${at.y - 6} L ${at.x} ${at.y} L ${at.x - 13} ${at.y + 6} Z`} fill={SHEET} stroke={color} strokeWidth="1.5" />;
  if (kind === "filledDiamond")
    return <path transform={rot} d={`M ${at.x} ${at.y} L ${at.x + 8} ${at.y - 5} L ${at.x + 16} ${at.y} L ${at.x + 8} ${at.y + 5} Z`} fill={color} />;
  if (kind === "hollowDiamond")
    return <path transform={rot} d={`M ${at.x} ${at.y} L ${at.x + 8} ${at.y - 5} L ${at.x + 16} ${at.y} L ${at.x + 8} ${at.y + 5} Z`} fill={SHEET} stroke={color} strokeWidth="1.5" />;
  if (kind === "dot") return <circle cx={at.x} cy={at.y} r="3.2" fill={color} />;
  return null;
}

/* ═════════════════ SEED — nested, polyglot ═════════════════ */
let uid = 10;
const nid = (p) => `${p}-${uid++}`;
const mkPorts = () => [
  { id: nid("p"), dir: "in", accepts: "any" },
  { id: nid("p"), dir: "out", accepts: "any" },
];
const mkNode = (x, y, elementType, label, extra = {}) => ({
  id: nid("n"), x, y, elementType, label, ports: mkPorts(), subModel: null, ...extra,
});
const relBetween = (type, a, b) => ({
  id: nid("r"), relationType: type,
  sourceNode: a.id, sourcePort: outPorts(a)[0].id,
  targetNode: b.id, targetPort: inPorts(b)[0].id,
});

// interior BPMN model for the Business Process node
const bStart = mkNode(60, 210, "Start Event", "order received");
const bTask  = mkNode(200, 186, "Task", "Check order");
const bGate  = mkNode(452, 200, "Exclusive Gateway", "in stock?");
const bEnd   = mkNode(600, 210, "End Event", "fulfilled");
const BPMN_INTERIOR = {
  pack: "bpmn",
  nodes: [bStart, bTask, bGate, bEnd],
  rels: [
    relBetween("Sequence Flow", bStart, bTask),
    relBetween("Sequence Flow", bTask, bGate),
    relBetween("Sequence Flow", bGate, bEnd),
  ],
};

const rootGoal    = mkNode(96, 110, "Goal", "Launch configurator");
const rootProcess = mkNode(370, 260, "Business Process", "Order handling", { subModel: BPMN_INTERIOR });
const rootBlank   = mkNode(680, 130, null, "blank node");
const ROOT = {
  pack: "archimate",
  nodes: [rootGoal, rootProcess, rootBlank],
  rels: [
    relBetween("Realization", rootProcess, rootGoal),
    relBetween(null, rootBlank, rootGoal),
  ],
};

/* graph helpers: read / immutably update the graph at a path of node ids */
const getGraphAt = (g, path) =>
  path.length === 0 ? g : getGraphAt(g.nodes.find((n) => n.id === path[0]).subModel, path.slice(1));
const updateGraphAt = (g, path, fn) =>
  path.length === 0
    ? fn(g)
    : { ...g, nodes: g.nodes.map((n) => (n.id === path[0] ? { ...n, subModel: updateGraphAt(n.subModel, path.slice(1), fn) } : n)) };

/* ═════════════════ COMPONENT ═════════════════ */
export default function DesignNodeCanvas() {
  const [root, setRoot] = useState(null);
  useEffect(() => { document.title = "DesignNode"; }, []);
  useEffect(() => {
    let cancel = false;
    fetch("/data/designnode.json")
      .then((res) => { if (!res.ok) throw new Error("missing design sheet"); return res.json(); })
      .then((data) => { if (!cancel && data?.pack && Array.isArray(data.nodes)) setRoot(data); })
      .catch(() => { if (!cancel) setRoot(ROOT); });
    return () => { cancel = true; };
  }, []);
  const [path, setPath] = useState([]); // node ids from root down
  const [sel, setSel] = useState(null);
  const [ghost, setGhost] = useState(null);
  const svgRef = useRef(null);
  const dragRef = useRef(null);

  const graph = root ? getGraphAt(root, path) : { pack: "archimate", nodes: [], rels: [] };
  const pack = PACKS[graph.pack];
  const packKey = graph.pack;
  const { nodes, rels } = graph;
  const mutate = (fn) => setRoot((r) => updateGraphAt(r, path, fn));

  const byId = (id) => nodes.find((n) => n.id === id);
  const selNode = sel?.kind === "node" ? byId(sel.id) : null;
  const selRel = sel?.kind === "rel" ? rels.find((r) => r.id === sel.id) : null;

  // breadcrumb trail: [{label, packShort}] for each ancestor
  const trail = [];
  if (root) {
    let g = root;
    for (const id of path) {
      const n = g.nodes.find((x) => x.id === id);
      trail.push({ id, label: n.label, packShort: PACKS[n.subModel.pack].short });
      g = n.subModel;
    }
  }

  const svgPoint = useCallback((e) => {
    const r = svgRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }, []);

  if (!root) {
    return (
      <div style={{ minHeight: "100vh", background: BG, color: MUTED, padding: 30, fontFamily: "Archivo, sans-serif" }}>
        Loading sheet…
      </div>
    );
  }

  const navigateTo = (newPath) => { setPath(newPath); setSel(null); setGhost(null); dragRef.current = null; };

  /* interaction */
  const startDrag = (e, node) => {
    e.stopPropagation();
    const p = svgPoint(e);
    dragRef.current = { id: node.id, dx: p.x - node.x, dy: p.y - node.y };
    setSel({ kind: "node", id: node.id });
  };
  const onMove = (e) => {
    if (dragRef.current) {
      const p = svgPoint(e);
      const { id, dx, dy } = dragRef.current;
      mutate((g) => ({ ...g, nodes: g.nodes.map((n) => (n.id === id ? { ...n, x: Math.max(14, p.x - dx), y: Math.max(14, p.y - dy) } : n)) }));
    } else if (ghost) {
      setGhost((g) => ({ ...g, to: svgPoint(e) }));
    }
  };
  const onUp = (e) => {
    if (ghost) {
      const p = svgPoint(e);
      let hit = null;
      for (const n of nodes) {
        if (n.id === ghost.sourceNode) continue;
        for (const port of inPorts(n)) {
          const pp = portPos(packKey, n, port);
          if (Math.hypot(pp.x - p.x, pp.y - p.y) < 16) hit = { node: n, port };
        }
      }
      if (hit) {
        const r = { id: nid("r"), relationType: null, sourceNode: ghost.sourceNode, sourcePort: ghost.sourcePort, targetNode: hit.node.id, targetPort: hit.port.id };
        mutate((g) => ({ ...g, rels: [...g.rels, r] }));
        setSel({ kind: "rel", id: r.id });
      }
      setGhost(null);
    }
    dragRef.current = null;
  };
  const startConnect = (e, node, port) => {
    e.stopPropagation();
    const from = portPos(packKey, node, port);
    setGhost({ from, to: from, sourceNode: node.id, sourcePort: port.id });
  };

  /* mutations */
  const addNode = () => {
    const n = mkNode(120 + (nodes.length % 4) * 64, 90 + (nodes.length % 5) * 72, null, "blank node");
    mutate((g) => ({ ...g, nodes: [...g.nodes, n] }));
    setSel({ kind: "node", id: n.id });
  };
  const addSubprocess = (kind) => {
    const elementType = elementTypeFor(pack, kind);
    const label = kind === "cs" ? "Customer segment" : "Value proposition";
    const n = mkNode(120 + (nodes.length % 4) * 190, 90 + (nodes.length % 3) * 190, elementType, label, { subModel: { pack: kind, nodes: [], rels: [] } });
    mutate((g) => ({ ...g, nodes: [...g.nodes, n] }));
    setSel({ kind: "node", id: n.id });
  };
  const patchNode = (id, patch) => mutate((g) => ({ ...g, nodes: g.nodes.map((n) => (n.id === id ? { ...n, ...patch } : n)) }));
  const patchRel = (id, patch) => mutate((g) => ({ ...g, rels: g.rels.map((r) => (r.id === id ? { ...r, ...patch } : r)) }));
  const deleteNode = (id) => {
    mutate((g) => ({ ...g, nodes: g.nodes.filter((n) => n.id !== id), rels: g.rels.filter((r) => r.sourceNode !== id && r.targetNode !== id) }));
    setSel(null);
  };
  const deleteRel = (id) => { mutate((g) => ({ ...g, rels: g.rels.filter((r) => r.id !== id) })); setSel(null); };
  const addPort = (node, dir) => patchNode(node.id, { ports: [...node.ports, { id: nid("p"), dir, accepts: "any" }] });
  const removePort = (node, portId) => {
    mutate((g) => ({
      ...g,
      nodes: g.nodes.map((n) => (n.id === node.id ? { ...n, ports: n.ports.filter((p) => p.id !== portId) } : n)),
      rels: g.rels.filter((r) => r.sourcePort !== portId && r.targetPort !== portId),
    }));
  };
  const setPortAccepts = (node, portId, accepts) =>
    patchNode(node.id, { ports: node.ports.map((p) => (p.id === portId ? { ...p, accepts } : p)) });
  const setInterior = (node, packChoice) =>
    patchNode(node.id, { subModel: packChoice ? { pack: packChoice, nodes: [], rels: [] } : null });

  const typedPct = nodes.length ? Math.round((nodes.filter((n) => n.elementType).length / nodes.length) * 100) : 0;
  const warnCount = rels.filter((r) => validateRelation(packKey, r, byId(r.sourceNode), byId(r.targetNode)).status === "warn").length;
  const SPECTRUM = packSpectrum(packKey);

  const Crosshair = ({ x, y }) => (
    <g stroke={GRID} strokeOpacity="0.35" strokeWidth="1">
      <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
      <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
    </g>
  );

  /* node shape renderers */
  const renderNodeBody = (n) => {
    const typed = !!n.elementType;
    const m = elMeta(packKey, n);
    const ink = typed && m ? m.ink : PENCIL;
    const shape = nodeShape(packKey, n);
    const w = nodeW(packKey, n), h = nodeH(packKey, n);
    const selected = selNode?.id === n.id;

    if (shape === "schema-vp" || shape === "schema-cs") {
      const square = shape === "schema-vp";
      const stroke = square ? "#EAD06A" : "#EF8FB4";
      return (
        <>
          {square ? (
            <rect x={n.x} y={n.y} width={w} height={h} rx="6" fill={CARD} stroke={stroke} strokeWidth="1.6" />
          ) : (
            <circle cx={n.x + w / 2} cy={n.y + h / 2} r={w / 2 - 1} fill={CARD} stroke={stroke} strokeWidth="1.6" />
          )}
          <path
            d={square
              ? `M ${n.x + 2} ${n.y + 2} L ${n.x + w / 2} ${n.y + h / 2} M ${n.x + 2} ${n.y + h - 2} L ${n.x + w / 2} ${n.y + h / 2} M ${n.x + w / 2} ${n.y + h / 2} H ${n.x + w - 2}`
              : `M ${n.x + w / 2} ${n.y + h / 2} H ${n.x + 6} M ${n.x + w / 2} ${n.y + h / 2} L ${n.x + w - 18} ${n.y + 18} M ${n.x + w / 2} ${n.y + h / 2} L ${n.x + w - 18} ${n.y + h - 18}`}
            fill="none" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.2"
          />
          <text x={n.x + 12} y={n.y + 20} style={{ font: "500 9px 'IBM Plex Mono', monospace", letterSpacing: "0.12em", fill: stroke, userSelect: "none" }}>
            {square ? "VALUE PROPOSITION" : "CUSTOMER SEGMENT"}
          </text>
          <text x={n.x + 12} y={n.y + h / 2} style={{ font: "500 13px 'Archivo', sans-serif", fill: INKTXT, userSelect: "none" }}>
            {n.label.length > 18 ? n.label.slice(0, 17) + "…" : n.label}
          </text>
          {n.subModel && (
            <text x={n.x + w - 12} y={n.y + h - 14} textAnchor="end" style={{ font: "500 8px 'IBM Plex Mono', monospace", letterSpacing: "0.08em", fill: MUTED, userSelect: "none" }}>
              ▤ {PACKS[n.subModel.pack].short.toUpperCase()}
            </text>
          )}
          {selected && <rect x={n.x - 4} y={n.y - 4} width={w + 8} height={h + 8} fill="none" stroke={INKTXT} strokeOpacity="0.7" strokeWidth="1" strokeDasharray="2 3" />}
        </>
      );
    }
    if (shape === "circle") {
      const cx = n.x + w / 2, cy = n.y + 34, r = 26;
      return (
        <>
          <circle cx={cx} cy={cy} r={r} fill={CARD} stroke={ink} strokeWidth={n.elementType === "End Event" ? 3 : 1.6} />
          {n.elementType === "Intermediate Event" && <circle cx={cx} cy={cy} r={r - 5} fill="none" stroke={ink} strokeWidth="1.2" />}
          <text x={cx} y={n.y + h - 10} textAnchor="middle" style={{ font: "500 10.5px 'Archivo', sans-serif", fill: INKTXT, userSelect: "none" }}>
            {n.label.length > 13 ? n.label.slice(0, 12) + "…" : n.label}
          </text>
        </>
      );
    }
    if (shape === "diamond") {
      const cx = n.x + w / 2, cy = n.y + 34, half = 27;
      return (
        <>
          <path d={`M ${cx} ${cy - half} L ${cx + half} ${cy} L ${cx} ${cy + half} L ${cx - half} ${cy} Z`} fill={CARD} stroke={ink} strokeWidth="1.6" />
          <text x={cx} y={cy + 7} textAnchor="middle" style={{ font: "500 20px 'IBM Plex Mono', monospace", fill: ink, userSelect: "none" }}>
            {m?.glyph || "?"}
          </text>
          <text x={cx} y={n.y + h - 10} textAnchor="middle" style={{ font: "500 10.5px 'Archivo', sans-serif", fill: INKTXT, userSelect: "none" }}>
            {n.label.length > 13 ? n.label.slice(0, 12) + "…" : n.label}
          </text>
        </>
      );
    }
    // rect
    return (
      <>
        <rect x={n.x} y={n.y} width={w} height={h}
          fill={CARD} stroke={ink} strokeWidth={typed ? 1.4 : 1.2}
          strokeDasharray={typed ? undefined : "5 4"} style={{ transition: "stroke 240ms" }} />
        <rect x={n.x + 0.7} y={n.y + 0.7} width={w - 1.4} height="23"
          fill={typed ? ink : "transparent"} fillOpacity={typed ? 0.13 : 0} style={{ transition: "fill-opacity 240ms" }} />
        <line x1={n.x} y1={n.y + 24} x2={n.x + w} y2={n.y + 24}
          stroke={ink} strokeOpacity={typed ? 0.55 : 0.5} strokeWidth="1" strokeDasharray={typed ? undefined : "5 4"} />
        <text x={n.x + 12} y={n.y + 16}
          style={{ font: `${typed ? "500" : "italic 400"} 9px 'IBM Plex Mono', monospace`, letterSpacing: "0.13em", fill: typed ? ink : PENCIL, userSelect: "none" }}>
          {typed ? `«${n.elementType.toUpperCase()}»` : "«UNTYPED»"}
        </text>
        <text x={n.x + 12} y={n.y + 42}
          style={{ font: "500 13px 'Archivo', sans-serif", fill: typed ? INKTXT : MUTED, userSelect: "none" }}>
          {n.label.length > 22 ? n.label.slice(0, 21) + "…" : n.label}
        </text>
        {n.subModel && (
          <text x={n.x + w - 8} y={n.y + h - 8} textAnchor="end"
            style={{ font: "500 7.5px 'IBM Plex Mono', monospace", letterSpacing: "0.1em", fill: MUTED, userSelect: "none" }}>
            ▤ {PACKS[n.subModel.pack].short.toUpperCase()} · {n.subModel.nodes.length}
          </text>
        )}
        {selected && <rect x={n.x - 4} y={n.y - 4} width={w + 8} height={h + 8} fill="none" stroke={INKTXT} strokeOpacity="0.7" strokeWidth="1" strokeDasharray="2 3" />}
      </>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: `radial-gradient(1200px 700px at 38% 0%, #10152A 0%, ${BG} 55%)`, color: INKTXT, fontFamily: "'Archivo', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Archivo:wght@400;500;600&family=IBM+Plex+Mono:ital,wght@0,400;0,500;1,400&display=swap');
        * { box-sizing: border-box; }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .cap { text-transform: uppercase; letter-spacing: 0.14em; }
        select, input[type=text] {
          background: ${CARD}; color: ${INKTXT}; border: 1px solid ${HAIR}; border-radius: 2px;
          padding: 7px 9px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; width: 100%;
        }
        select:hover, input[type=text]:hover { border-color: ${MUTED}; }
        select:focus, input[type=text]:focus, button:focus-visible { outline: 2px solid ${INKTXT}; outline-offset: 1px; }
        button { cursor: pointer; }
        .btn {
          font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.12em;
          background: transparent; color: ${INKTXT}; border: 1px solid ${INKTXT}; border-radius: 2px; padding: 7px 13px;
          transition: background 140ms, color 140ms, border-color 140ms, box-shadow 140ms;
        }
        .btn:hover { background: ${INKTXT}; color: ${BG}; box-shadow: 0 0 18px rgba(233,231,223,0.25); }
        .btn.sub { border-color: ${HAIR}; color: ${MUTED}; }
        .btn.sub:hover { border-color: ${INKTXT}; background: transparent; color: ${INKTXT}; box-shadow: none; }
        .btn.rev { border-color: ${SIGNAL}; color: ${SIGNAL}; }
        .btn.rev:hover { background: ${SIGNAL}; color: ${BG}; box-shadow: 0 0 18px rgba(242,109,79,0.35); }
        .crumb { background: none; border: none; padding: 2px 0; font-family: 'IBM Plex Mono', monospace; font-size: 10px;
          text-transform: uppercase; letter-spacing: 0.12em; color: ${MUTED}; }
        .crumb:hover { color: ${INKTXT}; text-decoration: underline; }
        .fieldlabel { font-family:'IBM Plex Mono',monospace; font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.16em; color: ${MUTED}; margin: 0 0 5px; }
        .construction { animation: march 1.4s linear infinite; }
        @keyframes march { to { stroke-dashoffset: -18; } }
        .stamp-in { animation: stampin 260ms cubic-bezier(0.2, 1.4, 0.4, 1); }
        @keyframes stampin { from { transform: rotate(-2deg) scale(1.5); opacity: 0; } to { transform: rotate(-2deg) scale(1); opacity: 1; } }
        @media (max-width: 900px) { .layout { flex-direction: column; } .inspector { width: 100% !important; padding-left: 26px !important; } }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
      `}</style>

      {/* masthead */}
      <header style={{ padding: "26px 30px 0" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }}>
          <Link to="/" className="crumb" style={{ textDecoration: "none" }}>MindsCraft</Link>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 600, fontSize: 34, margin: 0, letterSpacing: "-0.01em", textShadow: "0 0 30px rgba(233,231,223,0.18)" }}>
            DesignNode
          </h1>
          <div className="mono cap" style={{ fontSize: 10, color: MUTED }}>
            Progressive typing canvas · Polyglot interiors
          </div>
          <div style={{ flex: 1 }} />
          <div className="mono cap" style={{ fontSize: 10, color: MUTED }}>
            Sheet 01{path.length ? `.${path.length}` : ""} · Rev A · {new Date().toISOString().slice(0, 10)}
          </div>
        </div>
        <div style={{ height: 2, background: SPECTRUM, marginTop: 14, boxShadow: "0 0 14px rgba(140,160,255,0.35)", transition: "background 300ms" }} />
        <div style={{ height: 1, background: HAIR, marginTop: 3 }} />
      </header>

      {/* toolbar + breadcrumb */}
      <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 30px 4px", flexWrap: "wrap" }}>
        {(pack.schema || packKey === "bmc") && (
          <>
            <button className="btn" onClick={() => addSubprocess("vp")}>+ Value proposition</button>
            <button className="btn" onClick={() => addSubprocess("cs")}>+ Customer segment</button>
          </>
        )}
        {!pack.schema && <button className="btn" onClick={addNode}>+ Blank node</button>}
        <span className="mono" style={{ fontSize: 10.5, color: MUTED }}>
          drag from an out-port <span style={{ color: INKTXT }}>●→</span> onto an in-port <span style={{ color: INKTXT }}>○</span> · click to refine · double-click ▤ to descend
        </span>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "4px 30px 12px", flexWrap: "wrap" }}>
        <button className="crumb" style={{ color: path.length ? MUTED : INKTXT }} onClick={() => navigateTo([])}>
          ⌂ Root · {PACKS[root.pack].short}
        </button>
        {trail.map((t, i) => (
          <span key={t.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className="mono" style={{ fontSize: 10, color: PENCIL }}>▸</span>
            <button className="crumb" style={{ color: i === trail.length - 1 ? INKTXT : MUTED }} onClick={() => navigateTo(path.slice(0, i + 1))}>
              {t.label} · {t.packShort}
            </button>
          </span>
        ))}
      </div>

      <div className="layout" style={{ display: "flex", alignItems: "stretch" }}>
        {/* the night sheet */}
        <div style={{ flex: 1, minWidth: 0, padding: "0 0 30px 30px", position: "relative" }}>
          <div style={{ position: "relative", border: `1px solid ${HAIR}`, background: SHEET, boxShadow: "0 24px 60px rgba(0,0,0,0.5), inset 0 0 120px rgba(10,13,21,0.8)" }}>
            <div style={{ position: "absolute", inset: 5, border: `1px solid ${GRID}`, opacity: 0.18, pointerEvents: "none" }} />
            {!pack.schema && <svg
              ref={svgRef}
              width="100%" height="580"
              style={{ display: "block", touchAction: "none" }}
              onPointerMove={onMove} onPointerUp={onUp}
              onPointerDown={() => setSel(null)}
            >
              <defs>
                <pattern id="mm" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke={GRID} strokeOpacity="0.05" strokeWidth="1" />
                </pattern>
                <pattern id="cm" width="50" height="50" patternUnits="userSpaceOnUse">
                  <rect width="50" height="50" fill="url(#mm)" />
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke={GRID} strokeOpacity="0.1" strokeWidth="1" />
                </pattern>
                <radialGradient id="sheetlight" cx="40%" cy="20%" r="80%">
                  <stop offset="0%" stopColor="#182036" />
                  <stop offset="100%" stopColor={SHEET} />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#sheetlight)" />
              <rect width="100%" height="100%" fill="url(#cm)" />
              <Crosshair x={26} y={26} />
              <Crosshair x={26} y={554} />

              {/* relations */}
              {rels.map((r) => {
                const sn = byId(r.sourceNode), tn = byId(r.targetNode);
                if (!sn || !tn) return null;
                const sp = sn.ports.find((p) => p.id === r.sourcePort);
                const tp = tn.ports.find((p) => p.id === r.targetPort);
                if (!sp || !tp) return null;
                const a = portPos(packKey, sn, sp), b = portPos(packKey, tn, tp);
                const { c1, c2 } = bez(a, b);
                const v = validateRelation(packKey, r, sn, tn);
                const selected = selRel?.id === r.id;
                const srcInk = sn.elementType ? PACKS[packKey].elements[sn.elementType].ink : null;
                const color = v.status === "warn" ? SIGNAL : r.relationType ? (srcInk || INKTXT) : PENCIL;
                const style = r.relationType ? pack.relStyle[r.relationType] : { dash: "5 5", end: "none", start: "none" };
                const mid = bezPoint(a, c1, c2, b, 0.5);
                const d = `M ${a.x} ${a.y} C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${b.x} ${b.y}`;
                const label = r.relationType ? r.relationType.toUpperCase() : "UNTYPED";
                const chipW = label.length * 6.4 + 20;
                return (
                  <g key={r.id} onPointerDown={(e) => { e.stopPropagation(); setSel({ kind: "rel", id: r.id }); }} style={{ cursor: "pointer" }}>
                    <path d={d} stroke="transparent" strokeWidth="16" fill="none" />
                    <path d={d} stroke={color} strokeOpacity={selected ? 0.3 : 0.12} strokeWidth={selected ? 8 : 5} fill="none" style={{ filter: "blur(3px)" }} />
                    <path className={r.relationType ? undefined : "construction"}
                      d={d} stroke={color} strokeWidth={selected ? 1.9 : 1.4}
                      strokeDasharray={style.dash || undefined} fill="none" />
                    <EndMarker kind={style.end} at={b} dir={{ x: b.x - c2.x, y: b.y - c2.y }} color={color} />
                    <EndMarker kind={style.start} at={a} dir={{ x: c1.x - a.x, y: c1.y - a.y }} color={color} />
                    <g>
                      <rect x={mid.x - chipW / 2} y={mid.y - 9} width={chipW} height="17" fill={SHEET} stroke={selected ? color : HAIR} strokeWidth="1" />
                      <text x={mid.x} y={mid.y + 3.5} textAnchor="middle"
                        style={{ font: "500 8.5px 'IBM Plex Mono', monospace", letterSpacing: "0.1em", fill: r.relationType ? color : PENCIL }}>
                        {label}
                      </text>
                      {v.status === "warn" && (
                        <path d={`M ${mid.x + chipW / 2 + 9} ${mid.y + 4} l 4.5 -8 l 4.5 8 z`} fill="none" stroke={SIGNAL} strokeWidth="1.3" />
                      )}
                    </g>
                  </g>
                );
              })}

              {/* ghost */}
              {ghost && (() => {
                const { c1, c2 } = bez(ghost.from, ghost.to);
                return <path className="construction" d={`M ${ghost.from.x} ${ghost.from.y} C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${ghost.to.x} ${ghost.to.y}`}
                  stroke={GRID} strokeOpacity="0.7" strokeWidth="1.3" strokeDasharray="4 4" fill="none" />;
              })()}

              {/* nodes */}
              {nodes.map((n) => {
                const typed = !!n.elementType;
                const m = elMeta(packKey, n);
                const ink = typed && m ? m.ink : PENCIL;
                const selected = selNode?.id === n.id;
                return (
                  <g key={n.id}
                    onPointerDown={(e) => startDrag(e, n)}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      const kind = schemaKindFor(n.elementType);
                      if (!n.subModel && kind) patchNode(n.id, { subModel: { pack: kind, nodes: [], rels: [] } });
                      if (n.subModel || kind) navigateTo([...path, n.id]);
                    }}
                    style={{ cursor: "grab", filter: typed ? `drop-shadow(0 0 ${selected ? 14 : 8}px ${ink}${selected ? "50" : "30"})` : undefined, transition: "filter 240ms" }}>
                    {renderNodeBody(n)}
                    {inPorts(n).map((p) => {
                      const pp = portPos(packKey, n, p);
                      return (
                        <g key={p.id}>
                          <line x1={pp.x - 8} y1={pp.y} x2={pp.x - 4} y2={pp.y} stroke={MUTED} strokeOpacity="0.6" strokeWidth="1" />
                          <circle cx={pp.x} cy={pp.y} r="4.4" fill={SHEET} stroke={p.accepts !== "any" ? INKTXT : PENCIL} strokeWidth="1.4" />
                        </g>
                      );
                    })}
                    {outPorts(n).map((p) => {
                      const pp = portPos(packKey, n, p);
                      return (
                        <g key={p.id} onPointerDown={(e) => startConnect(e, n, p)} style={{ cursor: "crosshair" }}>
                          <circle cx={pp.x} cy={pp.y} r="9" fill="transparent" />
                          {typed && <circle cx={pp.x} cy={pp.y} r="7" fill={ink} fillOpacity="0.25" style={{ filter: "blur(2px)" }} />}
                          <circle cx={pp.x} cy={pp.y} r="4.4" fill={ink} style={{ transition: "fill 240ms" }} />
                          <line x1={pp.x + 4} y1={pp.y} x2={pp.x + 8} y2={pp.y} stroke={MUTED} strokeOpacity="0.6" strokeWidth="1" />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>}
            {pack.schema && (
              <div style={{ height: 580, display: "flex", alignItems: "stretch" }}>
                <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 28 }}>
                  <svg viewBox="0 0 100 100" width="min(100%, 460px)" height="min(100%, 460px)">
                    {pack.schema === "square" ? (
                      <>
                        <rect x="1.2" y="1.2" width="97.6" height="97.6" rx="2.4" fill="#12182A" stroke="#EAD06A" strokeWidth="1.2" />
                        <path d="M1.2 1.2 50 50M1.2 98.8 50 50M50 50H98.8" fill="none" stroke="#EAD06A" strokeOpacity="0.5" />
                        <text x="8" y="52" fill="#EAD06A" fontSize="4.2" fontFamily="Archivo, sans-serif">Products & services</text>
                        <text x="56" y="18" fill="#7FD49A" fontSize="4.2" fontFamily="Archivo, sans-serif">Gain creators</text>
                        <text x="56" y="86" fill="#E8756D" fontSize="4.2" fontFamily="Archivo, sans-serif">Pain relievers</text>
                      </>
                    ) : (
                      <>
                        <circle cx="50" cy="50" r="48" fill="#12182A" stroke="#EF8FB4" strokeWidth="1.2" />
                        <path d="M50 50H2.5M50 50 84 16M50 50 84 84" fill="none" stroke="#EF8FB4" strokeOpacity="0.5" />
                        <text x="14" y="28" fill="#7FD49A" fontSize="4.2" fontFamily="Archivo, sans-serif">Gains</text>
                        <text x="62" y="52" fill="#E0B073" fontSize="4.2" fontFamily="Archivo, sans-serif">Jobs</text>
                        <text x="14" y="78" fill="#E8756D" fontSize="4.2" fontFamily="Archivo, sans-serif">Pains</text>
                      </>
                    )}
                  </svg>
                </div>
                <div style={{ width: 280, borderLeft: `1px solid ${HAIR}`, padding: "18px 16px", overflow: "auto" }}>
                  <div className="mono cap" style={{ fontSize: 10, color: MUTED, marginBottom: 10 }}>Sub-processes</div>
                  {nodes.length === 0 && (
                    <p style={{ fontSize: 13, lineHeight: 1.6, color: MUTED, margin: 0 }}>
                      Add a value proposition or a customer segment. Each one opens its own schema, not a blank node.
                    </p>
                  )}
                  {nodes.map((n) => (
                    <button key={n.id} className="btn" style={{ width: "100%", marginBottom: 8, justifyContent: "flex-start", textAlign: "left", borderColor: selNode?.id === n.id ? INKTXT : HAIR }}
                      onClick={() => setSel({ kind: "node", id: n.id })}
                      onDoubleClick={() => navigateTo([...path, n.id])}>
                      <span>
                        <span className="mono" style={{ display: "block", fontSize: 9, letterSpacing: "0.12em", color: schemaKindFor(n.elementType) === "cs" ? "#EF8FB4" : "#EAD06A" }}>
                          {(n.elementType || "SUB-PROCESS").toUpperCase()}
                        </span>
                        <span style={{ display: "block", marginTop: 3 }}>{n.label}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* title block */}
            <div className="mono" style={{
              position: "absolute", right: 5, bottom: 5, width: 224, background: PANEL,
              border: `1px solid ${HAIR}`, fontSize: 9, color: INKTXT, pointerEvents: "none",
            }}>
              <div style={{ height: 2, background: SPECTRUM, transition: "background 300ms" }} />
              <div className="cap" style={{ padding: "5px 9px", borderBottom: `1px solid ${HAIR}`, fontWeight: 500, display: "flex", justifyContent: "space-between" }}>
                <span>DesignNode kernel</span><span style={{ color: MUTED }}>DN-01{path.length ? `.${path.length}` : ""}</span>
              </div>
              <div style={{ display: "flex", borderBottom: `1px solid ${HAIR}` }}>
                <div className="cap" style={{ width: 82, padding: "4px 9px", color: MUTED, borderRight: `1px solid ${HAIR}` }}>Type pack</div>
                <div style={{ padding: "4px 9px" }}>{pack.name}</div>
              </div>
              <div style={{ display: "flex", borderBottom: `1px solid ${HAIR}` }}>
                <div className="cap" style={{ width: 82, padding: "4px 9px", color: MUTED, borderRight: `1px solid ${HAIR}` }}>Elements</div>
                <div style={{ padding: "4px 9px" }}>{nodes.length} nodes · {rels.length} rel · {typedPct}% typed</div>
              </div>
              <div style={{ display: "flex" }}>
                <div className="cap" style={{ width: 82, padding: "4px 9px", color: MUTED, borderRight: `1px solid ${HAIR}` }}>Revisions</div>
                <div style={{ padding: "4px 9px", color: warnCount ? SIGNAL : APPROVE }}>
                  {warnCount ? `△ ${warnCount} open` : "✓ none open"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* specification panel */}
        <div className="inspector" style={{ width: 316, flexShrink: 0, padding: "0 30px 30px 20px" }}>
          <div style={{ border: `1px solid ${HAIR}`, borderTop: "none", background: PANEL, minHeight: 583, boxShadow: "0 24px 60px rgba(0,0,0,0.4)" }}>
            <div style={{ height: 2, background: SPECTRUM, transition: "background 300ms" }} />
            <div className="mono cap" style={{ fontSize: 10, fontWeight: 500, padding: "10px 16px", borderBottom: `1px solid ${HAIR}`, display: "flex", justifyContent: "space-between" }}>
              <span>Specification</span>
              <span style={{ color: MUTED }}>{selNode ? selNode.id : selRel ? selRel.id : "—"}</span>
            </div>

            {!sel && (
              <div style={{ padding: 16 }}>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: MUTED, margin: "4px 0 22px" }}>
                  Nothing selected. This sheet speaks <span style={{ color: INKTXT }}>{pack.name}</span> — but any node can hold an interior model in another language.
                </p>
                <div className="fieldlabel">Pigment index — {pack.short}</div>
                {Object.entries(pack.groups).map(([name, ink]) => (
                  <div key={name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderBottom: `1px solid ${HAIR}` }}>
                    <span style={{ width: 22, height: 13, background: `${ink}22`, border: `1.4px solid ${ink}`, boxShadow: `0 0 8px ${ink}40`, display: "inline-block" }} />
                    <span className="mono" style={{ fontSize: 10.5, color: INKTXT }}>{name}</span>
                    <span className="mono" style={{ fontSize: 9.5, color: MUTED, marginLeft: "auto" }}>{ink}</span>
                  </div>
                ))}
              </div>
            )}

            {selNode && (
              <div style={{ padding: 16 }}>
                <div className="fieldlabel">Label</div>
                <input type="text" value={selNode.label} onChange={(e) => patchNode(selNode.id, { label: e.target.value })} style={{ marginBottom: 14, fontSize: 13, fontFamily: "'Archivo', sans-serif" }} />

                <div className="fieldlabel">Element type — {pack.short}</div>
                <select value={selNode.elementType || ""} onChange={(e) => {
                  const elementType = e.target.value || null;
                  const kind = schemaKindFor(elementType);
                  const patch = { elementType };
                  if (kind && !selNode.subModel) patch.subModel = { pack: kind, nodes: [], rels: [] };
                  patchNode(selNode.id, patch);
                }}>
                  <option value="">— untyped —</option>
                  {Object.keys(pack.groups).map((group) => (
                    <optgroup key={group} label={group}>
                      {Object.entries(pack.elements).filter(([, m]) => m.group === group).map(([t]) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                {selNode.elementType && (
                  <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 9 }}>
                    <span style={{ width: 22, height: 13, background: `${elMeta(packKey, selNode).ink}22`, border: `1.4px solid ${elMeta(packKey, selNode).ink}`, boxShadow: `0 0 8px ${elMeta(packKey, selNode).ink}40` }} />
                    <span className="mono" style={{ fontSize: 10, color: MUTED }}>
                      {elMeta(packKey, selNode).group}{elMeta(packKey, selNode).cat ? ` · ${elMeta(packKey, selNode).cat}` : ""}
                    </span>
                  </div>
                )}
                <p className="mono" style={{ fontSize: 9.5, color: MUTED, lineHeight: 1.6, margin: "10px 0 0" }}>
                  Identity survives retyping — attached relations are re-checked, never dropped.
                </p>

                {/* interior — the polyglot descent */}
                <div className="fieldlabel" style={{ marginTop: 20 }}>Interior model</div>
                {!selNode.subModel ? (
                  <select value="" onChange={(e) => e.target.value && setInterior(selNode, e.target.value)}>
                    <option value="">— none · choose a language —</option>
                    <option value="vp">Value proposition schema</option>
                    <option value="cs">Customer segment schema</option>
                    {Object.entries(PACKS).filter(([k]) => k !== "vp" && k !== "cs").map(([k, p]) => (
                      <option key={k} value={k}>{p.name}</option>
                    ))}
                  </select>
                ) : (
                  <div>
                    <div className="mono" style={{ fontSize: 10.5, color: INKTXT, marginBottom: 8 }}>
                      ▤ {PACKS[selNode.subModel.pack].name} · {selNode.subModel.nodes.length} nodes · {selNode.subModel.rels.length} rel
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn" style={{ flex: 1 }} onClick={() => navigateTo([...path, selNode.id])}>Descend ⤵</button>
                      <button className="btn sub" onClick={() => setInterior(selNode, null)}>Remove</button>
                    </div>
                  </div>
                )}
                <p className="mono" style={{ fontSize: 9.5, color: MUTED, lineHeight: 1.6, margin: "8px 0 0" }}>
                  A node's interior is a full graph in its own language — the exterior stays a single node on this sheet.
                </p>

                <div className="fieldlabel" style={{ marginTop: 20 }}>Ports</div>
                {selNode.ports.map((p) => (
                  <div key={p.id} style={{ display: "flex", gap: 7, alignItems: "center", marginBottom: 6 }}>
                    <span className="mono" style={{ fontSize: 10, color: INKTXT, width: 34, flexShrink: 0 }}>
                      {p.dir === "in" ? "→ IN" : "OUT →"}
                    </span>
                    {p.dir === "in" ? (
                      <select value={p.accepts} onChange={(e) => setPortAccepts(selNode, p.id, e.target.value)} style={{ flex: 1, fontSize: 11 }}>
                        <option value="any">accepts any</option>
                        {pack.relations.map((t) => <option key={t} value={t}>accepts {t}</option>)}
                      </select>
                    ) : (
                      <span className="mono" style={{ flex: 1, fontSize: 10, color: MUTED }}>emits relations</span>
                    )}
                    <button className="btn sub" style={{ padding: "4px 8px" }} onClick={() => removePort(selNode, p.id)} aria-label="Remove port">×</button>
                  </div>
                ))}
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button className="btn sub" onClick={() => addPort(selNode, "in")}>+ Input</button>
                  <button className="btn sub" onClick={() => addPort(selNode, "out")}>+ Output</button>
                </div>

                <button className="btn rev" style={{ marginTop: 26, width: "100%" }} onClick={() => deleteNode(selNode.id)}>
                  Delete node + relations
                </button>
              </div>
            )}

            {selRel && (() => {
              const sn = byId(selRel.sourceNode), tn = byId(selRel.targetNode);
              const v = validateRelation(packKey, selRel, sn, tn);
              return (
                <div style={{ padding: 16 }}>
                  <div className="fieldlabel">Between</div>
                  <div className="mono" style={{ fontSize: 11.5, color: INKTXT, marginBottom: 16, lineHeight: 1.5 }}>
                    {sn?.label} <span style={{ color: MUTED }}>⟶</span> {tn?.label}
                  </div>

                  <div className="fieldlabel">Relation type — {pack.short}</div>
                  <select value={selRel.relationType || ""} onChange={(e) => patchRel(selRel.id, { relationType: e.target.value || null })}>
                    <option value="">— untyped —</option>
                    {pack.relations.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>

                  {v.status === "warn" && (
                    <div style={{ marginTop: 16, border: `1.4px solid ${SIGNAL}`, background: "rgba(242,109,79,0.07)", padding: "10px 12px" }}>
                      <div className="mono cap" style={{ fontSize: 9, color: SIGNAL, fontWeight: 500, marginBottom: 5 }}>△ Revision note</div>
                      <div style={{ fontSize: 12.5, lineHeight: 1.55, color: INKTXT }}>{v.msg}</div>
                    </div>
                  )}
                  {v.status === "ok" && (
                    <div className="stamp-in" style={{ marginTop: 16, display: "inline-block", border: `1.6px solid ${APPROVE}`, color: APPROVE, padding: "6px 14px", transform: "rotate(-2deg)", boxShadow: `0 0 16px ${APPROVE}30, inset 0 0 16px ${APPROVE}12` }}>
                      <span className="mono cap" style={{ fontSize: 10.5, fontWeight: 500 }}>✓ Checked</span>
                    </div>
                  )}
                  {v.status === "untyped" && (
                    <div style={{ marginTop: 16, border: `1px dashed ${PENCIL}`, padding: "10px 12px", fontSize: 12, color: MUTED, lineHeight: 1.55 }}>
                      {v.msg || "Untyped — refine to check."}
                    </div>
                  )}

                  <p className="mono" style={{ fontSize: 9.5, color: MUTED, lineHeight: 1.65, margin: "14px 0 0" }}>
                    Checks are soft: nonstandard combinations are marked for revision, never blocked. Retyping either node re-runs this check.
                  </p>

                  <button className="btn rev" style={{ marginTop: 26, width: "100%" }} onClick={() => deleteRel(selRel.id)}>
                    Delete relation
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
