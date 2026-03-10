import { useState, useEffect, useRef } from "react";

// ===== pmstudio.ai — Light Theme, Service Agents =====

function GhostLogo({ size = 32 }) {
  return <svg width={size} height={size} viewBox="0 0 120 130" fill="none">
    <path d="M60 5C30 5 8 30 8 60v55c0 4 3 7 6 4l10-10c3-3 7-3 10 0l6 8c3 3 7 3 10 0l6-8c3-3 7-3 10 0l6 8c3 3 7 3 10 0l6-8c3-3 7-3 10 0l10 10c3 3 6 0 6-4V60c0-30-22-55-54-55z" fill="#4AADFF"/>
    <rect x="35" y="42" width="22" height="16" rx="3" fill="white"/>
    <rect x="63" y="42" width="22" height="16" rx="3" fill="white"/>
    <circle cx="44" cy="50" r="5" fill="#1E293B"/>
    <circle cx="72" cy="50" r="5" fill="#1E293B"/>
    <path d="M45 72c4 5 12 7 18 3" stroke="#3B8BDB" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M28 80c2-2 4-1 4 1s-2 4-4 4-3-2-3-3 1-1 3-2z" fill="#3B8BDB"/>
    <path d="M88 78c-2-1-4 0-4 2s2 4 4 4 3-2 3-3-1-2-3-3z" fill="#3B8BDB"/>
  </svg>;
}
const AGENTS = {
  slack: { id: "slack", name: "Slack", role: "Channels & Threads", icon: "💬", color: "#E01E5A", bg: "#FFF1F2", tag: "#FECDD3" },
  zendesk: { id: "zendesk", name: "Zendesk", role: "Tickets & CSAT", icon: "🎫", color: "#03B1A8", bg: "#F0FDFA", tag: "#99F6E4" },
  mixpanel: { id: "mixpanel", name: "Mixpanel", role: "Behavior & Funnels", icon: "📈", color: "#7856FF", bg: "#FAF5FF", tag: "#DDD6FE" },
};

const INTEGRATIONS = [
  { id: "slack", name: "Slack", icon: "💬", desc: "Channels, threads, feedback", pop: true },
  { id: "zendesk", name: "Zendesk", icon: "🎫", desc: "Tickets, CSAT, volume", pop: true },
  { id: "mixpanel", name: "Mixpanel", icon: "📈", desc: "Behavior, funnels, retention", pop: true },
  { id: "hotjar", name: "Hotjar", icon: "🖱️", desc: "Replays, heatmaps" },
  { id: "intercom", name: "Intercom", icon: "💭", desc: "Chat logs" },
  { id: "csv", name: "Upload CSV", icon: "📄", desc: "NPS, interviews, custom" },
];

const GOALS = ["Reduce churn", "Grow enterprise", "Increase activation", "Improve retention", "Competitive response", "Expand market"];
const PRODUCT = { name: "Acme Analytics", category: "Product Analytics", customers: "B2B SaaS mid-market", pricing: "Freemium — Free / Pro $49 / Enterprise" };

const MSGS = [
  { id: 1, agent: "slack", time: "14:02", type: "finding", text: "Export-related support tickets up 240% month-over-month. 41 tickets this week vs. 12 four weeks ago. Strongest correlation with enterprise accounts (30+ seats) requesting data portability for compliance." },
  { id: 2, agent: "zendesk", time: "14:10", type: "finding", text: "Started investigating competitor churn rates. Combining public data with app review analysis.\n\nInterim finding: CompetitorX reviews show \"needs better permissions\" and \"can't manage team access\" surging +180% in last 3 months. Lack of granular controls is driving enterprise dissatisfaction." },
  { id: 3, agent: "mixpanel", time: "14:18", type: "finding", text: "Completed 8 user interviews this week. Key pattern: enterprise users (30+ seats) consistently cite permission controls as #1 frustration. 6 of 8 interviewees have considered switching to CompetitorX for this." },
  { id: 4, agent: "slack", time: "14:25", type: "report", text: "📋 Report Updated\n\nAnalysis results reflected in the report. Check the right panel. Hypothesis confidence updated from Medium (65%) → High (82%)." },
  { id: 5, agent: "zendesk", time: "14:32", type: "suggestion", text: "Cross-referencing with Slack Agent and Mixpanel Agent: CompetitorX launched team permissions + SSO on Feb 26. Their implementation is basic (3 fixed roles). Given our interview data showing demand for granular per-dashboard permissions, I recommend a differentiated approach. Window: 2-3 months before this becomes table stakes.", status: null },
  { id: 6, agent: "slack", time: "14:40", type: "finding", text: "Enterprise NPS dropped from 52 to 28 over 4 months. Strongest correlation: accounts with 30+ users who lack permission controls. This is systemic, not a single-account issue." },
  { id: 7, agent: "mixpanel", time: "14:48", type: "finding", text: "Session replay analysis: 68% rage-click rate on Settings page (vs. 8% site average). Top areas: Export button (34%), Team tab (22%). Users are actively looking for features that don't exist yet." },
  { id: 8, agent: "zendesk", time: "14:55", type: "finding", text: "DataDash raised $25M Series B. Expanding enterprise sales team from 5 to 20. They're moving upmarket aggressively — timeline to respond is narrowing." },
  { id: 9, agent: "slack", time: "15:02", type: "finding", text: "Revenue at risk calculation: Lost (confirmed) $73K from 3 cancelled accounts. Threatened (explicit) $168K from escalations. Deals blocked $130K from CompetitorX losses. Total: $371K ARR at risk, traced to specific accounts." },
  { id: 10, agent: "mixpanel", time: "15:10", type: "suggestion", text: "Based on cross-agent consensus: Bulk Export + Team Permissions should be prioritized. 32 signals across all three agents, $371K ARR at risk. I suggest the differentiated approach — scheduled auto-exports + per-dashboard permissions. No competitor has this combination.", status: null },
];

const REPORT = [
  { title: "Hypothesis Confidence", type: "confidence", prev: 65, curr: 82 },
  { title: "Core Hypothesis", type: "hypothesis", text: "AI-powered hyper-personalized experience subscriptions can improve retention rates by 40%+ compared to existing services." },
  { title: "Signal Breakdown", type: "breakdown", items: [
    { agent: "slack", text: "23 signals: export requests (8), permission complaints (6), NPS decline (4), performance (3), misc (2)" },
    { agent: "mixpanel", text: "14 signals: user interviews (8), session replays (4), survey responses (2)" },
    { agent: "zendesk", text: "10 signals: competitor moves (4), market trends (3), funding news (2), pricing changes (1)" },
  ]},
  { title: "Cross-Agent Pattern", type: "pattern", text: "Slack Agent, Mixpanel Agent, and Zendesk Agent independently identified the export + permissions gap. When 3 agents converge on the same pattern, historical accuracy is 85%. High-confidence finding." },
  { title: "Revenue Impact", type: "revenue", items: [
    { label: "Lost (confirmed)", value: "$73K", detail: "3 cancelled accounts" },
    { label: "Threatened", value: "$168K", detail: "4 escalated accounts" },
    { label: "Deals blocked", value: "$130K", detail: "2 lost to CompetitorX" },
    { label: "Total at risk", value: "$371K", detail: "High confidence" },
  ]},
];

const RECS = [
  { id: "r1", rank: 1, title: "Bulk Export + Team Permissions", confidence: 92, basis: "Cross-agent consensus. 32 signals, $371K at risk.", agents: ["slack", "zendesk", "mixpanel"],
    scores: { signal: 95, strategic: 88, market: 85, feasibility: 70 },
    tasks: [{ t: "Bulk export API (CSV/JSON/PDF)", e: "3d" },{ t: "Scheduled auto-exports", e: "2d" },{ t: "RBAC model (Admin/Editor/Viewer)", e: "5d" },{ t: "Per-dashboard permissions", e: "3d" },{ t: "Team management UI", e: "3d" }] },
  { id: "r2", rank: 2, title: "SSO Implementation (SAML)", confidence: 74, basis: "Acme Corp $120K, April deadline.", agents: ["slack", "zendesk"],
    scores: { signal: 65, strategic: 82, market: 78, feasibility: 80 },
    tasks: [{ t: "SAML integration", e: "5d" },{ t: "SSO settings UI", e: "2d" }] },
  { id: "r3", rank: 3, title: "Dashboard Performance Fix", confidence: 68, basis: "P95 regression to 4.2s. Quick fix.", agents: ["slack"],
    scores: { signal: 60, strategic: 45, market: 30, feasibility: 95 },
    tasks: [{ t: "Profile deploy #847", e: "1d" },{ t: "Add Redis caching", e: "1d" }] },
];

const SHIPPED = [
  { id: "s1", t: "In-App Notifications", date: "Jan 15", conf: 78, status: "exceeded", agents: "Slack + Mixpanel", pred: { support: "-30%", dau: "+15%" }, actual: { support: "-34%", dau: "+18%" } },
  { id: "s2", t: "Advanced Search", date: "Dec 3", conf: 85, status: "partial", agents: "Slack + Zendesk", pred: { support: "-50%", sessions: "+10%" }, actual: { support: "-42%", sessions: "+7%" } },
];

// ===== STYLES =====
const css = `
  @keyframes slideUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
  @keyframes typing{0%{opacity:.2}50%{opacity:1}100%{opacity:.2}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
  @keyframes glow{0%,100%{box-shadow:0 0 0 0 rgba(59,130,246,.15)}50%{box-shadow:0 0 16px 3px rgba(59,130,246,.08)}}
  input:focus,textarea:focus{outline:none}
  ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#D1D5DB;border-radius:3px}
  *{box-sizing:border-box;margin:0;padding:0}
`;

function AgentBadge({ id, size = "sm" }) {
  const a = AGENTS[id]; if (!a) return null;
  const s = size === "lg" ? 36 : 28;
  return <div style={{ width: s, height: s, borderRadius: s, background: a.bg, border: `2px solid ${a.tag}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size === "lg" ? 16 : 13, flexShrink: 0 }}>{a.icon}</div>;
}

function Tag({ text, color, bg }) {
  return <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 10, background: bg || "#F1F5F9", color: color || "#64748B", letterSpacing: .3 }}>{text}</span>;
}

function ScoreBar({ label, value, color }) {
  return <div style={{ marginBottom: 8 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
      <span style={{ fontSize: 12, color: "#64748B" }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color }}>{value}%</span>
    </div>
    <div style={{ height: 6, background: "#F1F5F9", borderRadius: 3 }}><div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 3, transition: "width .5s ease" }} /></div>
  </div>;
}

// ===== MAIN =====
export default function PMStudio() {
  const [page, setPage] = useState("login");
  const [obStep, setObStep] = useState(0);
  const [urlInput, setUrlInput] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [goals, setGoals] = useState([]);
  const [connected, setConnected] = useState([]);
  const [connecting, setConnecting] = useState(null);
  const [progress, setProgress] = useState(0);
  const [leftTab, setLeftTab] = useState("all");
  const [rightTab, setRightTab] = useState("report");
  const [visibleMsgs, setVisibleMsgs] = useState(3);
  const [chatInput, setChatInput] = useState("");
  const [extraMsgs, setExtraMsgs] = useState([]);
  const [typing, setTyping] = useState(false);
  const [decisions, setDecisions] = useState({});
  const [decModal, setDecModal] = useState(null);
  const [decWhy, setDecWhy] = useState("");
  const [expTask, setExpTask] = useState(null);
  const [simming, setSimming] = useState(null);
  const [simRes, setSimRes] = useState({});
  const [road, setRoad] = useState([
    { id: "rd1", t: "SSO Implementation", st: "wip", src: "Slack + Zendesk", prog: 40 },
    { id: "rd2", t: "CSV Import Fix", st: "wip", src: "Slack", prog: 75 },
  ]);
  const [expShip, setExpShip] = useState(null);
  const feedEnd = useRef(null);

  const allMsgs = [...MSGS.slice(0, visibleMsgs), ...extraMsgs];
  const filteredMsgs = leftTab === "all" ? allMsgs : allMsgs.filter(m => m.agent === leftTab);

  useEffect(() => { feedEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [allMsgs.length, extraMsgs.length]);
  useEffect(() => { if (page === "main") { const t = setInterval(() => setVisibleMsgs(p => Math.min(p + 1, MSGS.length)), 3500); return () => clearInterval(t); } }, [page]);

  const doAnalyze = () => { setAnalyzing(true); setTimeout(() => { setAnalyzing(false); setAnalyzed(true); }, 2000); };
  const doConnect = id => { setConnecting(id); setTimeout(() => { setConnected(p => [...p, id]); setConnecting(null); }, 1200); };
  const doIngest = () => { setObStep(3); let p = 0; const t = setInterval(() => { p += Math.random() * 12 + 6; if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => setPage("main"), 600); } setProgress(Math.min(p, 100)); }, 350); };

  const doChat = () => {
    if (!chatInput.trim()) return;
    setExtraMsgs(p => [...p, { id: Date.now(), agent: "pm", time: "Now", type: "pm", text: chatInput.trim() }]);
    setChatInput(""); setTyping(true);
    setTimeout(() => {
      const l = chatInput.toLowerCase();
      let ra = leftTab !== "all" ? leftTab : "slack";
      let t;
      if (l.includes("export") || l.includes("permission")) { t = "The export + permissions cluster has 32 signals across all three agents. $371K ARR directly at risk. CompetitorX shipped both 2 days ago but their implementation is basic — 3 fixed roles, no per-resource granularity. Zendesk Agent recommends the differentiated approach: scheduled auto-exports + per-dashboard permissions."; }
      else if (l.includes("competitor") || l.includes("zendesk")) { ra = "zendesk"; t = "CompetitorX launched permissions + SSO on Feb 26. Basic implementation. DataDash raised $25M and is hiring enterprise sales aggressively. Window for differentiated response: 2-3 months. I recommend moving fast on the granular permissions approach — no competitor has this."; }
      else if (l.includes("interview") || l.includes("user") || l.includes("mixpanel")) { ra = "mixpanel"; t = "8 interviews completed. The pattern is clear: enterprise users with 30+ seats all cite permission controls as their top frustration. 6 of 8 have actively evaluated CompetitorX. The rage-click data from session replays confirms — 68% on Settings page, mostly on the Team tab where permissions should be."; }
      else if (l.includes("nps") || l.includes("churn") || l.includes("revenue")) { ra = "slack"; t = "Enterprise NPS: 52 → 28 over 4 months. Revenue at risk: $371K traceable to specific accounts. Lost: $73K (3 cancellations). Threatened: $168K (4 escalations). Deals blocked: $130K (CompetitorX wins). The signal cluster is the strongest I've measured."; }
      else { t = "Across all agents, export + permissions is the dominant pattern. Slack Agent sees it in the numbers (tickets +240%, NPS -24pts). Mixpanel Agent confirmed through interviews (6/8 considering switching). Zendesk Agent validated competitively (CompetitorX just shipped, but basic). Check the Report tab for the full cross-agent analysis."; ra = "zendesk"; }
      setExtraMsgs(p => [...p, { id: Date.now() + 1, agent: ra, time: "Now", type: "response", text: t }]);
      setTyping(false);
    }, 1500);
  };

  const doDecision = (msgId, type) => {
    setDecisions(p => ({ ...p, [msgId]: { type, reason: decWhy, date: new Date().toLocaleDateString() } }));
    if (type === "accepted") {
      const msg = allMsgs.find(m => m.id === msgId);
      if (msg) setRoad(p => [{ id: `rd-${msgId}`, t: msg.text.slice(0, 60) + "...", st: "next", src: AGENTS[msg.agent]?.name, prog: 0, isNew: true }, ...p]);
    }
    setDecModal(null); setDecWhy("");
  };

  const doSim = id => { setSimming(id); setTimeout(() => { setSimming(null); setSimRes(p => ({ ...p, [id]: { retention: "+8-12%", nps: "+15pts", pipeline: "~$200K", support: "-60%" } })); }, 2000); };

  const fonts = <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />;
  const font = "'Nunito', sans-serif";

  // ===== LOGIN =====
  if (page === "login") return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: font, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {fonts}<style>{css}</style>
      <div style={{ textAlign: "center", animation: "fadeIn .6s ease" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 28 }}>
          <GhostLogo size={42} />
          <span style={{ fontSize: 24, fontWeight: 800, color: "#1E293B" }}>PM Studio</span>
          <Tag text="BETA" color="#3B82F6" bg="#EFF6FF" />
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "#1E293B", lineHeight: 1.3, marginBottom: 8 }}>Product decisions,<br />co-created with agents.</h1>
        <p style={{ fontSize: 14, color: "#64748B", marginBottom: 32 }}>Your AI product team that learns how you think.</p>
        <button onClick={() => setPage("onboard")} style={{ padding: "12px 32px", borderRadius: 10, border: "none", background: "#fff", color: "#333", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: font, display: "inline-flex", alignItems: "center", gap: 10, boxShadow: "0 1px 3px rgba(0,0,0,.1), 0 1px 2px rgba(0,0,0,.06)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Sign in with Google
        </button>
      </div>
    </div>
  );

  // ===== ONBOARDING =====
  if (page === "onboard") return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: font, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {fonts}<style>{css}</style>
      <div style={{ maxWidth: 540, width: "100%", padding: 36, animation: "fadeIn .5s ease" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
          <GhostLogo size={34} />
          <span style={{ fontSize: 18, fontWeight: 800, color: "#1E293B" }}>PM Studio</span>
          <Tag text="BETA" color="#3B82F6" bg="#EFF6FF" />
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
          {["Product", "Goals", "Agents"].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: 8, background: i <= obStep ? "#3B82F6" : "#E2E8F0" }} />
              <span style={{ fontSize: 11, color: i <= obStep ? "#3B82F6" : "#94A3B8", fontWeight: 600 }}>{s}</span>
              {i < 2 && <div style={{ width: 20, height: 2, background: i < obStep ? "#3B82F6" : "#E2E8F0", margin: "0 2px", borderRadius: 1 }} />}
            </div>
          ))}
        </div>

        {obStep === 0 && <div style={{ animation: "slideUp .4s ease" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1E293B", marginBottom: 6 }}>What's your product?</h2>
          <p style={{ fontSize: 13, color: "#64748B", marginBottom: 20 }}>Paste your URL. PM Studio will analyze it and spin up your agent team.</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input value={urlInput} onChange={e => setUrlInput(e.target.value)} placeholder="https://yourproduct.com" style={{ flex: 1, padding: "10px 14px", background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14, color: "#1E293B", fontFamily: font }} />
            <button onClick={doAnalyze} disabled={!urlInput.trim() || analyzing} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: "#3B82F6", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: font, opacity: !urlInput.trim() ? .5 : 1 }}>{analyzing ? "Analyzing..." : "Analyze"}</button>
          </div>
          {analyzing && <div style={{ padding: 14, borderRadius: 10, background: "#fff", border: "1px solid #E2E8F0", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 14, height: 14, border: "2px solid #BFDBFE", borderTopColor: "#3B82F6", borderRadius: "50%", animation: "spin .7s linear infinite" }} />
            <span style={{ fontSize: 13, color: "#3B82F6" }}>Reading your product...</span>
          </div>}
          {analyzed && <div style={{ animation: "slideUp .4s ease" }}>
            <div style={{ padding: 16, borderRadius: 10, background: "#fff", border: "1px solid #E2E8F0", marginBottom: 16 }}>
              {Object.entries({ Product: PRODUCT.name, Category: PRODUCT.category, Customers: PRODUCT.customers, Pricing: PRODUCT.pricing }).map(([k, v], i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 11, color: "#94A3B8", fontWeight: 700, minWidth: 70 }}>{k}</span>
                  <span style={{ fontSize: 13, color: "#1E293B" }}>{v}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setObStep(1)} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: "#3B82F6", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: font }}>Looks good → Next</button>
          </div>}
        </div>}

        {obStep === 1 && <div style={{ animation: "slideUp .4s ease" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1E293B", marginBottom: 6 }}>Current goals?</h2>
          <p style={{ fontSize: 13, color: "#64748B", marginBottom: 20 }}>Your agents optimize around these. Pick 1-3.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
            {GOALS.map(g => { const s = goals.includes(g); return <button key={g} onClick={() => setGoals(p => s ? p.filter(x => x !== g) : p.length < 3 ? [...p, g] : p)} style={{ padding: "8px 16px", borderRadius: 20, border: `1.5px solid ${s ? "#3B82F6" : "#E2E8F0"}`, background: s ? "#EFF6FF" : "#fff", color: s ? "#3B82F6" : "#64748B", fontSize: 13, fontWeight: s ? 600 : 400, cursor: "pointer", fontFamily: font }}>{g}</button>; })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button onClick={() => setObStep(0)} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #E2E8F0", background: "#fff", color: "#64748B", fontSize: 12, cursor: "pointer", fontFamily: font }}>← Back</button>
            <button onClick={() => setObStep(2)} disabled={!goals.length} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: goals.length ? "#3B82F6" : "#E2E8F0", color: goals.length ? "#fff" : "#94A3B8", fontSize: 13, fontWeight: 700, cursor: goals.length ? "pointer" : "not-allowed", fontFamily: font }}>Next →</button>
          </div>
        </div>}

        {obStep === 2 && <div style={{ animation: "slideUp .4s ease" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1E293B", marginBottom: 6 }}>Spin up your agents</h2>
          <p style={{ fontSize: 13, color: "#64748B", marginBottom: 20 }}>Connect data sources. Each spawns a specialized agent.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
            {INTEGRATIONS.map(i => { const done = connected.includes(i.id), doing = connecting === i.id; return (
              <div key={i.id} onClick={() => !done && !doing && doConnect(i.id)} style={{ padding: 14, borderRadius: 10, cursor: done ? "default" : "pointer", background: done ? "#F0FDF4" : "#fff", border: `1.5px solid ${done ? "#86EFAC" : "#E2E8F0"}`, transition: "all .2s", opacity: doing ? .6 : 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}><span style={{ fontSize: 16 }}>{i.icon}</span><span style={{ fontSize: 13, fontWeight: 700, color: "#1E293B" }}>{i.name}</span></div>
                  {done && <span style={{ fontSize: 11, color: "#22C55E", fontWeight: 700 }}>✓ Ready</span>}
                  {doing && <div style={{ width: 12, height: 12, border: "2px solid #BFDBFE", borderTopColor: "#3B82F6", borderRadius: "50%", animation: "spin .7s linear infinite" }} />}
                </div>
                <div style={{ fontSize: 11, color: "#94A3B8" }}>{i.desc}</div>
              </div>
            ); })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button onClick={() => setObStep(1)} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #E2E8F0", background: "#fff", color: "#64748B", fontSize: 12, cursor: "pointer", fontFamily: font }}>← Back</button>
            <button onClick={doIngest} disabled={!connected.length} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: connected.length ? "#3B82F6" : "#E2E8F0", color: connected.length ? "#fff" : "#94A3B8", fontSize: 13, fontWeight: 700, cursor: connected.length ? "pointer" : "not-allowed", fontFamily: font }}>Launch agents →</button>
          </div>
        </div>}

        {obStep === 3 && <div style={{ animation: "slideUp .4s ease", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 20 }}>
            {Object.values(AGENTS).map((a, i) => (
              <div key={a.id} style={{ animation: `slideUp .4s ease ${i * .15}s both`, textAlign: "center" }}>
                <AgentBadge id={a.id} size="lg" />
                <div style={{ fontSize: 11, fontWeight: 700, color: a.color, marginTop: 4 }}>{a.name}</div>
              </div>
            ))}
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#1E293B", marginBottom: 6 }}>{progress < 100 ? "Agents scanning..." : "Studio ready."}</h2>
          <p style={{ fontSize: 13, color: "#64748B", marginBottom: 20 }}>{progress < 30 ? "Connecting..." : progress < 60 ? "Agents reading signals..." : progress < 90 ? "Cross-referencing patterns..." : progress < 100 ? "Generating first report..." : "3 agents active. 47 signals found."}</p>
          <div style={{ width: "100%", maxWidth: 300, height: 6, background: "#E2E8F0", borderRadius: 3, margin: "0 auto", overflow: "hidden" }}><div style={{ height: "100%", width: `${progress}%`, background: "#3B82F6", borderRadius: 3, transition: "width .3s ease" }} /></div>
        </div>}
      </div>
    </div>
  );

  // ===== MAIN VIEW =====
  return (
    <div style={{ minHeight: "100vh", background: "#F5F6FA", fontFamily: font }}>
      {fonts}<style>{css}</style>

      {/* Decision Modal */}
      {decModal && <>
        <div onClick={() => setDecModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.3)", zIndex: 999 }} />
        <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 400, background: "#fff", borderRadius: 16, padding: 24, zIndex: 1000, boxShadow: "0 20px 60px rgba(0,0,0,.15)", animation: "slideUp .25s ease" }}>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>{decModal.type === "accepted" ? "Accept" : decModal.type === "deferred" ? "Defer" : "Reject"} suggestion</h3>
          <p style={{ fontSize: 12, color: "#64748B", marginBottom: 14 }}>Your reasoning helps agents learn your thinking.</p>
          <textarea value={decWhy} onChange={e => setDecWhy(e.target.value)} rows={3} placeholder="Your reasoning (optional)..." style={{ width: "100%", padding: 10, background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 13, fontFamily: font, color: "#1E293B", resize: "vertical", marginBottom: 14 }} />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button onClick={() => setDecModal(null)} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #E2E8F0", background: "#fff", color: "#64748B", fontSize: 12, cursor: "pointer", fontFamily: font }}>Cancel</button>
            <button onClick={() => doDecision(decModal.msgId, decModal.type)} style={{ padding: "8px 20px", borderRadius: 8, border: "none", background: decModal.type === "accepted" ? "#22C55E" : decModal.type === "deferred" ? "#F97316" : "#EF4444", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: font }}>{decModal.type === "accepted" ? "Accept" : "Log"}</button>
          </div>
        </div>
      </>}

      {/* HEADER */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px", background: "#fff", borderBottom: "1px solid #E8EAF0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <GhostLogo size={30} />
          <span style={{ fontSize: 16, fontWeight: 800, color: "#1E293B" }}>PM Studio</span>
          <Tag text="BETA" color="#3B82F6" bg="#EFF6FF" />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 7, height: 7, borderRadius: 7, background: "#22C55E", animation: "pulse 2s ease infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#22C55E" }}>3 agents active</span>
          </div>
          <div style={{ padding: "4px 12px", borderRadius: 6, background: "#F1F5F9", fontSize: 11, color: "#64748B", fontWeight: 600 }}>Project: Acme Analytics</div>
        </div>
      </header>

      {/* MAIN SPLIT */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", height: "calc(100vh - 52px)" }}>

        {/* LEFT: WAR ROOM */}
        <div style={{ borderRight: "1px solid #E8EAF0", display: "flex", flexDirection: "column", background: "#fff" }}>
          {/* Tabs */}
          <div style={{ padding: "10px 16px", borderBottom: "1px solid #E8EAF0", display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <button onClick={() => setLeftTab("all")} style={{ padding: "5px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: font, background: leftTab === "all" ? "#EFF6FF" : "transparent", color: leftTab === "all" ? "#3B82F6" : "#94A3B8", display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 14 }}>👻</span> War Room {leftTab === "all" && <span style={{ background: "#EF4444", color: "#fff", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10 }}>{Math.min(visibleMsgs, MSGS.length)}</span>}
            </button>
            {Object.values(AGENTS).map(a => (
              <button key={a.id} onClick={() => setLeftTab(a.id)} style={{ padding: "5px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, fontFamily: font, background: leftTab === a.id ? a.bg : "transparent", color: leftTab === a.id ? a.color : "#94A3B8", display: "flex", alignItems: "center", gap: 5 }}>
                {a.icon} {a.name}
              </button>
            ))}
          </div>

          {/* Feed */}
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px", display: "flex", flexDirection: "column", gap: 16 }}>
            {filteredMsgs.map(msg => {
              const a = AGENTS[msg.agent];
              const isPM = msg.agent === "pm";
              const dec = decisions[msg.id];
              const isReport = msg.type === "report";
              const isSuggestion = msg.type === "suggestion";
              return (
                <div key={msg.id} style={{ animation: "slideUp .3s ease" }}>
                  {!isPM && <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <AgentBadge id={msg.agent} />
                    <span style={{ fontSize: 14, fontWeight: 700, color: a?.color }}>{a?.name}</span>
                    <Tag text={a?.role} color={a?.color} bg={a?.bg} />
                    <span style={{ fontSize: 11, color: "#94A3B8" }}>{msg.time}</span>
                  </div>}
                  {isPM && <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}>
                    <span style={{ fontSize: 11, color: "#94A3B8" }}>You · {msg.time}</span>
                  </div>}
                  <div style={{ marginLeft: isPM ? 0 : 36, padding: "14px 18px", borderRadius: 12, background: isPM ? "#EFF6FF" : isReport ? "#FFFBEB" : isSuggestion ? "#F0FDF4" : "#F8FAFC", border: `1px solid ${isPM ? "#BFDBFE" : isReport ? "#FDE68A" : isSuggestion ? "#86EFAC" : "#E8EAF0"}`, whiteSpace: "pre-wrap", fontSize: 13, lineHeight: 1.7, color: "#334155" }}>
                    {msg.text}
                    {isSuggestion && !dec && (
                      <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
                        {[{ t: "accepted", l: "Accept", c: "#22C55E", bg: "#DCFCE7" },{ t: "deferred", l: "Defer", c: "#F97316", bg: "#FED7AA" },{ t: "rejected", l: "Reject", c: "#EF4444", bg: "#FEE2E2" }].map(b => (
                          <button key={b.t} onClick={() => setDecModal({ msgId: msg.id, type: b.t })} style={{ padding: "6px 14px", borderRadius: 8, border: "none", background: b.bg, color: b.c, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: font }}>{b.l}</button>
                        ))}
                      </div>
                    )}
                    {isSuggestion && dec && (
                      <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 6, background: dec.type === "accepted" ? "#DCFCE7" : dec.type === "deferred" ? "#FED7AA" : "#FEE2E2", display: "inline-block" }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: dec.type === "accepted" ? "#22C55E" : dec.type === "deferred" ? "#F97316" : "#EF4444" }}>{dec.type === "accepted" ? "✓ Accepted" : dec.type === "deferred" ? "⏸ Deferred" : "✕ Rejected"}</span>
                        {dec.reason && <span style={{ fontSize: 12, color: "#64748B", marginLeft: 8 }}>— {dec.reason}</span>}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {typing && <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: 36, animation: "fadeIn .2s" }}>
              <div style={{ display: "inline-flex", gap: 4, padding: "10px 16px", borderRadius: 12, background: "#F8FAFC", border: "1px solid #E8EAF0" }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: 6, background: "#94A3B8", animation: `typing 1.2s ease ${i * .2}s infinite` }} />)}
              </div>
            </div>}
            <div ref={feedEnd} />
          </div>

          {/* Chat */}
          <div style={{ padding: "12px 16px", borderTop: "1px solid #E8EAF0", display: "flex", gap: 8, flexShrink: 0, background: "#fff" }}>
            <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && doChat()} placeholder="Send a message to agents..." style={{ flex: 1, padding: "10px 14px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 13, color: "#1E293B", fontFamily: font }} />
            <button onClick={doChat} style={{ padding: "10px 20px", borderRadius: 10, border: "none", background: "#3B82F6", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: font }}>Send</button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ display: "flex", flexDirection: "column", background: "#F5F6FA" }}>
          <div style={{ padding: "10px 16px", borderBottom: "1px solid #E8EAF0", display: "flex", gap: 6, flexShrink: 0, background: "#fff" }}>
            {[{ k: "report", l: "📋 Report" },{ k: "recommend", l: "💡 Recommendation" },{ k: "roadmap", l: "🗺️ Roadmap" }].map(t => (
              <button key={t.k} onClick={() => setRightTab(t.k)} style={{ padding: "5px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: font, background: rightTab === t.k ? "#EFF6FF" : "transparent", color: rightTab === t.k ? "#3B82F6" : "#94A3B8" }}>{t.l}</button>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px" }}>

            {/* REPORT */}
            {rightTab === "report" && <div style={{ animation: "fadeIn .3s ease" }}>
              {REPORT.map((section, si) => (
                <div key={si} style={{ marginBottom: 16, padding: 18, background: "#fff", borderRadius: 12, border: section.type === "hypothesis" ? "1.5px solid #FDE68A" : "1px solid #E8EAF0", animation: `slideUp .3s ease ${si * .06}s both` }}>
                  {section.type === "confidence" && <>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#F97316" }}>Hypothesis Confidence</div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 11, color: "#94A3B8" }}>{section.prev}% → {section.curr}%</div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#22C55E" }}>▲ +{section.curr - section.prev}pt</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 36, fontWeight: 800, color: "#22C55E", marginBottom: 8 }}>{section.curr}%</div>
                    <div style={{ height: 8, background: "#E2E8F0", borderRadius: 4 }}><div style={{ height: "100%", width: `${section.curr}%`, background: "#22C55E", borderRadius: 4, transition: "width .5s ease" }} /></div>
                  </>}
                  {section.type === "hypothesis" && <>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#F97316", marginBottom: 8 }}>💡 Core Hypothesis</div>
                    <div style={{ fontSize: 14, lineHeight: 1.7, color: "#1E293B" }}>{section.text}</div>
                  </>}
                  {section.type === "breakdown" && <>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B", marginBottom: 10 }}>Signal Breakdown by Agent</div>
                    {section.items.map((item, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                        <AgentBadge id={item.agent} />
                        <div style={{ fontSize: 12, lineHeight: 1.6, color: "#475569" }}>{item.text}</div>
                      </div>
                    ))}
                  </>}
                  {section.type === "pattern" && <>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B", marginBottom: 8 }}>Cross-Agent Pattern</div>
                    <div style={{ fontSize: 13, lineHeight: 1.7, color: "#334155" }}>{section.text}</div>
                  </>}
                  {section.type === "revenue" && <>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B", marginBottom: 10 }}>Revenue Impact</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      {section.items.map((item, i) => (
                        <div key={i} style={{ padding: 12, borderRadius: 8, background: i === 3 ? "#FEF2F2" : "#F8FAFC", border: `1px solid ${i === 3 ? "#FECACA" : "#E8EAF0"}` }}>
                          <div style={{ fontSize: 10, color: "#94A3B8", fontWeight: 600 }}>{item.label}</div>
                          <div style={{ fontSize: 20, fontWeight: 800, color: i === 3 ? "#EF4444" : "#1E293B" }}>{item.value}</div>
                          <div style={{ fontSize: 10, color: "#94A3B8" }}>{item.detail}</div>
                        </div>
                      ))}
                    </div>
                  </>}
                </div>
              ))}
            </div>}

            {/* RECOMMENDATION */}
            {rightTab === "recommend" && <div style={{ animation: "fadeIn .3s ease" }}>
              {RECS.map((rec, ri) => {
                const sim = simRes[rec.id];
                return (
                  <div key={rec.id} style={{ marginBottom: 14, padding: 18, background: "#fff", borderRadius: 12, border: ri === 0 ? "1.5px solid #93C5FD" : "1px solid #E8EAF0", animation: `slideUp .3s ease ${ri * .08}s both` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                          <span style={{ fontSize: 11, fontWeight: 800, color: "#3B82F6" }}>#{rec.rank}</span>
                          <span style={{ fontSize: 15, fontWeight: 800, color: "#1E293B" }}>{rec.title}</span>
                        </div>
                        <div style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>{rec.basis}</div>
                        <div style={{ display: "flex", gap: 4, marginTop: 6 }}>{rec.agents.map(a => <AgentBadge key={a} id={a} />)}</div>
                      </div>
                      <div style={{ textAlign: "center", flexShrink: 0 }}>
                        <div style={{ fontSize: 28, fontWeight: 800, color: "#3B82F6" }}>{rec.confidence}%</div>
                        <div style={{ fontSize: 9, color: "#94A3B8", fontWeight: 600 }}>CONFIDENCE</div>
                      </div>
                    </div>
                    <ScoreBar label="Signal Strength" value={rec.scores.signal} color="#3B82F6" />
                    <ScoreBar label="Strategic Fit" value={rec.scores.strategic} color="#22C55E" />
                    <ScoreBar label="Market Timing" value={rec.scores.market} color="#F97316" />
                    <ScoreBar label="Feasibility" value={rec.scores.feasibility} color="#8B5CF6" />
                    <div style={{ marginTop: 10, marginBottom: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", marginBottom: 6 }}>TASKS</div>
                      {rec.tasks.map((tk, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: i < rec.tasks.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                          <span style={{ fontSize: 12, color: "#334155" }}>{tk.t}</span>
                          <span style={{ fontSize: 11, color: "#94A3B8", fontWeight: 600 }}>{tk.e}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "#22C55E" }}>SIMULATION</span>
                      {!sim ? <button onClick={() => doSim(rec.id)} disabled={simming === rec.id} style={{ padding: "6px 14px", borderRadius: 8, border: "none", background: "#DCFCE7", color: "#22C55E", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: font }}>{simming === rec.id ? "Running..." : "Simulate"}</button>
                      : <div style={{ display: "flex", gap: 6 }}>{Object.entries(sim).map(([k, v], i) => (<div key={i} style={{ padding: "4px 8px", borderRadius: 6, background: "#F0FDF4" }}><div style={{ fontSize: 9, color: "#94A3B8", textTransform: "capitalize" }}>{k}</div><div style={{ fontSize: 11, fontWeight: 700, color: "#22C55E" }}>{v}</div></div>))}</div>}
                    </div>
                  </div>
                );
              })}
            </div>}

            {/* ROADMAP */}
            {rightTab === "roadmap" && <div style={{ animation: "fadeIn .3s ease" }}>
              {["Building", "Up Next", "Shipped & Monitoring"].map((lane, li) => {
                const items = li === 0 ? road.filter(r => r.st === "wip") : li === 1 ? road.filter(r => r.st === "next") : SHIPPED;
                const color = li === 0 ? "#22C55E" : li === 1 ? "#3B82F6" : "#F97316";
                return (
                  <div key={lane} style={{ marginBottom: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, paddingBottom: 8, borderBottom: "1px solid #E8EAF0" }}>
                      <div style={{ width: 8, height: 8, borderRadius: 8, background: color, animation: li === 0 ? "pulse 2s ease infinite" : "none" }} />
                      <span style={{ fontSize: 13, fontWeight: 800, color: "#1E293B" }}>{lane}</span>
                      <span style={{ fontSize: 11, color: "#94A3B8" }}>{items.length}</span>
                    </div>
                    {li < 2 && items.length === 0 && <div style={{ padding: 16, borderRadius: 10, border: "1.5px dashed #E2E8F0", textAlign: "center", fontSize: 12, color: "#94A3B8" }}>Accept a suggestion to add items.</div>}
                    {li < 2 && items.map(it => (
                      <div key={it.id} style={{ padding: "12px 16px", background: "#fff", borderRadius: 10, border: it.isNew ? "1.5px solid #93C5FD" : "1px solid #E8EAF0", marginBottom: 8, animation: it.isNew ? "glow 3s ease infinite" : "none" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: 13, fontWeight: 700, color: "#1E293B" }}>{it.t}</span>
                            {it.isNew && <Tag text="New" color="#3B82F6" bg="#EFF6FF" />}
                          </div>
                          <span style={{ fontSize: 11, color: "#94A3B8" }}>{it.src}</span>
                        </div>
                        {it.st === "wip" && <div style={{ marginTop: 8 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}><span style={{ fontSize: 10, color: "#94A3B8" }}>Progress</span><span style={{ fontSize: 10, fontWeight: 700, color: "#22C55E" }}>{it.prog}%</span></div>
                          <div style={{ height: 4, background: "#E2E8F0", borderRadius: 2 }}><div style={{ height: "100%", width: `${it.prog}%`, background: "#22C55E", borderRadius: 2 }} /></div>
                        </div>}
                      </div>
                    ))}
                    {li === 2 && SHIPPED.map(f => (
                      <div key={f.id} style={{ padding: "12px 16px", background: "#fff", borderRadius: 10, border: "1px solid #E8EAF0", marginBottom: 8 }}>
                        <div onClick={() => setExpShip(expShip === f.id ? null : f.id)} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                              <span style={{ fontSize: 13, fontWeight: 700, color: "#1E293B" }}>{f.t}</span>
                              <Tag text={f.status === "exceeded" ? "Exceeded" : "Partial"} color={f.status === "exceeded" ? "#22C55E" : "#F97316"} bg={f.status === "exceeded" ? "#DCFCE7" : "#FED7AA"} />
                            </div>
                            <span style={{ fontSize: 11, color: "#94A3B8" }}>{f.agents} · {f.conf}% conf</span>
                          </div>
                          <span style={{ fontSize: 12, color: "#94A3B8", transform: expShip === f.id ? "rotate(90deg)" : "rotate(0)", transition: "transform .2s" }}>▸</span>
                        </div>
                        {expShip === f.id && <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, animation: "slideUp .25s ease" }}>
                          <div style={{ padding: 12, borderRadius: 8, background: "#EFF6FF", border: "1px solid #BFDBFE" }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#3B82F6", marginBottom: 6 }}>PREDICTED</div>
                            {Object.entries(f.pred).map(([k, v], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "2px 0" }}><span style={{ fontSize: 11, color: "#64748B", textTransform: "capitalize" }}>{k}</span><span style={{ fontSize: 11, color: "#3B82F6", fontWeight: 600 }}>{v}</span></div>)}
                          </div>
                          <div style={{ padding: 12, borderRadius: 8, background: f.status === "exceeded" ? "#F0FDF4" : "#FFFBEB", border: `1px solid ${f.status === "exceeded" ? "#86EFAC" : "#FDE68A"}` }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: f.status === "exceeded" ? "#22C55E" : "#F97316", marginBottom: 6 }}>ACTUAL</div>
                            {Object.entries(f.actual).map(([k, v], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "2px 0" }}><span style={{ fontSize: 11, color: "#64748B", textTransform: "capitalize" }}>{k}</span><span style={{ fontSize: 11, color: f.status === "exceeded" ? "#22C55E" : "#F97316", fontWeight: 600 }}>{v}</span></div>)}
                          </div>
                        </div>}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
}
